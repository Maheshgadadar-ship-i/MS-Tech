import { useState, useEffect } from 'react';

export default function Toast({ message, type = "success", onClose }) {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(onClose, 400);
        }, 2500);
        return () => clearTimeout(timer);
    }, [onClose]);

    const icons = {
        success: "✅",
        cart: "🛒",
        wishlist: "❤️",
        remove: "🗑️",
        info: "ℹ️"
    };

    return (
        <div className={`toast toast-${type} ${isExiting ? "toast-exit" : ""}`}>
            <span className="toast-icon">{icons[type] || icons.success}</span>
            <span className="toast-message">{message}</span>
            <button className="toast-close" onClick={() => { setIsExiting(true); setTimeout(onClose, 400); }}>✕</button>
        </div>
    );
}

export function ToastContainer({ toasts, removeToast }) {
    return (
        <div className="toast-container">
            {toasts.map(toast => (
                <Toast
                    key={toast.id}
                    message={toast.message}
                    type={toast.type}
                    onClose={() => removeToast(toast.id)}
                />
            ))}
        </div>
    );
}
