
import Header from "../components/ui/landing/Header";
import HeroSection from "../components/ui/landing/HeroSection";
import BenefitsSection from "@/components/ui/landing/BenefitsSection";
import Footer from "@/components/ui/landing/Footer";
export default function Index() {
    return (
        <div className="min-h-screen w-full font-['Inter','-apple-system','Roboto','Helvetica','sans-serif']">
            <Header />
            <HeroSection />
            <BenefitsSection />
            {/*<JourneySection />*/}
            {/*<CTASection />*/}
            {/*<SmarterReportsSection />*/}
            {/*<FinalCTASection />*/}
            <Footer />
        </div>
    );
}
