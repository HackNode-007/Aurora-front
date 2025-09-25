export default function JourneySection() {
    return (
        <section className="w-full bg-white py-[100px]">
            <div className="max-w-[1440px] mx-auto px-5 md:px-[140px]">
                <div className="flex flex-col items-center gap-6 mb-20">
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                        <span className="text-xl font-medium text-black px-2">
              Be the part of our journey
            </span>
                        <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                    </div>

                    <h2 className="text-2xl md:text-[40px] font-medium text-center max-w-4xl">
            <span className="text-black">
              Start Solving Problems, Help the Society in{" "}
            </span>
                        <span className="text-gray-600">Minutes</span>
                    </h2>

                    <p className="text-base text-gray-600 text-center max-w-3xl">
                        Take full control of your Report, Problem, and Solution — without
                        the typical setup hassle. Solve faster and work smarter.
                    </p>
                </div>

                <div className="flex flex-col gap-10">

                    <div className="flex flex-col lg:flex-row items-start gap-10 p-10 rounded-[20px] bg-gradient-to-b from-white to-blue-50 shadow-md">

                        <div className="flex flex-col gap-6 flex-1">
                            <div className="flex flex-col gap-4 max-w-[508px]">
                                <h3 className="text-2xl md:text-[32px] font-medium text-black">
                                    Sign up and Set up
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Create your AI-powered Web3 workspace in seconds. Solve tasks,
                                    upload your responses, earn rewards, and cash out.
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 max-w-[508px]">
                                {[
                                    "Create your secure account",
                                    "Log in and access exclusive tasks and submit your response",
                                    "Earn tokens or points for each valid submission",
                                    "Get paid with fast, secure payouts via crypto.",
                                ].map((step, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <div className="w-4 h-4 rounded-sm bg-green-600 flex items-center justify-center">
                                            <svg
                                                width="10"
                                                height="8"
                                                viewBox="0 0 10 8"
                                                fill="none"
                                            >
                                                <path
                                                    d="M8.5 2L3.5 6L1.5 4"
                                                    stroke="white"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">
                      {step}
                    </span>
                                    </div>
                                ))}
                            </div>

                            <button className="px-6 py-3 rounded-xl bg-black text-white text-sm font-medium shadow-md hover:opacity-90 transition">
                                Get Started Now
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row-reverse items-start gap-10 p-10 rounded-[20px] bg-gradient-to-b from-white to-blue-50 shadow-md">
                        <div className="flex flex-col gap-6 flex-1">
                            <div className="flex flex-col gap-4 max-w-[508px]">
                                <h3 className="text-2xl md:text-[32px] font-medium text-black">
                                    Get Updated Through Home Page.
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Sync all your Problems with a few clicks. Solve tasks, track
                                    Wallet, and integrate your Solutions Effortlessly.
                                </p>
                            </div>

                            <div className="flex flex-col gap-5 max-w-[508px]">
                                <h4 className="text-sm font-medium text-black">
                                    Smart Integrations Include:
                                </h4>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="flex flex-col gap-3">
                                        {["AI powered validation", "Slack"].map((item, i) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <div className="w-4 h-4 rounded-sm bg-green-600 flex items-center justify-center">
                                                    <svg
                                                        width="10"
                                                        height="8"
                                                        viewBox="0 0 10 8"
                                                        fill="none"
                                                    >
                                                        <path
                                                            d="M8.5 2L3.5 6L1.5 4"
                                                            stroke="white"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                                <span className="text-sm font-medium text-gray-700">
                          {item}
                        </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        {["Solana", "Notifications"].map((item, i) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <div className="w-4 h-4 rounded-sm bg-green-600 flex items-center justify-center">
                                                    <svg
                                                        width="10"
                                                        height="8"
                                                        viewBox="0 0 10 8"
                                                        fill="none"
                                                    >
                                                        <path
                                                            d="M8.5 2L3.5 6L1.5 4"
                                                            stroke="white"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                                <span className="text-sm font-medium text-gray-700">
                          {item}
                        </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 rounded-sm bg-green-600 flex items-center justify-center">
                                            <svg
                                                width="10"
                                                height="8"
                                                viewBox="0 0 10 8"
                                                fill="none"
                                            >
                                                <path
                                                    d="M8.5 2L3.5 6L1.5 4"
                                                    stroke="white"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">
                      RPC servers for validation
                    </span>
                                    </div>
                                </div>
                            </div>

                            <button className="px-6 py-3 rounded-xl bg-black text-white text-sm font-medium shadow-md hover:opacity-90 transition">
                                Get Started Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
