import { useEffect, useState } from 'react';

export const useRefreshOnFocus = (callback) => {
  useEffect(() => {
    const handleFocus = () => {
      callback();
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        callback();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [callback]);
};

export const useDeviceDetection = () => {
  const isMobile = () => {
    return window.innerWidth <= 768;
  };

  const isTouch = () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  };

  return {
    isMobile: isMobile(),
    isTouch: isTouch(),
    isDesktop: !isMobile() && !isTouch()
  };
};

export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};