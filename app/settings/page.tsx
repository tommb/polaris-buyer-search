'use client'

import { Badge } from "@/components/ui/badge"
import Link from "next/link"

// Icon Components
function IconSquareMenu() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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

// Settings Item Component
interface SettingsItemProps {
  title: string;
  description: string;
  href: string;
}

function SettingsItem({ title, description, href }: SettingsItemProps) {
  return (
    <Link href={href} className="block">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
        <div className="flex-1">
          <h3 className="text-base font-medium text-gray-900 mb-1">
            {title}
          </h3>
          <p className="text-sm text-gray-500">
            {description}
          </p>
        </div>
        <IconChevronRight />
      </div>
    </Link>
  );
}

export default function Settings() {
  const settingsItems = [
    {
      title: "Personal information",
      description: "Manage your personal information and contact details",
      href: "/"
    },
    {
      title: "Login & security",
      description: "Manage your password and security settings",
      href: "/login-security"
    },
    {
      title: "Lead settings",
      description: "Configure your services and work preferences",
      href: "/lead-settings"
    },
    {
      title: "Notifications",
      description: "Control how you receive updates and alerts",
      href: "/notifications"
    },
    {
      title: "Payments",
      description: "Manage your payment methods and subscription",
      href: "/payments"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-4 md:px-10 py-3">
          <BarkLogo />
          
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
            <button className="w-6 h-6 text-gray-900 hover:text-gray-700 transition-colors cursor-pointer">
              <IconSquareMenu />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="bg-white">
        <div className="px-4 md:px-10 pt-10 pb-16">
          {/* Page Header */}
          <div className="flex flex-col gap-1 mb-6">
            <h1 className="text-2xl font-normal text-gray-950 leading-8">
              Settings
            </h1>
            <p className="text-sm text-gray-500 leading-5">
              Manage your account and preferences
            </p>
          </div>

          {/* Settings List */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden max-w-[672px]">
            {settingsItems.map((item, index) => (
              <SettingsItem
                key={index}
                title={item.title}
                description={item.description}
                href={item.href}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 