import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'taskflow-auth';
const USERS_KEY = 'taskflow-users';

const DEFAULT_ADMIN = {
    id: 'admin-1',
    name: 'Admin',
    email: 'admin@taskflow.com',
    password: 'admin123',
    role: 'admin',
    initials: 'AD',
    createdAt: '2025-01-01',
};

const DEFAULT_USER = {
    id: 'user-1',
    name: 'Alex Morgan',
    email: 'alex@taskflow.com',
    password: '123456',
    role: 'user',
    initials: 'AM',
    createdAt: '2025-01-15',
};

function loadUsers() {
    try {
        const saved = localStorage.getItem(USERS_KEY);
        if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    const defaults = [DEFAULT_ADMIN, DEFAULT_USER];
    localStorage.setItem(USERS_KEY, JSON.stringify(defaults));
    return defaults;
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadAuth() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return null;
}

function generateId() {
    return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(loadAuth);
    const [users, setUsers] = useState(loadUsers);

    const login = useCallback((email, password) => {
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) return { success: false, error: 'Email hoặc mật khẩu không đúng' };
        const safeUser = { ...user };
        delete safeUser.password;
        setCurrentUser(safeUser);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
        return { success: true, user: safeUser };
    }, [users]);

    const register = useCallback((name, email, password) => {
        if (users.find(u => u.email === email)) {
            return { success: false, error: 'Email đã được sử dụng' };
        }
        const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
        const newUser = {
            id: generateId(),
            name,
            email,
            password,
            role: 'user',
            initials,
            createdAt: new Date().toISOString().split('T')[0],
        };
        const updated = [...users, newUser];
        setUsers(updated);
        saveUsers(updated);
        const safeUser = { ...newUser };
        delete safeUser.password;
        setCurrentUser(safeUser);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
        return { success: true, user: safeUser };
    }, [users]);

    const logout = useCallback(() => {
        setCurrentUser(null);
        localStorage.removeItem(STORAGE_KEY);
    }, []);

    const updateUser = useCallback((userId, updates) => {
        const updated = users.map(u => u.id === userId ? { ...u, ...updates } : u);
        setUsers(updated);
        saveUsers(updated);
        if (currentUser?.id === userId) {
            const safeUser = { ...updated.find(u => u.id === userId) };
            delete safeUser.password;
            setCurrentUser(safeUser);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
        }
    }, [users, currentUser]);

    const deleteUser = useCallback((userId) => {
        if (userId === 'admin-1') return false;
        const updated = users.filter(u => u.id !== userId);
        setUsers(updated);
        saveUsers(updated);
        return true;
    }, [users]);

    const isAdmin = currentUser?.role === 'admin';

    return (
        <AuthContext.Provider value={{
            currentUser,
            users,
            isAdmin,
            login,
            register,
            logout,
            updateUser,
            deleteUser,
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
