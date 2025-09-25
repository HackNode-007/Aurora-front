
"use client";

import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();


    const hasAccount = false;

    const handleClick = () => {
        if (hasAccount) {
            router.push("user/home");
        } else {
            router.push("auth/register");
        }
    };

    return (
        <div className="min-h-screen font-[Inter]">
            <section
                className="relative overflow-hidden -mt-7 md:-mt-13"
                style={{
                    background: `
            radial-gradient(
              circle at 50% 20%,
              rgba(255, 255, 255, 0.9) 0%,
              #A3CEFF 40%,
              #6FB3FF 70%,
              #3A86FF 100%
            )
          `,
                }}
            >
                <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "linear-gradient(to bottom, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.05) 100%)",
                    }}
                />


                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                    <div className="text-center">

                        <div className="inline-block mb-6 px-5 py-2 rounded-full border border-gray-400 bg-white">
                            <span className="text-base font-semibold text-[#111]">
                                Now monitoring over{" "}
                                <span className="font-extrabold bg-gradient-to-r from-[#6FB3FF] to-[#3A86FF] bg-clip-text text-transparent">
                                1Cr+
                                    </span>{" "}
                                    Problems in the Society
                            </span>
                        </div>


                        <h1 className="text-4xl md:text-6xl font-bold text-[#2D2D2D] mb-6 leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]">
                            Together, We Mend The World.
                        </h1>

                        <p className="text-lg md:text-xl text-[#555] mb-8 max-w-2xl mx-auto">
                            Report a Problem. Join Hands. Build Solutions. Every Voice
                            Matters.
                        </p>

                        <button
                            onClick={handleClick}
                            className="bg-gradient-to-r from-[#6FB3FF] to-[#3A86FF] text-white px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-[0_8px_30px_rgba(59,130,246,0.25)] hover:scale-105"
                        >
                            Let&#39;s Solve a Problem
                        </button>

                        <p className="text-lg md:text-xl font-medium text-[#555] mt-8">
                            Make Society a Better Place. Help The Ones With Problem.
                        </p>
                    </div>

                    <div className="mt-12 md:mt-20 flex justify-center">
                        <div className="relative w-full max-w-[1120px] h-[400px] md:h-[500px] rounded-[20px] bg-white/20 shadow-[0_0_40px_rgba(0,0,0,0.20)] backdrop-blur-[20px] border border-white/30" />
                    </div>
                </div>
            </section>
        </div>
    );
}
