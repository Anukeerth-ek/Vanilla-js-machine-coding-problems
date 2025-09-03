// const restaurants = [
//      { name: "Aroma Bites", rating: 4.5 },
//      { name: "Spice Villa", rating: 4.0 },
//      { name: "Urban Cafe", rating: 4.8 },
// ];
// const listEl = document.getElementById("list");
// const searchEl = document.getElementById("search");
// const sortEl = document.getElementById("sort");

// function renderList(items) {
//      listEl.innerHTML = items.map((r) => `<li>${r.name} — ⭐ ${r.rating}</li>`).join("");
// }

// function updateList() {
//      const term = searchEl.value.toLowerCase();
//      const filtered = restaurants
//           .filter((r) => r.name.toLowerCase().includes(term))
//           .sort((a, b) => (sortEl.value === "rating" ? b.rating - a.rating : a.name.localeCompare(b.name)));
//      renderList(filtered);
// }

// searchEl.addEventListener("input", updateList);
// sortEl.addEventListener("change", updateList);

// updateList();

const restaurantsNames = [
     { name: "Aroma Bites", rating: 4.5 },
     { name: "Spice Villa", rating: 4.0 },
     { name: "Urban Cafe", rating: 4.8 },
];

const searchEl = document.getElementById("search");
const selectEl = document.getElementById("selectTag");
const listEl = document.getElementById("list");

const renderList = (restaurentLists) => {
     listEl.innerHTML = restaurentLists.map((item) => `<li>${item.name} - ⭐${item.rating}</li>`).join("");
};

const updateList = () => {
     const searchTerm = searchEl.value.toLowerCase();

     const filteredData = restaurantsNames
          .filter((restaurent) => restaurent.name.toLowerCase().includes(searchTerm))
          .sort((a, b) => (selectEl.value === "rating" ? b.rating - a.rating : a.name.localeCompare(b.name)));

     renderList(filteredData);
};

const initialData = [...restaurantsNames].sort((a, b) => b.rating - a.rating);
renderList(initialData);

searchEl.addEventListener("input", updateList);
selectEl.addEventListener("change", updateList);
updateList();
