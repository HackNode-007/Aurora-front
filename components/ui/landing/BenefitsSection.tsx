export default function BenefitsSection() {
    return (
        <section className="w-full bg-white py-[100px]">
            <div className="max-w-[1440px] mx-auto px-5 md:px-[140px]">

                <div className="flex flex-col items-center gap-6 mb-20">
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                        <span className="text-xl font-medium text-black px-2">
              Benefits
            </span>
                        <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                    </div>

                    <h2 className="text-2xl md:text-[40px] font-medium text-center max-w-4xl">
                        <span className="text-black">Here’s How We Make </span>
                        <span className="text-gray-500">
              Things Better And Rewardable For Solving Problems.
            </span>
                    </h2>
                </div>

                <div className="flex flex-col gap-5">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div className="p-7 rounded-[20px] bg-gray-50 flex flex-col gap-3">
                            <h3 className="text-xl font-medium text-black">
                                A Wallet Page for storing all Your Rewards.
                            </h3>
                            <p className="text-sm text-gray-600">
                                Access the Solana Coins through the Wallet Section.
                            </p>
                        </div>

                        <div className="p-7 rounded-[20px] bg-gray-50 flex flex-col gap-3">
                            <h3 className="text-xl font-medium text-black">
                                More You Solve the Problems, More You Earn.
                            </h3>
                            <p className="text-sm text-gray-600">
                                There is Always a Solution for a Problem. You Have to just Find it.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        <div className="p-7 rounded-[20px] bg-gray-50 flex flex-col gap-3">
                            <h3 className="text-xl font-medium text-black">
                                Daily Social Pulse
                            </h3>
                            <p className="text-sm text-gray-600">
                                Get AI powered Summaries of Trending Reports, Community Issues And Urgent Updates.
                            </p>
                        </div>

                        <div className="p-7 rounded-[20px] bg-gray-50 flex flex-col gap-3">
                            <h3 className="text-xl font-medium text-black">
                                Faster Onboarding
                            </h3>
                            <p className="text-sm text-gray-600">
                                Get up and Start Solving the problems for the World and you.
                            </p>
                        </div>

                        <div className="p-7 rounded-[20px] bg-gray-50 flex flex-col gap-3">
                            <h3 className="text-xl font-medium text-black">
                                Optimize Your Reports
                            </h3>
                            <p className="text-sm text-gray-600">
                                Choose the problem according to what you can solve and which is more important. Everyone is there to help each other.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
