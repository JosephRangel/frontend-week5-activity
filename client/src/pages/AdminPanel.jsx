import { useState, useEffect } from 'react';
import api from '../services/api';
import {useAuth} from "../context/AuthContext.jsx";
import {useNavigate} from "react-router-dom";

export default function AdminPanel() {
    const [productos, setProductos] = useState([]);
    const [form, setForm] = useState({ nombre: '', precio: '', stock: '' });
    const [editId, setEditId] = useState(null); // Si es null, estamos creando. Si tiene ID, editando.
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role !== 'admin') {
            alert("Acceso denegado: Se requiere rol de Administrador.");
            navigate('/'); // Te regresa a la tienda
        }
        cargarProductos();
    }, [user, navigate]);

    const cargarProductos = async () => {
        try {
            // Backend esperado: GET /products
            const res = await api.get('/products');
            setProductos(res.data);
        } catch (error) {
            console.error("Error cargando productos", error);
            // Mock temporal para que veas algo si no hay backend
            setProductos([
                { id: '1', nombre: 'Laptop Gamer', precio: 1500, stock: 5 },
                { id: '2', nombre: 'Mouse Inalámbrico', precio: 25, stock: 20 }
            ]);
        }
    };

    // 2. CREATE & UPDATE (Guardar)
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                // Modo Edición: PUT /products/:id
                await api.put(`/products/${editId}`, form);
                alert('Producto actualizado');
            } else {
                // Modo Creación: POST /products
                await api.post('/products', form);
                alert('Producto creado');
            }
            setForm({ nombre: '', precio: '', stock: '' });
            setEditId(null);
            cargarProductos(); // Recargar lista
        } catch (error) {
            console.error("Error al guardar", error);
        }
    };

    // 3. DELETE (Eliminar)
    const handleDelete = async (id) => {
        if (!window.confirm('¿Seguro que deseas eliminar este producto?')) return;
        try {
            // DELETE /products/:id
            await api.delete(`/products/${id}`);
            cargarProductos();
        } catch (error) {
            console.error("Error al eliminar", error);
        }
    };

    // Función auxiliar para llenar el formulario al dar click en "Editar"
    const handleEditClick = (prod) => {
        setEditId(prod.id);
        setForm({ nombre: prod.nombre, precio: prod.precio, stock: prod.stock });
    };

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Panel de Administración</h1>

            {/* Formulario de CRUD */}
            <div className="bg-white p-6 rounded shadow mb-8">
                <h2 className="text-xl font-semibold mb-4">{editId ? 'Editar Producto' : 'Nuevo Producto'}</h2>
                <form onSubmit={handleSubmit} className="flex gap-4">
                    <input
                        type="text" placeholder="Nombre" className="border p-2 rounded w-full"
                        value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required
                    />
                    <input
                        type="number" placeholder="Precio" className="border p-2 rounded w-32"
                        value={form.precio} onChange={e => setForm({...form, precio: e.target.value})} required
                    />
                    <input
                        type="number" placeholder="Stock" className="border p-2 rounded w-32"
                        value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} required
                    />
                    <button type="submit" className={`px-6 py-2 rounded text-white ${editId ? 'bg-yellow-500' : 'bg-green-600'}`}>
                        {editId ? 'Actualizar' : 'Crear'}
                    </button>
                    {editId && (
                        <button onClick={() => {setEditId(null); setForm({nombre:'', precio:'', stock:''})}} className="bg-gray-500 text-white px-4 rounded">
                            Cancelar
                        </button>
                    )}
                </form>
            </div>

            {/* Tabla de Productos */}
            <div className="bg-white rounded shadow overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-800 text-white">
                    <tr>
                        <th className="p-4">Nombre</th>
                        <th className="p-4">Precio</th>
                        <th className="p-4">Stock</th>
                        <th className="p-4">Acciones</th>
                    </tr>
                    </thead>
                    <tbody>
                    {productos.length === 0 ? (
                        // MENSAJE DE LISTA VACÍA
                        <tr>
                            <td colSpan="4" className="text-center p-8 text-gray-500">
                                📭 La base de datos está vacía. Agrega tu primer producto arriba.
                            </td>
                        </tr>
                    ) : (
                        // TUS DATOS REALES
                        productos.map(prod => (
                            <tr key={prod.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">{prod.nombre}</td>
                                <td className="p-4 text-green-600 font-bold">${prod.precio}</td>
                                <td className="p-4">{prod.stock} u.</td>
                                <td className="p-4 flex gap-2">
                                    <button onClick={() => handleEditClick(prod)} className="text-blue-600 hover:underline">Editar</button>
                                    <button onClick={() => handleDelete(prod.id)} className="text-red-600 hover:underline">Eliminar</button>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}