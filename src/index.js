//index.js 
import './styles.css'
import {form,inputError,input,fetchWeather,temp} from './dom.js'

// window.addEventListener('DOMContentLoaded', loadDefault);

// function loadDefault(){
//     fetchWeather(encodeURIComponent('Haifa',temp))
// }

form.addEventListener('submit',function(event){
    event.preventDefault();
    if(!input.validity.valid){ 
        showError();
    } else{ 
        inputError.textContent = '';
        console.log(temp.textContent)
        if(temp.textContent === 'celsius'){ 
            fetchWeather(encodeURIComponent(input.value),'metric')
        }else if (temp.textContent === 'fahrenheit'){ 
            fetchWeather(encodeURIComponent(input.value),'us')
        }
    } 

})

function showError(){ 
    if(input.validity.tooShort || input.validity.valueMissing){ 
        inputError.textContent = "City name must be atleast 1 character long."; 
    } 
}

