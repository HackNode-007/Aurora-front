export default function BenefitsSection() {
    return (
        <section className="w-full bg-white py-[100px]">
            <div className="max-w-[1440px] mx-auto px-5 md:px-[140px]">

                {/* Section Header */}
                <div className="flex flex-col items-center gap-6 mb-20">
                    {/* Benefits Badge with Dots */}
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-aurora-blue-primary"></div>
                        <span className="text-xl font-medium leading-[120%] tracking-tighter text-black px-2">
              Benefits
            </span>
                        <div className="w-3 h-3 rounded-full bg-aurora-blue-primary"></div>
                    </div>

                    <h2 className="text-2xl md:text-[40px] font-medium leading-[100%] tracking-aurora-3xl text-center max-w-4xl">
                        <span className="text-black">Here's How We Make </span>
                        <span className="text-aurora-gray-500">Things Better And Rewardable For Solving Problems.</span>
                    </h2>
                </div>

                {/* Benefits Grid */}
                <div className="flex flex-col gap-5">

                    {/* First Row - 2 Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                        {/* Wallet Card */}
                        <div className="flex flex-col gap-7 p-7 rounded-[20px] bg-aurora-gray-50">
                            <div className="flex flex-col gap-3">
                                <h3 className="text-xl font-medium leading-[100%] tracking-aurora-xl text-black">
                                    A Wallet Page for storing all Your Rewards.
                                </h3>
                                <p className="text-sm font-normal leading-[100%] tracking-aurora-md text-aurora-gray-500">
                                    Access the Solana Coins through the Wallet Section.
                                </p>
                            </div>

                            {/* Chart Container */}
                            <div className="flex items-center gap-10 p-3 rounded-xl bg-white flex-1">
                                <div className="flex items-center gap-2 p-3 rounded-xl bg-aurora-gray-50 flex-1">
                                    {/* Bar Chart */}
                                    <div className="flex items-end gap-2 h-32 flex-1">
                                        <div className="flex flex-col justify-end gap-1">
                                            <div className="w-1 h-20 rounded-t-sm bg-aurora-cyan"></div>
                                            <div className="w-1 h-8 rounded-t-sm bg-aurora-orange"></div>
                                        </div>
                                        <div className="flex flex-col justify-end gap-1">
                                            <div className="w-1 h-12 rounded-t-sm bg-aurora-cyan"></div>
                                            <div className="w-1 h-4 rounded-t-sm bg-aurora-orange"></div>
                                        </div>
                                        <div className="flex flex-col justify-end gap-1">
                                            <div className="w-1 h-8 rounded-t-sm bg-aurora-cyan"></div>
                                            <div className="w-1 h-16 rounded-t-sm bg-aurora-orange"></div>
                                        </div>
                                        <div className="flex flex-col justify-end gap-1">
                                            <div className="w-1 h-7 rounded-t-sm bg-aurora-cyan"></div>
                                            <div className="w-1 h-20 rounded-t-sm bg-aurora-orange"></div>
                                        </div>
                                        <div className="flex flex-col justify-end gap-1">
                                            <div className="w-1 h-12 rounded-t-sm bg-aurora-cyan"></div>
                                            <div className="w-1 h-16 rounded-t-sm bg-aurora-orange"></div>
                                        </div>
                                        <div className="flex flex-col justify-end gap-1">
                                            <div className="w-1 h-18 rounded-t-sm bg-aurora-cyan"></div>
                                            <div className="w-1 h-16 rounded-t-sm bg-aurora-orange"></div>
                                        </div>
                                        <div className="flex flex-col justify-end gap-1">
                                            <div className="w-1 h-9 rounded-t-sm bg-aurora-cyan"></div>
                                            <div className="w-1 h-20 rounded-t-sm bg-aurora-orange"></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Pie Chart */}
                                <div className="w-40 h-40">
                                    <svg viewBox="0 0 173 173" className="w-full h-full">
                                        <circle cx="86.5" cy="86.5" r="65" fill="#3184E2" />
                                        <path d="M86.5 21.5 L86.5 86.5 L151.5 86.5 A65 65 0 0 0 129.75 133.35 Z" fill="url(#pieGradient)" />
                                        <defs>
                                            <linearGradient id="pieGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#55A5FF"/>
                                                <stop offset="50%" stopColor="#AED4FF"/>
                                                <stop offset="100%" stopColor="#9BCAFF"/>
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Earning Card */}
                        <div className="flex flex-col gap-7 p-7 rounded-[20px] bg-aurora-gray-50">
                            <div className="flex flex-col gap-3">
                                <h3 className="text-xl font-medium leading-[100%] tracking-aurora-xl text-black">
                                    More You Solve the Problems, More You Earn.
                                </h3>
                                <p className="text-sm font-normal leading-[100%] tracking-aurora-md text-aurora-gray-500">
                                    There is Always a Solution for a Problem. You Have to just Find it.
                                </p>
                            </div>

                            {/* Growth Chart */}
                            <div className="flex items-center gap-10 p-3 rounded-xl bg-white flex-1">
                                <div className="p-3 rounded-xl bg-aurora-gray-50 flex-1">
                                    {/* Growth Line Chart */}
                                    <div className="h-20 flex items-end justify-center">
                                        <svg viewBox="0 0 294 88" className="w-full h-full">
                                            <path
                                                d="M1 80 L50 40 L85 70 L134 35 L172 55 L227 25 L267 1"
                                                stroke="#FFA84A"
                                                strokeWidth="2"
                                                fill="none"
                                            />
                                            <path
                                                d="M1 80 L50 40 L85 70 L134 35 L172 55 L227 25 L267 1 L294 88 L1 88 Z"
                                                fill="url(#growthGradient)"
                                                fillOpacity="0.2"
                                            />
                                            <defs>
                                                <linearGradient id="growthGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                                    <stop offset="0%" stopColor="#FFA84A"/>
                                                    <stop offset="100%" stopColor="white"/>
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                    </div>
                                </div>

                                {/* Bar Chart */}
                                <div className="flex items-end gap-2 h-24">
                                    <div className="w-6 h-10 rounded-lg bg-aurora-gradient"></div>
                                    <div className="w-6 h-16 rounded-lg bg-aurora-gradient"></div>
                                    <div className="w-6 h-20 rounded-lg bg-aurora-gradient"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Second Row - 3 Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                        {/* Daily Social Pulse */}
                        <div className="flex flex-col justify-between p-7 rounded-[20px] bg-aurora-gray-50 min-h-[367px]">
                            <div className="flex flex-col gap-3">
                                <h3 className="text-xl font-medium leading-[100%] tracking-aurora-xl text-black">
                                    Daily Social Pulse
                                </h3>
                                <p className="text-base font-normal leading-[100%] tracking-aurora-lg text-aurora-gray-500">
                                    Get AI powered Summaries of Trending Reports, Community Issues And Urgent Updates.
                                </p>
                            </div>

                            {/* Pulse Visualization */}
                            <div className="flex justify-center items-center p-7 h-32">
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#82FEDB] via-[#020FC8] to-[#0D0DA7]"></div>
                                    <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-[#82FEDB] via-[#1563C8] to-[#4249A9]"></div>
                                    <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-aurora-purple"></div>
                                    <div className="absolute top-0 right-8 w-6 h-6 rounded-full bg-white opacity-40"></div>
                                </div>
                            </div>
                        </div>

                        {/* Faster Onboarding */}
                        <div className="flex flex-col justify-between p-7 rounded-[20px] bg-aurora-gray-50 min-h-[367px]">
                            <div className="flex flex-col gap-3">
                                <h3 className="text-xl font-medium leading-[100%] tracking-aurora-xl text-black">
                                    Faster Onboarding
                                </h3>
                                <p className="text-sm font-normal leading-[100%] tracking-aurora-md text-aurora-gray-500">
                                    Get up and Start Solving the problems for the World and you.
                                </p>
                            </div>
                        </div>

                        {/* Optimize Reports */}
                        <div className="flex flex-col justify-between p-7 rounded-[20px] bg-aurora-gray-50 min-h-[367px]">
                            <div className="flex flex-col gap-3">
                                <h3 className="text-xl font-medium leading-[100%] tracking-aurora-xl text-black">
                                    Optimize Your Reports
                                </h3>
                                <p className="text-sm font-normal leading-[100%] tracking-aurora-md text-aurora-gray-500">
                                    Choose The problem according to what you can solve and which is more important. Everyone is there to help each other.
                                </p>
                            </div>

                            {/* Reports Visualization */}
                            <div className="flex justify-center items-center p-2.5 rounded-xl bg-white h-40">
                                <div className="w-full max-w-[193px] h-full relative">
                                    {/* Network visualization */}
                                    <div className="absolute top-4 left-4 w-8 h-6 rounded bg-[#FCEADA]"></div>
                                    <div className="absolute top-2 left-0 flex flex-col gap-1">
                                        <div className="w-6 h-1 rounded bg-[#61CCF6]"></div>
                                        <div className="w-9 h-1 rounded bg-[#61CCF6]"></div>
                                        <div className="w-7 h-1 rounded bg-[#61CCF6]"></div>
                                    </div>
                                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 175 123">
                                        <path d="M33 7h109c17 0 31 14 31 31v31" stroke="url(#networkGradient)" strokeWidth="3" strokeLinecap="round"/>
                                        <circle cx="87" cy="61" r="12" fill="#3184E2"/>
                                        <path d="M157 112H48c-18 0-32-14-32-32V49" stroke="url(#networkGradient2)" strokeWidth="3" strokeLinecap="round"/>
                                        <defs>
                                            <linearGradient id="networkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#3A72FF"/>
                                                <stop offset="100%" stopColor="#89DCFF"/>
                                            </linearGradient>
                                            <linearGradient id="networkGradient2" x1="100%" y1="100%" x2="0%" y2="0%">
                                                <stop offset="0%" stopColor="#3A72FF"/>
                                                <stop offset="100%" stopColor="#89DCFF"/>
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
