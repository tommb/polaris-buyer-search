'use client'

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"
import Link from "next/link"
import HamburgerMenu from "@/components/HamburgerMenu"

// Icon Components
function IconSquareMenu() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function BarkLogo() {
  return (
    <svg width="60" height="18" viewBox="0 0 60 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32.9048 5.39258C35.1227 5.39258 36.7597 6.20808 37.5444 7.86621C37.8381 8.47835 37.9653 9.15517 37.9653 10.0059V15.5312C37.9653 16.2948 37.9908 16.8787 38.0513 17.3779L38.0747 17.5684H35.1255L35.0952 17.4355C35.0519 17.2463 35.0137 16.772 34.9946 16.3281C34.1795 17.3092 32.9575 17.7695 31.6479 17.7695C29.2078 17.7693 27.4399 16.28 27.4399 14.1846V14.0576C27.44 12.7496 28.0896 11.7668 29.231 11.1289C30.1605 10.6096 31.3856 10.3458 32.5874 10.3457H34.064C34.7173 10.3456 35.0034 10.0647 35.0034 9.53906C35.0031 8.61741 34.1928 7.93856 32.8286 7.93848C31.5053 7.93865 30.5775 8.6455 30.3882 9.7168L30.3569 9.89258L27.6118 9.29004L27.6265 9.14062C27.7479 7.93858 28.8577 6.51561 30.4077 5.85254C31.1052 5.55179 31.987 5.39264 32.9048 5.39258ZM16.3677 6.99512C17.2437 6.01218 18.7845 5.40338 20.1274 5.40332C23.633 5.40332 26.1831 8.25829 26.1831 11.5547C26.1829 14.9576 23.5605 17.748 20.062 17.748C18.7708 17.748 17.1818 17.123 16.3013 16.1436V17.5674H13.3511V0.230469H16.3677V6.99512ZM45.686 5.53027C45.8494 5.53029 46.2023 5.5595 46.3794 5.59766L46.5161 5.62695V8.62207L46.3071 8.58105C46.2202 8.56424 46.068 8.54861 45.8833 8.53613C45.7591 8.52775 45.6104 8.52051 45.5874 8.52051C43.6698 8.52056 42.6363 9.58127 42.6362 11.501V17.5674H39.6196V5.63574H42.5815V7.02051C43.3331 6.06829 44.4785 5.53027 45.686 5.53027ZM51.2104 9.97559L55.6304 5.63672H59.7437L54.1606 11.0537L60.0005 17.5674H56.0161L51.2104 12.0967V17.5674H48.1948V0.230469H51.2104V9.97559ZM32.604 12.5078C31.4516 12.508 30.402 13.0727 30.4019 13.9395C30.4021 14.7706 31.1662 15.3369 32.2534 15.3369C33.9629 15.3367 35.0591 14.4062 35.0591 12.9395V12.5078H32.604ZM19.7339 8.08691C17.7374 8.08698 16.3239 9.58994 16.3237 11.5859C16.3237 13.557 17.7437 15.0644 19.7339 15.0645C21.7206 15.0645 23.145 13.5596 23.145 11.5859C23.1449 9.5899 21.7305 8.08691 19.7339 8.08691Z" fill="#171717"/>
      <path d="M11.0811 14.8681V17.5996L0.191406 15.1093L0.616211 14.5029L11.0811 14.8681ZM9.72852 11.3652L1.35645 13.0859V12.3857L9.2832 8.74898L9.72852 11.3652ZM11.0615 3.47554L0.478516 11.1943L0 10.541L11.0615 0.287066V3.47554Z" fill="#171717"/>
    </svg>
  );
}

// Settings Form Item Component
interface SettingsItemProps {
  label: string;
  value: string;
  onEdit?: () => void;
  isEditing?: boolean;
  onSave?: (newValue: string) => void;
  onCancel?: () => void;
}

