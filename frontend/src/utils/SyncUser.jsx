// src/utils/SyncUser.jsx
import { useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';

const SyncUser = () => {
  const { userId, getToken } = useAuth();

  useEffect(() => {
    const syncUser = async () => {
      try {
        const token = await getToken({ template: 'default' });
        await fetch('http://localhost:5001/api/sync-user', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
      } catch (err) {
        console.error('❌ Error syncing user:', err);
      }
    };

    if (userId) syncUser();
  }, [userId, getToken]);

  return null; // no UI
};

export default SyncUser;
