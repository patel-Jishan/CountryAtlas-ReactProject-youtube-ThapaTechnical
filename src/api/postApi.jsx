import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

// 🌍 Get all countries
export const getCountryData = () => {
  return api.get(
    "/all?fields=name,population,region,capital,flags,cca3"
  );
};

// 🌍 Get individual country by code (RECOMMENDED)
export const getCountryIndData = (code) => {
  return api.get(
    `/alpha/${code}?fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`
  );
};
