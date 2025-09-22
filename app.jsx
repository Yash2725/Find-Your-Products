import { Outlet, useLocation, useParams } from "react-router-dom";
import Header from "./components/header.jsx"; // import your header
import { useState } from "react";
import { useParams } from "react-router-dom";
import TopHeader from "./components/topHeader.jsx";
import ThemeContext from "./contexts/contexts.js";

export default function App() {
  const productID = useParams();
  const [query, setQuery] = useState("");
  const location = useLocation();

  const hideHeader = location.pathname.startsWith(`/${productID.details}`);

  return (
    <ThemeContext.Provider value={[query, setQuery]}>
      <TopHeader />

      {!hideHeader && <Header />}
      <Outlet />
    </ThemeContext.Provider>
  );
}
