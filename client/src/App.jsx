import { useState } from "react";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "services":
        return <Services />;
      case "contact":
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <nav className="navbar">
        <a onClick={() => setPage("home")}>Home</a>
        <a onClick={() => setPage("services")}>Our Services</a>
        <a onClick={() => setPage("contact")}>Contact Us</a>
      </nav>

      {renderPage()}
    </>
  );
}
