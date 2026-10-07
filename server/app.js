const express = require('express')
const cors = require('cors')
const app = express()
const port = 3000

app.use(cors()) 

const inventoryRoutes = require('./routes/inventory')
const recipeRoutes = require('./routes/recipes')
const orderRoutes = require('./routes/orders')
const wasteRoutes = require('./routes/waste')

app.use(express.json())
app.use('/inventory', inventoryRoutes)
app.use(recipeRoutes)
app.use(orderRoutes)
app.use('/waste', wasteRoutes)

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
