// Home.jsx
import Navbar from "@/components/Navbar";
import { useInteractivity } from "@/hooks/useInteractivity";
import {
  About,
  Contact,
  Footer,
  Hero,
  Performance,
  Portfolio,
  Services,
  Verticals,
} from "./sections";
import Message from "./sections/message";
import Team from "./sections/team";

function Home() {
  useInteractivity();

  return (
    <div className="body theme-light">
      <Navbar />
      <Hero />
      <Performance />
      <Verticals />
      <About />
      <Message />
      <Team />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;
