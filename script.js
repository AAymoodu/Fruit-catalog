const fetchFruits = async () => {
  // const url = "http://localhost:4000/fruits/";
  const url = "https://fruit-catalog-backend.onrender.com/fruits/";
  try {
    const response = await fetch(url);
    const data = await response.json();
    // console.log(data);
    const fruits = data.fruits;
    console.log(fruits);
    const tbody = document.getElementById("table-body");
    console.log(tbody);
    tbody.innerHTML = "";

    fruits.forEach((fruit) => {
      // console.log(fruit);
      const tr = document.createElement("tr");
      tr.innerHTML = `
     <td>
     <span class="fruit-name">${fruit.name}</span>
     </td>
              <td>
                <span class="fruit-desc"
                  >${fruit.description}</span
                >
              </td>
              <td class="col-actions">
                <div class="actions-group">
                  <a href="edit.html?id=${fruit._id}" class="btn-text edit">Edit</a>
                  <a href="delete.html?id=${fruit._id}" class="btn-text delete"
                    >Delete</a
                  >
                </div>
              </td>
    `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    alert("Something went wrong");
    const tbody = document.getElementById("table-body");
    tbody.innerHTML = `<tr>
              <td style="text-align: center;" colspan="3">
                <span class="fruit-desc">Something went wrong</span>
              </td>
            </tr>`;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  fetchFruits();
});
