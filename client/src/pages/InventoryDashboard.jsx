import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Ingredient from '../components/Ingredient'
import { api } from '../services/api'

function InventoryDashboard() {
    const [data, setData] = useState([])
    const [alerts, setAlerts] = useState([])
    const [expiring, setExpiring] = useState([])
    const navigate = useNavigate()

    const fetchInventory = async () => {
        try {
            const data = await api.getInventory()
            setData(data)
        } catch (err) {
            console.error(err)
        }
    } 

    const fetchAlerts = async () => {
        try {
            const data = await api.getAlerts()
            setAlerts(data)
        } catch (err) {
            console.error(err)
        }
    }

    const fetchExpiring = async () => {
        try {
            const data = await api.getExpiring()
            setExpiring(data)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchInventory()
        fetchAlerts()
        fetchExpiring()
    }, [])

    const generateOrder = async () => {
        try {
            const json = await api.generateDrafts()
            if (json.message) {
                alert(json.message)
            } else {
                alert("Draft orders generated successfully!")
                navigate('/orders')
            }
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="dashboard-container">
            <h1>Inventory Dashboard</h1>
            
            <div className="actions-bar">
                <button onClick={fetchInventory}>Refresh Inventory</button>
                <button onClick={generateOrder} className="primary-btn">Generate Draft Orders</button>
            </div>

            {alerts.length > 0 && (
                <div className="alert-box error">
                    <h3>Low Stock Alerts</h3>
                    <ul>
                        {alerts.map(a => <li key={a.id}>{a.id} (Current: {a.currentStock}, Min: {a.minStockLevel})</li>)}
                    </ul>
                </div>
            )}

            {expiring.length > 0 && (
                <div className="alert-box warning">
                    <h3>Expiring Soon (≤ 3 Days)</h3>
                    <ul>
                        {expiring.map(e => <li key={e.id}>{e.id} (Expires: {e.expiryDate})</li>)}
                    </ul>
                </div>
            )}

            <div className="inventory-grid">
                {data.map(item => (
                    <Ingredient key={item.id} item={item} />    
                ))}
            </div>
        </div>
    )
}

export default InventoryDashboard