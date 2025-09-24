export default function HeroSection() {
    return (
        <section className="relative w-full bg-white">

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-aurora-blue-gradient-start/60 to-white"></div>

            <div className="relative max-w-[1440px] mx-auto px-5 md:px-[140px] py-20 md:py-[80px]">
                <div className="flex flex-col items-center gap-20 text-center">


                    <div className="flex items-center justify-center gap-2 px-2 py-2 rounded-xl border border-aurora-gray-300 bg-white">
            <span className="text-sm font-semibold leading-[120%] tracking-aurora-xs text-aurora-gray-500">
              Now monitoring over{" "}
                <span className="text-aurora-blue-primary font-bold">1Cr+</span>
                {" "}Problems in the Society
            </span>
                    </div>


                    <div className="flex flex-col items-center gap-5 max-w-4xl">
                        <h1 className="text-4xl md:text-[70px] font-medium leading-[100%] tracking-aurora-5xl text-aurora-gray-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]">
                            Together, We Mend The World.
                        </h1>

                        <p className="text-lg md:text-xl font-normal leading-normal tracking-normal max-w-[406px] bg-gradient-to-r from-[#070404] to-[#4C3939] bg-clip-text text-transparent">
                            Report a Problem. Join Hands. Build Solutions. Every Voice Matters.
                        </p>
                    </div>


                    <button className="flex items-center justify-center gap-2 px-5 py-[14px] rounded-[40px] border-2 border-white/20 bg-aurora-button shadow-[0_4px_10px_0_rgba(0,0,0,0.25)] text-white text-base font-medium leading-[120%] tracking-aurora-lg hover:opacity-90 transition-opacity">
                        Let's Solve a Problem
                    </button>


                    <p className="text-lg md:text-2xl font-medium leading-[120%] tracking-aurora-lg text-aurora-gray-400 max-w-full">
                        Make Society a Better Place. Help The Ones With Problem.
                    </p>
                </div>


                <div className="mt-16 md:mt-24 flex justify-center">
                    <div className="relative w-full max-w-[1120px] p-2.5 rounded-[20px] bg-white/20 shadow-[0_0_40px_0_rgba(0,0,0,0.20)] backdrop-blur-[20px]">
                        <img
                            src="https://api.builder.io/api/v1/image/assets/TEMP/f486f0671f3840fcddc4cb039680e83dd3afdfad?width=2188"
                            alt="Aurora Platform Dashboard"
                            className="w-full h-auto rounded-[20px] object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
