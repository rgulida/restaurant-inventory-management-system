const express = require('express')
const fs = require('fs')
const router = express.Router()

router.get('/report', (req, res) => {
    if (!fs.existsSync("./data/wasted.json")) {
        return res.json([])
    }

    const wasted = JSON.parse(fs.readFileSync("./data/wasted.json"))

    // Aggregate waste by ingredient, reason, and calculate total cost impact
    const report = {}

    wasted.forEach(w => {
        const key = `${w.ingredientId}_${w.reason}`
        if (!report[key]) {
            report[key] = {
                ingredientId: w.ingredientId,
                reason: w.reason,
                totalQuantity: 0,
                totalCostImpact: 0
            }
        }
        report[key].totalQuantity += w.quantity
        report[key].totalCostImpact += (w.costImpact || 0)
    })

    res.json(Object.values(report))
})

router.post('/log', (req, res) => {
    const { ingredientId, quantity, reason } = req.body

    const inventory = JSON.parse(fs.readFileSync("./data/inventory.json"))
    const invItem = inventory.find(i => i.id === ingredientId)

    if (!invItem) {
        return res.status(404).json({ error: "Ingredient not found" })
    }

    if (invItem.currentStock < quantity) {
        return res.status(400).json({ error: "Not enough stock to waste this amount" })
    }

    invItem.currentStock -= quantity
    const costImpact = invItem.pricePerOne * quantity

    const newWaste = {
        id: Date.now().toString(),
        ingredientId,
        quantity,
        reason,
        costImpact,
        date: new Date().toISOString().split("T")[0]
    }

    let wasted = []
    if (fs.existsSync("./data/wasted.json")) {
        wasted = JSON.parse(fs.readFileSync("./data/wasted.json"))
    }

    wasted.push(newWaste)

    fs.writeFileSync("./data/inventory.json", JSON.stringify(inventory, null, 2))
    fs.writeFileSync("./data/wasted.json", JSON.stringify(wasted, null, 2))

    res.status(201).json(newWaste)
})

module.exports = router
