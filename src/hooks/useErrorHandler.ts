import { useState, useEffect, useCallback } from 'react';
import ErrorHandler, { AppError, ErrorCodes } from '../utils/errorHandler';

interface UseErrorHandlerReturn {
  error: AppError | null;
  isLoading: boolean;
  clearError: () => void;
  handleAsyncOperation: <T>(
    operation: () => Promise<T>,
    errorContext?: Record<string, any>
  ) => Promise<T | null>;
  showError: (error: AppError) => void;
}

export const useErrorHandler = (): UseErrorHandlerReturn => {
  const [error, setError] = useState<AppError | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const errorHandler = ErrorHandler.getInstance();

  useEffect(() => {
    const handleAppError = (event: CustomEvent<AppError>) => {
      setError(event.detail);
    };

    window.addEventListener('app-error', handleAppError as EventListener);

    return () => {
      window.removeEventListener('app-error', handleAppError as EventListener);
    };
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const showError = useCallback((appError: AppError) => {
    setError(appError);
    errorHandler.handleError(appError);
  }, [errorHandler]);

  const handleAsyncOperation = useCallback(async <T>(
    operation: () => Promise<T>,
    errorContext?: Record<string, any>
  ): Promise<T | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await operation();
      setIsLoading(false);
      return result;
    } catch (err: any) {
      setIsLoading(false);
      
      let appError: AppError;
      
      if (err.code) {
        // Already an AppError
        appError = err;
      } else {
        // Convert to AppError
        appError = errorHandler.createError(
          ErrorCodes.UNKNOWN_ERROR,
          err.message || 'Operation failed',
          { ...errorContext, originalError: err }
        );
      }

      setError(appError);
      errorHandler.handleError(appError);
      return null;
    }
  }, [errorHandler]);

  return {
    error,
    isLoading,
    clearError,
    handleAsyncOperation,
    showError
  };
};