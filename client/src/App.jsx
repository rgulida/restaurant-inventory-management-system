import './App.css'
import InventoryDashboard from './pages/InventoryDashboard'
import RecipeDashboard from './pages/RecipeDashboard'
import OrderDashboard from './pages/OrderDashboard'
import WastedDashboard from './pages/WastedDashboard'
import { Routes, Route, Link } from 'react-router-dom'

function App() {
  return (
        <div>
            <nav style={{ padding: "1rem 2rem", background: "#fff", borderBottom: "1px solid #e5e7eb", marginBottom: "2rem", display: "flex", gap: "1rem" }}>
                <Link to="/inventory" style={{ textDecoration: "none", color: "#111827", fontWeight: "500" }}>Inventory</Link>
                <Link to="/recipes" style={{ textDecoration: "none", color: "#111827", fontWeight: "500" }}>Recipes</Link>
                <Link to="/orders" style={{ textDecoration: "none", color: "#111827", fontWeight: "500" }}>Orders</Link>
                <Link to="/wasted" style={{ textDecoration: "none", color: "#111827", fontWeight: "500" }}>Waste Report</Link>
            </nav>
            <div style={{ padding: "0 2rem" }}>
                <Routes>
                    <Route path="/" element={ <InventoryDashboard /> }/>
                    <Route path="/inventory" element={ <InventoryDashboard /> }/>
                    <Route path="/recipes" element={ <RecipeDashboard /> }/>
                    <Route path="/orders" element={ <OrderDashboard /> }/>
                    <Route path="/wasted" element={ <WastedDashboard /> }/>
                </Routes>
            </div>
        </div>
  )
}

export default App
