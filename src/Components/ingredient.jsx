import { useState } from "react"
import ingredientIcon from  "../assets/ingredient.png";

export default function Ingredients(props){
      const listIngredients = props.ingredientsArray.map((ingre,index) =>
        
    
         <li>{ingre}</li>
    )

return(
    //
    <div className="ingredients">
        {props.ingredientsArray.length > 0 && <div className="title">
    <img src={ingredientIcon} alt="ingredient icon "   />
     <h1>Ingredients on hand:</h1>
</div>
}

   {props.ingredientsArray.length > 0 && <div>

         <ul className="myList">
        {listIngredients}
     </ul>
    </div>}
    </div>
)

}