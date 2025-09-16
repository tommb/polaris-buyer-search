'use client'

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import HamburgerMenu from "@/components/HamburgerMenu"

// Illustration assets from Figma (paywall popover)
const ILLUSTRATION_BUBBLE_1 = "http://localhost:3845/assets/42163f08af313b69ae3f476e50f3da4f32d435dc.svg";
const ILLUSTRATION_BUBBLE_2 = "http://localhost:3845/assets/bebfd56707c4e17bb9a82043189ff2fb9b2da9e6.svg";
const ILLUSTRATION_LOCK = "http://localhost:3845/assets/671d753358b6fa4c2179abc4f1646e8682567300.svg";

// Icon Components
function IconSquareMenu() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconSend() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 2L9 11M18 2L12 18L9 11M18 2L2 8L9 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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

// Avatar Component
interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

function Avatar({ name, size = "md" }: AvatarProps) {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base"
  };

  return (
    <div className={`${sizeClasses[size]} bg-blue-500 rounded-full flex items-center justify-center text-white font-medium`}>
      {initials}
    </div>
  );
}

// Conversation Item
interface ConversationItemProps {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  isActive: boolean;
  onClick: (id: string) => void;
}

function ConversationItem({ id, name, lastMessage, timestamp, unread, isActive, onClick }: ConversationItemProps) {
  return (
    <div 
      onClick={() => onClick(id)}
      className={`flex items-center gap-3 p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
        isActive ? 'bg-blue-50 border-blue-200' : ''
      }`}
    >
      <Avatar name={name} size="md" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className={`text-sm font-medium truncate ${unread ? 'text-gray-900' : 'text-gray-700'}`}>
            {name}
          </h3>
          <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
            {timestamp}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <p className={`text-sm truncate ${unread ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
            {lastMessage}
          </p>
          {unread && (
            <div className="w-2 h-2 bg-blue-500 rounded-full ml-2 flex-shrink-0"></div>
          )}
        </div>
      </div>
    </div>
  );
}

// Message Item
interface MessageItemProps {
  content: string;
  timestamp: string;
  isOwn: boolean;
}

function MessageItem({ content, timestamp, isOwn }: MessageItemProps) {
  return (
    <div className={`flex mb-4 ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
        isOwn 
          ? 'bg-blue-500 text-white' 
          : 'bg-gray-100 text-gray-900'
      }`}>
        <p className="text-sm">{content}</p>
        <p className={`text-xs mt-1 ${isOwn ? 'text-blue-100' : 'text-gray-500'}`}>
          {timestamp}
        </p>
      </div>
    </div>
  );
}

export default function Inbox() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>("1");
  const [newMessage, setNewMessage] = useState("");
  const pathname = usePathname();
  const [isBannerCollapsed, setIsBannerCollapsed] = useState(false);

  function getClientPlan(): string | null {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(/(?:^|; )plan=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : null;
  }

  function canReply(plan: string | null): boolean {
    // Require a paid plan (standard or pro)
    return plan === "standard" || plan === "pro";
  }

  const plan = getClientPlan();
  const canSend = canReply(plan);

  // Conversations list
  interface Conversation {
    id: string;
    name: string;
    lastMessage: string;
    timestamp: string;
    unread: boolean;
    category: string;
    location: string;
  }

  const conversations: Conversation[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      lastMessage: "Great! Looking forward to the session.",
      timestamp: "2m ago",
      unread: true,
      category: "Personal Training",
      location: "Sydney, NSW",
    },
    {
      id: "2",
      name: "Mike Chen",
      lastMessage: "What time works best for you?",
      timestamp: "1h ago",
      unread: false,
      category: "Boxing Training",
      location: "Melbourne, VIC",
    },
    {
      id: "3",
      name: "Emma Wilson",
      lastMessage: "Thank you for the quick response!",
      timestamp: "3h ago",
      unread: true,
      category: "Personal Training",
      location: "Brisbane, QLD",
    },
    {
      id: "4",
      name: "David Brown",
      lastMessage: "Can we reschedule for next week?",
      timestamp: "1d ago",
      unread: false,
      category: "Fitness Coaching",
      location: "Perth, WA",
    },
  ];

  // Chat data per conversation
  const messagesByConversation: Record<string, Array<{ id: string; content: string; timestamp: string; isOwn: boolean }>> = {
    "1": [
      { id: "1", content: "Hi Sarah! Thanks for reaching out — what are your goals?", timestamp: "10:05 AM", isOwn: true },
      { id: "2", content: "I'd like to build strength and improve posture.", timestamp: "10:07 AM", isOwn: false },
      { id: "3", content: "Great, I can help with that. Are mornings or evenings better?", timestamp: "10:10 AM", isOwn: true },
      { id: "4", content: "Evenings please.", timestamp: "10:12 AM", isOwn: false }
    ],
    "2": [
      { id: "1", content: "Hey Mike! Weekday evenings work for me.", timestamp: "9:01 AM", isOwn: true },
      { id: "2", content: "Perfect. Can you do Thursday 6pm?", timestamp: "9:05 AM", isOwn: false },
      { id: "3", content: "Yes, that works. I'll send a calendar invite.", timestamp: "9:06 AM", isOwn: true }
    ],
    "3": [
      { id: "1", content: "Hi Emma, thanks for the quick response!", timestamp: "Yesterday", isOwn: true },
      { id: "2", content: "No worries — when are you free for a call?", timestamp: "Yesterday", isOwn: false },
      { id: "3", content: "Tomorrow morning is good for me.", timestamp: "Yesterday", isOwn: true }
    ],
    "4": [
      { id: "1", content: "Hi David, we can reschedule — does next Wednesday suit?", timestamp: "Mon", isOwn: true },
      { id: "2", content: "Yes, Wednesday morning works.", timestamp: "Mon", isOwn: false },
      { id: "3", content: "Great — 9 AM confirmed.", timestamp: "Mon", isOwn: true }
    ],
  };

  const messages = selectedConversation ? (messagesByConversation[selectedConversation] || []) : [];

  const selectedConversationData = conversations.find((c: Conversation) => c.id === selectedConversation);

  const handleSendMessage = () => {
    const currentPlan = getClientPlan();
    if (!canReply(currentPlan)) {
      const returnTo = pathname || "/inbox";
      window.location.href = `/paywall?returnTo=${encodeURIComponent(returnTo)}`;
      return;
    }
    if (newMessage.trim()) {
      // In a real app, this would send the message
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-4 md:px-10 py-3">
          <Link href="/inbox" aria-label="Go to Inbox"><BarkLogo /></Link>
          
          <div className="flex items-center gap-2.5 h-9 px-0.5 py-1.5">
            <div className="flex items-center gap-1">
              {/* Inbox - Active State */}
              <div className="flex items-center justify-center gap-1 px-4 py-2 h-9 rounded-md bg-blue-50 border border-blue-200">
                <span className="text-sm font-medium text-blue-700">Inbox</span>
                <div className="bg-red-600 h-5 min-w-5 rounded-full flex items-center justify-center px-1">
                  <span className="text-xs font-semibold text-white">8</span>
                </div>
              </div>
              
              {/* Profile - hidden on mobile */}
              <Link href="/profile" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Profile</span>
              </Link>
              
              {/* Performance - hidden on mobile */}
              <Link href="/performance" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Performance</span>
              </Link>
            </div>
            
            {/* Hamburger Menu */}
            <HamburgerMenu />
          </div>
        </div>
      </header>

      {/* Main Chat Interface */}
      <div className="flex h-[calc(100vh-73px)] md:h-[calc(100vh-73px)]">
        {/* Conversations Sidebar (mobile list only when no chat is open) */}
        <div className={`${selectedConversation ? 'hidden' : 'block'} md:flex w-full md:w-80 bg-white md:border-r border-gray-200 flex-col`}>
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-900">Inbox</h1>
            <p className="text-sm text-gray-500 mt-1">Chat with your clients</p>
          </div>
          
          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation: Conversation) => (
              <ConversationItem
                key={conversation.id}
                id={conversation.id}
                name={conversation.name}
                lastMessage={conversation.lastMessage}
                timestamp={conversation.timestamp}
                unread={conversation.unread}
                isActive={selectedConversation === conversation.id}
                onClick={setSelectedConversation}
              />
            ))}
          </div>
          {/* Mobile paywall banner (visible on list and chat screens on mobile) */}
          {!canSend && (
            <div className="md:hidden border-t border-gray-200 p-4 bg-white">
              <p className="text-sm text-gray-700">Select a plan to reply to client enquiries.</p>
              <a
                href={`/paywall?returnTo=${encodeURIComponent("/inbox")}`}
                className="mt-2 inline-flex items-center justify-center h-10 rounded-md bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
              >
                Choose a plan
              </a>
            </div>
          )}
        </div>

        {/* Mobile chat view (shows when a conversation is selected) */}
        {selectedConversation && (
          <div className="flex md:hidden flex-1 flex-col">
            {/* Mobile chat header with back */}
            {selectedConversationData && (
              <div className="bg-white border-b border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <button
                    aria-label="Back to list"
                    onClick={() => setSelectedConversation(null)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded hover:bg-gray-100"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-900">
                      <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <Avatar name={selectedConversationData.name} size="sm" />
                  <div className="flex-1">
                    <h2 className="text-base font-semibold text-gray-900">{selectedConversationData.name}</h2>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>{selectedConversationData.category}</span>
                      <span>•</span>
                      <span>{selectedConversationData.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              {messages.map((message) => (
                <MessageItem
                  key={message.id}
                  content={message.content}
                  timestamp={message.timestamp}
                  isOwn={message.isOwn}
                />
              ))}
            </div>

            {/* Composer */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message..."
                  disabled={!canSend}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!canSend}
                  className="h-10 w-10 p-0 bg-blue-500 hover:bg-blue-600 rounded-lg disabled:opacity-60 disabled:hover:bg-blue-500"
                >
                  <IconSend />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Chat Area */}
        {selectedConversation ? (
          <div className="hidden md:flex flex-1 flex-col relative">
            {/* Chat Header */}
            {selectedConversationData && (
              <div className="bg-white border-b border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <Avatar name={selectedConversationData.name} size="md" />
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {selectedConversationData.name}
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>{selectedConversationData.category}</span>
                      <span>•</span>
                      <span>{selectedConversationData.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              {messages.map((message) => (
                <MessageItem
                  key={message.id}
                  content={message.content}
                  timestamp={message.timestamp}
                  isOwn={message.isOwn}
                />
              ))}
            </div>

            {/* Desktop shroud over chat when banner is expanded */}
            {!canSend && !isBannerCollapsed && (
              <div className="pointer-events-none absolute inset-0 bg-gray-900/30" />
            )}

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="relative">
                
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    disabled={!canSend}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!canSend}
                    className="h-10 w-10 p-0 bg-blue-500 hover:bg-blue-600 rounded-lg disabled:opacity-60 disabled:hover:bg-blue-500"
                  >
                    <IconSend />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center bg-gray-50">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-500">Choose a conversation from the sidebar to start chatting</p>
            </div>
          </div>
        )}
      </div>
      {/* Mobile fixed bottom banner - shown across list/chat on mobile */}
      {!canSend && (
        <div className="md:hidden fixed inset-x-0 bottom-0 border-t border-gray-200 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
          <div className="flex items-start gap-3">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-700 mt-0.5">
              <path d="M6 10V8a6 6 0 1112 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <div className="flex-1">
              <p className="text-sm text-gray-800">Upgrade to reply. Plans from <span className="font-medium text-gray-900">$19/mo</span>.</p>
              <div className="mt-2 flex gap-2">
                <a
                  href={`/paywall?returnTo=${encodeURIComponent(pathname || "/inbox")}`}
                  className="inline-flex items-center justify-center h-9 rounded-md bg-blue-600 px-3 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1.5">
                    <path d="M7 11V8a5 5 0 019 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="3" y="11" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                  </svg>
                  Upgrade
                </a>
                <a
                  href="/paywall"
                  className="inline-flex items-center justify-center h-9 rounded-md border border-gray-300 px-3 text-sm font-medium text-gray-900 hover:bg-gray-50"
                >
                  See plans
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop bottom sheet paywall popover */}
      {!canSend && (
        <div className="hidden md:block fixed inset-x-0 bottom-0 z-40 bg-white">
          <div className={`relative w-full ${isBannerCollapsed ? "px-6 py-3" : "px-6 md:px-12 py-12"} shadow-[0_-4px_6px_-2px_rgba(0,0,0,0.05),0_-10px_15px_-3px_rgba(0,0,0,0.1)] border-t border-gray-200`}>
            {/* Hide/Show chevron */}
            <button
              aria-label={isBannerCollapsed ? "Show details" : "Hide details"}
              aria-expanded={!isBannerCollapsed}
              onClick={() => setIsBannerCollapsed((v) => !v)}
              className="absolute right-6 top-6 inline-flex h-6 w-6 items-center justify-center rounded hover:bg-gray-100"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`text-gray-900 transition-transform ${isBannerCollapsed ? "rotate-180" : "rotate-0"}`}>
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {isBannerCollapsed ? (
              <div className="mx-auto max-w-[1280px] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700 ring-1 ring-blue-100">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 10V8a6 6 0 1112 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
                    </svg>
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-neutral-950">Unlock your Inbox</span>
                    <span className="text-xs text-neutral-500">Pick a plan to start replying.</span>
                  </div>
                </div>
                <a
                  href={`/paywall?returnTo=${encodeURIComponent(pathname || "/inbox")}`}
                  className="inline-flex items-center justify-center h-9 rounded px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 shadow-sm"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="-ml-0.5 mr-1.5">
                    <path d="M7 11V8a5 5 0 019 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="3" y="11" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                  </svg>
                  Compare plans
                </a>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center">
                {/* Illustration from Figma */}
                <div className="relative mb-5 h-16 w-20">
                  <img alt="bubble-1" src={ILLUSTRATION_BUBBLE_1} className="absolute left-0 top-0 h-[63px] w-[75px]" />
                  <img alt="bubble-2" src={ILLUSTRATION_BUBBLE_2} className="absolute left-0 top-0 h-[63px] w-[75px]" />
                  <span className="absolute left-[38px] top-[12px] inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950">
                    <img alt="lock" src={ILLUSTRATION_LOCK} className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-neutral-950">Unlock your Inbox</h3>
                <p className="mt-2 text-sm text-neutral-950">Pick a plan to start replying.</p>

                <div className="mt-5">
                  <a
                    href={`/paywall?returnTo=${encodeURIComponent(pathname || "/inbox")}`}
                    className="inline-flex items-center justify-center h-10 rounded px-8 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 shadow-sm"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="-ml-1 mr-2">
                      <path d="M7 11V8a5 5 0 019 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="3" y="11" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
                    </svg>
                    <span>Compare plans</span>
                  </a>
                </div>

                <p className="mt-4 text-xs text-neutral-500">
                  Plans start from $19/month.
                  <br />
                  No commitment, cancel anytime.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
} 