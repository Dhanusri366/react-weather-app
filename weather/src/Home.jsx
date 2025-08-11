import { useRef, useEffect, useState } from "react"
import { API_KEY } from "./data"


function Home(){

   const [city,setCity] = useState("");
   const [errors,setErrors] = useState("");
   const [data,setData] = useState([]);
   const tempref = useRef(null);
   const humref = useRef(null);
   const desref = useRef(null);
   const emref = useRef(null);
const[show,setShow] =useState(false)
   

async function fetchWeather(city){
  const  weatherUrl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
  fetch(weatherUrl).then(res=>res.json()).then(data=>{
    setData(data)
   console.log(data)
  displayinfo(data)})
  
 
   
}


function fetchcity(city){
  if(city){
try{
  setShow(true)
  fetchWeather(city);

}
catch(error){
  
  displayError(error)
}
  }
  else{
    displayError("please enter city")
  }

}
function displayinfo(data){
tempref.current.textContent =`${data.main.temp}°F`
humref.current.textContent=`Humidity:${data.main.humidity}%`
desref.current.textContent=`${data.weather[0].description}`
emref.current.textContent =getemoji(data.weather[0].id)
}

function getemoji(id){
 if (id >= 200 && id < 300) return '⛈️'; // Thunderstorm
  if (id >= 300 && id < 400) return '🌦️'; // Drizzle
  if (id >= 500 && id < 600) return '🌧️'; // Rain
  if (id >= 600 && id < 700) return '❄️'; // Snow
  if (id >= 700 && id < 800) return '🌫️'; // Atmosphere (fog, mist, etc.)
  if (id === 800) return '☀️';              // Clear sky
  if (id === 801) return '🌤️';              // Few clouds
  if (id === 802) return '⛅';               // Scattered clouds
  if (id === 803 || id === 804) return '☁️'; // Broken/overcast clouds
  return '❓'; 
}

function displayError(message){
setErrors(message);
}
function handleinput(event){
  if(event.target.value === ""){
  setShow(false)
  }
  setCity(event.target.value)
}
    return(<>
    <input type="text" value={city}  onChange={handleinput} placeholder="enter your city" />
    <button onClick={()=>{
       
        fetchcity(city)
           }}>find weather</button>
<p>{``}</p>
<div className="container" >
  <h1 className="cityname">{`${city}`}</h1>
  {show &&(<>
  <p className="temperature" ref={tempref}></p>
  <p className="humidity" ref={humref}></p>
  <p className="description" ref={desref}></p>
  <p className="emoji" ref={emref}></p>
  <p className="errordisplay">{`${errors}`}</p>
  </>)}
    
</div>
    </>)
}
export default Home