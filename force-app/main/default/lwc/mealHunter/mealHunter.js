import { LightningElement } from 'lwc';

export default class MealHunter extends LightningElement {

    searchMeal;
    searchMealResult;

    async searchMealData(event)
    {
        this.searchMeal = event.detail;
        console.log('searchMeal ',this.searchMeal);

        // Calling the api to fecth the data from the server what user has inputted 
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${this.searchMeal}`);

        // Converting the response to json format
        let data = await response.json();
        console.log('data ',data.meals);
        this.searchMealResult = data.meals;
    }
}