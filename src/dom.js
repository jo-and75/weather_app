//dom.js
import {weatherData} from './weather.js'; 
import icons from './icons.js';
console.log(icons)
//sections
const body = document.querySelector('body');
const top = document.getElementById('top'); 
const mid = document.getElementById('mid'); 
const bottom = document.getElementById('bottom');
body.classList.add('light');


const loader = document.getElementById('loader');

const tempUnits = ['celsius','fahrenheit']
const setBtn = document.getElementById('settings');
export const temp = document.getElementById('temp');
const bgColor = document.getElementById('bgcolor');
let toggleSettings = false; //controls settings list 
bgColor.textContent = 'light';
const fahr = '°F';
const cel = '°C';
let units;

const setLst = document.getElementById('settingsLst');
setLst.style.display = 'none';

//exports
export const form = document.getElementById('form');
export const inputError = document.getElementsByClassName('error')[0];
export const input = document.getElementById('search'); 
export async function fetchWeather(city,units){ 
    clearPage();
    loader.hidden = false;
    const result = new weatherData(city,units);
    assignUnits(units);
    try{ 
        const response = await result.getWeather(); 
        inputError.textContent = '';
        const data = await response.json()
        console.log(data);
        displayInfo(data);  
    } catch(error){ 
        inputError.textContent = 'Something went wrong, please try again';
    }finally{ 
        loader.hidden = true;
    }
    
}  

function assignUnits(res){ 
    if (res === 'metric'){ 
        units = cel;
    } else { 
        units = fahr;
    }
}

const displayInfo = function(data){ 
    displayTopSec(data);
    displayMidSec(data.currentConditions);
    displayFooter(data);
}


function clearPage(){ 
    const sections = [top,mid,bottom]; 
    for (const val of sections){ 
        val.innerHTML = '';
    }
} // clears page


setLst.addEventListener('click',function(event){
    if(event.target.id === 'temp'){ 
        if (temp.textContent === tempUnits[0]){ 
            temp.textContent = tempUnits[1]; 
        }else if (temp.textContent === tempUnits[1]){ 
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
    } else{ 
        el.textContent = text;
    }
    el.classList.add(className);
    return el;
}

function createImg(src, alt, className) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.classList.add(className);
  return img;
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

function createTile(iconName, text, className) {
    const tile = document.createElement('div');
    tile.classList.add(className);

    if (icons[iconName]) {            // no icon for this name? just skip the image
        const img = document.createElement('img');
        img.src = icons[iconName];
        img.alt = '';                 // decorative, the text already says what it is
        tile.append(img);
    }

    tile.append(createEl('span', text, 'tile-text'));
    return tile;
} 

function displayMidSec(data){
    mid.append(
        createTile('rain',               `Chance of rain:\n${Math.round(data.precipprob)}%`, 'precip'),
        createTile('wind',               `Wind: \n${Math.round(data.windspeed)}km/h`,       'wind'),
        createTile('clear-day',          `UV index: \n${Math.round(data.uvindex)}`,         'uvIndex'),
        createTile('partly-cloudy-day',  `Sunrise: \n${data.sunrise.split(':').slice(0,2).join(':')}`, 'sunrise'),
        createTile(null,                 `Humidity: \n${Math.round(data.humidity)}%`,       'humidity'),
        createTile('wind',               `Gust: \n${Math.round(data.windgust)}km/h`,        'gust'),
        createTile(null,                 `Pressure:\n ${Math.round(data.pressure)}pa`,      'pressure'),
        createTile('partly-cloudy-night',`Sunset: \n${data.sunset.split(':').slice(0,2).join(':')}`,  'sunset')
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
        createEl('span',`${date.getDate()}  ${date.toLocaleDateString('en-US',{month:'short'})}`,'month'),
        createEl('span',`Min: ${Math.round(arr.tempmin)}${units} `,'min'),
        createEl('span',`Max: ${Math.round(arr.tempmax)}${units} `,'max')  
    ); 
    bottom.append(article);
}





