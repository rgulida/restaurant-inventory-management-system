const API_BASE = 'http://localhost:3000';

const handleResponse = async (res) => {
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.error || 'API Error');
    }
    return data;
};

export const api = {
    // Inventory
    getInventory: () => fetch(`${API_BASE}/inventory/scan`).then(handleResponse),
    getAlerts: () => fetch(`${API_BASE}/inventory/alerts`).then(handleResponse),
    getExpiring: () => fetch(`${API_BASE}/inventory/expiring`).then(handleResponse),
    consumeRecipe: (recipeId, quantity) => fetch(`${API_BASE}/inventory/consume`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipeId, quantity })
    }).then(handleResponse),

    // Orders
    getOrders: () => fetch(`${API_BASE}/orders`).then(handleResponse),
    generateDrafts: () => fetch(`${API_BASE}/orders/generate-drafts`, { method: 'POST' }).then(handleResponse),
    updateOrderStatus: (id, status) => fetch(`${API_BASE}/orders/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
    }).then(handleResponse),
    receiveOrder: (id) => fetch(`${API_BASE}/orders/${id}/receive`, { method: 'POST' }).then(handleResponse),

    // Recipes
    getRecipes: () => fetch(`${API_BASE}/recipes`).then(handleResponse),
    createRecipe: (recipe) => fetch(`${API_BASE}/recipes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recipe)
    }).then(handleResponse),
    updateRecipe: (id, recipe) => fetch(`${API_BASE}/recipes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recipe)
    }).then(handleResponse),
    deleteRecipe: (id) => fetch(`${API_BASE}/recipes/${id}`, { method: 'DELETE' }).then(handleResponse),

    // Waste
    getWasteReport: () => fetch(`${API_BASE}/waste/report`).then(handleResponse),
    logWaste: (wasteData) => fetch(`${API_BASE}/waste/log`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(wasteData)
    }).then(handleResponse)
};
