'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';

export default function Initializer() {
  const { fetchProfile } = useAuthStore();

  useEffect(() => {
    // Attempt to fetch profile on initial load to restore session
    fetchProfile();
  }, [fetchProfile]);

  return null;
}
