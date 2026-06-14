import { useEffect, useState } from 'react';

export const useNetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // This can be wired to @react-native-community/netinfo in the future.
    // For now, it returns true by default.
    setIsOnline(true);
  }, []);

  return { isOnline };
};
