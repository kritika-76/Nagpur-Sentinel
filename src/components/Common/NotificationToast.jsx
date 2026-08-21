import React from 'react';
import { useApp } from '../../context/AppContext';
import { FiCheckCircle, FiAlertTriangle, FiInfo } from 'react-icons/fi';

const NotificationToast = () => {
  const { toastNotification } = useApp();

  if (!toastNotification) return null;

  const { message, type } = toastNotification;

  return (
    <div className="toast-container">
      <div className={`toast ${type || 'info'}`}>
        {type === 'success' && <FiCheckCircle style={{ color: 'var(--risk-low)', fontSize: '18px' }} />}
        {type === 'warning' && <FiAlertTriangle style={{ color: 'var(--risk-medium)', fontSize: '18px' }} />}
        {type === 'danger' && <FiAlertTriangle style={{ color: 'var(--risk-critical)', fontSize: '18px' }} />}
        {type === 'info' && <FiInfo style={{ color: 'var(--primary-blue)', fontSize: '18px' }} />}
        <span>{message}</span>
      </div>
    </div>
  );
};

export default NotificationToast;
