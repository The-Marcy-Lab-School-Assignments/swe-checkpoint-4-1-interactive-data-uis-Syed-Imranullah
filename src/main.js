import {
  getProducts,
  getProductById,
  searchProducts,
} from "./fetch-helpers.js";

import { renderProducts, renderProductDetails } from "./dom-helpers.js";

const errorMessage = document.getElementById("error-message");
const productList = document.getElementById("products-list");
const form = document.getElementById("search-form");

getProducts().then((result) => {
  if (result.error) {
    errorMessage.textContent = result.error;
  } else {
    renderProducts(result.data.products);
    errorMessage.textContent = "";
  }
});

productList.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  const id = li.dataset.productId;

  getProductById(id).then((result) => {
    if (result.error) {
      errorMessage.textContent = result.error;
    } else {
      renderProductDetails(result.data);
      errorMessage.textContent = "";
    }
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formQ = form.elements.query.value;
  const result = await searchProducts(formQ);
  if (result.error) {
    errorMessage.textContent = result.error;
  } else {
    renderProducts(result.data.products);
    errorMessage.textContent = "";
  }
  form.reset()
});
