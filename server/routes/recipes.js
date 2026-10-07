const express = require('express')
const fs = require('fs')
const router = express.Router()

router.get('/recipes', (req, res) => {
  const recipes = JSON.parse(fs.readFileSync('./data/recipes.json'))
  const inventory = JSON.parse(fs.readFileSync('./data/inventory.json'))

  // Calculate cost dynamically based on current inventory prices
  const enrichedRecipes = recipes.map(recipe => {
    let totalCost = 0
    const enrichedIngredients = recipe.ingredients.map(ing => {
      const invItem = inventory.find(i => i.id === ing.id)
      const price = invItem ? invItem.pricePerOne : (ing.pricePerOne || 0)
      totalCost += (price * ing.amountNeeded)
      return { ...ing, currentPrice: price }
    })
    return { ...recipe, ingredients: enrichedIngredients, totalCost }
  })

  res.status(200).json(enrichedRecipes)
})

router.post('/recipes', (req, res) => {
  const recipes = JSON.parse(fs.readFileSync('./data/recipes.json'))
  const newRecipe = req.body
  recipes.push(newRecipe)
  fs.writeFileSync('./data/recipes.json', JSON.stringify(recipes, null, 2))
  res.status(201).json(newRecipe);
})

router.put('/recipes/:id', (req, res) => {
  const recipes = JSON.parse(fs.readFileSync('./data/recipes.json'))
  const id = req.params.id
  const updatedRecipes = recipes.map(recipe => recipe.id === id ? { ...req.body, id } : recipe)
  fs.writeFileSync('./data/recipes.json', JSON.stringify(updatedRecipes, null, 2))
  res.status(200).json({ message: "Recipe updated." })
})

router.delete('/recipes/:id', (req, res) => {
  const recipes = JSON.parse(fs.readFileSync('./data/recipes.json'))
  const id = req.params.id
  const remaining = recipes.filter(recipe => recipe.id !== id)
  fs.writeFileSync('./data/recipes.json', JSON.stringify(remaining, null, 2))
  res.status(200).json({ message: "Recipe deleted." });
})

module.exports = router
