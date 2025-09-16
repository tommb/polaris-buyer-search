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

function MastercardIcon() {
  return (
    <div className="w-8 h-5 bg-gradient-to-r from-red-500 to-yellow-500 rounded flex items-center justify-center relative">
      <div className="absolute left-1 w-3 h-3 bg-red-600 rounded-full opacity-80"></div>
      <div className="absolute right-1 w-3 h-3 bg-yellow-500 rounded-full opacity-80"></div>
    </div>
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

// Section Header Component
interface SectionHeaderProps {
  title: string;
}

function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-0 py-2 mb-0">
      <div className="flex-1 px-0 py-2">
        <div className="text-base leading-6 font-semibold text-gray-950">
          {title}
        </div>
      </div>
    </div>
  );
}

// Payment Method Item Component
interface PaymentMethodProps {
  cardType: string;
  cardNumber: string;
  expiryDate: string;
  cardholderName: string;
  isEditing?: boolean;
  onUpdate?: () => void;
  onRemove?: () => void;
  onSave?: () => void;
  onCancel?: () => void;
  cardDetails?: any;
  onCardDetailsChange?: (details: any) => void;
}

function PaymentMethodItem({ 
  cardType, 
  cardNumber, 
  expiryDate, 
  cardholderName,
  isEditing,
  onUpdate, 
  onRemove,
  onSave,
  onCancel,
  cardDetails,
  onCardDetailsChange
}: PaymentMethodProps) {
  
  if (isEditing) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-base font-medium text-gray-900 mb-4">Update payment method</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Card number</label>
            <input
              type="text"
              value={cardDetails?.cardNumber || ''}
              onChange={(e) => onCardDetailsChange?.({...cardDetails, cardNumber: e.target.value})}
              placeholder="1234 5678 9012 3456"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Expiry date</label>
              <input
                type="text"
                value={cardDetails?.expiryDate || ''}
                onChange={(e) => onCardDetailsChange?.({...cardDetails, expiryDate: e.target.value})}
                placeholder="MM/YY"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Security code</label>
              <input
                type="text"
                value={cardDetails?.securityCode || ''}
                onChange={(e) => onCardDetailsChange?.({...cardDetails, securityCode: e.target.value})}
                placeholder="123"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder name</label>
            <input
              type="text"
              value={cardDetails?.cardholderName || ''}
              onChange={(e) => onCardDetailsChange?.({...cardDetails, cardholderName: e.target.value})}
              placeholder="John Doe"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="flex justify-end gap-2 mt-6">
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
    );
  }
  
  return (
    <div className="bg-white border-b border-gray-200 px-0 py-2 min-h-[78px] flex items-start justify-between">
      <div className="flex-1 px-0 py-2 flex items-start gap-3">
        <MastercardIcon />
        <div>
          <div className="text-sm leading-5 font-medium text-gray-950 mb-1">
            {cardType} {cardNumber}
          </div>
          <div className="text-sm leading-5 font-normal text-gray-500">
            Expires {expiryDate}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end px-0 py-2 h-[60px]">
        <div className="text-sm font-medium text-gray-950 text-right">
          <button
            onClick={onUpdate}
            className="underline hover:text-gray-700 cursor-pointer transition-colors"
          >
            Update
          </button>
          <span className="font-light mx-1">|</span>
          <button
            onClick={onRemove}
            className="underline hover:text-gray-700 cursor-pointer transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

// Subscription Item Component
interface SubscriptionItemProps {
  productName: string;
  nextPayment: string;
  onEdit?: () => void;
  isEditing?: boolean;
  onSave?: (value: string) => void;
  onCancel?: () => void;
}

function SubscriptionItem({ productName, nextPayment, onEdit, isEditing, onSave, onCancel }: SubscriptionItemProps) {
  const [inputValue, setInputValue] = useState(productName);

  const handleSave = () => {
    onSave?.(inputValue);
  };

  if (isEditing) {
    return (
      <div className="bg-white border-b border-gray-200 px-0 py-2 min-h-[78px] flex items-start justify-between">
        <div className="flex-1 px-0 py-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="text-sm leading-5 font-medium text-gray-950 w-full border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-1"
            placeholder="Product name"
            autoFocus
          />
          <div className="text-sm leading-5 font-normal text-gray-500">
            {nextPayment}
          </div>
        </div>
        <div className="flex items-center gap-2 px-0 py-2 h-[60px]">
          <Button
            onClick={onCancel}
            className="h-8 px-3 py-1 bg-white border border-gray-200 text-gray-900 text-sm font-medium rounded hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="h-8 px-3 py-1 bg-gray-900 text-white text-sm font-medium rounded hover:bg-gray-800"
          >
            Save & update
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border-b border-gray-200 px-0 py-2 min-h-[78px] flex items-start justify-between">
      <div className="flex-1 px-0 py-2">
        <div className="text-sm leading-5 font-medium text-gray-950 mb-1">
          {productName}
        </div>
        <div className="text-sm leading-5 font-normal text-gray-500">
          {nextPayment}
        </div>
      </div>
      <div className="flex items-center justify-end px-0 py-2 h-[60px]">
        <button
          onClick={onEdit}
          className="text-sm font-medium text-gray-950 underline hover:text-gray-700 text-right"
        >
          Edit
        </button>
      </div>
    </div>
  );
}

// Payment History Item Component
interface PaymentHistoryItemProps {
  date: string;
  description: string;
  amount: string;
}

function PaymentHistoryItem({ date, description, amount }: PaymentHistoryItemProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-0 py-2 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="text-sm font-normal text-gray-400">
          {date}
        </div>
        <div className="text-sm font-normal text-gray-900">
          {description}
        </div>
      </div>
      <div className="text-sm font-medium text-gray-950">
        {amount}
      </div>
    </div>
  );
}

export default function Payments() {
  const [editingSubscription, setEditingSubscription] = useState(false);
  const [productName, setProductName] = useState("Product name");
  const [editingPaymentMethod, setEditingPaymentMethod] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "**** **** **** 1234",
    expiryDate: "12/26",
    cardholderName: "John Doe",
    securityCode: ""
  });

  // Payment history data
  const paymentHistory = [
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" },
    { date: "10 Jan 2026", description: "Description", amount: "£29.99" }
  ];

  const handleUpdatePaymentMethod = () => {
    setEditingPaymentMethod(true);
  };

  const handleSavePaymentMethod = () => {
    console.log("Saving payment method:", cardDetails);
    setEditingPaymentMethod(false);
  };

  const handleCancelPaymentMethod = () => {
    setEditingPaymentMethod(false);
  };

  const handleRemovePaymentMethod = () => {
    console.log("Remove payment method");
  };

  const handleEditSubscription = () => {
    setEditingSubscription(true);
  };

  const handleSaveSubscription = (newProductName: string) => {
    setProductName(newProductName);
    setEditingSubscription(false);
  };

  const handleCancelSubscription = () => {
    setEditingSubscription(false);
  };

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
              <div className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Performance</span>
              </div>
            </div>
            
            {/* Menu Icon */}
            <HamburgerMenu currentPage="payments" />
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
            <MenuItem label="Lead settings" href="/lead-settings" />
            <MenuItem label="Notifications" href="/notifications" />
            <MenuItem label="Payments" isActive />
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
                Payments
              </h1>
              <p className="text-sm text-gray-500 leading-5">
                Manage your payment methods and subscription
              </p>
            </div>

            {/* Separator */}
            <div className="flex flex-col gap-2.5">
              <Separator />
            </div>

            {/* Payment Methods Section */}
            <div className="mb-8">
              <SectionHeader title="Payment methods" />
              <PaymentMethodItem
                cardType="Mastercard"
                cardNumber="5555"
                expiryDate="10/2028"
                cardholderName="John Doe"
                isEditing={editingPaymentMethod}
                onUpdate={handleUpdatePaymentMethod}
                onRemove={handleRemovePaymentMethod}
                onSave={handleSavePaymentMethod}
                onCancel={handleCancelPaymentMethod}
                cardDetails={cardDetails}
                onCardDetailsChange={setCardDetails}
              />
            </div>

            {/* Subscription Section */}
            <div className="mb-8">
              <SectionHeader title="Subscription" />
              <SubscriptionItem
                productName={productName}
                nextPayment="Next payment: £29.99 will be taken 10 Jan 2026"
                onEdit={handleEditSubscription}
                isEditing={editingSubscription}
                onSave={handleSaveSubscription}
                onCancel={handleCancelSubscription}
              />
            </div>

            {/* Payment History Section */}
            <div className="mb-8">
              <SectionHeader title="Payments" />
              {paymentHistory.map((payment, index) => (
                <PaymentHistoryItem
                  key={index}
                  date={payment.date}
                  description={payment.description}
                  amount={payment.amount}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 