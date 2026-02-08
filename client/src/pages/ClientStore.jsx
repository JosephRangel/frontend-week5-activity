import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ClientStore() {
    const [productos, setProductos] = useState([]);
    const { user } = useAuth();

    // --- CAMBIO 1: Creamos una función reutilizable para pedir datos ---
    const cargarProductos = async () => {
        try {
            const res = await api.get('/products');
            setProductos(res.data);
        } catch (error) {
            console.error("Error cargando productos", error);
        }
    };

    // --- CAMBIO 2: Usamos esa función al iniciar la página ---
    useEffect(() => {
        cargarProductos();
    }, []);

    const handleBuy = async (id) => {
        if (!user) return alert("Inicia sesión para comprar");

        try {
            // 1. Enviamos la orden de compra
            await api.post('/orders', {
                productId: id,
                quantity: 1
            });

            alert("¡Compra exitosa!");

            // --- CAMBIO 3 (OPCIÓN 1): Volvemos a pedir TODOS los datos ---
            // Esto actualizará el stock automáticamente porque lee de la DB actualizada
            await cargarProductos();

        } catch (error) {
            console.error(error);
            // Extraemos el mensaje de error del backend si existe
            const msg = error.response?.data?.error || "Error al comprar";
            alert(msg);
        }
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Tienda Tech</h1>
                <div className="text-sm text-gray-600">
                    Hola, {user ? user.name : 'Invitado'}
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {productos.map(prod => (
                    <div key={prod.id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                        <div className="h-32 bg-gray-200 rounded mb-4 flex items-center justify-center text-gray-400">
                            Imagen
                        </div>
                        <h3 className="font-bold text-lg">{prod.nombre}</h3>

                        {/* Visualización condicional del stock */}
                        <p className={`text-sm mb-4 ${prod.stock < 3 ? 'text-red-500 font-bold' : 'text-gray-500'}`}>
                            Stock disponible: {prod.stock}
                        </p>

                        <div className="flex justify-between items-center">
                            <span className="text-xl font-bold text-green-600">${prod.precio}</span>
                            <button
                                onClick={() => handleBuy(prod.id)}
                                className={`px-4 py-2 rounded text-white ${
                                    prod.stock > 0
                                        ? 'bg-indigo-600 hover:bg-indigo-700'
                                        : 'bg-gray-400 cursor-not-allowed'
                                }`}
                                disabled={prod.stock <= 0}
                            >
                                {prod.stock > 0 ? 'Comprar' : 'Agotado'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}