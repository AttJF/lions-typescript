export interface ICountry {
  names: {
    common: string;
    official: string;
  };

  codes: {
    alpha_2: string;
    alpha_3: string;
    ccn3: string;
    fifa: string;
    cioc: string;
  };

  capitals: Array<{
    name: string;
    primary: boolean;
    coordinates: {
      lat: number;
      lng: number;
    };
  }>;

  flag: {
    emoji: string;
    url_svg: string;
    url_png: string;
  };

  region: string;
  subregion: string;

  area: {
    kilometers: number;
    miles: number;
  };

  borders: string[];
  calling_codes: string[];

  currencies: Array<{
    code: string;
    name: string;
    symbol: string;
  }>;

  languages: Array<{
    name: string;
    bcp47: string;
  }>;

  leaders: Array<{
    name: string;
    title: string;
    attributes: {
      head_of_government: boolean;
    };
  }>;

  memberships: {
    un: boolean;
    nato: boolean;
    g7: boolean;
    g20: boolean;
    commonwealth: boolean;
  };

  population: number;
  timezones: string[];
  tlds: string[];
}