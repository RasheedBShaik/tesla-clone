import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ImageCarousel from "./components/ImageCarousel";
import Flex1 from "./components/Flex1";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="py-6">

      <ImageCarousel/>
      <Flex1/>
      </div>
    </main>
  );
}