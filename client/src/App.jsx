import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'; // 1. Importa useNavigate
import { AuthProvider, useAuth } from './context/AuthContext';
import AdminPanel from './pages/AdminPanel';
import ClientStore from './pages/ClientStore';

// Componente Navbar separado para poder usar el hook useNavigate
const Navbar = () => {
    const { user, login, logout } = useAuth();
    const navigate = useNavigate(); // 2. Hook para movernos

    const handleRoleChange = (role) => {
        login(role); // Cambia el rol
        if (role === 'admin') {
            navigate('/admin'); // Te lleva al panel
        } else {
            navigate('/'); // Te lleva a la tienda
        }
    };

    return (
        <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
            <div className="flex gap-4 items-center">
                <Link to="/" className="text-xl font-bold">TechStore</Link>
                <Link to="/" className="hover:text-yellow-400 text-sm">Tienda</Link>
                <Link to="/admin" className="hover:text-yellow-400 text-sm">Panel Admin</Link>
            </div>

            <div className="flex items-center gap-3">
                {/* Mostramos qué rol tienes actualmente */}
                <span className="text-xs text-gray-400 border border-gray-600 px-2 py-1 rounded">
          Rol actual: {user?.role || 'Invitado'}
        </span>

                <div className="flex gap-2 text-xs">
                    <button
                        onClick={() => handleRoleChange('client')}
                        className={`px-3 py-1 rounded transition ${user?.role === 'client' ? 'bg-blue-500 ring-2 ring-white' : 'bg-blue-700 hover:bg-blue-600'}`}
                    >
                        Cliente
                    </button>
                    <button
                        onClick={() => handleRoleChange('admin')}
                        className={`px-3 py-1 rounded transition ${user?.role === 'admin' ? 'bg-red-500 ring-2 ring-white' : 'bg-red-700 hover:bg-red-600'}`}
                    >
                        Admin
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<ClientStore />} />
                    <Route path="/admin" element={<AdminPanel />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}