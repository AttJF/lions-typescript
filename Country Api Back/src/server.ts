import "dotenv/config";
import express from "express";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Region } from "./model/regions.model.js";
import {
  filterCountriesByName,
  filterCountriesByRegion,
  getAllCountries,
} from "./service/countries.service.js";

const PORT = process.env.PORT ?? 3000;
const app = express();
const currentDirectory = dirname(fileURLToPath(import.meta.url));
const frontendDirectory = resolve(currentDirectory, "../../Country Api Front");

app.use(express.json());
app.use(express.static(frontendDirectory));

app.get("/countries", async (_req, res) => {
  try {
    const countries = await getAllCountries();
    return res.status(200).json(countries);
  } catch (error) {
    console.error("Error fetching countries:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/countries/name/:name", async (req, res) => {
  try {
    const countries = await getAllCountries();
    const filteredCountries = filterCountriesByName(
      countries,
      req.params.name,
    );

    return res.status(200).json(filteredCountries);
  } catch (error) {
    console.error("Error fetching countries:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/countries/region/:region", async (req, res) => {
  const region = req.params.region as Region;

  if (!Object.values(Region).includes(region)) {
    return res.status(400).json({ message: "Invalid region" });
  }

  try {
    const countries = await getAllCountries();
    const filteredCountries = filterCountriesByRegion(countries, region);

    return res.status(200).json(filteredCountries);
  } catch (error) {
    console.error("Error fetching countries:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
