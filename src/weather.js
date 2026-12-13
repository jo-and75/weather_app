export class weatherData {
  #host = "https://weather.visualcrossing.com/";
  #path = "VisualCrossingWebServices/rest/services/timeline/";
  #location;
  #units;

  constructor(location, units) {
    this.#location = location;
    this.#units = units;
  }

  buildUrl() {
    const elements = [
      "datetime",
      "temp",
      "tempmin",
      "tempmax",
      "feelslike",
      "conditions",
      "icon",
      "precipprob",
      "windspeed",
      "windgust",
      "pressure",
      "humidity",
      "uvindex",
      "sunrise",
      "sunset",
    ];

    return (
      this.#host +
      this.#path +
      this.#location +
      `?unitGroup=${this.#units}&contentType=json` +
      "&include=days,current" +
      `&elements=${elements.join(",")}`
    );
  }

  getUnits() {
    return this.#units;
  }

  async getWeather() {
    console.log(this.buildUrl());
    const response = await fetch(this.buildUrl());
    return response;
  }
}
