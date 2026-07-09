import { api, LightningElement } from 'lwc';

export default class MealHunterLoadResult extends LightningElement {
    // We are making this as an array beacuse we will be getting list of meals
    @api mealResult=[];
    selectedMeal;   // from child an id will be coming which we need to find in this mealResult array if we found it will be stored in this var selectedMeal
    showModal = false;   // Initially we will hide the modal

    // Creating getter method so that we can check wheather we have received any meal or not 
    get checkMeal()
    {
        return typeof(this.mealResult) != 'undefined' && this.mealResult.length>0;    // If the length of the array is greater than 0 then we will return true else false
    }
    
    // Id will be coming from child to parent when the user clicks on the button 
    receipeHandler(event)
    {
        let selectedMealId = event.detail;
        console.log('selectedMealId',selectedMealId);

        // find method is used to find the current item in the array ... this will return the whole 1 record with all attributes in it
        this.selectedMeal = this.mealResult.find(meal => meal.idMeal == selectedMealId);
        console.log('selectedMeal',JSON.stringify(this.selectedMeal));
        this.showModal = true;      // If user click the receipe btn then the modal will display
    }

    closeHandler()
    {
        this.showModal = false;
    }
}