import { useState, useCallback } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../utils/firebase';

/**
 * Custom hook for form submission to Firebase Firestore.
 * Handles validation, loading state, and success/error feedback.
 */
export const useFormSubmit = (collectionName = 'contact_submissions') => {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState(null);

  const validate = useCallback((formData) => {
    const errors = {};

    if (!formData.name?.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email?.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.message?.trim()) {
      errors.message = 'Message is required';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }, []);

  const submit = useCallback(
    async (formData) => {
      const { isValid, errors } = validate(formData);

      if (!isValid) {
        setError(errors);
        return { success: false, errors };
      }

      setStatus('loading');
      setError(null);

      try {
        await addDoc(collection(db, collectionName), {
          ...formData,
          createdAt: serverTimestamp(),
          status: 'new',
        });

        setStatus('success');
        return { success: true };
      } catch (err) {
        console.error('Form submission error:', err);
        setStatus('error');
        setError({ submit: 'Failed to send. Please try again.' });
        return { success: false, errors: { submit: err.message } };
      }
    },
    [collectionName, validate]
  );

  const reset = useCallback(() => {
    setStatus('idle');
    setError(null);
  }, []);

  return {
    submit,
    status,
    error,
    reset,
    isLoading: status === 'loading',
    isSuccess: status === 'success',
    isError: status === 'error',
  };
};

export default useFormSubmit;