function SettingsItem({ label, value, onEdit, isEditing = false, onSave, onCancel }: SettingsItemProps) {
  const [editValue, setEditValue] = useState(value);

  const handleSave = () => {
    onSave?.(editValue);
  };

  const handleCancel = () => {
    setEditValue(value); // Reset to original value
    onCancel?.();
  };

  if (isEditing) {
    return (
      <div className="flex flex-col gap-4 py-4 border-b border-gray-200">
        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-900 text-sm leading-5">
            {label}
          </label>
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            autoFocus
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Save & update
          </button>
          <button
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-200">
      <div className="flex flex-col gap-1">
        <div className="font-medium text-gray-900 text-sm leading-5">
          {label}
        </div>
        <div className="text-sm text-gray-500 leading-5">
          {value}
        </div>
      </div>
      <button 
        onClick={onEdit}
        className="text-sm font-medium text-gray-900 underline hover:text-gray-700"
      >
        Edit
      </button>
    </div>
  );
}

// Menu Item Component
interface MenuItemProps {
  label: string;
  isActive?: boolean;
  href?: string;
  onClick?: () => void;
}

function MenuItem({ label, isActive = false, href, onClick }: MenuItemProps) {
  const content = (
    <div className="relative">
      <button
        onClick={onClick}
        className={`w-full text-left px-4 py-2 text-sm font-medium leading-5 rounded-md relative cursor-pointer transition-colors ${
          isActive 
            ? 'text-gray-900 bg-gray-100' 
            : 'text-gray-900 hover:bg-gray-50'
        }`}
      >
        {label}
      </button>
    </div>
  );

  if (href) {
    return <Link href={href} className="cursor-pointer">{content}</Link>;
  }

  return content;
}

export default function SettingsPersonalInformation() {
  // State for managing which item is being edited
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [accountData, setAccountData] = useState({
    name: "Janet Delaney",
    email: "janetdelaney@gmail.com",
    phone: "07957 555 555",
    companyAddress: "90/130 Swanston St, Melbourne VIC 3000, Australia"
  });

  const handleEdit = (field: string) => {
    setEditingItem(field);
  };

  const handleSave = (field: string, newValue: string) => {
    setAccountData(prev => ({
      ...prev,
      [field]: newValue
    }));
    setEditingItem(null);
  };

  const handleCancel = () => {
    setEditingItem(null);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-4 md:px-10 py-3">
          <Link href="/inbox" aria-label="Go to Inbox"><BarkLogo /></Link>
          
          <div className="flex items-center gap-2.5 h-9 px-0.5 py-1.5">
            <div className="flex items-center gap-1">
              {/* Inbox */}
              <Link href="/inbox" className="flex items-center justify-center gap-1 px-4 py-2 h-9 rounded-md hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Inbox</span>
                <div className="bg-red-600 h-5 min-w-5 rounded-full flex items-center justify-center px-1">
                  <span className="text-xs font-semibold text-white">8</span>
                </div>
              </Link>
              
              {/* Profile - hidden on mobile */}
              <Link href="/profile" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Profile</span>
              </Link>
              
              {/* Performance - hidden on mobile */}
              <Link href="/performance" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Performance</span>
              </Link>
            </div>
            
            {/* Menu Icon */}
            <HamburgerMenu currentPage="personal-info" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="bg-white">
        <div className="flex px-4 md:px-10 pt-10 pb-16 gap-12">
          {/* Settings Menu Sidebar - Desktop Only */}
          <div className="hidden md:flex flex-col gap-1 w-[216px] h-[330px]">
            <MenuItem label="Personal information" isActive />
            <MenuItem label="Login & security" href="/login-security" />
            <MenuItem label="Lead settings" href="/lead-settings" />
            <MenuItem label="Notifications" href="/notifications" />
            <MenuItem label="Payments" href="/payments" />
          </div>

          {/* Form Content */}
          <div className="flex-1 max-w-[672px] flex flex-col gap-6">
            {/* Back Button - Mobile Only */}
            <div className="md:hidden">
              <Link href="/settings" className="flex items-center gap-2 px-0 py-2 text-sm font-medium text-gray-900 hover:text-gray-700 transition-colors cursor-pointer">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Back to Settings
              </Link>
            </div>
            {/* Page Header */}
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-normal text-gray-950 leading-8">
                Personal information
              </h1>
              <p className="text-sm text-gray-500 leading-5">
                Manage your personal information and contact details
              </p>
            </div>

            {/* Separator */}
            <div className="flex flex-col gap-2.5">
              <Separator />
            </div>

            {/* Account Details Section */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col w-[672px]">
                {/* Section Title */}
                <div className="bg-white flex py-2 border-b border-gray-200">
                  <div className="flex flex-col gap-1 py-2">
                    <h2 className="text-base font-semibold text-gray-950 leading-6">
                      Account details
                    </h2>
                  </div>
                </div>

                {/* Account Details Items */}
                <div className="bg-white">
                  <SettingsItem 
                    label="Name" 
                    value={accountData.name}
                    isEditing={editingItem === 'name'}
                    onEdit={() => handleEdit('name')}
                    onSave={(newValue) => handleSave('name', newValue)}
                    onCancel={handleCancel}
                  />
                  <SettingsItem 
                    label="Email" 
                    value={accountData.email}
                    isEditing={editingItem === 'email'}
                    onEdit={() => handleEdit('email')}
                    onSave={(newValue) => handleSave('email', newValue)}
                    onCancel={handleCancel}
                  />
                  <SettingsItem 
                    label="Phone number" 
                    value={accountData.phone}
                    isEditing={editingItem === 'phone'}
                    onEdit={() => handleEdit('phone')}
                    onSave={(newValue) => handleSave('phone', newValue)}
                    onCancel={handleCancel}
                  />
                </div>
              </div>

              {/* Company Details Section */}
              <div className="flex flex-col w-[672px]">
                {/* Section Title */}
                <div className="bg-white flex py-2 border-b border-gray-200">
                  <div className="flex flex-col gap-1 py-2">
                    <h2 className="text-base font-semibold text-gray-950 leading-6">
                      Company details
                    </h2>
                  </div>
                </div>

                {/* Company Details Items */}
                <div className="bg-white">
                  <SettingsItem 
                    label="Company address" 
                    value={accountData.companyAddress}
                    isEditing={editingItem === 'companyAddress'}
                    onEdit={() => handleEdit('companyAddress')}
                    onSave={(newValue) => handleSave('companyAddress', newValue)}
                    onCancel={handleCancel}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
