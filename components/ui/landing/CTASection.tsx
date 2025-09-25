export default function CTASection() {
    return (
        <section className="w-full py-[100px] bg-gradient-to-r from-aurora-blue-gradient-start/60 via-aurora-blue-gradient-30/60 to-aurora-blue-gradient-end/60" style={{
            background: "linear-gradient(251deg, rgba(85, 165, 255, 0.60) 24.69%, rgba(111, 179, 255, 0.60) 28.1%, rgba(135, 191, 255, 0.60) 34.91%, rgba(163, 206, 255, 0.60) 42.7%, rgba(149, 199, 255, 0.60) 50.49%, rgba(174, 212, 255, 0.60) 59.49%, rgba(181, 216, 255, 0.60) 66.06%, rgba(159, 204, 255, 0.60) 71.41%, rgba(155, 202, 255, 0.60) 74.58%), #3184E2"
        }}>
            <div className="max-w-[1440px] mx-auto px-5 md:px-[140px]">
                <h2 className="text-3xl md:text-5xl font-normal leading-[100%] tracking-aurora-4xl text-white text-center">
                    Make The World A Better Place To Live For Everyone.
                </h2>
            </div>
        </section>
    );
}
