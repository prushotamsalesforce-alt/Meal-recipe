import { LightningElement } from 'lwc';
import myResource from "@salesforce/resourceUrl/mealDb";
export default class MealSearch extends LightningElement {

    searchMeal;

    changeHandler(event)
    {
        this.searchMeal = event.target.value;
    }

    searchHandler(event)
    {
        let myCustomEvent = new CustomEvent('searchmeal',{detail:this.searchMeal});
        this.dispatchEvent(myCustomEvent);
    }
}