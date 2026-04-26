import { useState, useEffect } from 'react';

export function useSearchToggle() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleToggle = () => {
      setIsVisible(prev => !prev);
    };

    window.addEventListener('toggle-search', handleToggle);
    return () => {
      window.removeEventListener('toggle-search', handleToggle);
    };
  }, []);

  return { isVisible, setIsVisible };
}
