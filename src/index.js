//index.js 
import './styles.css'
import {weatherData} from './weather.js'; 

const form = document.getElementById('form');
const inputError = document.getElementsByClassName('error')[0];
const input = document.getElementById('search');

form.addEventListener('submit',function(event){
    event.preventDefault();
    if(!input.validity.valid){ 
        showError();
    } else{ 
        inputError.textContent = '';
        fetchWeather(encodeURIComponent(input.value))

    } 

})

function showError(){ 
    if(input.validity.tooShort || input.validity.valueMissing){ 
        inputError.textContent = "City name must be atleast 1 character long."; 
    } 
}

async function fetchWeather(city){ 
    const result = new weatherData(city);
    const response = await result.getWeather(); 
    if(!response.ok){ 
        console.log(response)
    }else{ 
        console.log(response);
    }
}