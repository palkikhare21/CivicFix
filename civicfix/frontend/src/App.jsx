import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import Home from "./pages/public/Home";
import Footer from "./components/Footer";

function App() {

  return (
    <>
    <Navbar />
    <Home />
    <Footer />
    </>
  );
}
export default App;
