const express = require('express')
const fs = require('fs')
const router = express.Router()

router.get('/scan', (req, res) => {
    const inventory = JSON.parse(fs.readFileSync("./data/inventory.json"))
    res.send(inventory)
})

router.get('/alerts', (req, res) => {
    const inventory = JSON.parse(fs.readFileSync("./data/inventory.json"))
    const alerts = inventory.filter(ing => ing.currentStock < ing.minStockLevel)
    res.send(alerts)
})

router.post('/consume', (req, res) => {
    const inventory = JSON.parse(fs.readFileSync("./data/inventory.json"))
    const { recipeId, quantity } = req.body // recipeId and how many times to make it

    const recipes = JSON.parse(fs.readFileSync("./data/recipes.json"))
    const recipe = recipes.find(r => r.id === recipeId)

    if (!recipe) return res.status(404).json({ error: "Recipe not found" })

    // Check if enough stock
    for (const ing of recipe.ingredients) {
        const inventoryItem = inventory.find(i => i.id === ing.id)
        if (!inventoryItem || inventoryItem.currentStock < (ing.amountNeeded * quantity)) {
            return res.status(400).json({ error: `Not enough stock for ${ing.id}` })
        }
    }

    // Deduct stock
    for (const ing of recipe.ingredients) {
        const inventoryItem = inventory.find(i => i.id === ing.id)
        inventoryItem.currentStock -= (ing.amountNeeded * quantity)
    }

    fs.writeFileSync("./data/inventory.json", JSON.stringify(inventory, null, 2))

    // Check if any items dropped below threshold
    const warnings = inventory.filter(i => i.currentStock < i.minStockLevel)

    res.json({ message: "Stock consumed", warnings })
})

router.get('/expiring', (req, res) => {
    const inventory = JSON.parse(fs.readFileSync("./data/inventory.json"))

    const today = new Date()
    const thresholdDate = new Date()
    thresholdDate.setDate(today.getDate() + 3) // 3 days before expiry

    const expiring = inventory.filter(ingredient => {
        const expiry = new Date(ingredient.expiryDate)
        return (expiry <= thresholdDate && ingredient.currentStock > 0)
    })

    res.send(expiring)
})

router.post('/generate-waste-report', (req, res) => {
    const inventory = JSON.parse(fs.readFileSync("./data/inventory.json"))
    let wasted = []

    if (fs.existsSync("./data/wasted.json")) {
        wasted = JSON.parse(fs.readFileSync("./data/wasted.json"))
    }

    const today = new Date()
    const thresholdDate = new Date()
    thresholdDate.setDate(today.getDate() + 2)

    const expiredNow = []

    const updatedInventory = inventory.map(ingredient => {
        const expiry = new Date(ingredient.expiryDate)
        if (expiry <= thresholdDate && ingredient.currentStock > 0) {
            expiredNow.push({
                id: ingredient.id,
                amountWasted: ingredient.currentStock,
                expiredDate: today.toISOString().split('T')[0]
            })
            return { ...ingredient, currentStock: 0 }
        }
        return ingredient
    })

    wasted.push(...expiredNow)

    fs.writeFileSync("./data/inventory.json", JSON.stringify(updatedInventory, null, 2))
    fs.writeFileSync("./data/wasted.json", JSON.stringify(wasted, null, 2))

    res.send({ message: "Waste report generated", expired: expiredNow })
})

router.get('/wasted', (req, res) => {
    const wasted = JSON.parse(fs.readFileSync("./data/wasted.json"))
    res.send(wasted)
})


module.exports = router