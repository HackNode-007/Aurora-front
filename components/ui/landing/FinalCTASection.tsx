export default function FinalCTASection() {
    return (
        <section className="w-full bg-white py-[100px]">
            <div className="max-w-[1440px] mx-auto px-5 md:px-[140px]">
                <div
                    className="flex flex-col items-center justify-center gap-10 p-10 rounded-[40px] min-h-[300px] shadow-[0_4px_40px_rgba(0,0,0,0.05)]"
                    style={{
                        background:
                            "linear-gradient(135deg, #555AFF 0%, #6FB3FF 7%, #87BFFF 20%, #A3CEFF 36%, #95C7FF 51%, #AED4FF 69%, #B5D8FF 82%, #9BCCFF 92%, #9BCAFF 99%)",
                    }}
                >
                    <h2 className="text-2xl md:text-[36px] font-semibold text-center max-w-2xl">
                        <span className="text-black">Start </span>
                        <span className="text-gray-600">Instantly</span>
                        <span className="text-black">. Scale </span>
                        <span className="text-gray-600">Earning</span>
                        <span className="text-black">.</span>
                    </h2>

                    <div className="flex flex-col sm:flex-row items-center gap-5">
                        <button className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 transition">
                            Get Started Now
                        </button>

                        <div className="flex items-center gap-3">
                            <div className="flex items-center -space-x-2">
                                <img
                                    src="https://api.builder.io/api/v1/image/assets/TEMP/cc461a045fd36b71e6714dceeb86747f095d6fcd?width=56"
                                    alt="User 1"
                                    className="w-8 h-8 rounded-full border-2 border-white"
                                />
                                <img
                                    src="https://api.builder.io/api/v1/image/assets/TEMP/1203ed1da062f431a875d8744f1763ed49e29a8d?width=56"
                                    alt="User 2"
                                    className="w-8 h-8 rounded-full border-2 border-white"
                                />
                                <img
                                    src="https://api.builder.io/api/v1/image/assets/TEMP/56d22fe5f32d1e53b390f2128c7f7fcb43a6eed9?width=56"
                                    alt="User 3"
                                    className="w-8 h-8 rounded-full border-2 border-white"
                                />
                                <img
                                    src="https://api.builder.io/api/v1/image/assets/TEMP/1c75ea056b08541d2596c38d939c6a4226495def?width=56"
                                    alt="User 4"
                                    className="w-8 h-8 rounded-full border-2 border-white"
                                />
                            </div>

                            <div className="flex flex-col">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} width="14" height="14" viewBox="0 0 14 13" fill="none">
                                            <path
                                                d="M6.429 2.256c.179-.553.961-.553 1.14 0L8.437 4.922c.08.247.31.415.57.415h2.803c.581 0 .823.744.353 1.086L9.896 8.07c-.21.147-.298.418-.218.665l.866 2.666c.18.553-.453 1.013-.923.671L7.353 10.43c-.19-.153-.475-.153-.665 0L4.379 12.072c-.47.342-1.103-.118-.923-.671l.866-2.666c.08-.247-.008-.518-.218-.665L1.837 6.423c-.47-.342-.228-1.086.353-1.086h2.803c.26 0 .49-.168.57-.415L6.43 2.256z"
                                                fill="#F39A00"
                                            />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-sm text-gray-600">Trusted by 1000+ People</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
