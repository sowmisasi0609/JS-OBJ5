const products = [
    { id: 1, name: "Laptop", price: 50000, stock: 5, supplier: { name: "TechCorp", email: "techcorp@example.com" } },
    { id: 2, name: "Smartphone", price: 20000, stock: 10 }, // No supplier info
    { id: 3, name: "Watch", price: 2000, stock: 15, supplier: { name: "SoundInc", email: "soundinc@example.com" } }
];

products.forEach(product => {
    const { name, price } = product;
    console.log(`Product: ${name}, Price: ₹${price}`);
});

// Reduce stock of Laptop by 1
const updatedLaptop = { ...products[0], stock: products[0].stock - 1 };

console.log("Before:", products[0]);
console.log("After:", updatedLaptop);

function getTotal(...items) {
  return items.reduce((total, item) => total + item.price, 0);
}

const totalCost = getTotal(products[0], products[1], products[2]);
console.log("Total Order Cost:", totalCost);

const orderSummary = (`
---------Order Confirmation---------
Items:     ${products[0].name}, ${products[1].name} 

Total:     ₹${getTotal(products[0], products[1],)
}

Thank you for shopping with us!

`);
console.log(orderSummary);

console.log("smartphone supplier details given ? :", products.smartphone?.supplier);
