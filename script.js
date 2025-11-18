let btn = document.querySelector("button");
btn.onclick = function () {
  // link the inputs in the Html
  let lat = document.querySelector("#one");
  let lon = document.querySelector("#two");
  let result = document.querySelector(".myh5One");
  let resultTwo = document.querySelector(".myh5Two");
  let resultThree = document.querySelector(".myh5Three");

  // Getting the value of the input
  let lonValue = lon.value;
  let latValue = lat.value;
  // Getting the Api Weather

  const apiKey = "d3afa62210b3e6f5fbc861f503c9e098";
  async function weather() {
    let url = `https://api.openweathermap.org/data/2.5/weather?lat=${latValue}&lon=${lonValue}&appid=${apiKey}`;
    try {
      let response = await fetch(url);
      console.log(response);
      if (!response.ok) {
        console.log("Api in not successfull");
      }
      let data = await response.json();
      console.log(data);
      result.textContent = `
      City = ${data.name}
      `;
      resultTwo.textContent = `
      Temperature = ${data.main.temp} 
      `;
      resultThree.textContent = `
      Weather Condtion = ${data.weather[0].description} 
      `;
    } catch (error) {
      console.log(error);
    }
  }
  weather();
};
