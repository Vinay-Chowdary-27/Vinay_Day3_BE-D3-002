// Product Inventory System

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 60000,
        quantity: 5
    },
    {
        id: 2,
        name: "Mouse",
        price: 500,
        quantity: 20
    },
    {
        id: 3,
        name: "Keyboard",
        price: 1500,
        quantity: 10
    }
];

console.log("===== Product Inventory =====");

products.forEach(product => {
    console.log(product);
});

// Calculate Total Inventory Value
const totalValue = products.reduce((sum, product) => {
    return sum + (product.price * product.quantity);
}, 0);

console.log("\nTotal Inventory Value: ₹", totalValue);

// Low Stock Products
const lowStock = products.filter(product => product.quantity < 10);

console.log("\nLow Stock Products:");
console.log(lowStock);