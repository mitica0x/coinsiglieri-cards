import React, { useRef } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Beat1 from "./components/Beat1";
import Beat2 from "./components/Beat2";
import Beat3 from "./components/Beat3";
import Beat4 from "./components/Beat4";

const Home = () => {
  const exploreRef = useRef(null);
  const quizRef = useRef(null);

  const scrollTo = (ref) => ref?.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="App" data-testid="home">
      <Nav />
      <Beat1 onExploreClick={() => scrollTo(exploreRef)} onMatchClick={() => scrollTo(quizRef)} />
      <Beat2 explorRef={exploreRef} />
      <Beat3 />
      <Beat4 quizRef={quizRef} />

      <footer
        style={{
          padding: "40px 28px 60px",
          borderTop: "0.5px solid rgba(255,255,255,0.08)",
        }}
        data-testid="footer"
      >
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", fontFamily: "Geist, sans-serif", fontSize: 14, fontWeight: 600 }}>
            <span>Coin</span>
            <span style={{ color: "#18b4d4" }}>Si</span>
            <span>glieri</span>
            <span
              className="font-mono"
              style={{ fontSize: 9, color: "#6b7280", letterSpacing: "0.18em", marginLeft: 10, textTransform: "uppercase" }}
            >
              · Card Intelligence
            </span>
          </div>
          <div className="font-mono" style={{ fontSize: 10, color: "#6b7280", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Data verified Dec 2026 · AI financial infrastructure · Bucharest / Lisbon
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
