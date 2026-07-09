import { api, LightningElement } from 'lwc';

export default class MealTileComponent extends LightningElement {

    @api meal;

    receipeHandler()
    {
        let myCustomEvent = new CustomEvent('receipe', {
            detail: this.meal.idMeal
        });
        
        this.dispatchEvent(myCustomEvent);
    }
}