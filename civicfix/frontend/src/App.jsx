import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import Home from "./pages/public/Home";

function App() {

  return (
    <>
    <Navbar />
    <Home />
    </>
  );
}
export default App;
