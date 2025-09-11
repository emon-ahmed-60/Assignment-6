const manageSpinner = (status) => {
  if (status) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("card-section").classList.add("hidden");
  } else {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("card-section").classList.remove("hidden");
  }
};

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
                <button onclick="showModal(${
                  data.id
                })" class="btn bg-[#DCFCE7] text-[#15803d] rounded-full "> ${
      data.category
    } </button>
                <p class="font-semibold"> <i class="fa-solid fa-bangladeshi-taka-sign"></i> <span> ${
                  data.price
                } </span> </p>
              </div>
              <button class="btn bg-[#15803d] text-white mt-3 rounded-full add-to-cart-btn">Add To Cart</button>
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
    .then((res) => res.json())
    .then((data) => displayModal(data.plants));
};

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
  `;
  document.getElementById("my_modal_5").showModal();
};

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
              <button class="btn bg-[#15803d] text-white mt-3 rounded-full add-to-cart-btn">Add To Cart</button>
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

document.getElementById("card-section").addEventListener("click", (e) => {
  const addToCartContainer = document.getElementById("add-to-cart-container");
  if (e.target.className.includes("add-to-cart-btn")) {
    document.getElementById("total-section").classList.remove("hidden");
    document.getElementById("total-section").classList.add("flex");
    const treeName = e.target.parentNode.children[1].innerText;
    const treePrice = Number(
      e.target.parentNode.children[3].children[1].children[1].innerText
    );

    const card = document.createElement("div");
    card.innerHTML = `
              <div
                class="box bg-[#F0FDF4] flex items-center justify-between py-2 px-3 rounded-lg"
              >
                <div class="">
                  <h1> ${treeName} </h1>
                  <p>
                    <i class="fa-solid fa-bangladeshi-taka-sign"></i>
                    <span> ${treePrice} </span>
                  </p>
                </div>
                <i class="fa-solid fa-xmark cursor-pointer delete-icon"></i>
              </div>
    `;
    addToCartContainer.appendChild(card);

    const totalPrice = Number(document.getElementById("total-price").innerText);
    const currentTotal = totalPrice + treePrice;
    document.getElementById("total-price").innerText = currentTotal;
  }
});

document
  .getElementById("add-to-cart-container")
  .addEventListener("click", (e) => {
    if (e.target.className.includes("delete-icon")) {
      e.target.parentNode.parentNode.innerHTML = "";
      const totalPrice = Number(
        document.getElementById("total-price").innerText
      );
      const treePrice = Number(
        e.target.parentNode.children[0].children[1].children[1].innerText
      );
      const currentTotal = totalPrice - treePrice;
      document.getElementById("total-price").innerText = currentTotal;
    }
  });

loadCategories();
