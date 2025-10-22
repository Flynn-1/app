import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Airdrop from "./pages/Airdrop";
import Contact from "./pages/Contact";
import Tokenomics from "./pages/Tokenomics";
import Whitepaper from "./pages/Whitepaper";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/airdrop" element={<Airdrop />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tokenomics" element={<Tokenomics />} />
          <Route path="/whitepaper" element={<Whitepaper />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
