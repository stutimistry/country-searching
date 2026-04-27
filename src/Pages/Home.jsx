
import { useEffect, useState } from "react";
import CountryCard from "../components/CountryCard";

const Home = ({ search, filter }) => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,status,capital,independent,cca3,region,borders"
    )
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  const filtered = countries.filter((c) => {
    const name = c.name?.common?.toLowerCase() || "";
    const region = c.region?.toLowerCase() || "";
    const code = c.cca3?.toLowerCase() || "";

    const searchText = search.toLowerCase();

    const matchSearch =
      name.includes(searchText) ||
      region.includes(searchText) ||
      code.includes(searchText);

    const matchFilter =
      filter === ""
        ? true
        : String(c.independent) === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {filtered.map((country, index) => (
        <CountryCard key={index} country={country} />
      ))}
    </div>
  );
};

export default Home;