const fruitName = document.getElementById("fruit-name");
const fruitDesc = document.getElementById("fruit-desc");
const notification = document.getElementById("notification");
const deleteButton = document.getElementById("delete");

// fruitName.innerText = ``;
// fruitDesc.innerText = ``;
// console.log(fruitId);

const getUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const fruitId = params.get("id");
  // return `http://localhost:4000/fruits/${fruitId}`;
  return `https://fruit-catalog-backend.onrender.com/fruits/${fruitId}`;
};

const fetchCurrentFruit = async () => {
  const url = getUrl();
  // console.log(url);
  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status == 404) {
        notification.style.color = `red`;
        notification.innerText = `Fruit not found`;
        deleteButton.style.display = `none`;
        return;
      } else {
        notification.style.color = `red`;
        notification.innerText = `An error occured`;
        deleteButton.style.display = `none`;
        return;
      }
    }

    const data = await response.json();
    // console.log(data);

    notification.innerText = ``;

    const fruitName = document.getElementById("fruit-name");
    const fruitDesc = document.getElementById("fruit-desc");

    fruitName.innerText = `${data.fruit.name}`;
    fruitDesc.innerText = `${data.fruit.description}`;
  } catch (err) {
    notification.style.color = `red`;
    notification.innerText = `Something went wrong `;
    deleteButton.style.display = `none`;
    return;
  }
};

const deleteFruit = async () => {
  const url = getUrl();
  
  deleteButton.addEventListener("click", async (button) => {
    button.preventDefault();
    try {
      const response = await fetch(url, {
        method: "DELETE",
      });
      if (!response.ok) {
        notification.style.color = `red`;
        notification.innerText = `An error occured`;
        deleteButton.style.display = `none`;
        fruitName.innerText = ``;
        fruitDesc.innerText = ``;
        return;
      }

      const data = await response.json();
      console.log(data);

      notification.style.color = `green`;
      notification.innerText = `${data.message}`;
      fruitName.innerText = ``;
      fruitDesc.innerText = ``;

      setTimeout(() => {
        location.href = `./index.html`;
      }, 5000);
    } catch (err) {
      notification.style.color = `red`;
      notification.innerText = `Something went wrong `;
      deleteButton.style.display = `none`;
      fruitName.innerText = ``;
      fruitDesc.innerText = ``;
      return;
    }
  });
};

document.addEventListener("DOMContentLoaded", async () => {
  await fetchCurrentFruit();
  await deleteFruit();
});
