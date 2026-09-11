async function refreshTokenAtIntervals() {
  //   const refreshToken = localStorage.getItem("refreshToken");

  setInterval(() => {
    refreshTokenFunction();
  }, 240000);
}
async function refreshTokenFunction() {
  const refreshToken = localStorage.getItem("refreshtoken");
  if (!refreshToken) {
    location.href = "./login.html";
    return;
  }
//   const url = `http://localhost:4000/users/token/refresh`;
  const url = `https://fruit-catalog-backend.onrender.com/users/token/refresh`;
  const payload = {
    refreshToken,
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
    if (!response.ok) {
      if (response.status == 401) {
        location.href = "./login.html";
        return;
      }
      //   Something Went Wrong
      return;
    }
    //   console.log(data);
    localStorage.setItem("accesstoken", data.accessToken);
  } catch (err) {
    //   Something Went Wrong
  }
}
document.addEventListener("DOMContentLoaded", refreshTokenAtIntervals);
