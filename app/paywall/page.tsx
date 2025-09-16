import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import HamburgerMenu from "@/components/HamburgerMenu";
import {
  AVAILABLE_PLANS,
  PLAN_COOKIE_NAME,
  PlanId,
  isValidPlanId,
} from "@/lib/plan";

interface PageProps {
  searchParams?: {
    returnTo?: string;
  };
}

function formatPriceMonthly(price: number) {
  if (price === 0) return "Free";
  return `$${price}/mo`;
}

export default async function PaywallPage({ searchParams }: PageProps) {
  const returnTo = (searchParams?.returnTo && searchParams.returnTo.startsWith("/"))
    ? searchParams.returnTo
    : "/inbox";

  async function selectPlan(formData: FormData) {
    "use server";
    const chosen = String(formData.get("planId") || "");
    const redirectTo = String(formData.get("returnTo") || "/inbox");

    if (!isValidPlanId(chosen)) {
      throw new Error("Invalid plan selection");
    }

    const store = cookies();
    store.set(PLAN_COOKIE_NAME, chosen as PlanId, {
      path: "/",
      httpOnly: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365, // 1 year
    });

    redirect(redirectTo.startsWith("/") ? redirectTo : "/inbox");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header (consistent with other pages) */}
      <header className="bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-4 md:px-10 py-3">
          {/* Bark logo inline SVG to avoid layout shifts */}
          <svg width="60" height="18" viewBox="0 0 60 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32.9048 5.39258C35.1227 5.39258 36.7597 6.20808 37.5444 7.86621C37.8381 8.47835 37.9653 9.15517 37.9653 10.0059V15.5312C37.9653 16.2948 37.9908 16.8787 38.0513 17.3779L38.0747 17.5684H35.1255L35.0952 17.4355C35.0519 17.2463 35.0137 16.772 34.9946 16.3281C34.1795 17.3092 32.9575 17.7695 31.6479 17.7695C29.2078 17.7693 27.4399 16.28 27.4399 14.1846V14.0576C27.44 12.7496 28.0896 11.7668 29.231 11.1289C30.1605 10.6096 31.3856 10.3458 32.5874 10.3457H34.064C34.7173 10.3456 35.0034 10.0647 35.0034 9.53906C35.0031 8.61741 34.1928 7.93856 32.8286 7.93848C31.5053 7.93865 30.5775 8.6455 30.3882 9.7168L30.3569 9.89258L27.6118 9.29004L27.6265 9.14062C27.7479 7.93858 28.8577 6.51561 30.4077 5.85254C31.1052 5.55179 31.987 5.39264 32.9048 5.39258ZM16.3677 6.99512C17.2437 6.01218 18.7845 5.40338 20.1274 5.40332C23.633 5.40332 26.1831 8.25829 26.1831 11.5547C26.1829 14.9576 23.5605 17.748 20.062 17.748C18.7708 17.748 17.1818 17.123 16.3013 16.1436V17.5674H13.3511V0.230469H16.3677V6.99512ZM45.686 5.53027C45.8494 5.53029 46.2023 5.5595 46.3794 5.59766L46.5161 5.62695V8.62207L46.3071 8.58105C46.2202 8.56424 46.068 8.54861 45.8833 8.53613C45.7591 8.52775 45.6104 8.52051 45.5874 8.52051C43.6698 8.52056 42.6363 9.58127 42.6362 11.501V17.5674H39.6196V5.63574H42.5815V7.02051C43.3331 6.06829 44.4785 5.53027 45.686 5.53027ZM51.2104 9.97559L55.6304 5.63672H59.7437L54.1606 11.0537L60.0005 17.5674H56.0161L51.2104 12.0967V17.5674H48.1948V0.230469H51.2104V9.97559ZM32.604 12.5078C31.4516 12.508 30.402 13.0727 30.4019 13.9395C30.4021 14.7706 31.1662 15.3369 32.2534 15.3369C33.9629 15.3367 35.0591 14.4062 35.0591 12.9395V12.5078H32.604ZM19.7339 8.08691C17.7374 8.08698 16.3239 9.58994 16.3237 11.5859C16.3237 13.557 17.7437 15.0644 19.7339 15.0645C21.7206 15.0645 23.145 13.5596 23.145 11.5859C23.1449 9.5899 21.7305 8.08691 19.7339 8.08691Z" fill="#171717"/>
            <path d="M11.0811 14.8681V17.5996L0.191406 15.1093L0.616211 14.5029L11.0811 14.8681ZM9.72852 11.3652L1.35645 13.0859V12.3857L9.2832 8.74898L9.72852 11.3652ZM11.0615 3.47554L0.478516 11.1943L0 10.541L11.0615 0.287066V3.47554Z" fill="#171717"/>
          </svg>
          <div className="flex items-center gap-2.5 h-9 px-0.5 py-1.5">
            <HamburgerMenu />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-10 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Choose a plan to reply</h1>
          <p className="text-gray-600 mt-1">Select a plan to unlock replies to client enquiries.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {AVAILABLE_PLANS.map((plan) => (
            <form
              key={plan.id}
              action={selectPlan}
              className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col"
            >
              <input type="hidden" name="planId" value={plan.id} />
              <input type="hidden" name="returnTo" value={returnTo} />
              <div className="mb-2">
                <h2 className="text-lg font-semibold text-gray-900">{plan.name}</h2>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatPriceMonthly(plan.pricePerMonth)}</p>
                <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-gray-700">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="submit"
                className="mt-5 inline-flex items-center justify-center h-10 rounded-md bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Choose {plan.name}
              </button>
            </form>
          ))}
        </div>

        <div className="mt-6 text-sm text-gray-500">
          <span>Need help choosing?</span>{" "}
          <Link href="/inbox" className="text-blue-600 hover:underline">Go back to Inbox</Link>
        </div>
      </main>
    </div>
  );
}


