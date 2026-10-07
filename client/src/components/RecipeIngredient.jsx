import { useState } from 'react'
import IngredientForm from './IngredientForm'
import { api } from '../services/api'

function RecipeIngredient({ ingredient, recipe, onRecipeUpdate }) {
    const [isEditing, setIsEditing] = useState(false);

    const removeIngredient = async () => {
        const updatedIngredients = recipe.ingredients.filter(ing => ing.id !== ingredient.id)
        const updatedRecipe = { ...recipe, ingredients: updatedIngredients }

        try {
            await api.updateRecipe(recipe.id, updatedRecipe)
            onRecipeUpdate(updatedRecipe)
        } catch (err) {
            console.error(err)
        }
    }

    const itemCost = ingredient.amountNeeded * (ingredient.currentPrice || 0)

    if (isEditing) {
        return (
            <tr>
                <td colSpan="3">
                    <IngredientForm ingredient={ingredient} recipe={recipe} onClose={() => setIsEditing(false)} onRecipeUpdate={onRecipeUpdate} />
                </td>
            </tr>
        )
    }

    return (
        <tr>
            <td style={{ whiteSpace: "nowrap" }}>{ingredient.id}</td>
            <td>{ingredient.amountNeeded}</td>
            <td>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "nowrap" }}>
                    <span style={{ whiteSpace: "nowrap" }}>${itemCost.toFixed(2)} (${(ingredient.currentPrice || 0).toFixed(2)} each)</span>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                    <button onClick={removeIngredient} className="danger-btn">Delete</button>
                </div>
            </td>
        </tr>
    )
}

export default RecipeIngredient