import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { DailyMenus } from "../components/DailyMenus";
import { About } from "../components/About";
import { Reviews } from "../components/Reviews";
import { ReservationCTA } from "../components/ReservationCTA";
import { Footer } from "../components/Footer";
import "./Home.css";

export function Home() {
  return (
    <div className="home">
      <Header />
      <Hero />
      <Services />
      <DailyMenus />
      <About />
      <Reviews />
      <ReservationCTA />
      <Footer />
    </div>
  );
}
