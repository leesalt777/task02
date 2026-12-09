fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li style="width: 210px" class="d-flex flex-column m-1 p-1 border bg-body">
          <img style="width: 180px" class="align-self-center"
               src="${product.img}" alt="${product.title}">
          <h6 class="card-subtitle">${product.title}</h6>
          <p class="card-text">Год публикации: ${product.year}</p>
          <p class="card-text">${product.description}<br>Цена ${product.price} р.</p>
          <input type="hidden" name="id" value="${product.id}">
          <p class="card-text">Заказать
          <input class="w-25" type="number" name="amount" value="0" min="0">
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить книги:", error));
  const form = document.querySelector("#UserEnter");

form.addEventListener("formdata", event => {
    const data = event.formData;

    data.delete("id");
    data.delete("amount");

    form.querySelectorAll("li").forEach(book => {
        const id = book.querySelector('[name="id"]').value;
        const amount = book.querySelector('[name="amount"]').value;

        if (Number(amount) > 0) {
            data.append("id", id);
            data.append("amount", amount);
        }
    });
});
