import Header from "./components/Header";
import Hero from "./components/Hero";
import Differentials from "./components/Differentials";
import Services from "./components/Services";
import ScheduleForm from "./components/ScheduleForm";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Differentials />
        <Services />
        <ScheduleForm />
        <Location />
      </main>
      <Footer />
    </>
  );
}
