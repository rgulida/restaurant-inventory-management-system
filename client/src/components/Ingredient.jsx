function Ingredient({item}) {
    return (
        <div className="ingredient-card">
            <h4>{item.id}</h4>
            <p>Current stock: {item.currentStock}</p>
            <p>Min stock level: {item.minStockLevel}</p>
            <p>Expiry date: {item.expiryDate}</p>
        </div>
    )
}

export default Ingredient