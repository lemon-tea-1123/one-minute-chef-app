import { useState,useMemo } from "react"
import ingredientIcon from  "../assets/ingredient.png";
import Ingredients from './ingredient.jsx';
import ClaudeRecipe  from './clauderecipe.jsx';


export default function Form(){

    const [ingredient,setIngredient]= useState('');// initial state  
    const [ingredients, setIngredients] = useState([]);
    const filteredIngredients = useMemo(
    () => ingredients.filter(i => i),
    [ingredients]
);
    
 
   const [recipeShown, setRecipeShown] = useState(false);

    // function handleClick(){
    //     setIngredients(prev => [...prev, ingredient]);
    //     console.log(ingredients)
    //     console.log(ingredients.length)
         
 
    // }
    function handleIngredient(formData){
        const newIng=formData.get("notIngredient")
        setIngredients(prev => [...prev,newIng])
        console.log(newIng)
        
        
          

    }
    function getRecipe(){
        setRecipeShown(true)
        
    }

    return(
        <>
        <div className="ingredientForm">
             <form  action={handleIngredient}
            
             >
            <label>
                

                <input type="text" value={ingredient}
                onChange={(e) => setIngredient(e.target.value)}
                aria-label="Add ingredient"
                placeholder="e.g:chicken"
                name="notIngredient"
                 
                />
            </label>
            <button
        //   onClick={handleClick} 
          >+ Add ingredient</button>
            
         </form>
         
        </div>
        <div className="ingredientsList">

 <div className="ingredients">

    
    <Ingredients ingredientsArray={ingredients}/>

   {ingredients.length > 3 && <div className="GetRecipe">
       <div className="leftSide">
         <h3>Ready for a recipe ?</h3>
         <p>Generate a recipe from your list of ingredients.</p>
       </div>
       <button onClick={getRecipe}>Get a recipe</button>

    </div>
}



{recipeShown && <ClaudeRecipe ingredientsArray={filteredIngredients} recipeShow={recipeShown} />}

</div>
           

        </div>
        
        </>
    )
}