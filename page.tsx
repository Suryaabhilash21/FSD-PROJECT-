'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading, error } = useAuthStore();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Student' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(formData);
      router.push('/');
    } catch (err) {
      // Error is handled in store
    }
  };

  return (
    <div className="flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950 h-full">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">Register for EngCalendar</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-gray-900 py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-200 dark:border-gray-800">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="text-red-500 text-sm bg-red-50 p-3 rounded">{error}</div>}
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
              <div className="mt-1">
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border rounded-md shadow-sm dark:bg-gray-800 dark:border-gray-700 sm:text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email address</label>
              <div className="mt-1">
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border rounded-md shadow-sm dark:bg-gray-800 dark:border-gray-700 sm:text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Role</label>
              <div className="mt-1">
                <select name="role" value={formData.role} onChange={handleChange} className="block w-full px-3 py-2 border rounded-md shadow-sm dark:bg-gray-800 dark:border-gray-700 sm:text-sm">
                  <option value="Student">Student</option>
                  <option value="Event Organizer">Event Organizer</option>
                  <option value="Department Admin">Department Admin</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
              <div className="mt-1">
                <input required type="password" name="password" value={formData.password} onChange={handleChange} className="appearance-none block w-full px-3 py-2 border rounded-md shadow-sm dark:bg-gray-800 dark:border-gray-700 sm:text-sm" />
              </div>
            </div>

            <div>
              <button disabled={isLoading} type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
                {isLoading ? 'Registering...' : 'Register'}
              </button>
            </div>
          </form>
          
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">Already have an account? </span>
            <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
