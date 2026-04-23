import { createContext, useContext, useState, useEffect } from 'react';
import axios from './api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [loggedIn, setLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check login status on mount
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await axios.get('/users/me', { withCredentials: true });
                setUser(res.data);
                setLoggedIn(true);
            } catch {
                setUser(null);
                setLoggedIn(false);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    const login = async (email, password) => {
        const res = await axios.post('/users/login', { email, password }, { withCredentials: true });
        setUser(res.data);
        setLoggedIn(true);
    };

    const register = async (name, email, password) => {
        const res = await axios.post('/users/register', { name, email, password }, { withCredentials: true });
        setUser(res.data);
        setLoggedIn(true);
    };

    const logout = async () => {
        await axios.get('/users/logout', { withCredentials: true });
        setUser(null);
        setLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ loggedIn, user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
