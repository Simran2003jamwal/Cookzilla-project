import "./index.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ImproveSkills from "./components/ImproveSkills";
import QuoteSection from "./components/QuoteSection";
import ChefSection from "./components/ChefSection";
import Footer from "./components/Footer";

import { Routes, Route } from "react-router-dom";
import Recipes from "./components/Recipes";
import RecipeDetail from "./components/RecipeDetail";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import AI from "./components/AI";

function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <div className="container main">
              <Hero />
              <ImproveSkills />
              <QuoteSection />
              <ChefSection />
            </div>
          }
        />

        {/* RECIPES LIST */}
        <Route
          path="/recipes"
          element={
            <div className="container main">
              <Recipes />
            </div>
          }
        />

        {/* RECIPE DETAIL */}
        <Route
          path="/recipes/:id"
          element={
            <div className="container main">
              <RecipeDetail />
            </div>
          }
        />

        {/* PORTFOLIO */}
        <Route
          path="/portfolio"
          element={
            <div className="container main">
              <Portfolio />
            </div>
          }
        />

        {/* CONTACT */}
        <Route
          path="/contact"
          element={
            <div className="container main">
              <Contact />
            </div>
          }
        />

        {/* AI */}
        <Route
          path="/ai"
          element={
            <div className="container main">
              <AI />
            </div>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
