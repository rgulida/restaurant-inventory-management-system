import { useState, useEffect } from 'react'
import RecipeIngredient from "./RecipeIngredient"
import IngredientForm from "./IngredientForm"
import { api } from '../services/api'

function Recipe({item, onDelete}) {
    const [recipe, setRecipe] = useState(item)
    const [isAdding, setIsAdding] = useState(false)

    useEffect(() => {
        setRecipe(item)
    }, [item])

    const cookRecipe = async () => {
        try {
            const data = await api.consumeRecipe(recipe.id, 1)
            
            if (data.warnings && data.warnings.length > 0) {
                alert(`Recipe cooked! WARNING: Low stock for ${data.warnings.map(w => w.id).join(", ")}`)
            } else {
                alert("Recipe cooked successfully!")
            }
        } catch (err) {
            console.error(err)
            alert(`Error: ${err.message}`)
        }
    }

    return (
        <div className="recipe-details">
            <div style={{ display: "flex", gap: "10px", marginBottom: "1rem" }}>
                <button onClick={cookRecipe} className="success-btn">Cook (Consume Inventory)</button>
            </div>
            
            <h4 className="mt-4">Ingredients:</h4>
            
            {recipe.ingredients.length === 0 ? (
                <p className="meta-text">No ingredients added yet.</p>
            ) : (
                <table className="minimal-table">
                    <thead>
                        <tr>
                            <th>Ingredient</th>
                            <th>Amount</th>
                            <th>Cost</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recipe.ingredients.map(ingredient => (
                            <RecipeIngredient 
                                key={ingredient.id} 
                                ingredient={ingredient} 
                                recipe={recipe} 
                                onRecipeUpdate={setRecipe}
                            />
                        ))}
                    </tbody>
                </table>
            )}

            <div className="mt-4">
                <button onClick={() => setIsAdding(true)} className="primary-btn">Add Ingredient</button>
            </div>
            
            {isAdding && (
                <div className="mt-4">
                    <IngredientForm recipe={recipe} onClose={() => setIsAdding(false)} onRecipeUpdate={setRecipe}/>
                </div>
            )}
        </div>
    )
}

export default Recipe