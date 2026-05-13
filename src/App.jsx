import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import NavBar from "./NavBar";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";
import PageNotFound from "./PageNotFound"
import Education from "./Education"

export default function App() {
  return (
    <>
        <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/skills" element={<Skills/>}/>
        <Route path="/Projects" element={<Projects/>}/>
        <Route path="/education" element={<Education/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/*" element={<PageNotFound/>}/>
      </Routes>
    </>
  );
}