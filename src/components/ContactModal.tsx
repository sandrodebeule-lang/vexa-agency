import React, { useState, useEffect, useRef } from 'react';
import { X, Calendar, Mail, Phone } from 'lucide-react';
import { useErrorHandler } from '../hooks/useErrorHandler';
import ErrorHandler, { ErrorCodes } from '../utils/errorHandler';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export default function ContactModal({ isOpen, onClose, title }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { isLoading, handleAsyncOperation, showError } = useErrorHandler();
  const errorHandler = ErrorHandler.getInstance();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationErrors([]);

    // Validate form
    const validationRules = {
      name: { required: true, label: 'Full Name' },
      email: { required: true, email: true, label: 'Email Address' },
      phone: { phone: true, label: 'Phone Number' }
    };

    const errors = errorHandler.validateForm(formData, validationRules);
    
    if (errors.length > 0) {
      setValidationErrors(errors);
      showError(errorHandler.createError(
        ErrorCodes.VALIDATION_ERROR,
        'Form validation failed',
        { errors, formData: { ...formData, message: '[REDACTED]' } }
      ));
      return;
    }

    // Submit form
    const result = await handleAsyncOperation(async () => {
      // Simulate API call with potential failure
      const response = await errorHandler.makeRequest('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      return response;
    }, { formData: { ...formData, message: '[REDACTED]' } });

    if (result) {
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          message: ''
        });
        setValidationErrors([]);
        onClose();
      }, 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Clear validation errors when user starts typing
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
    
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  const trapFocus = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab') return;

    const focusableElements = modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (!focusableElements || focusableElements.length === 0) return;

    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  };

  // Focus management
  useEffect(() => {
    if (isOpen) {
      // Focus the first input when modal opens
      setTimeout(() => {
        if (firstInputRef.current) {
          firstInputRef.current.focus();
        }
      }, 100);
    }
  }, [isOpen]);

  // Handle click outside to close
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        ref={modalRef}
        className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onKeyDown={trapFocus}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 id="modal-title" className="font-heading font-bold text-2xl text-primary">{title}</h3>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-green focus:ring-offset-2 rounded p-1"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="bg-accent-green text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Calendar className="h-8 w-8" />
              </div>
              <h4 className="font-heading font-bold text-xl text-primary mb-2">Thank You!</h4>
              <p className="font-body text-gray-600">
                We'll contact you within 24 hours to schedule your strategy call.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {validationErrors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <ul className="text-sm text-red-700 space-y-1">
                    {validationErrors.map((error, index) => (
                      <li key={index} className="font-body">• {error}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <label htmlFor="name" className="block font-heading font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  ref={firstInputRef}
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent font-body focus:outline-none ${
                    validationErrors.some(e => e.includes('Full Name')) 
                      ? 'border-red-300 bg-red-50' 
                      : 'border-gray-300'
                  }`}
                  placeholder="Your full name"
                  aria-describedby="name-error"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-heading font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent font-body focus:outline-none ${
                    validationErrors.some(e => e.includes('Email Address')) 
                      ? 'border-red-300 bg-red-50' 
                      : 'border-gray-300'
                  }`}
                  placeholder="your@email.com"
                  aria-describedby="email-error"
                />
              </div>

              <div>
                <label htmlFor="company" className="block font-heading font-semibold text-gray-700 mb-2">
                  Company Name
                </label>
                <input
                  id="company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent font-body focus:outline-none"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block font-heading font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent font-body focus:outline-none ${
                    validationErrors.some(e => e.includes('Phone Number')) 
                      ? 'border-red-300 bg-red-50' 
                      : 'border-gray-300'
                  }`}
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-heading font-semibold text-gray-700 mb-2">
                  Tell us about your business goals
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent font-body resize-none focus:outline-none"
                  placeholder="What are your main marketing challenges and growth goals?"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent-green hover:bg-green-600 disabled:bg-gray-400 text-white px-6 py-4 rounded-lg font-heading font-bold text-lg transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 disabled:transform-none disabled:hover:shadow-none flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-accent-yellow focus:ring-offset-2"
                aria-describedby="submit-help"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Calendar className="mr-2 h-5 w-5" />
                    Schedule Strategy Call
                  </>
                )}
              </button>

              <div className="text-center">
                <p id="submit-help" className="font-body text-sm text-gray-500">
                  Free consultation • No commitments • Results guaranteed
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}