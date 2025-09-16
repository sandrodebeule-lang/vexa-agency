// Error types and interfaces
export interface AppError {
  code: string;
  message: string;
  userMessage: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  context?: Record<string, any>;
}

export interface ErrorLogEntry {
  error: AppError;
  userAgent: string;
  url: string;
  userId?: string;
  sessionId: string;
}

// Error codes enum
export enum ErrorCodes {
  NETWORK_ERROR = 'NETWORK_ERROR',
  API_ERROR = 'API_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  FORM_SUBMISSION_ERROR = 'FORM_SUBMISSION_ERROR',
  OFFLINE_ERROR = 'OFFLINE_ERROR',
  TIMEOUT_ERROR = 'TIMEOUT_ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR'
}

// User-friendly error messages
const ERROR_MESSAGES: Record<string, string> = {
  [ErrorCodes.NETWORK_ERROR]: "We're having trouble connecting. Please check your internet connection and try again.",
  [ErrorCodes.API_ERROR]: "Something went wrong on our end. We're working to fix it. Please try again in a moment.",
  [ErrorCodes.VALIDATION_ERROR]: "Please check your information and try again.",
  [ErrorCodes.FORM_SUBMISSION_ERROR]: "We couldn't submit your form right now. Please try again or contact us directly.",
  [ErrorCodes.OFFLINE_ERROR]: "You're currently offline. Your request will be processed when you're back online.",
  [ErrorCodes.TIMEOUT_ERROR]: "The request is taking longer than expected. Please try again.",
  [ErrorCodes.UNKNOWN_ERROR]: "An unexpected error occurred. Please refresh the page and try again."
};

// Error severity mapping
const ERROR_SEVERITY: Record<string, AppError['severity']> = {
  [ErrorCodes.NETWORK_ERROR]: 'medium',
  [ErrorCodes.API_ERROR]: 'high',
  [ErrorCodes.VALIDATION_ERROR]: 'low',
  [ErrorCodes.FORM_SUBMISSION_ERROR]: 'medium',
  [ErrorCodes.OFFLINE_ERROR]: 'medium',
  [ErrorCodes.TIMEOUT_ERROR]: 'medium',
  [ErrorCodes.UNKNOWN_ERROR]: 'high'
};

class ErrorHandler {
  private static instance: ErrorHandler;
  private errorQueue: ErrorLogEntry[] = [];
  private isOnline: boolean = navigator.onLine;
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.setupOnlineListener();
    this.setupUnhandledErrorListeners();
  }

  static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private setupOnlineListener(): void {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.processErrorQueue();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
    });
  }

  private setupUnhandledErrorListeners(): void {
    window.addEventListener('error', (event) => {
      this.handleError({
        code: ErrorCodes.UNKNOWN_ERROR,
        message: event.error?.message || 'Unhandled JavaScript error',
        userMessage: ERROR_MESSAGES[ErrorCodes.UNKNOWN_ERROR],
        severity: 'high',
        timestamp: new Date(),
        context: {
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno,
          stack: event.error?.stack
        }
      });
    });

    window.addEventListener('unhandledrejection', (event) => {
      this.handleError({
        code: ErrorCodes.UNKNOWN_ERROR,
        message: `Unhandled promise rejection: ${event.reason}`,
        userMessage: ERROR_MESSAGES[ErrorCodes.UNKNOWN_ERROR],
        severity: 'high',
        timestamp: new Date(),
        context: {
          reason: event.reason
        }
      });
    });
  }

  createError(
    code: ErrorCodes,
    message: string,
    context?: Record<string, any>
  ): AppError {
    return {
      code,
      message,
      userMessage: ERROR_MESSAGES[code] || ERROR_MESSAGES[ErrorCodes.UNKNOWN_ERROR],
      severity: ERROR_SEVERITY[code] || 'medium',
      timestamp: new Date(),
      context
    };
  }

  handleError(error: AppError): void {
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error handled:', error);
    }

    // Create log entry
    const logEntry: ErrorLogEntry = {
      error,
      userAgent: navigator.userAgent,
      url: window.location.href,
      sessionId: this.sessionId
    };

    // Add to queue for logging
    this.errorQueue.push(logEntry);

    // Try to send immediately if online
    if (this.isOnline) {
      this.processErrorQueue();
    }

    // Show user notification for medium+ severity errors
    if (error.severity !== 'low') {
      this.showErrorNotification(error);
    }
  }

  private async processErrorQueue(): Promise<void> {
    if (this.errorQueue.length === 0 || !this.isOnline) return;

    const errors = [...this.errorQueue];
    this.errorQueue = [];

    try {
      // In a real app, send to your error logging service
      await this.sendErrorsToService(errors);
    } catch (logError) {
      // If logging fails, put errors back in queue
      this.errorQueue.unshift(...errors);
      console.warn('Failed to log errors:', logError);
    }
  }

  private async sendErrorsToService(errors: ErrorLogEntry[]): Promise<void> {
    // Simulate API call - replace with your actual error logging service
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.1) { // 90% success rate simulation
          console.log('Errors logged successfully:', errors);
          resolve();
        } else {
          reject(new Error('Logging service unavailable'));
        }
      }, 1000);
    });
  }

  private showErrorNotification(error: AppError): void {
    // Dispatch custom event for UI components to handle
    window.dispatchEvent(new CustomEvent('app-error', {
      detail: error
    }));
  }

  // Network request wrapper with error handling
  async makeRequest<T>(
    url: string,
    options: RequestInit = {},
    timeout: number = 10000
  ): Promise<T> {
    if (!this.isOnline) {
      throw this.createError(
        ErrorCodes.OFFLINE_ERROR,
        'Network request attempted while offline',
        { url, options }
      );
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw this.createError(
          ErrorCodes.API_ERROR,
          `HTTP ${response.status}: ${response.statusText}`,
          { url, status: response.status, statusText: response.statusText }
        );
      }

      return await response.json();
    } catch (fetchError: any) {
      clearTimeout(timeoutId);

      if (fetchError.name === 'AbortError') {
        throw this.createError(
          ErrorCodes.TIMEOUT_ERROR,
          'Request timed out',
          { url, timeout }
        );
      }

      if (fetchError instanceof TypeError) {
        throw this.createError(
          ErrorCodes.NETWORK_ERROR,
          'Network connection failed',
          { url, originalError: fetchError.message }
        );
      }

      // Re-throw if it's already an AppError
      if (fetchError.code) {
        throw fetchError;
      }

      throw this.createError(
        ErrorCodes.UNKNOWN_ERROR,
        fetchError.message || 'Unknown request error',
        { url, originalError: fetchError }
      );
    }
  }

  // Form validation helper
  validateForm(data: Record<string, any>, rules: Record<string, any>): string[] {
    const errors: string[] = [];

    Object.entries(rules).forEach(([field, rule]) => {
      const value = data[field];

      if (rule.required && (!value || value.toString().trim() === '')) {
        errors.push(`${rule.label || field} is required`);
      }

      if (value && rule.email && !this.isValidEmail(value)) {
        errors.push(`${rule.label || field} must be a valid email address`);
      }

      if (value && rule.minLength && value.length < rule.minLength) {
        errors.push(`${rule.label || field} must be at least ${rule.minLength} characters`);
      }

      if (value && rule.phone && !this.isValidPhone(value)) {
        errors.push(`${rule.label || field} must be a valid phone number`);
      }
    });

    return errors;
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private isValidPhone(phone: string): boolean {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  }
}

export default ErrorHandler;