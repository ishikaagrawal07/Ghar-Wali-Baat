import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import WhyGharwaliBaat from "@/components/sections/WhyGharwaliBaat";
import HomemadeCollection from "@/components/sections/HomemadeCollection";
import TraditionalRecipes from "@/components/sections/TraditionalRecipes";
import HomemadePromise from "@/components/sections/HomemadePromise";
import MeetOurKitchen from "@/components/sections/MeetOurKitchen";
import CraftedInSmallBatches from "@/components/sections/CraftedInSmallBatches";
import CustomerStories from "@/components/sections/CustomerStories";
import FollowOurJourney from "@/components/sections/FollowOurJourney";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <WhyGharwaliBaat />
        <HomemadeCollection />
        <TraditionalRecipes />
        <HomemadePromise />
        <MeetOurKitchen />
        <CraftedInSmallBatches />
        <CustomerStories />
        <FollowOurJourney />
      </main>
      <Footer />
    </>
  );
}
