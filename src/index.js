'use strict'

function Country(title, capital, population, area){
    this.title = title;
    this.capital = capital;
    this.population = population;
    this.area = area;

    this.showCountry = function(){
        return (`Держава ${this.title}, 
        стлолиця - ${this.capital}, 
        населення ${this.population} млн. осіб, 
        площа ${this.area} км квадратних.`) 
    }
}

const ua = new Country('Україна', 'Київ', 40, 603628);
const uk = new Country('Великобританія', 'Лондон', 70, 243610);

console.log(ua);