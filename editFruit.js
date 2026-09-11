async function getFruitUrl() {
  const params = new URLSearchParams(window.location.search);
  const fruitId = params.get("id");
  return `https://fruit-catalog-backend.onrender.com/fruits/${fruitId}`;
}

async function fetchCurrentFruit() {
  const url = await getFruitUrl();
  const formDiv = document.querySelector("div.form-card");
  // console.log(formDiv);
  try {
    const response = await fetch(url);
    const data = await response.json();
    //   console.log(data);
    if (!response.ok) {
      if (response.status == 404) {
        formDiv.innerHTML = `<p style="text-align:center;">Fruit not found</p>`;
        return;
      } else {
        formDiv.innerHTML = `<p style="text-align:center;">An error occured</p>`;
        return;
      }
    }

    const nameInput = document.getElementById("fruit-name");
    const descInput = document.getElementById("fruit-desc");
    nameInput.value = data.fruit.name;
    descInput.value = data.fruit.description;
  } catch {
    formDiv.innerHTML = `<p style="text-align:center;">Something Went Wrong</p>`;
    return;
  }
}

async function updateFruit() {
  const url = await getFruitUrl();

  const form = document.getElementById("fruit-form");
  form.addEventListener("submit", async (form) => {
    form.preventDefault();
    const name = document.getElementById("fruit-name").value;
    const description = document.getElementById("fruit-desc").value;

    const payload = {
      name,
      description,
    };
    // if (localStorage.getItem("accesstokens")) {
    //   const accessTokens = localStorage.getItem("accesstokens");
    //   console.log(accessTokens);
    //   return;
    // }
    const accessToken = localStorage.getItem("accesstoken");
    console.log(accessToken);
    // return;
    try {
      const response = await fetch(url, {
        method: "PATCH",
        body: JSON.stringify(payload),
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${accessToken}`,
        },
      });

      const data = await response.json();
      // console.log(data);

      console.log(data);
      if (!response.ok) {
        if (response.status == 401) {
          location.href = "./login.html";
          return;
        }
        return (errDiv.innerHTML = `<p style="text-align: center; color: red">${data.error}</p>`);
      }
      //   Means it was Successful
      location.href = "./index.html";
    } catch (err) {
      formDiv.innerHTML = `<p style="text-align:center;">Something Went Wrong</p>`;
      return;
    }
  });
}

document.addEventListener("DOMContentLoaded", async function () {
  await fetchCurrentFruit();
  await updateFruit();
});
