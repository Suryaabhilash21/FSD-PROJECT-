'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import { LogOut, User, Bell } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/70 dark:bg-gray-950/70 backdrop-blur-md border-gray-200/50 dark:border-gray-800/50 glass-header">
      <div className="container flex h-20 items-center px-8 md:px-12 justify-between">
        <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-black text-xl">E</span>
          </div>
          <span className="font-black text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            College Event Calendar
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-1 bg-gray-100/50 dark:bg-gray-800/50 p-1 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
            <Link href="/" className="px-4 py-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Calendar</Link>
            <Link href="/events" className="px-4 py-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Events</Link>
          </div>

          <div className="h-6 w-px bg-gray-200 dark:bg-gray-800 mx-2" />

          <div className="flex items-center gap-4">
            <ThemeToggle />
            {isAuthenticated ? (
              <div className="flex items-center gap-6">
                <button title="Notifications" className="relative p-2.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all active:scale-90">
                  <Bell size={22} />
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-gray-950 rounded-full" />
                </button>
                
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-800">
                  <div className="flex flex-col items-end hidden sm:flex">
                    <span className="text-sm font-black text-gray-900 dark:text-white leading-none mb-1">
                      {user?.name}
                    </span>
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-500 uppercase tracking-widest">
                      {user?.role}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                    <User size={22} className="text-gray-400" />
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 px-4 py-2 rounded-xl transition-all active:scale-95"
                >
                  <LogOut size={18} />
                  <span className="hidden sm:block uppercase tracking-tight">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/login" className="text-sm font-black text-gray-600 hover:text-blue-600 dark:text-gray-400 transition-colors">
                  SIGN IN
                </Link>
                <Link
                  href="/register"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-black hover:shadow-lg hover:shadow-blue-500/25 transition-all active:scale-95"
                >
                  REGISTER
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
