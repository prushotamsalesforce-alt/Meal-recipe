import { api, LightningElement } from 'lwc';

export default class MealHunterRecepieModal extends LightningElement {
    @api selectedMeal;


    clickHandler()
    {
        let myCustomEvent = new CustomEvent('close');
        console.log('myCustomEvent MC',myCustomEvent);
        console.log('this MC',this.selectedMeal.strMeal);
        this.dispatchEvent(myCustomEvent);
    }

}