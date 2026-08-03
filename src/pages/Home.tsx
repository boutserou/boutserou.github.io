import Hero from "../components/Home/Hero";
import FeaturedProjects from "../components/Home/FeaturedProjects";
import TechStack from "../components/Home/TechStack";
import Journey from "../components/Home/Journey";
import FunFacts from "../components/Home/Facts";

export default function Home() {
  return (
    <>
      <Hero/>   
      <Journey/>
      <TechStack/>
      <FeaturedProjects/>
      <FunFacts/>
    </>
);
} 