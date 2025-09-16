import Link from "next/link";
import HamburgerMenu from "@/components/HamburgerMenu";

function BarkLogo() {
  return (
    <svg width="60" height="18" viewBox="0 0 60 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32.9048 5.39258C35.1227 5.39258 36.7597 6.20808 37.5444 7.86621C37.8381 8.47835 37.9653 9.15517 37.9653 10.0059V15.5312C37.9653 16.2948 37.9908 16.8787 38.0513 17.3779L38.0747 17.5684H35.1255L35.0952 17.4355C35.0519 17.2463 35.0137 16.772 34.9946 16.3281C34.1795 17.3092 32.9575 17.7695 31.6479 17.7695C29.2078 17.7693 27.4399 16.28 27.4399 14.1846V14.0576C27.44 12.7496 28.0896 11.7668 29.231 11.1289C30.1605 10.6096 31.3856 10.3458 32.5874 10.3457H34.064C34.7173 10.3456 35.0034 10.0647 35.0034 9.53906C35.0031 8.61741 34.1928 7.93856 32.8286 7.93848C31.5053 7.93865 30.5775 8.6455 30.3882 9.7168L30.3569 9.89258L27.6118 9.29004L27.6265 9.14062C27.7479 7.93858 28.8577 6.51561 30.4077 5.85254C31.1052 5.55179 31.987 5.39264 32.9048 5.39258ZM16.3677 6.99512C17.2437 6.01218 18.7845 5.40338 20.1274 5.40332C23.633 5.40332 26.1831 8.25829 26.1831 11.5547C26.1829 14.9576 23.5605 17.748 20.062 17.748C18.7708 17.748 17.1818 17.123 16.3013 16.1436V17.5674H13.3511V0.230469H16.3677V6.99512ZM45.686 5.53027C45.8494 5.53029 46.2023 5.5595 46.3794 5.59766L46.5161 5.62695V8.62207L46.3071 8.58105C46.2202 8.56424 46.068 8.54861 45.8833 8.53613C45.7591 8.52775 45.6104 8.52051 45.5874 8.52051C43.6698 8.52056 42.6363 9.58127 42.6362 11.501V17.5674H39.6196V5.63574H42.5815V7.02051C43.3331 6.06829 44.4785 5.53027 45.686 5.53027ZM51.2104 9.97559L55.6304 5.63672H59.7437L54.1606 11.0537L60.0005 17.5674H56.0161L51.2104 12.0967V17.5674H48.1948V0.230469H51.2104V9.97559ZM32.604 12.5078C31.4516 12.508 30.402 13.0727 30.4019 13.9395C30.4021 14.7706 31.1662 15.3369 32.2534 15.3369C33.9629 15.3367 35.0591 14.4062 35.0591 12.9395V12.5078H32.604ZM19.7339 8.08691C17.7374 8.08698 16.3239 9.58994 16.3237 11.5859C16.3237 13.557 17.7437 15.0644 19.7339 15.0645C21.7206 15.0645 23.145 13.5596 23.145 11.5859C23.1449 9.5899 21.7305 8.08691 19.7339 8.08691Z" fill="#171717"/>
      <path d="M11.0811 14.8681V17.5996L0.191406 15.1093L0.616211 14.5029L11.0811 14.8681ZM9.72852 11.3652L1.35645 13.0859V12.3857L9.2832 8.74898L9.72852 11.3652ZM11.0615 3.47554L0.478516 11.1943L0 10.541L11.0615 0.287066V3.47554Z" fill="#171717"/>
    </svg>
  );
}

