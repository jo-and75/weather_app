//dom.js
import {weatherData} from './weather.js'; 

export const form = document.getElementById('form');
export const inputError = document.getElementsByClassName('error')[0];
export const input = document.getElementById('search'); 
const content = document.getElementById('content');  
const setBtn = document.getElementById('settings');
const tempUnits = ['celsius','fahrenheit']
let currTemp = tempUnits[0];
let toggleSettings = false; //controls settings list
const setContainer = document.getElementById('settingsLst');
setContainer.style.display = 'none';




setBtn.addEventListener('click',function(){ 
    if (!toggleSettings){ 
        toggleSettings = true;
        setContainer.style.display = 'flex';
    }else{ 
        toggleSettings = false; 
        setContainer.style.display = 'none';
    } 

})

export async function fetchWeather(city){ 
    const result = new weatherData(city);
    const response = await result.getWeather(); 
    if(!response.ok){ 
        console.log('Failed\n' + response.message)
    }else{ 
        const data = await response.json()
        console.log(data);
        // content.innerHTML = data.icon;
        displayTopSec(data);
    }
} 

function displayData(data){ 
    
} 

function displayTopSec(data){
    const article = document.createElement('article');
    const sp = document.createElement('span');
    const sp1 = document.createElement('span');
    const sp2 = document.createElement('span');
    const p1 = document.createElement('p'); 
    const p2 = document.createElement('p');
    sp.textContent = ' Current conditions ' + data.currentConditions.temp; 
    sp1.innerHTML = ' <b>Min</b> ' +  data.days[0].tempmin;
    sp2.innerHTML = ' <b>Max</b> ' + data.days[1].tempmax;
    p1.textContent = 'Current conditions: ' + data.currentConditions.conditions;
    p2.textContent = ' Feels like ' + data.currentConditions.feelslike;
    
    // article.textContent = data.address;
    article.append(sp,sp1,sp2,p1,p2);
    // article.append(sp);
    content.append(article); 
}

// function displayMidSec(data){ 
//     const article = document.createElement('article'); 
//     const fields = ['Chance of rain','Wind','UV Index','Pressure','Humidity','Gusts']
//     const values = [data.conditions.precip,data.conditions.windspeed,data.conditions.]
// }

//Top Section 

