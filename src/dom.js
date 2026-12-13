//dom.js
import {weatherData} from './weather.js'; 

export const form = document.getElementById('form');
export const inputError = document.getElementsByClassName('error')[0];
export const input = document.getElementById('search'); 

const top = document.getElementById('top'); 
const mid = document.getElementById('mid'); 
const bottom = document.getElementById('bottom');

function clearPage(){ 
    const sections = [top,mid,bottom]; 
    for (const val of sections){ 
        val.innerHTML = '';
    }
}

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
    clearPage();
    const result = new weatherData(city);
    const response = await result.getWeather(); 
    if(!response.ok){ 
        console.log('Failed\n' + response.message)
    }else{ 
        const data = await response.json()
        console.log(data);
        displayTopSec(data);
        displayMidSec(data.currentConditions);
        displayFooter(data);
    }
} 


function createEl(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = text;
    el.classList.add(className);
    return el;
}

function displayTopSec(data) {

    top.append(
        createEl('span', `${Math.round(data.currentConditions.temp)}°`, 'temp'),
        createEl('span', `Min ${Math.round(data.days[0].tempmin)}°`, 'min'),
        createEl('span', `Max ${Math.round(data.days[0].tempmax)}°`, 'max'),
        createEl('span', data.currentConditions.conditions,'currCons'),
        createEl('span', `Feels like ${Math.round(data.currentConditions.feelslike)}°`,'feelslike')
    );
}

function displayMidSec(data){ 
    mid.append(
        createEl('span',`Chance of rain:\n${Math.round(data.precipprob)}%`,'precip'),
        createEl('span',`Wind: ${Math.round(data.windspeed)}km/h`,'wind'),
        createEl('span',`UV index: ${Math.round(data.uvindex)}`,'uvIndex'),
        createEl('span',`Sunrise: ${data.sunrise}`,'sunrise'),
        createEl('span',`Humidity: ${Math.round(data.humidity)}%`,'humidity'),
        createEl('span',`Gust: ${data.windgust}km/h`,'gust'),
        createEl('span',`Pressure: ${Math.round(data.pressure)}pa`,'pressure'),
        createEl('span',`Sunset: ${data.sunset}`,'sunset')
    ); 
}

function displayFooter(data){ 
    const days = [data.days[1],data.days[2],data.days[3]]
    for (const day of days){ 
        createCard(day);
    }
} 

function createCard(arr){ 
    const article = document.createElement('article');
    const date = new Date(arr.datetime);
    article.classList.add('card');
    article.append(
        createEl('span',date.toLocaleDateString('en-US',{weekday:'short'}),'day'),  
        createEl('span',date.getDate(),'date'),  
        createEl('span',date.toLocaleDateString('en-US',{month:'short'}),'month'),
        createEl('span',`Min: ${Math.round(arr.tempmin)} `,'min'),
        createEl('span',`Max: ${Math.round(arr.tempmax)} `,'max')  
    ); 
    bottom.append(article);

}

//Top Section 

