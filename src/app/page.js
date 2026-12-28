
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import RoomsSection from "@/components/RoomsSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import GallerySection from "@/components/GallerySection";
export default function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <Hero />

      {/* ABOUT SECTION */}
      <AboutSection />

      {/* ROOMS SECTION */}
      <RoomsSection />

       
        
   
       
<WhyChooseSection />
   

<GallerySection/>
 <FacilitiesSection />
      
    </main>
  );
}
