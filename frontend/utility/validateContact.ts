import { useEffect, useState } from 'react';

export const validateContact = (contact: string, delay = 500) => {
  const [debouncedContact, setDebouncedContact] = useState('');
  const [formatted, setFormatted] = useState('');
  const [isValid, setIsValid] = useState(false);

  // debounce contact input
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedContact(contact), delay);
    return () => clearTimeout(handler);
  }, [contact, delay]);

  // validate only after debounce
  useEffect(() => {
    if (debouncedContact === '') {
      setFormatted('');
      setIsValid(false);
      return;
    }

    let cleaned = debouncedContact.replace(/\D/g, '');

    // auto format
    if (cleaned.startsWith('09')) {
      cleaned = '+63' + cleaned.substring(1);
    } else if (cleaned.startsWith('9')) {
      cleaned = '+63' + cleaned;
    } else if (cleaned.startsWith('63')) {
      cleaned = '+' + cleaned;
    }

    const valid = /^\+639\d{9}$/.test(cleaned);

    setFormatted(cleaned);
    setIsValid(valid);
  }, [debouncedContact]);

  return { formatted, isValid, debouncedContact };
};
