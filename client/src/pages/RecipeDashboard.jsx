import { useState, useEffect } from 'react'
import Recipe from '../components/Recipe'
import { api } from '../services/api'

function RecipeDashboard() {
    const [recipes, setRecipes] = useState([])
    const [newRecipeId, setNewRecipeId] = useState('')

    const fetchRecipes = async () => {
        try {
            const data = await api.getRecipes()
            setRecipes(data)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchRecipes()
    }, [])

    const createRecipe = async (e) => {
        e.preventDefault()
        if (!newRecipeId) return

        try {
            const newRecipe = { id: newRecipeId, ingredients: [] }
            await api.createRecipe(newRecipe)
            setNewRecipeId('')
            fetchRecipes()
        } catch (err) {
            console.error(err)
        }
    }

    const deleteRecipe = async (id) => {
        try {
            await api.deleteRecipe(id)
            fetchRecipes()
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="dashboard-container">
            <h1>Recipe Dashboard & Costing</h1>
            
            <div className="waste-form-section">
                <h2>Add New Recipe</h2>
                <form onSubmit={createRecipe} className="minimal-form">
                    <input 
                        type="text" 
                        placeholder="Recipe Name (e.g. burger)" 
                        value={newRecipeId} 
                        onChange={(e) => setNewRecipeId(e.target.value)} 
                        required 
                    />
                    <button type="submit" className="primary-btn">Create</button>
                </form>
            </div>

            <div className="recipes-grid mt-4">
                {recipes.length === 0 && <p>No recipes found.</p>}
                
                {recipes.map(recipe => (
                    <div key={recipe.id} className="recipe-card">
                        <div className="recipe-header">
                            <h3>{recipe.id}</h3>
                            <span className="cost-badge">Total Cost: ${recipe.totalCost ? recipe.totalCost.toFixed(2) : "0.00"}</span>
                        </div>
                        
                        <Recipe item={recipe} onDelete={deleteRecipe} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecipeDashboard