import React from 'react';
import { getRecipeFromAi } from './ai.js';
import Markdown from 'react-markdown';

export default function ClaudeRecipe(props) {
    const [recipe, setRecipe] = React.useState('');

    React.useEffect(() => {
        async function fetchRecipe() {
            const recipeText = await getRecipeFromAi(props.ingredientsArray);
            setRecipe(recipeText);
        }
        
        if (props.ingredientsArray && props.ingredientsArray.length > 0) {
            fetchRecipe();
        }
    }, [props.ingredientsArray]);

    return (
        <section className="suggested-recipe-container">
           
            {(!recipe && props.recipeShow) ? (
                <p>Generating your recipe...</p>
            ) : (
                <Markdown>{recipe}</Markdown>
            )}
        </section>
    );
}