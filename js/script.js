const myHeaders = new Headers();
myHeaders.append("x-apisports-key", "540c6a266b394e0ea902cda9c4292695");

const requestOptions = {
  method: "GET",
  headers: myHeaders,
  redirect: "follow",
};


const btn1 = document.getElementById("leaguesBtn");
btn1.addEventListener("click", function () {
  fetch("https://v3.football.api-sports.io/leagues", requestOptions)
    .then((response) => response.json())
    .then((result) => {
      console.log(result);
      const content = document.getElementById("content");
      content.innerHTML = "";
      const ul = document.createElement("ul");
      const count = Math.min(400, result.response.length);
      topLeagues = result.response.slice(0, count);
      for (let i = 0; i < count; i++) {
        const li = document.createElement("li");
        li.textContent = result.response[i].league.name;
        ul.appendChild(li);
      }
      content.appendChild(ul);
    })
    .catch((error) => console.log("error", error));
});


const btn2 = document.getElementById("countryBtn");
btn2.addEventListener("click", function () {
  fetch("https://v3.football.api-sports.io/teams/countries", requestOptions)
    .then((response) => response.json())
    .then((result) => {
      console.log(result);
      const content = document.getElementById("content");
      content.innerHTML = "";
      const ul = document.createElement("ul");
      const count = Math.min(400, result.response.length);
      for (let i = 0; i < count; i++) {
        const li = document.createElement("li");
        li.textContent = result.response[i].name ?? JSON.stringify(result.response[i]);
        ul.appendChild(li);
      }
      content.appendChild(ul);
    })
    .catch((err) => console.log("error", err));
});

