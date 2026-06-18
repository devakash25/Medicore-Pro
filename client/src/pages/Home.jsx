import Navbar from "../components/layout/Navbar";

import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";
import Services from "../components/sections/Services";
import Doctors from "../components/sections/Doctors";
import Testimonials from "../components/sections/Testimonials";
import FAQ from "../components/sections/FAQ";

const Home = () => {
  return (
    <div className="bg-slate-50 min-h-screen">

      <Navbar />

      <Hero />

      <Stats />

      <Services />

      <Doctors />

      <Testimonials />

      <FAQ />

      <footer className="bg-slate-900 text-white py-10 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold">
            Medicare Pro
          </h2>

          <p className="text-gray-400 mt-3">
            Smart Healthcare Platform
          </p>

          <p className="text-gray-500 mt-6">
            © 2026 Medicare Pro. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
};

export default Home;