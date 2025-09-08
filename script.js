const loadCategories = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayCategoriesList(data.categories));

  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => showCards(data.plants));
};

const showCards = (datas) => {
  const cardContainer = document.getElementById("card-section");

  datas.forEach((data) => {
    const card = document.createElement("div");
    card.innerHTML = `
         <div class="card p-4 bg-white rounded-lg h-fit">
              <img src="${data.image}" alt="" class="h-36 w-full">
              <h1 class="font-semibold text-xl mt-3"> ${data.name} </h1>
              <p class="text-sm text-[#1f293780] my-2"> ${data.description.substring(
                0,
                80
              )} ... </p>
              <div class="flex items-center justify-between">
                <button class="btn bg-[#DCFCE7] text-[#15803d] rounded-full "> ${
                  data.category
                } </button>
                <p class="font-semibold"> <i class="fa-solid fa-bangladeshi-taka-sign"></i> <span> ${
                  data.price
                } </span> </p>
              </div>
              <button class="btn bg-[#15803d] text-white mt-3 rounded-full">Add To Cart</button>
            </div>        
        `;
    cardContainer.appendChild(card);
  });
};

const removeActive = () => {
  document
    .querySelectorAll(".trees")
    .forEach((tree) => tree.classList.remove("active"));
};

// {
//     "id": 4,
//     "image": "https://i.ibb.co.com/1YzsVWjm/Gulmohar-min.jpg",
//     "name": "Gulmohar",
//     "description": "Known as the ‘Flame of the Forest’, this tree bursts into a vibrant display of red flowers every summer. Perfect for beautifying avenues and gardens.",
//     "category": "Flowering Tree",
//     "price": 400
// }

const displayEachCategorie = (datas) => {
  const cardContainer = document.getElementById("card-section");
  cardContainer.innerHTML = "";
  datas.forEach((data) => {
    const card = document.createElement("div");
    card.innerHTML = `
         <div class="card p-4 bg-white rounded-lg h-fit">
              <img src="${data.image}" alt="" class="h-36 w-full">
              <h1 class="font-semibold text-xl mt-3"> ${data.name} </h1>
              <p class="text-sm text-[#1f293780] my-2"> ${data.description.substring(
                0,
                80
              )} ... </p>
              <div class="flex items-center justify-between">
                <button class="btn bg-[#DCFCE7] text-[#15803d] rounded-full "> ${
                  data.category
                } </button>
                <p class="font-semibold"> <i class="fa-solid fa-bangladeshi-taka-sign"></i> <span> ${
                  data.price
                } </span> </p>
              </div>
              <button class="btn bg-[#15803d] text-white mt-3 rounded-full">Add To Cart</button>
            </div>        
        `;
    cardContainer.appendChild(card);
  });
};

const displayCards = (id) => {
  removeActive();
  document.querySelector(`#categori-name-${id}`).classList.add("active");

  const url = `https://openapi.programming-hero.com/api/category/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayEachCategorie(data.plants));
};

const displayCategoriesList = (datas) => {
  const allCategories = document.getElementById("categories");
  allCategories.innerHTML = "";
  datas.forEach((data) => {
    const li = document.createElement("li");
    li.innerHTML = `
              <div id="categori-name-${data.id}" onclick="displayCards(${data.id})" class="text-[#1f2937] py-2 px-2.5 rounded-sm w-full mt-2 trees cursor-pointer">  ${data.category_name}  </div>  
        `;
    allCategories.appendChild(li);
  });
};

loadCategories();
