console.log("hii everyone");

const API_KEY = "d1845658f92b31c64bd94f06f7188c9c";

async function fetchweatherdetails() {
  try {
    let city = "goa";
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=$(API_KEY}&units=metric`
    );

    const data = await response.json();
    console.log("Weather data:-> ", data);

    // let newPara = document.createElement("p");
    // newPara.textContent = `${data?.main?.temp.toFixed(2)} C`;

    // document.appendChild(newPara);

    // basically this is for rendoring the data
    rendorWeather(data);
  } 
  
  catch (err) {
    console.log("error");
  }

}

async function getCustomWeatherDetails() {
try{
    
    let latitude = 15.6333;
    let longitude = 18.3333;

    let result = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude} &lon=${longitude}&appid=$(API_KEY}&units=metric`);
    let data = await data.json();

    console.log(data);
}

catch(err){
    console.log("Error found", err)
}
}

function getLocation()
{
    if(navigator.geolocation)
    {
        navigator.geolocation.getCurrentPosition(showposition);
    }
    else {
        console.log("No geoLocation Support");
    }
}

function showposition(position){
let lat = position.coords.latitude;
let longi = position.coords.longitude;

console.log(lat);
console.log(longi);
}