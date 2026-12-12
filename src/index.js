//index.js 
import './styles.css'
import {form,inputError,input,fetchWeather} from './dom.js'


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

