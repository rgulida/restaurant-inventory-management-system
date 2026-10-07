const express = require('express')
const fs = require('fs')
const router = express.Router()

router.post('/orders/generate-drafts', (req, res) => {
    const inventory = JSON.parse(fs.readFileSync("./data/inventory.json"))

    const lowStock = inventory.filter(ingredient => ingredient.currentStock < ingredient.minStockLevel)

    if (lowStock.length === 0) {
        return res.json({ message: "No draft orders needed." })
    }

    const itemsToOrder = lowStock.map(ing => ({
        ingredientId: ing.id,
        quantity: ing.minStockLevel * 2,
        price: ing.pricePerOne
    }))

    const newOrder = {
        id: Date.now().toString(),
        status: "Draft",
        items: itemsToOrder,
        createdAt: new Date().toISOString()
    }

    let orders = []
    const orderFile = "./data/orders.json"
    if (fs.existsSync(orderFile)) {
        orders = JSON.parse(fs.readFileSync(orderFile))
    }
    orders.push(newOrder)
    fs.writeFileSync(orderFile, JSON.stringify(orders, null, 2))
    res.status(201).send(newOrder)
})

router.get('/orders', (req, res) => {
    const orders = JSON.parse(fs.readFileSync("./data/orders.json"))
    res.send(orders)
})

router.patch('/orders/:id/status', (req, res) => {
    const { id } = req.params
    const { status } = req.body

    if (!["Draft", "Sent", "Delivered", "Rejected"].includes(status)) {
        return res.status(400).json({ error: "Invalid status" })
    }

    const orders = JSON.parse(fs.readFileSync("./data/orders.json"))
    const orderIndex = orders.findIndex(o => o.id == id)

    if (orderIndex === -1) {
        return res.status(404).json({ error: "Order not found" })
    }

    orders[orderIndex].status = status

    if (status === "Sent") {
        const expected = new Date()
        expected.setDate(expected.getDate() + 2)
        orders[orderIndex].expectedDelivery = expected.toISOString()
    }

    fs.writeFileSync("./data/orders.json", JSON.stringify(orders, null, 2))
    res.json(orders[orderIndex])
})

router.post('/orders/:id/receive', (req, res) => {
    const { id } = req.params
    const orders = JSON.parse(fs.readFileSync("./data/orders.json"))
    const inventory = JSON.parse(fs.readFileSync("./data/inventory.json"))

    const orderIndex = orders.findIndex(o => o.id == id)
    if (orderIndex === -1) return res.status(404).json({ error: "Order not found" })

    const order = orders[orderIndex]
    if (order.status !== "Sent") {
        return res.status(400).json({ error: "Can only receive 'Sent' orders" })
    }

    order.items.forEach(orderedItem => {
        const inventoryIng = inventory.find(ing => ing.id === orderedItem.ingredientId)
        if (inventoryIng) {
            inventoryIng.currentStock += orderedItem.quantity
            // update expiry based on delivery
            const newExpiry = new Date()
            newExpiry.setMonth(newExpiry.getMonth() + 2)
            inventoryIng.expiryDate = newExpiry.toISOString().split("T")[0]
        }
    })

    orders[orderIndex].status = "Delivered"

    fs.writeFileSync("./data/inventory.json", JSON.stringify(inventory, null, 2))
    fs.writeFileSync("./data/orders.json", JSON.stringify(orders, null, 2))

    res.send({ message: "Order received and inventory updated." })
})

module.exports = router