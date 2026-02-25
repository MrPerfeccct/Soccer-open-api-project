const myHeaders = new Headers();
myHeaders.append("x-apisports-key", "540c6a266b394e0ea902cda9c4292695");

const requestOptions = {
  method: 'GET',
  headers: myHeaders,
  redirect: 'follow'
};

fetch("https://v3.football.api-sports.io/leagues", requestOptions)
  .then(response => response.text())
  .then(result => console.log(result))
  .catch(error => console.log('error', error));