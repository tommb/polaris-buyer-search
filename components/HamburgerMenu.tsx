'use client'

import { useState, useRef, useEffect } from "react"
import Link from "next/link"

// Google Material Icons
function IconSettings() {
  return (
    <span className="material-icons text-base">settings</span>
  );
}

function IconHelp() {
  return (
    <span className="material-icons text-base">help</span>
  );
}

function IconLogout() {
  return (
    <span className="material-icons text-base">logout</span>
  );
}

interface HamburgerMenuProps {
  currentPage?: string;
}

export default function HamburgerMenu({ currentPage }: HamburgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowLogoutConfirm(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    // Handle logout logic here
    console.log("Logging out...");
    setIsOpen(false);
    setShowLogoutConfirm(false);
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-6 h-6 text-gray-900 hover:text-gray-700 transition-colors cursor-pointer flex items-center justify-center"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-8 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
          {/* Mobile navigation items */}
          <div className="md:hidden">
            <div className="px-4 py-2 border-b border-gray-100">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">Navigation</div>
            </div>
            <Link
              href="/inbox"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-4 h-4 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-semibold">8</span>
              </div>
              Inbox
            </Link>
            <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              <div className="w-4 h-4"></div>
              Profile
            </button>
            <Link
              href="/performance"
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-4 h-4"></div>
              Performance
            </Link>
            <div className="border-t border-gray-100 my-2"></div>
          </div>

          {/* Settings */}
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <IconSettings />
            Settings
          </Link>

          {/* Help Centre */}
          <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            <IconHelp />
            Help centre
          </button>

          <div className="border-t border-gray-100 my-2"></div>

          {/* Log out */}
          <button
            onClick={handleLogoutClick}
            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
          >
            <IconLogout />
            Log out
          </button>
        </div>
      )}

      {/* Logout Confirmation Dialog */}
      {showLogoutConfirm && (
        <div className="absolute right-0 top-8 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50">
          <h3 className="text-sm font-medium text-gray-900 mb-2">Confirm logout</h3>
          <p className="text-sm text-gray-600 mb-4">Are you sure you want to log out of your account?</p>
          <div className="flex gap-2">
            <button
              onClick={handleLogoutCancel}
              className="flex-1 px-3 py-2 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleLogoutConfirm}
              className="flex-1 px-3 py-2 text-sm text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
} 