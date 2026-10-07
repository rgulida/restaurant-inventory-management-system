import { useState, useEffect } from 'react'
import { api } from '../services/api'

function WastedDashboard() {
    const [report, setReport] = useState([])
    const [ingredientId, setIngredientId] = useState('')
    const [quantity, setQuantity] = useState(0)
    const [reason, setReason] = useState('Spoilage')

    const fetchReport = async () => {
        try {
            const res = await fetch("http://localhost:3000/waste/report")
            const json = await res.json()
            setReport(json)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchReport()
    }, [])

    const logWaste = async (e) => {
        e.preventDefault()
        try {
            const res = await fetch("http://localhost:3000/waste/log", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ingredientId, quantity: parseInt(quantity), reason })
            })
            const data = await res.json()
            if (data.error) {
                alert(data.error)
            } else {
                alert("Waste logged successfully")
                setIngredientId('')
                setQuantity(0)
                fetchReport()
            }
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="dashboard-container">
            <h1>Waste Management & Reporting</h1>
            
            <div className="waste-form-section">
                <h2>Log Waste</h2>
                <form onSubmit={logWaste} className="minimal-form">
                    <input 
                        type="text" 
                        placeholder="Ingredient ID" 
                        value={ingredientId} 
                        onChange={(e) => setIngredientId(e.target.value)} 
                        required 
                    />
                    <input 
                        type="number" 
                        placeholder="Quantity" 
                        value={quantity} 
                        onChange={(e) => setQuantity(e.target.value)} 
                        required 
                        min="1"
                    />
                    <select value={reason} onChange={(e) => setReason(e.target.value)}>
                        <option value="Spoilage">Spoilage</option>
                        <option value="Prep Error">Prep Error</option>
                        <option value="Expired">Expired</option>
                    </select>
                    <button type="submit" className="danger-btn">Log Waste</button>
                </form>
            </div>

            <div className="waste-report-section mt-4">
                <h2>Weekly Waste Analysis</h2>
                {report.length === 0 ? (
                    <p>No wasted ingredients reported.</p>
                ) : (
                    <table className="minimal-table">
                        <thead>
                            <tr>
                                <th>Ingredient</th>
                                <th>Reason</th>
                                <th>Total Quantity</th>
                                <th>Total Cost Impact</th>
                            </tr>
                        </thead>
                        <tbody>
                            {report.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.ingredientId}</td>
                                    <td>{item.reason}</td>
                                    <td>{item.totalQuantity}</td>
                                    <td className="cost-impact">${item.totalCostImpact.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default WastedDashboard
