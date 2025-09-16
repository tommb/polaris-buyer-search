
'use client'

import Link from 'next/link'
import HamburgerMenu from '@/components/HamburgerMenu'
import { useState } from 'react'

function BarkLogo() {
  return (
    <svg width="60" height="18" viewBox="0 0 60 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32.9048 5.39258C35.1227 5.39258 36.7597 6.20808 37.5444 7.86621C37.8381 8.47835 37.9653 9.15517 37.9653 10.0059V15.5312C37.9653 16.2948 37.9908 16.8787 38.0513 17.3779L38.0747 17.5684H35.1255L35.0952 17.4355C35.0519 17.2463 35.0137 16.772 34.9946 16.3281C34.1795 17.3092 32.9575 17.7695 31.6479 17.7695C29.2078 17.7693 27.4399 16.28 27.4399 14.1846V14.0576C27.44 12.7496 28.0896 11.7668 29.231 11.1289C30.1605 10.6096 31.3856 10.3458 32.5874 10.3457H34.064C34.7173 10.3456 35.0034 10.0647 35.0034 9.53906C35.0031 8.61741 34.1928 7.93856 32.8286 7.93848C31.5053 7.93865 30.5775 8.6455 30.3882 9.7168L30.3569 9.89258L27.6118 9.29004L27.6265 9.14062C27.7479 7.93858 28.8577 6.51561 30.4077 5.85254C31.1052 5.55179 31.987 5.39264 32.9048 5.39258ZM16.3677 6.99512C17.2437 6.01218 18.7845 5.40338 20.1274 5.40332C23.633 5.40332 26.1831 8.25829 26.1831 11.5547C26.1829 14.9576 23.5605 17.748 20.062 17.748C18.7708 17.748 17.1818 17.123 16.3013 16.1436V17.5674H13.3511V0.230469H16.3677V6.99512ZM45.686 5.53027C45.8494 5.53029 46.2023 5.5595 46.3794 5.59766L46.5161 5.62695V8.62207L46.3071 8.58105C46.2202 8.56424 46.068 8.54861 45.8833 8.53613C45.7591 8.52775 45.6104 8.52051 45.5874 8.52051C43.6698 8.52056 42.6363 9.58127 42.6362 11.501V17.5674H39.6196V5.63574H42.5815V7.02051C43.3331 6.06829 44.4785 5.53027 45.686 5.53027ZM51.2104 9.97559L55.6304 5.63672H59.7437L54.1606 11.0537L60.0005 17.5674H56.0161L51.2104 12.0967V17.5674H48.1948V0.230469H51.2104V9.97559ZM32.604 12.5078C31.4516 12.508 30.402 13.0727 30.4019 13.9395C30.4021 14.7706 31.1662 15.3369 32.2534 15.3369C33.9629 15.3367 35.0591 14.4062 35.0591 12.9395V12.5078H32.604ZM19.7339 8.08691C17.7374 8.08698 16.3239 9.58994 16.3237 11.5859C16.3237 13.557 17.7437 15.0644 19.7339 15.0645C21.7206 15.0645 23.145 13.5596 23.145 11.5859C23.1449 9.5899 21.7305 8.08691 19.7339 8.08691Z" fill="#171717"/>
      <path d="M11.0811 14.8681V17.5996L0.191406 15.1093L0.616211 14.5029L11.0811 14.8681ZM9.72852 11.3652L1.35645 13.0859V12.3857L9.2832 8.74898L9.72852 11.3652ZM11.0615 3.47554L0.478516 11.1943L0 10.541L11.0615 0.287066V3.47554Z" fill="#171717"/>
    </svg>
  );
}

const anchors: Array<{ id: string; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'key-offerings', label: 'Key offerings' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'services-pricing', label: 'Services & pricing' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'photos-videos', label: 'Photos & videos' },
  { id: 'location', label: 'Location' },
  { id: 'qa', label: 'Q&A' },
];

