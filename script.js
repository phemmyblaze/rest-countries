const countriesEl = document.getElementById("countries");
toggleBtn = document.getElementById("toggle");
filterBtn = document.getElementById("filter");
regionFilter = filterBtn.querySelector("li");
searchEl = document.getElementById("search");
modal = document.getElementById("modal");
closeBtn = document.getElementById("close");
noResult = document.getElementById("noresult");
loader = document.getElementById("card-loader");

noResult.style.display = "none";

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

getCountries();

async function getCountries() {
  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error("Failed to load data from endpoint");
    const countries = await res.json();

    displayCountries(countries);
    console.log(countries);
  } catch (err) {
    loader.innerHTML = `<p class="error">${err.message}</p>`;
    console.error(err);
  }
}

function displayCountries(countries) {
  loader.style.display = "none";
  noResult.style.display = "none";
  countriesEl.innerHTML = "";

  if (!countries.length) {
    noResult.style.display = "flex";
    return;
  }

  countries.forEach((country) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const pop = (country.population || 0).toLocaleString();
    card.innerHTML = `
   <div class="card-img">
        <img src="${country.flag}" alt="Flag of ${country.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <h3 class="country-name">${country.name}</h3>
        <p><strong>Population:</strong> ${pop}</p>
        <p class="country-region"><strong>Region:</strong> ${country.region}</p>
        <p><strong>Capital:</strong> ${country.capital || "—"}</p>
      </div>
    
    `;

    countriesEl.appendChild(card);
  });
}
