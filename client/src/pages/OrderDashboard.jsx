import { useState, useEffect } from 'react'
import Ingredient from '../components/Ingredient'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'

function OrderDashboard() {
    const [orders, setOrders] = useState([])
    const navigate = useNavigate()
    
    const fetchOrders = async () => {
        try {
            const data = await api.getOrders()
            setOrders(data)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchOrders()
    }, [])

    const updateOrderStatus = async (id, status) => {
        try {
            const updatedOrder = await api.updateOrderStatus(id, status)
            setOrders(prev => prev.map(order => order.id === id ? updatedOrder : order))
        } catch (err) {
            console.error(err)
        }
    }

    const receiveOrder = async (id) => {
        try {
            const data = await api.receiveOrder(id)
            alert(data.message)
            fetchOrders()
        } catch (err) {
            console.error(err)
        }
    }

    const generateOrder = async () => {
        try {
            const data = await api.generateDrafts()
            alert(data.message || "Drafts generated successfully")
            fetchOrders()
        } catch (err) {
            console.error(err)
            alert(err.message)
        }
    }

    return (
        <div className="dashboard-container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1>Order Dashboard</h1>
                <button onClick={generateOrder} className="primary-btn">Generate Restock Orders</button>
            </div>
            
            <div className="orders-list">
                {orders.length === 0 && (
                    <div style={{ textAlign: "center", padding: "3rem", background: "#f9fafb", borderRadius: "8px", border: "1px dashed #d1d5db" }}>
                        <h3 style={{ color: "#4b5563" }}>No orders currently in the system.</h3>
                        <p style={{ color: "#6b7280", marginBottom: "1rem" }}>Orders are automatically generated based on low inventory thresholds.</p>
                        <button onClick={generateOrder} className="primary-btn">Generate Draft Orders Now</button>
                    </div>
                )}
                
                {orders.map(order => (
                    <div key={order.id} className="order-card">
                        <div className="order-header">
                            <h3>Order #{order.id}</h3>
                            <span className={`badge status-${order.status.toLowerCase()}`}>{order.status}</span>
                        </div>
                        
                        {order.expectedDelivery && <p className="meta-text">Expected Delivery: {new Date(order.expectedDelivery).toLocaleDateString()}</p>}
                        
                        <table className="minimal-table">
                            <thead>
                                <tr>
                                    <th>Ingredient</th>
                                    <th>Quantity</th>
                                    <th>Estimated Cost</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.items.map(item => (
                                    <tr key={item.ingredientId}>
                                        <td>{item.ingredientId}</td>
                                        <td>{item.quantity}</td>
                                        <td>${(item.quantity * item.price).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="order-actions" style={{ marginTop: "2rem", marginBottom: "1rem", display: "flex", gap: "1.5rem" }}>
                            {order.status === "Draft" && (
                                <>
                                    <button onClick={() => updateOrderStatus(order.id, "Sent")} className="primary-btn">Approve & Send</button>
                                    <button onClick={() => updateOrderStatus(order.id, "Rejected")} className="danger-btn">Reject</button>
                                </>
                            )}
                            
                            {order.status === "Sent" && (
                                <button onClick={() => receiveOrder(order.id)} className="success-btn" style={{ marginTop: "0.5rem" }}>Mark as Received</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default OrderDashboard