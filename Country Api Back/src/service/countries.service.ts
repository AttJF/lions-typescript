import type { ICountry } from "../model/countries.model.js";
import { Region } from "../model/regions.model.js";

interface ICountriesApiResponse {
  data: {
    objects: ICountry[];
    meta: {
      total: number;
      count: number;
      limit: number;
      offset: number;
      more: boolean;
    };
  };
}

export async function getAllCountries(): Promise<ICountry[]> {
  const countries: ICountry[] = [];
  const limit = 100;
  let offset = 0;
  let hasMore = true;

  while (hasMore) {
    const url = new URL("https://api.restcountries.com/countries/v5");
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("offset", String(offset));

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${process.env.REST_COUNTRIES_API_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error(
        `Erro ao buscar países: ${response.status} ${response.statusText}`,
      );
    }

    const result = (await response.json()) as ICountriesApiResponse;

    countries.push(...result.data.objects);
    hasMore = result.data.meta.more;
    offset += result.data.meta.count;
  }

  return countries;
}

export function filterCountriesByRegion(
  countries: ICountry[],
  region: Region,
): ICountry[] {
  return countries.filter((country) => country.region === region);
}

export function filterCountriesByName(
  countries: ICountry[],
  name: string,
): ICountry[] {
  return countries.filter((country) =>
    country.names.common.toLowerCase().includes(name.toLowerCase()),
  );
}
