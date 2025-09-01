import { useState } from 'react';

export interface User {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
}

export const useHeaderLogic = () => {
  const [notificationCount] = useState(0);
  
  // In a production app, this would come from authentication context or API
  const currentUser: User = {
    id: '1',
    name: 'Xavier B.',
    initials: 'XB',
    avatar: undefined, // Could be a real avatar URL from user profile
  };

  const getAvatarUrl = (user: User): string => {
    if (user.avatar) {
      return user.avatar;
    }
    // Generate a consistent placeholder based on initials
    return `https://placehold.co/32x32/9333ea/ffffff?text=${encodeURIComponent(user.initials)}`;
  };

  const hasNotifications = notificationCount > 0;

  return {
    currentUser,
    notificationCount,
    hasNotifications,
    getAvatarUrl,
  };
};