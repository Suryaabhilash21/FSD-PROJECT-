'use client';

import Link from 'next/link';
import { Calendar, PlusCircle, LayoutDashboard, Settings, MapPin } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

export default function Sidebar() {
  const { isAuthenticated, user } = useAuthStore();

  const isAdminOrOrganizer = user?.role === 'Super Admin' || user?.role === 'Department Admin' || user?.role === 'Event Organizer';

  return (
    <aside className="w-64 border-r border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 hidden md:block h-[calc(100vh-4rem)] p-4 flex-shrink-0 sticky top-16 overflow-y-auto">
      <nav className="space-y-4">
        <ul className="space-y-1">
          <li>
            <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800 font-medium">
              <Calendar size={18} /> Calendar
            </Link>
          </li>
          
          {isAuthenticated && (
            <li>
              <Link href="/my-events" className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800 font-medium">
                <MapPin size={18} /> My Registered Events
              </Link>
            </li>
          )}
          
          {isAdminOrOrganizer && (
            <>
              <div className="pt-4 pb-2">
                <span className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Management
                </span>
              </div>
              <li>
                <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800 font-medium">
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
              </li>
              <li>
                <Link href="/events/create" className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800 font-medium text-blue-600 hover:text-blue-700">
                  <PlusCircle size={18} /> Create Event
                </Link>
              </li>
            </>
          )}

          {user?.role === 'Super Admin' && (
            <li>
              <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800 font-medium">
                <Settings size={18} /> System Settings
              </Link>
            </li>
          )}
        </ul>

        {/* Filters Panel Placeholder */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
          <h3 className="px-3 text-sm font-semibold text-gray-900 dark:text-white mb-2">Filters</h3>
          <div className="space-y-2 px-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" defaultChecked />
              <span className="text-sm text-gray-700 dark:text-gray-300">Technical</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-green-600 focus:ring-green-500" defaultChecked />
              <span className="text-sm text-gray-700 dark:text-gray-300">Cultural</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-orange-600 focus:ring-orange-500" defaultChecked />
              <span className="text-sm text-gray-700 dark:text-gray-300">Sports</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-purple-600 focus:ring-purple-500" defaultChecked />
              <span className="text-sm text-gray-700 dark:text-gray-300">Workshops</span>
            </label>
          </div>
        </div>
      </nav>
    </aside>
  );
}