export default function ProfilePage() {
  const [isEditingBusiness, setIsEditingBusiness] = useState(false)
  const [isEditingContact, setIsEditingContact] = useState(false)

  const [businessName, setBusinessName] = useState('Ollie Fitness')
  const [introduction, setIntroduction] = useState(
    "Hi I'm Ollie and I am a Personal Trainer and Pilates Instructor with a background in health as a pharmacist."
  )
  const [employees, setEmployees] = useState('2-10 employees')
  const [yearFounded, setYearFounded] = useState('2014')
  const [website, setWebsite] = useState('www.bunesswebsite. com')

  const [email, setEmail] = useState('ollie.fitness@mail.com')
  const [phone, setPhone] = useState('+61 2 1234-5678')

  function resetBusiness() {
    setIsEditingBusiness(false)
  }

  function resetContact() {
    setIsEditingContact(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Top navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-4 md:px-10 py-3">
          <Link href="/inbox" aria-label="Go to Inbox"><BarkLogo /></Link>
          <div className="flex items-center gap-2.5 h-9 px-0.5 py-1.5">
            <div className="flex items-center gap-1">
              <Link href="/inbox" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Inbox</span>
              </Link>
              <div className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-md bg-blue-50 border border-blue-200">
                <span className="text-sm font-medium text-blue-700">Profile</span>
              </div>
              <Link href="/performance" className="hidden md:flex items-center justify-center px-4 py-2 h-9 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <span className="text-sm font-medium text-gray-900">Performance</span>
              </Link>
            </div>
            <HamburgerMenu />
          </div>
        </div>
      </header>

      {/* Page title */}
      <div className="px-4 md:px-10">
        <div className="sticky top-[73px] z-40 bg-white py-6 max-w-[1200px]">
          <h1 className="text-3xl leading-9 font-medium text-neutral-950">Profile</h1>
          <div className="mt-6 h-px bg-gray-200" />
        </div>
      </div>

      {/* Content */}
      <main className="px-4 md:px-10 pb-16">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[276px_1fr_322px] gap-6">
          {/* Left anchor nav */}
          <aside className="hidden md:block">
            <div className="sticky top-20 rounded-lg border border-gray-200 shadow-xs">
              <div className="p-4 flex flex-col gap-2">
                {anchors.map((a) => (
                  <a key={a.id} href={`#${a.id}`} className="text-sm text-neutral-950 hover:text-blue-700 flex items-center gap-2">
                    <span className="inline-block h-5 w-5 rounded bg-teal-600/10 ring-1 ring-teal-100" />
                    {a.label}
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* Middle content */}
          <section className="flex flex-col gap-12 max-w-[672px]">
            {/* About */}
            <section id="about" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-neutral-950">About</h2>
              <p className="text-sm text-neutral-500 mt-1">Tell us what makes your business special. The more you share, the easier it is for clients to connect and hire with confidence.</p>
              <div className="mt-4 flex gap-3">
                <div className="h-[100px] w-[140px] rounded bg-gray-100" />
                <div className="flex-1 grid gap-3">
                  {/* Business information card */}
                  <div className="group rounded-md border border-gray-200 p-3 transition-colors hover:bg-blue-50 hover:border-blue-200">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-medium text-neutral-950">Business information</h3>
                        <p className="text-sm text-neutral-500">Keep your business details up to date so clients can find and trust you easily</p>
                      </div>
                      {!isEditingBusiness && (
                        <button
                          className="invisible group-hover:visible text-sm font-medium text-neutral-950 underline hover:text-neutral-700"
                          onClick={() => setIsEditingBusiness(true)}
                        >
                          Edit
                        </button>
                      )}
                    </div>

                    {!isEditingBusiness ? (
                      <div className="mt-3 grid gap-2 text-sm text-neutral-950">
                        <div className="font-medium">Business name</div>
                        <div>{businessName}</div>
                        <div className="font-medium mt-2">Your introduction</div>
                        <div className="text-neutral-950/90">{introduction}</div>
                        <div className="font-medium mt-2">Number of employees</div>
                        <div>{employees}</div>
                        <div className="font-medium mt-2">Year founded</div>
                        <div>{yearFounded}</div>
                        <div className="font-medium mt-2">Website</div>
                        <div>{website}</div>
                      </div>
                    ) : (
                      <form
                        className="mt-3 grid gap-3"
                        onSubmit={(e) => {
                          e.preventDefault();
                          setIsEditingBusiness(false);
                        }}
                      >
                        <label className="grid gap-1 text-sm">
                          <span className="font-medium text-neutral-950">Business name</span>
                          <input
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            className="h-9 rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </label>
                        <label className="grid gap-1 text-sm">
                          <span className="font-medium text-neutral-950">Your introduction</span>
                          <textarea
                            value={introduction}
                            onChange={(e) => setIntroduction(e.target.value)}
                            rows={4}
                            className="rounded-md border border-gray-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <label className="grid gap-1 text-sm">
                            <span className="font-medium text-neutral-950">Employees</span>
                            <input
                              value={employees}
                              onChange={(e) => setEmployees(e.target.value)}
                              className="h-9 rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </label>
                          <label className="grid gap-1 text-sm">
                            <span className="font-medium text-neutral-950">Year founded</span>
                            <input
                              value={yearFounded}
                              onChange={(e) => setYearFounded(e.target.value)}
                              className="h-9 rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </label>
                        </div>
                        <label className="grid gap-1 text-sm">
                          <span className="font-medium text-neutral-950">Website</span>
                          <input
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            className="h-9 rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </label>
                        <div className="mt-1 flex gap-2">
                          <button type="submit" className="px-4 h-9 rounded-md bg-neutral-900 text-white text-sm hover:bg-neutral-800">Save & update</button>
                          <button type="button" onClick={resetBusiness} className="px-4 h-9 rounded-md border border-gray-300 text-sm hover:bg-gray-50">Cancel</button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Contact information card */}
                  <div className="group rounded-md border border-gray-200 p-3 transition-colors hover:bg-blue-50 hover:border-blue-200">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-medium text-neutral-950">Contact information</h3>
                        <p className="text-sm text-neutral-500">We'll use this information to connect you with potential clients</p>
                      </div>
                      {!isEditingContact && (
                        <button
                          className="invisible group-hover:visible text-sm font-medium text-neutral-950 underline hover:text-neutral-700"
                          onClick={() => setIsEditingContact(true)}
                        >
                          Edit
                        </button>
                      )}
                    </div>

                    {!isEditingContact ? (
                      <div className="mt-3 grid gap-2 text-sm text-neutral-950">
                        <div className="font-medium">Business email</div>
                        <div>{email}</div>
                        <div className="font-medium mt-2">Business phone</div>
                        <div>{phone}</div>
                      </div>
                    ) : (
                      <form
                        className="mt-3 grid gap-3"
                        onSubmit={(e) => {
                          e.preventDefault();
                          setIsEditingContact(false);
                        }}
                      >
                        <label className="grid gap-1 text-sm">
                          <span className="font-medium text-neutral-950">Business email</span>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="h-9 rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </label>
                        <label className="grid gap-1 text-sm">
                          <span className="font-medium text-neutral-950">Business phone</span>
                          <input
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="h-9 rounded-md border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </label>
                        <div className="mt-1 flex gap-2">
                          <button type="submit" className="px-4 h-9 rounded-md bg-neutral-900 text-white text-sm hover:bg-neutral-800">Save & update</button>
                          <button type="button" onClick={resetContact} className="px-4 h-9 rounded-md border border-gray-300 text-sm hover:bg-gray-50">Cancel</button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-6 h-px bg-gray-200" />
            </section>

            {/* Key offerings */}
            <section id="key-offerings" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-neutral-950">Key offerings</h2>
              <p className="text-sm text-neutral-500 mt-1">These are your key offerings. To update services you offer, head to <span className="underline">Lead Settings</span>.</p>
              <div className="mt-3 grid gap-4">
                <div className="rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50 hover:border-gray-300">
                  <h3 className="text-base font-semibold text-neutral-950">Personal training</h3>
                  <ul className="list-disc ms-5 text-sm text-neutral-950 mt-2">
                    <li>Weight loss</li>
                    <li>Toning & body-sculpting</li>
                    <li>Muscle strength training</li>
                    <li>Cardio & endurance training</li>
                    <li>Injury rehabilitation</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50 hover:border-gray-300">
                  <h3 className="text-base font-semibold text-neutral-950">Nutrition and diet consulting</h3>
                  <ul className="list-disc ms-5 text-sm text-neutral-950 mt-2">
                    <li>Weight management</li>
                    <li>Health improvement</li>
                    <li>Medical condition management</li>
                    <li>Sports & performance nutrition</li>
                    <li>Eating disorder support</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 h-px bg-gray-200" />
            </section>

            {/* Credentials */}
            <section id="credentials" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-neutral-950">Credentials</h2>
              <p className="text-sm text-neutral-500 mt-1">This is description line</p>
              <div className="mt-3 grid gap-4">
                <div className="rounded-xl border border-gray-200 p-4 transition-colors hover:bg-gray-50 hover:border-gray-300">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-neutral-950">Get Bark verification</h3>
                    <button className="h-8 px-3 rounded bg-blue-50 text-blue-600 text-xs font-medium">Get verification</button>
                  </div>
                  <p className="text-sm text-neutral-950 mt-2">Copy TBD: what it entails & why it’s important</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4 transition-colors hover:bg-gray-50 hover:border-gray-300">
                  <h3 className="text-base font-semibold text-neutral-950">Diploma of Remedial Massage</h3>
                  <div className="mt-2 grid gap-2 text-sm text-neutral-950">
                    <div>
                      <div className="text-neutral-950 font-medium">Issuer</div>
                      <div>Australian Institute of Fitness</div>
                    </div>
                    <div>
                      <div className="text-neutral-950 font-medium">ID</div>
                      <div>435673845</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-neutral-950 font-medium">Issue date</div>
                        <div>May 2020</div>
                      </div>
                      <div>
                        <div className="text-neutral-950 font-medium">Expiry date</div>
                        <div>May 2045</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-neutral-950 font-medium">Description</div>
                      <div>Trains in advanced musculoskeletal therapy and soft tissue techniques for injury prevention and recovery.</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 h-px bg-gray-200" />
            </section>

            {/* Services & pricing */}
            <section id="services-pricing" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-neutral-950">Services & Pricing</h2>
              <p className="text-sm text-neutral-500 mt-1">Copy TBD: why services & pricing info is important</p>
              <div className="mt-3 grid gap-4">
                <div className="rounded-xl border border-gray-200 p-4 transition-colors hover:bg-gray-50 hover:border-gray-300">
                  <h3 className="text-base font-semibold text-neutral-950">Group Training (2-4 people)</h3>
                  <div className="mt-2 text-sm text-neutral-950">
                    <div className="font-medium">This offer relates to:</div>
                    <ul className="list-disc ms-5 mt-1">
                      <li>Category title</li>
                    </ul>
                  </div>
                  <div className="mt-3 grid gap-2 text-sm text-neutral-950">
                    <div>
                      <div className="font-medium">Description</div>
                      <div>I specialise in supporting teenagers and adults who are negatively affected by stress, overwhelm and anxiety. Coaching for those who are seeking clear and calm thinking, motivation, and a plan, to live an easier, more rewarding life.</div>
                    </div>
                    <div>
                      <div className="font-medium">Price</div>
                      <div>$30/session</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-gray-200 p-4 transition-colors hover:bg-gray-50 hover:border-gray-300">
                  <h3 className="text-base font-semibold text-neutral-950">Online Coaching</h3>
                  <p className="text-xs text-neutral-500">services where this offer will be visible (copy TBD)</p>
                  <div className="mt-3 grid gap-2 text-sm text-neutral-950">
                    <div>
                      <div className="font-medium">Description</div>
                      <div>Stay on track with a structured workout program designed for your needs.</div>
                    </div>
                    <div>
                      <div className="font-medium">Price</div>
                      <div>from $40/hour</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 h-px bg-gray-200" />
            </section>

            {/* Reviews */}
            <section id="reviews" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-neutral-950">Reviews</h2>
              <p className="text-sm text-neutral-500 mt-1">This is description line</p>
              <div className="mt-3 grid gap-3">
                <div className="rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50 hover:border-gray-300">
                  <div className="flex items-center gap-2">
                    <div className="text-yellow-500">★★★★★</div>
                    <div className="text-base font-medium text-neutral-950">4.5/5</div>
                    <div className="text-sm text-neutral-500">based on 256 reviews</div>
                  </div>
                </div>
                <div className="rounded-lg border border-gray-200 p-4 transition-colors hover:bg-gray-50 hover:border-gray-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-neutral-950">Alice K.</div>
                      <div className="text-yellow-500 text-xs">★★★★★</div>
                    </div>
                    <div className="text-xxs text-neutral-500">14 August 2025 • Bark review</div>
                  </div>
                  <p className="text-sm text-neutral-950 mt-2">"Shadcn UI Kit for Figma has completely transformed our design process. It’s incredibly intuitive and saves us so much time. The components are beautifully crafted and customizable.”</p>
                </div>
              </div>
              <div className="mt-6 h-px bg-gray-200" />
            </section>

            {/* Photos & videos */}
            <section id="photos-videos" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-neutral-950">Photos and videos</h2>
              <p className="text-sm text-neutral-500 mt-1">copy TBD</p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className="h-[100px] w-[100px] bg-neutral-100 rounded" />
                ))}
                <div className="h-[100px] w-[100px] rounded border border-dashed border-neutral-200 grid place-items-center text-xs text-neutral-500">Upload</div>
              </div>
              <div className="mt-6 h-px bg-gray-200" />
            </section>

            {/* Location */}
            <section id="location" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-neutral-950">Location</h2>
              <p className="text-sm text-neutral-500 mt-1">copy TBD: what location is this & why this info is important</p>
              <div className="mt-3 rounded-xl border border-gray-200 p-4">
                <h3 className="text-base font-semibold text-neutral-950">Your location</h3>
                <p className="text-sm text-neutral-950 mt-1">We’ll use this to show clients where you’re based and how far away you are. To update your service area, head to <span className="underline">Lead Settings Details</span>.</p>
                <div className="mt-3 text-sm text-neutral-950">George St, Sydney NSW 2000, Australia</div>
                <div className="mt-3 h-[300px] w-full rounded bg-neutral-100" />
              </div>
              <div className="mt-6 h-px bg-gray-200" />
            </section>

            {/* Q&A */}
            <section id="qa" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-neutral-950">Q&A</h2>
              <p className="text-sm text-neutral-500 mt-1">This is description line</p>
              <div className="mt-3 grid gap-4">
                <div className="rounded-xl border border-gray-200 p-4">
                  <h3 className="text-base font-semibold text-neutral-950">Question 1</h3>
                  <p className="text-sm text-neutral-950 mt-1">Your answer 1</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4">
                  <h3 className="text-base font-semibold text-neutral-950">Question 2</h3>
                  <p className="text-sm text-neutral-950 mt-1">Your answer 2</p>
                </div>
              </div>
            </section>
          </section>

          {/* Right rail placeholder (tips) */}
          <aside className="hidden md:block">
            <div className="sticky top-20 rounded-md border border-gray-200 shadow-sm p-4">
              <div className="text-lg font-medium text-neutral-950">Tips</div>
              <ul className="list-disc ms-5 mt-2 text-sm text-neutral-700">
                <li>Complete all fields clearly and concisely.</li>
                <li>Provide useful information that builds trust.</li>
                <li>A well-crafted profile helps you attract the right clients.</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}


