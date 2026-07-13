import React, { createContext, useContext, useState, useCallback } from 'react';
import { Modal, Button } from '../components';
import { AlertCircle } from 'lucide-react';

const ConfirmContext = createContext();

export const useConfirm = () => useContext(ConfirmContext);

export const ConfirmProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState({
    title: 'Confirm',
    message: 'Are you sure?',
    confirmText: 'Confirm',
    cancelText: 'Cancel',
    type: 'danger',
  });
  
  const [resolveCallback, setResolveCallback] = useState(null);

  const confirm = useCallback((options) => {
    setConfig({
      title: options.title || 'Confirm',
      message: options.message || 'Are you sure?',
      confirmText: options.confirmText || 'Confirm',
      cancelText: options.cancelText || 'Cancel',
      type: options.type || 'danger',
    });
    setIsOpen(true);
    return new Promise((resolve) => {
      setResolveCallback(() => resolve);
    });
  }, []);

  const handleConfirm = () => {
    setIsOpen(false);
    if (resolveCallback) resolveCallback(true);
  };

  const handleCancel = () => {
    setIsOpen(false);
    if (resolveCallback) resolveCallback(false);
  };

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <Modal
        isOpen={isOpen}
        onClose={handleCancel}
        title={config.title}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={handleCancel}>
              {config.cancelText}
            </Button>
            <Button 
              variant={config.type === 'danger' ? 'danger' : 'primary'}
              onClick={handleConfirm}
            >
              {config.confirmText}
            </Button>
          </>
        }
      >
        <div className="flex items-start gap-4">
          {config.type === 'danger' && (
            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-full shrink-0">
              <AlertCircle className="text-red-600 dark:text-red-400" size={24} />
            </div>
          )}
          <div className="pt-1">
            <p className="text-gray-600 dark:text-gray-400">{config.message}</p>
          </div>
        </div>
      </Modal>
    </ConfirmContext.Provider>
  );
};
