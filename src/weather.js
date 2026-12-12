export class weatherData{ 
    #host = 'https://weather.visualcrossing.com/'; 
    #path = 'VisualCrossingWebServices/rest/services/timeline/';
    #location;

    constructor(location){ 
        this.location = location;
    } 


    buildUrl() {
        const elements = ['datetime','temp','tempmin','tempmax','feelslike','conditions','icon','precipprob','windspeed','windgust','pressure','humidity','uvindex','sunrise','sunset'];

        return this.#host+this.#path+this.location +
                '?unitGroup=metric&contentType=json' +
                '&include=days,current' +
                `&elements=${elements.join(',')}`;
    
  
    }

    async getWeather(){ 
        const response = await fetch(this.buildUrl()); 
        return response;
    }

}

