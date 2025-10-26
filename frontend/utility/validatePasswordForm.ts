import { useEffect, useState } from 'react';

export const validatePasswordForm = (password: string, confirmPassword: string, delay = 500) => {
  const [debouncedPassword, setDebouncedPassword] = useState('');
  const [debouncedConfirmPassword, setDebouncedConfirmPassword] = useState('');
  const [validation, setValidation] = useState({
    isOverallValid: false,
    isPasswordValid: false,
    passwordsMatch: false,
  });

  // debounce password
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedPassword(password), delay);
    return () => clearTimeout(handler);
  }, [password, delay]);

  // debounce confirm password
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedConfirmPassword(confirmPassword), delay);
    return () => clearTimeout(handler);
  }, [confirmPassword, delay]);

  // validate only after debounce
  useEffect(() => {
    // skip validate if both are empty
    if (debouncedPassword === '' && debouncedConfirmPassword === '') {
      setValidation({
        isOverallValid: false,
        isPasswordValid: false,
        passwordsMatch: false,
      });
      return;
    }

    const isPasswordValid = debouncedPassword.length >= 8;
    const passwordsMatch =
      debouncedConfirmPassword.length > 0 && debouncedPassword === debouncedConfirmPassword;

    setValidation({
      isPasswordValid,
      passwordsMatch,
      isOverallValid: isPasswordValid && passwordsMatch,
    });
  }, [debouncedPassword, debouncedConfirmPassword]);

  return { ...validation, debouncedPassword, debouncedConfirmPassword };
};
