const addFruits = async () => {
  const form = document.getElementById("fruit-form");
  console.log(form);
  const errDiv = document.querySelector("#errors");
  console.log(errDiv);

  // const url = "http://localhost:4000/fruits/";
  const url = "https://fruit-catalog-backend.onrender.com/fruits/";

  form.addEventListener("submit", async (form) => {
    form.preventDefault();

    const fruitName = document.getElementById("fruit-name").value;
    const fruitDesc = document.getElementById("fruit-desc").value;
    const payload = { name: fruitName, description: fruitDesc };
    console.log(fruitName, fruitDesc);

    const accessToken = localStorage.getItem("accesstoken");
    // console.log(accessToken);

    try {
      const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${accessToken}`,
        },
      });
      const data = await response.json();
      if (!response.ok) {
        errDiv.innerHTML = `<p style="text-align: center; color: red">${data.error}</p>`;
        return;
      }
      if (response.ok) {
        errDiv.innerHTML = `<p style="text-align: center; color: green">Form Submitted successfully</p>`;
      }
      console.log(data);

      //   Means it was Successful
      location.href = "./index.html";
    } catch (err) {
      errDiv.innerHTML = `<p style="text-align: center; color: red">Something Went wrong</p>`;
      console.log("Something Went wrong");
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  addFruits();
});
