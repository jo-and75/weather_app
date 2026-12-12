//index.js 
import './styles.css'
import {weatherData} from './weather.js'; 
import {form,inputError,input} from './dom.js'


form.addEventListener('submit',function(event){
    event.preventDefault();
    if(!input.validity.valid){ 
        showError();
    } else{ 
        inputError.textContent = '';
        fetchWeather(encodeURIComponent(input.value))
        form.reset();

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
        console.log('Failed\n' + response.message)
    }else{ 
        const data = await response.json()
        console.log(data);
    }
}