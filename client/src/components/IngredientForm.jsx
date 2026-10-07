import { useEffect, useState } from "react"
import { api } from '../services/api'

function IngredientForm({recipe, ingredient=null, onClose, onRecipeUpdate}) {
    const [id, setId] = useState("")
    const [amountNeeded, setAmountNeeded] = useState("")

    useEffect(() => {
        if (ingredient) {
            setId(ingredient.id)
            setAmountNeeded(ingredient.amountNeeded)
        }
    }, [ingredient])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const newIngredient = {
            id, 
            amountNeeded: parseInt(amountNeeded)
        }

        const updatedIngredients = ingredient 
        ? recipe.ingredients.map(ing => ing.id === id ? { ...ing, amountNeeded: newIngredient.amountNeeded } : ing)
        : [...recipe.ingredients, newIngredient]
    
        const updatedRecipe = {
            ...recipe,
            ingredients: updatedIngredients
        }

        try {
            await api.updateRecipe(recipe.id, updatedRecipe)
            onRecipeUpdate(updatedRecipe)
            onClose()
        } catch (err) {
            console.error(err)
            alert(err.message)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="minimal-form" style={{marginTop: "10px"}}>
            <input 
                type="text" 
                placeholder="Ingredient ID"  
                value={id} 
                onChange={(e) => setId(e.target.value)} 
                required
            />
            <input 
                type="number" 
                placeholder="Amount needed" 
                value={amountNeeded} 
                onChange={(e) => setAmountNeeded(e.target.value)} 
                required
                min="1"
            />
            <button type="submit" className="primary-btn">Submit</button>
            <button type="button" onClick={onClose}>Cancel</button>
        </form>
    )
}

export default IngredientForm