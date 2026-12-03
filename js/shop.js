fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#node_for_insert").innerHTML = data
      .map(item => `
        <div class="col-12 col-sm-6 col-lg-3">
          <div class="card h-100">
            <img src="${item.photo}" class="card-img-top shop-img" alt="${item.name}">
            <div class="card-body d-flex flex-column">
              <h6 class="card-title">${item.name}</h6>
              <p class="card-text">${item.text}</p>
              <p class="card-text fw-bold mt-auto">${item.price} ₽</p>
            </div>
          </div>
        </div>`)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить товары:", error));
