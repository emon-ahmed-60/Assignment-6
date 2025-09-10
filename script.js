const manageSpinner = (status) => {
  if(status){
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("card-section").classList.add("hidden");
  } else{
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("card-section").classList.remove("hidden");
  }
}

const loadCategories = () => {
  manageSpinner(true);
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayCategoriesList(data.categories));

  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => showCards(data.plants));
};

const showCards = (datas) => {
  const cardContainer = document.getElementById("card-section");
  manageSpinner(false);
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
                <button onclick="showModal(${data.id})" class="btn bg-[#DCFCE7] text-[#15803d] rounded-full "> ${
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

const showModal = (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  fetch(url)
  .then(res => res.json())
  .then(data => displayModal(data.plants));
}

const displayModal = (data) => {
  const modalBox = document.getElementById("modalBox");
  modalBox.innerHTML = `
              <h1 class="font-bold text-2xl"> ${data.name} </h1>
              <img src="${data.image}" alt="" class="h-48 w-full rounded-xl my-4" />
              <h3><span class="font-bold">Category : </span> ${data.category} </h3>
              <p><span class="font-bold">Price : <i class="fa-solid fa-bangladeshi-taka-sign"></i></span>${data.price}</p>
              <p>
                <span class="font-bold">Description : </span>
                ${data.description}
              </p>
  `
  document.getElementById("my_modal_5").showModal();
}

const displayEachCategorie = (datas) => {
  const cardContainer = document.getElementById("card-section");
  cardContainer.innerHTML = "";
  manageSpinner(false);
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
                <button onclick="showModal(${
                  data.id
                })" class="btn bg-[#DCFCE7] text-[#15803d] rounded-full"> ${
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
  manageSpinner(true);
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
  manageSpinner(false);
  datas.forEach((data) => {
    const li = document.createElement("li");
    li.innerHTML = `
              <div id="categori-name-${data.id}" onclick="displayCards(${data.id})" class="text-[#1f2937] py-2 px-2.5 rounded-sm w-full mt-2 trees cursor-pointer hover:bg-[#DCFCE7]">  ${data.category_name}  </div>  
        `;
    allCategories.appendChild(li);
  });
};

loadCategories();
