import { useState } from 'react';
import { useAuth } from '../../store/AuthContext';
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function LoginPage({ onSwitchToRegister }) {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        if (!email || !password) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            const result = login(email, password);
            if (!result.success) setError(result.error);
            setLoading(false);
        }, 500);
    };

    return (
        <div className="auth-page">
            <div className="auth-bg-pattern" />
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">
                        <div className="auth-logo-icon"><Zap size={24} /></div>
                        <span>TaskFlow</span>
                    </div>
                    <h1>Chào mừng trở lại</h1>
                    <p>Đăng nhập để tiếp tục quản lý công việc</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div className="auth-error">{error}</div>}

                    <div className="auth-field">
                        <label>Email</label>
                        <div className="auth-input-wrapper">
                            <Mail size={18} className="auth-input-icon" />
                            <input
                                type="email"
                                placeholder="name@company.com"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                autoComplete="email"
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label>Mật khẩu</label>
                        <div className="auth-input-wrapper">
                            <Lock size={18} className="auth-input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="current-password"
                            />
                            <button type="button" className="auth-toggle-pw" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="auth-submit-btn" disabled={loading}>
                        {loading ? <span className="auth-spinner" /> : <>Đăng nhập <ArrowRight size={18} /></>}
                    </button>
                </form>

                <div className="auth-footer">
                    <span>Chưa có tài khoản?</span>
                    <button className="auth-link" onClick={onSwitchToRegister}>Đăng ký ngay</button>
                </div>

                <div className="auth-demo-info">
                    <p><strong>Tài khoản demo:</strong></p>
                    <p>Admin: admin@taskflow.com / admin123</p>
                    <p>User: alex@taskflow.com / 123456</p>
                </div>
            </div>
        </div>
    );
}