export default function PerformancePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top navigation */}
      <header className="bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-4 md:px-10 py-3">
          <BarkLogo />
          <div className="flex items-center gap-2.5 h-9 px-0.5 py-1.5">
            <div className="flex items-center gap-1">
              <Link href="/inbox" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Inbox</span>
              </Link>
              <Link href="/profile" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Profile</span>
              </Link>
              <div className="flex items-center justify-center gap-1 px-4 py-2 h-9 rounded-md bg-blue-50 border border-blue-200">
                <span className="text-sm font-medium text-blue-700">Performance</span>
              </div>
            </div>
            <HamburgerMenu />
          </div>
        </div>
      </header>

      {/* Page header */}
      <div className="px-4 md:px-10 py-6">
        <div className="flex flex-col gap-1 max-w-[1200px]">
          <h1 className="text-3xl leading-9 font-medium text-neutral-950">Performance</h1>
          <div className="h-px bg-gray-200 mt-6" />
        </div>
      </div>

      {/* Section 1: The size of your market */}
      <section className="px-4 md:px-10">
        <div className="max-w-[1200px] grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 items-start pb-4">
          {/* Left title */}
          <div className="text-sm md:pt-1">
            <p className="text-neutral-950 font-medium">The size of your market</p>
            <p className="text-neutral-400">Last 30 days</p>
          </div>
          {/* Right content */}
          <div className="rounded-xl border border-gray-200 p-4 md:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Searches */}
              <div>
                <p className="text-sm text-neutral-950 font-medium leading-none">Searches</p>
                <p className="mt-2 text-4xl leading-[48px] text-neutral-950 tracking-tight">24,580</p>
                <p className="text-sm text-neutral-400 mt-1">People looking for services like yours</p>
              </div>
              {/* Enquires */}
              <div>
                <p className="text-sm text-neutral-950 font-medium leading-none">Enquires</p>
                <p className="mt-2 text-4xl leading-[48px] text-neutral-950 tracking-tight">18,580</p>
                <p className="text-sm text-neutral-400 mt-1">Times clients contacted professionals</p>
              </div>
              {/* CTA */}
              <div className="flex flex-col justify-end gap-3 lg:pl-6">
                <p className="text-sm text-blue-900">Optimise where you are shown to the market</p>
                <Link href="/lead-settings" className="inline-flex h-8 items-center justify-center rounded bg-blue-600 px-3 text-xs font-medium text-white shadow-sm hover:bg-blue-700">
                  Edit lead settings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: How often you are being seen */}
      <section className="px-4 md:px-10 mt-2">
        <div className="max-w-[1200px] grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 items-start pb-4">
          {/* Left title */}
          <div className="text-sm md:pt-1">
            <p className="text-neutral-950 font-medium">How often you are being seen</p>
            <p className="text-neutral-400">Last 30 days</p>
          </div>
          {/* Right content */}
          <div className="rounded-xl border border-gray-200 p-4 md:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Impressions */}
              <div>
                <p className="text-sm text-neutral-950 font-medium leading-none">Impressions</p>
                <p className="mt-2 text-4xl leading-[48px] text-neutral-950 tracking-tight">45</p>
                <p className="text-sm text-neutral-400 mt-1">Times you were shown to clients</p>
              </div>
              {/* Bars */}
              <div>
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-neutral-950">
                    <span className="font-medium">Top 5 - <span className="font-normal">99% of the time</span></span>
                    <span>8,332</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-neutral-100">
                    <div className="h-1.5 rounded-full bg-teal-600" style={{ width: '99%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-950">
                    <span className="font-medium">Top 3 - <span className="font-normal">21% of the time</span></span>
                    <span>2,190</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-neutral-100">
                    <div className="h-1.5 rounded-full bg-teal-600" style={{ width: '21%' }} />
                  </div>
                </div>
              </div>
              {/* CTA */}
              <div className="flex flex-col justify-end gap-3 lg:pl-6">
                <p className="text-sm text-blue-900">Upgrade to Pro or improve your profile to boost your ranking</p>
                <Link href="/payments" className="inline-flex h-8 items-center justify-center rounded bg-blue-600 px-3 text-xs font-medium text-white shadow-sm hover:bg-blue-700">
                  See the plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Your profile effectiveness */}
      <section className="px-4 md:px-10 mt-2 mb-12">
        <div className="max-w-[1200px] grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 items-start pb-4">
          {/* Left title */}
          <div className="text-sm md:pt-1">
            <p className="text-neutral-950 font-medium">Your profile effectiveness</p>
            <p className="text-neutral-400">Last 7 days</p>
          </div>
          {/* Right content */}
          <div className="rounded-xl border border-gray-200 p-4 md:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Conversion */}
              <div>
                <p className="text-sm text-neutral-950 font-medium leading-none">Impressions to enquires conversion</p>
                <p className="mt-2 text-4xl leading-[48px] text-neutral-950 tracking-tight">4%</p>
                <p className="text-sm text-neutral-400 mt-1">Conversion from impression to enquiry</p>
                <div className="mt-3 inline-flex items-center gap-2 rounded bg-blue-50 px-2 py-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-600">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="text-xs">
                    <p className="text-blue-600 font-medium">Industry average 1.2%</p>
                    <p className="text-neutral-900">You’re doing better than average</p>
                  </div>
                </div>
              </div>
              {/* Profile completeness */}
              <div>
                <p className="text-sm text-neutral-950 font-medium leading-none">Profile completeness</p>
                <p className="mt-2 text-4xl leading-[48px] text-neutral-950 tracking-tight">75%</p>
                <p className="text-sm text-neutral-400 mt-1">The amount of sections on your profile you have completed.</p>
              </div>
              {/* CTA */}
              <div className="flex flex-col justify-end gap-3 lg:pl-6">
                <p className="text-sm text-blue-900">Add pricing and reviews to get shown more, and win more clients</p>
                <Link href="/profile" className="inline-flex h-8 items-center justify-center rounded bg-blue-600 px-3 text-xs font-medium text-white shadow-sm hover:bg-blue-700">
                  Edit your profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


