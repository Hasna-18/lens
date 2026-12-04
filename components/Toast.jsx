'use client';
import React, { createContext, useContext, useState } from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toast-container" style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        {toasts.map(toast => (
          <div key={toast.id} className="toast-notification glass-panel" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 18px',
            borderRadius: '12px',
            background: '#112250',
            border: '1px solid #3C507D',
            backdropFilter: 'blur(12px)',
            color: '#F5F0E9',
            boxShadow: '0 8px 32px rgba(17, 34, 80, 0.35)',
            animation: 'fadeInUp 0.3s ease-out'
          }}>
            {toast.type === 'success' && <CheckCircle size={18} color="#E0C58F" />}
            {toast.type === 'error' && <AlertCircle size={18} color="#D9CBC2" />}
            {toast.type === 'info' && <Info size={18} color="#E0C58F" />}
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    return { showToast: (msg) => console.log(msg) };
  }
  return context;
}
