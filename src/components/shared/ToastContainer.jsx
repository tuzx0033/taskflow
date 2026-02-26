import { useApp } from '../../store/AppContext';
import { CheckCircle, Info, AlertTriangle, XCircle, X } from 'lucide-react';

const ICONS = {
    success: CheckCircle,
    info: Info,
    warning: AlertTriangle,
    error: XCircle,
};

export default function ToastContainer() {
    const { state, dispatch } = useApp();
    const toasts = state.toasts || [];

    if (toasts.length === 0) return null;

    return (
        <div className="toast-container">
            {toasts.map(toast => {
                const Icon = ICONS[toast.type] || Info;
                return (
                    <div key={toast.id} className={`toast ${toast.type}`}>
                        <Icon size={18} />
                        <span style={{ flex: 1 }}>{toast.message}</span>
                        <button
                            onClick={() => dispatch({ type: 'REMOVE_TOAST', id: toast.id })}
                            style={{ color: 'rgba(255,255,255,0.6)', padding: '2px', cursor: 'pointer', background: 'none', border: 'none' }}
                            aria-label="Dismiss"
                        >
                            <X size={14} />
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
