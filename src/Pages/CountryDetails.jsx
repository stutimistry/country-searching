import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const CountryDetails = () => {
  const { countryName } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${countryName}`)
      .then((res) => res.json())
      .then((data) => setCountry(data[0]));
  }, [countryName]);

  if (!country) return <p>Loading...</p>;

  return (
    <div>
      <img src={country.flags.png} width="200" />
      <h2>{country.name.common}</h2>
      <p>Code: {country.cca3}</p>
      <p>Region: {country.region}</p>
      <p>Borders: {country.borders?.join(", ") || "None"}</p>
    </div>
  );
};

export default CountryDetails;