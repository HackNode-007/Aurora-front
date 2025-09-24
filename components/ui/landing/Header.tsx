export default function Header() {
    return (
        <header className="w-full bg-white">
            <div className="max-w-[1440px] mx-auto px-5 md:px-[140px] py-5">
                <div className="flex justify-between items-center">

                    <div className="text-[40px] font-medium leading-[120%] tracking-aurora-3xl text-black">
                        Aurora
                    </div>


                    <nav className="hidden lg:flex items-center gap-7">
                        <a
                            href="#"
                            className="text-base font-medium leading-[120%] tracking-aurora-lg text-black hover:text-aurora-blue-primary transition-colors"
                        >
                            Home
                        </a>
                        <a
                            href="#"
                            className="text-base font-medium leading-[120%] tracking-aurora-lg text-aurora-gray-500 hover:text-aurora-blue-primary transition-colors"
                        >
                            Problems
                        </a>
                        <a
                            href="#"
                            className="text-base font-medium leading-[120%] tracking-aurora-lg text-aurora-gray-500 hover:text-aurora-blue-primary transition-colors"
                        >
                            Solutions
                        </a>
                        <a
                            href="#"
                            className="text-base font-medium leading-[120%] tracking-aurora-lg text-aurora-gray-500 hover:text-aurora-blue-primary transition-colors"
                        >
                            Wallet
                        </a>
                        <a
                            href="#"
                            className="text-base font-medium leading-[120%] tracking-aurora-lg text-aurora-gray-500 hover:text-aurora-blue-primary transition-colors"
                        >
                            Customers
                        </a>
                    </nav>


                    <button className="flex items-center justify-center gap-2 px-5 py-[14px] rounded-[40px] border-2 border-white/20 bg-aurora-button shadow-[0_4px_10px_0_rgba(0,0,0,0.25)] text-white text-base font-medium leading-[120%] tracking-aurora-lg hover:opacity-90 transition-opacity">
                        Get Started
                    </button>

                    <button className="lg:hidden flex flex-col gap-1 p-2" aria-label="Menu">
                        <span className="w-5 h-0.5 bg-black"></span>
                        <span className="w-5 h-0.5 bg-black"></span>
                        <span className="w-5 h-0.5 bg-black"></span>
                    </button>
                </div>
            </div>
        </header>
    );
}
