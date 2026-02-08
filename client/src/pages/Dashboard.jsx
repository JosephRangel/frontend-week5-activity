import { useEffect, useState } from 'react';
import api from '../services/api'; // Importamos nuestra instancia configurada

export default function Dashboard() {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        // Esta llamada funcionará tanto en Local como en AWS
        // Backend ruta esperada: GET /api/products
        api.get('/products')
            .then(response => setProductos(response.data))
            .catch(error => console.error("Error cargando productos", error));
    }, []);

    return (
        <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {productos.map(prod => (
                <div key={prod.id} className="border p-4 rounded shadow bg-white">
                    <h2 className="text-xl font-bold">{prod.nombre}</h2>
                    <p className="text-gray-600">${prod.precio}</p>
                    <button className="mt-2 bg-blue-500 text-white px-4 py-1 rounded">
                        Comprar
                    </button>
                </div>
            ))}
        </div>
    );
}