import Hero from "@/components/home/Hero";
import SignatureCollection from "@/components/home/SignatureCollection";
import OurPromise from "@/components/home/OurPromise";
import GharwaliExperience from "@/components/home/GharwaliExperience";
import CategoryDiscovery from "@/components/home/CategoryDiscovery";
import ArtOfPackaging from "@/components/home/ArtOfPackaging";
import CustomerLove from "@/components/home/CustomerLove";
import OurStoryTeaser from "@/components/home/OurStoryTeaser";
import InstagramGallery from "@/components/home/InstagramGallery";

// Section rhythm alternates dark → light → beige so the scroll reads like chapters.
// The newsletter lives at the top of the footer (shared by every page).
export default function Home() {
  return (
    <>
      <Hero />
      <SignatureCollection />
      <OurPromise />
      <GharwaliExperience />
      <CategoryDiscovery />
      <ArtOfPackaging />
      <CustomerLove />
      <OurStoryTeaser />
      <InstagramGallery />
    </>
  );
}
