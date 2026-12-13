//dom.js
import {weatherData} from './weather.js'; 

//exports
export const form = document.getElementById('form');
export const inputError = document.getElementsByClassName('error')[0];
export const input = document.getElementById('search'); 
export async function fetchWeather(city){ 
    clearPage();
    const result = new weatherData(city);
    const response = await result.getWeather(); 
    if(!response.ok){ 
        inputError.textContent = 'Unable to find city, please try again';
    }else{ 
        inputError.textContent = '';
        const data = await response.json()
        console.log(data);
        displayTopSec(data);
        displayMidSec(data.currentConditions);
        displayFooter(data);
    }
} 

//sections
const body = document.querySelector('body');
body.classList.add('light');
const top = document.getElementById('top'); 
const mid = document.getElementById('mid'); 
const bottom = document.getElementById('bottom');

function clearPage(){ 
    const sections = [top,mid,bottom]; 
    for (const val of sections){ 
        val.innerHTML = '';
    }
} // clears page
const tempUnits = ['celsius','fahrenheit']
const setBtn = document.getElementById('settings');
const temp = document.getElementById('temp');
const bgColor = document.getElementById('bgcolor');
let toggleSettings = false; //controls settings list 
temp.textContent = tempUnits[0];
bgColor.textContent = 'light';
const fahr = '°F';
const cel = '°C';
let units = cel;

const setLst = document.getElementById('settingsLst');
setLst.style.display = 'none';

setLst.addEventListener('click',function(event){
    if(event.target.id === 'temp'){ 
        if (temp.textContent === tempUnits[0]){ 
            temp.textContent = tempUnits[1];
        }else{ 
            temp.textContent = tempUnits[0];
        }
    } else if(event.target.id === 'bgcolor'){ 
        if(bgColor.textContent === 'light'){ 
            bgColor.textContent = 'dark'
            body.classList.replace('light','dark')
        }else{ 
            bgColor.textContent = 'light'
            body.classList.replace('dark','light')
        }
        
    }
})

setBtn.addEventListener('click',function(event){ 
    
    if (!toggleSettings){ 
        toggleSettings = true;
        setLst.style.display = 'flex';
    }else{ 
        toggleSettings = false; 
        setLst.style.display = 'none';
    } 

})

function createEl(tag, text, className) {
    const el = document.createElement(tag);
    if (text === 'undefined' || text == 'null'){ 
        el.textContent = ' N/A ';
    } else { 
        // console.log(typeof text)
        el.textContent = text;
    }
    el.classList.add(className);
    return el;
}

function displayTopSec(data) {

    top.append(
        createEl('span', `${Math.round(data.currentConditions.temp)}${units}`, 'temp'),
        createEl('span', `Min ${Math.round(data.days[0].tempmin)}${units}`, 'min'),
        createEl('span', `Max ${Math.round(data.days[0].tempmax)}${units}`, 'max'),
        createEl('span', data.currentConditions.conditions,'currCons'),
        createEl('span', `Feels like ${Math.round(data.currentConditions.feelslike)}${units}`,'feelslike')
    );
}

function displayMidSec(data){ 
    const date = new Date(data.da)
    mid.append(
        createEl('span',`Chance of rain:\n${Math.round(data.precipprob)}%`,'precip'),
        createEl('span',`Wind: ${Math.round(data.windspeed)}km/h`,'wind'),
        createEl('span',`UV index: ${Math.round(data.uvindex)}`,'uvIndex'),
        createEl('span',`Sunrise: ${data.sunrise.split(':').slice(0,2).join(':')}`,'sunrise'),
        createEl('span',`Humidity: ${Math.round(data.humidity)}%`,'humidity'),
        createEl('span',`Gust: ${data.windgust}km/h`,'gust'),
        createEl('span',`Pressure: ${Math.round(data.pressure)}pa`,'pressure'),
        createEl('span',`Sunset: ${data.sunset.split(':').slice(0,2).join(':')}`,'sunset')
    ); 

            console.log('Wind gust: ' + data.windgust);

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
        // createEl('span',,'date'),  
        createEl('span',`${date.getDate()}  ${date.toLocaleDateString('en-US',{month:'short'})}`,'month'),
        createEl('span',`Min: ${Math.round(arr.tempmin)}${units} `,'min'),
        createEl('span',`Max: ${Math.round(arr.tempmax)}${units} `,'max')  
    ); 
    bottom.append(article);

}

//Top Section 

