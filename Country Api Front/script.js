const countriesGrid = document.querySelector("#countries-grid");
const searchInput = document.querySelector("#country-search");
const regionFilter = document.querySelector("#region-filter");
const resultCount = document.querySelector("#result-count");
const message = document.querySelector("#message");
const apiStatus = document.querySelector("#api-status");

let countries = [];

function formatPopulation(population) {
  return new Intl.NumberFormat("pt-BR").format(population);
}

function createCountryCard(country) {
  const article = document.createElement("article");
  article.className = "country-card";

  const capital = country.capitals?.[0]?.name ?? "Não informada";
  const flagUrl = country.flag?.url_svg ?? country.flag?.url_png ?? "";
  const flagAlt = `Bandeira de ${country.names.common}`;

  article.innerHTML = `
    <div class="flag-frame">
      <img src="${flagUrl}" alt="${flagAlt}" loading="lazy" />
    </div>
    <div class="card-content">
      <span class="country-region">${country.region}</span>
      <h3>${country.names.common}</h3>
      <dl class="country-details">
        <div>
          <dt>Capital</dt>
          <dd>${capital}</dd>
        </div>
        <div>
          <dt>População</dt>
          <dd>${formatPopulation(country.population)}</dd>
        </div>
      </dl>
    </div>
  `;

  return article;
}

function renderCountries(items) {
  countriesGrid.replaceChildren();
  resultCount.textContent = `${items.length} ${items.length === 1 ? "país encontrado" : "países encontrados"}`;

  if (items.length === 0) {
    message.textContent = "Nenhum país corresponde aos filtros selecionados.";
    message.hidden = false;
    return;
  }

  message.hidden = true;
  const fragment = document.createDocumentFragment();

  items.forEach((country) => {
    fragment.appendChild(createCountryCard(country));
  });

  countriesGrid.appendChild(fragment);
}

function applyFilters() {
  const name = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const region = regionFilter.value;

  const filteredCountries = countries.filter((country) => {
    const matchesName = country.names.common
      .toLocaleLowerCase("pt-BR")
      .includes(name);
    const matchesRegion = !region || country.region === region;

    return matchesName && matchesRegion;
  });

  renderCountries(filteredCountries);
}

async function loadCountries() {
  try {
    const response = await fetch("/countries");

    if (!response.ok) {
      throw new Error(`A API respondeu com o status ${response.status}`);
    }

    const result = await response.json();
    countries = Array.isArray(result) ? result : result?.data?.objects;

    if (!Array.isArray(countries)) {
      throw new Error("A API não retornou uma lista de países válida");
    }

    countries.sort((first, second) =>
      first.names.common.localeCompare(second.names.common, "pt-BR"),
    );

    apiStatus.textContent = "API conectada";
    apiStatus.classList.add("online");
    renderCountries(countries);
  } catch (error) {
    console.error(error);
    apiStatus.textContent = "API indisponível";
    apiStatus.classList.add("offline");
    resultCount.textContent = "Não foi possível carregar";
    message.textContent =
      "Não foi possível buscar os países. Verifique o servidor e tente novamente.";
    message.hidden = false;
  }
}

searchInput.addEventListener("input", applyFilters);
regionFilter.addEventListener("change", applyFilters);

loadCountries();
