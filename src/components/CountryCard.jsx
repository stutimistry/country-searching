import { useNavigate } from "react-router-dom";

const CountryCard = ({ country }) => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #ccc",
        margin: "10px",
        padding: "10px",
        width: "200px",
        cursor: "pointer",
      }}
      onClick={() => navigate(`/country/${country.name.common}`)}
    >
      <img src={country.flags.png} width="100%" />
      <h3>{country.name.common}</h3>
      <p>Code: {country.cca3}</p>
      <p>Region: {country.region}</p>
      <p>Borders: {country.borders?.join(", ") || "None"}</p>
    </div>
  );
};

export default CountryCard;