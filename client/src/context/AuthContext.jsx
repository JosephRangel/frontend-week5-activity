import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    // Estado inicial: Intenta leer del localStorage o empieza como invitado
    const [user, setUser] = useState(() => {
        const savedRole = localStorage.getItem('role');
        return savedRole ? { name: 'Usuario Prueba', role: savedRole } : { name: 'Invitado', role: 'guest' };
    });

    const login = (role) => {
        const newUser = { name: 'Usuario Prueba', role };
        setUser(newUser);
        localStorage.setItem('role', role); // Guardar para no perderlo al recargar
        console.log("Rol cambiado a:", role); // Log para depurar
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('role');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);