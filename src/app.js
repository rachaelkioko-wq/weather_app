const city ="Nairobi";

const url =`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error("Something went wrong:", error);
  });
