import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';

const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowReconnected(true);
      setTimeout(() => setShowReconnected(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowReconnected(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline && !showReconnected) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <div
        className={`
          flex items-center px-4 py-2 rounded-lg shadow-lg transition-all duration-300
          ${isOnline 
            ? 'bg-green-50 border border-green-200 text-green-800' 
            : 'bg-red-50 border border-red-200 text-red-800'
          }
        `}
        role="status"
        aria-live="polite"
      >
        {isOnline ? (
          <>
            <Wifi className="h-4 w-4 mr-2 text-green-500" />
            <span className="font-body text-sm font-medium">Back online</span>
          </>
        ) : (
          <>
            <WifiOff className="h-4 w-4 mr-2 text-red-500" />
            <span className="font-body text-sm font-medium">You're offline</span>
          </>
        )}
      </div>
    </div>
  );
};

export default OfflineIndicator;