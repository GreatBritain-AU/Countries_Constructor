'use strict'

const countries = {
    title: 'Ukraine',
    capital: 'Kiyv',
    population: 40,
    area: 603628,

    showCountry(){
        return (`Держава ${countries.title}, 
        стлолиця - ${countries.capital}, 
        населення ${countries.population} млн. осіб, 
        площа ${countries.area} км квадратних.`)
    }
}

console.log(countries.showCountry());