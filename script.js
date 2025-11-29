let allCountries = [];

async function loadCountries() {
  const res = await fetch(
    'https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital'
  );
  allCountries = await res.json();
  displayCountries(allCountries);
}
loadCountries();


function displayCountries(countries) {
  const container = document.getElementById("countries");
  container.innerHTML = "";

  countries.forEach(country => {
    const card = document.createElement("div");
    card.className =
      "bg-white shadow-md rounded-lg p-5 hover:shadow-xl transition";

    card.innerHTML = `
      <img src="${country.flags.png}"
           class="w-full h-40 object-cover rounded mb-4" />

      <h2 class="text-xl font-bold mb-2">${country.name.common}</h2>

      <p><b>Population:</b> ${country.population.toLocaleString()}</p>
      <p><b>Region:</b> ${country.region}</p>
      <p><b>Capital:</b> ${country.capital?.[0] || "N/A"}</p>
    `;

    container.appendChild(card);
  });
}


document.getElementById("searchInput").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = allCountries.filter(country =>
    country.name.common.toLowerCase().includes(value)
  );

  displayCountries(filtered);
});


document.getElementById("regionFilter").addEventListener("change", (e) => {
  const region = e.target.value;

  if (region === "") {
    displayCountries(allCountries);
  } else {
    const filtered = allCountries.filter(country => country.region === region);
    displayCountries(filtered);
  }
});
