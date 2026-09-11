async function app() {
  const loginForm = document.getElementById("login-form");
  // const url = `http://localhost:4000/users/signin`;
  const url = `https://fruit-catalog-backend.onrender.com/users/signin`;
  const errDiv = document.getElementById("error");

  loginForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const loginId = document.getElementById("login-id").value;
    const password = document.getElementById("login-password").value;
    errDiv.innerHTML = ``;

    const payload = {
      usernameOrEmail: loginId,
      password,
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
          "content-type": "application/json",
        },
      });
      const data = await response.json();
      console.log(data);

      if (!response.ok) {
        errDiv.innerHTML = `<p style="color: red; text-align: center;">${data.detail}</p>
`;
        return;
      }

      localStorage.setItem("accesstoken", data.accessToken);
      localStorage.setItem("refreshtoken", data.refreshToken);
      console.log(localStorage);

      location.href = `./index.html`;
    } catch (error) {
      errDiv.innerHTML = `<p style="color: red; text-align: center;">Something Went Wrong</p>
`;
    }
  });
}
document.addEventListener("DOMContentLoaded", app);
