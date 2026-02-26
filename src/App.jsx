import { useState } from 'react';
import { AuthProvider, useAuth } from './store/AuthContext';
import { AppProvider } from './store/AppContext';
import { I18nProvider } from './store/I18nContext';
import { ThemeProvider } from './store/ThemeContext';
import AppShell from './components/layout/AppShell';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import AdminPage from './components/admin/AdminPage';
import './index.css';

function AppRouter() {
    const { currentUser, isAdmin } = useAuth();
    const [authView, setAuthView] = useState('login');
    const [showAdmin, setShowAdmin] = useState(false);

    if (!currentUser) {
        if (authView === 'register') {
            return <RegisterPage onSwitchToLogin={() => setAuthView('login')} />;
        }
        return <LoginPage onSwitchToRegister={() => setAuthView('register')} />;
    }

    if (showAdmin && isAdmin) {
        return <AdminPage onBack={() => setShowAdmin(false)} />;
    }

    return <AppShell onOpenAdmin={isAdmin ? () => setShowAdmin(true) : null} />;
}

export default function App() {
    return (
        <ThemeProvider>
            <I18nProvider>
                <AuthProvider>
                    <AppProvider>
                        <AppRouter />
                    </AppProvider>
                </AuthProvider>
            </I18nProvider>
        </ThemeProvider>
    );
}
