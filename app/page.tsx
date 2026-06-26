import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero";
import OurStory from "@/components/ourStory";
import EventsSection from "@/components/events";
import ProjectsSection from "@/components/pillars";
import GallerySection from "@/components/gallery";
import BlogSection from "@/components/blog";
import GetInvolved from "@/components/getInvolved";
import FaqSection from "@/components/faq";
import ContactSection from "@/components/contact";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <OurStory />
      <EventsSection />
      <ProjectsSection />
      <GallerySection />
      <BlogSection />
      <GetInvolved />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
