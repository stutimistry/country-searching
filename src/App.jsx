
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";
import CountryRegion from "./pages/CountryRegion";

function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  return (
    <BrowserRouter>
      {/* Header is GLOBAL */}
      <Header setSearch={setSearch} setFilter={setFilter} />

      <Routes>
        <Route
          path="/"
          element={<Home search={search} filter={filter} />}
        />
        <Route path="/country/:countryName" element={<CountryDetails />} />
        <Route path="/country-region" element={<CountryRegion />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;