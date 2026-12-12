export class weatherData{ 
    #host = 'https://weather.visualcrossing.com/'; 
    #path = 'VisualCrossingWebServices/rest/services/timeline/';
    #location;

    constructor(location){ 
        this.location = location;
    } 

    buildUrl(){  
        return this.#host + this.#path + this.location + '?include=current';
    }

    async getWeather(){ 
        const response = await fetch(this.buildUrl()); 
        return response;
    }

}

