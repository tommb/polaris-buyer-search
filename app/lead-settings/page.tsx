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

// Toggle Switch Component
interface ToggleSwitchProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

function ToggleSwitch({ enabled, onChange }: ToggleSwitchProps) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative w-9 h-5 rounded-full transition-colors duration-200 ease-in-out ${
        enabled ? 'bg-gray-900' : 'bg-gray-200'
      }`}
    >
      <div
        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-lg transition-transform duration-200 ease-in-out ${
          enabled ? 'translate-x-4' : 'translate-x-0.5'
        }`}
      />
    </button>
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
        className={`w-full text-left px-4 py-2 text-sm font-medium leading-5 rounded-md relative ${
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
    return <Link href={href}>{content}</Link>;
  }

  return content;
}

// Service Item Component
interface ServiceItemProps {
  title: string;
  isCategory?: boolean;
  onEdit?: () => void;
  onAdd?: () => void;
}

function ServiceItem({ title, isCategory = false, onEdit, onAdd }: ServiceItemProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-0 py-2 flex items-center justify-between min-h-[60px]">
      <div className="flex-1 px-0 py-2">
        <div className={`text-base leading-6 ${isCategory ? 'font-semibold' : 'font-normal'} text-gray-950`}>
          {title}
        </div>
      </div>
      <div className="flex items-center justify-center">
        {isCategory && onAdd && (
          <Button
            onClick={onAdd}
            className="h-9 px-4 py-2 bg-blue-50 text-gray-900 text-sm font-medium rounded-md shadow-sm hover:bg-blue-100"
          >
            + Add
          </Button>
        )}
        {!isCategory && onEdit && (
          <button
            onClick={onEdit}
            className="text-sm font-medium text-gray-900 underline hover:text-gray-700"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}

// Location Item Component
interface LocationItemProps {
  title: string;
  description: string;
  onEdit?: () => void;
  showSwitch?: boolean;
  switchEnabled?: boolean;
  onSwitchChange?: (enabled: boolean) => void;
  isEditing?: boolean;
  onSave?: () => void;
  onCancel?: () => void;
}

function LocationItem({ title, description, onEdit, showSwitch, switchEnabled, onSwitchChange, isEditing, onSave, onCancel }: LocationItemProps) {
  const [searchValue, setSearchValue] = useState("");
  const [locations, setLocations] = useState(["Sydney NSW, Australia"]);

  const handleAddLocation = () => {
    if (searchValue.trim()) {
      setLocations([...locations, searchValue]);
      setSearchValue("");
    }
  };

  const handleRemoveLocation = (index: number) => {
    setLocations(locations.filter((_, i) => i !== index));
  };

  if (isEditing && title === "Locations served") {
    return (
      <div className="bg-white border-b border-gray-200 px-0 py-2 min-h-[200px]">
        <div className="flex-1 px-0 py-2">
          <div className="text-sm leading-5 font-medium text-gray-950 mb-1">
            {title}
          </div>
          <div className="text-sm leading-5 font-normal text-gray-500 mb-3">
            Add the areas where you provide services. Customers in these locations will be more likely to find you.
          </div>
          
          {/* Address Search Input */}
          <div className="relative mb-3">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 14L11.1 11.1" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Add city, neighbourhood or postcode"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              onKeyPress={(e) => e.key === 'Enter' && handleAddLocation()}
            />
          </div>

          {/* Location Pills */}
          <div className="flex flex-wrap gap-2 mb-4">
            {locations.map((location, index) => (
              <div key={index} className="flex items-center bg-gray-100 rounded-full px-3 py-1 text-sm">
                <span className="mr-2">{location}</span>
                <button
                  onClick={() => handleRemoveLocation(index)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Map Preview Placeholder */}
          <div className="bg-gray-100 rounded-lg h-32 mb-4 flex items-center justify-center">
            <div className="text-gray-500 text-sm">Map preview</div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <Button
              onClick={onCancel}
              className="h-8 px-3 py-1 bg-white border border-gray-200 text-gray-900 text-sm font-medium rounded hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              onClick={onSave}
              className="h-8 px-3 py-1 bg-gray-900 text-white text-sm font-medium rounded hover:bg-gray-800"
            >
              Save & update
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border-b border-gray-200 px-0 py-2 flex items-start justify-between min-h-[78px]">
      <div className="flex-1 px-0 py-2">
        <div className="text-sm leading-5 font-medium text-gray-950 mb-1">
          {title}
        </div>
        <div className="text-sm leading-5 font-normal text-gray-500">
          {description}
        </div>
      </div>
      <div className="flex items-center justify-end px-0 py-2 h-[60px]">
        {showSwitch && onSwitchChange ? (
          <ToggleSwitch enabled={switchEnabled || false} onChange={onSwitchChange} />
        ) : onEdit ? (
          <button
            onClick={onEdit}
            className="text-sm font-medium text-gray-950 underline hover:text-gray-700 text-right"
          >
            Edit
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default function LeadSettings() {
  const [onlineServices, setOnlineServices] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);

  const handlePersonalTrainingEdit = () => {
    // Navigate to Personal Training detail page
    window.location.href = '/lead-settings/personal-training';
  };

  const handleEditLocation = () => {
    setEditingLocation(true);
  };

  const handleSaveLocation = () => {
    setEditingLocation(false);
  };

  const handleCancelLocation = () => {
    setEditingLocation(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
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
              <div className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Profile</span>
              </div>
              
              {/* Performance - hidden on mobile */}
              <Link href="/performance" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Performance</span>
              </Link>
            </div>
            
            {/* Menu Icon */}
            <HamburgerMenu currentPage="lead-settings" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="bg-white">
        <div className="flex px-4 md:px-10 pt-10 pb-16 gap-12">
          {/* Settings Menu Sidebar - Desktop Only */}
          <div className="hidden md:flex flex-col gap-1 w-[216px] h-[330px]">
            <MenuItem label="Personal information" href="/" />
            <MenuItem label="Login & security" href="/login-security" />
            <MenuItem label="Lead settings" isActive />
            <MenuItem label="Notifications" href="/notifications" />
            <MenuItem label="Payments" href="/payments" />
          </div>

          {/* Main Content Area */}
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
                Lead settings
              </h1>
              <p className="text-sm text-gray-500 leading-5">
                Configure your services and work preferences
              </p>
            </div>

            {/* Separator */}
            <div className="flex flex-col gap-2.5">
              <Separator />
            </div>

            {/* Fitness Services Section */}
            <div className="mb-8">
              <ServiceItem
                title="Fitness Services"
                isCategory
                onAdd={() => {/* Handle add new service */}}
              />
              <ServiceItem
                title="Personal Training"
                onEdit={handlePersonalTrainingEdit}
              />
              <ServiceItem
                title="Boxing Training"
                onEdit={() => {/* Handle edit boxing training */}}
              />
            </div>

            {/* Where You Work Section */}
            <div className="mb-8">
              <div className="bg-white border-b border-gray-200 px-0 py-2 mb-0">
                <div className="flex-1 px-0 py-2">
                  <div className="text-base leading-6 font-semibold text-gray-950">
                    Where you work
                  </div>
                </div>
              </div>

              <LocationItem
                title="Locations served"
                description="Sydney NSW, Australia"
                onEdit={handleEditLocation}
                isEditing={editingLocation}
                onSave={handleSaveLocation}
                onCancel={handleCancelLocation}
              />
              
              <LocationItem
                title="At your location"
                description="Nope"
                onEdit={() => {/* Handle edit at your location */}}
              />
              
              <LocationItem
                title="Online services"
                description=""
                showSwitch
                switchEnabled={onlineServices}
                onSwitchChange={setOnlineServices}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 