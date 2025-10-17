function analyzeProduct(products, minPrice) {

let totalPrice = 0;
let productCount = 0;

let categoryCounts = {};
for (let i = 0; i < products.length; i++) {
    let product = products[i];

if (product.price > minPrice) {
        totalPrice += product.price;
        productCount++;

        if (categoryCounts[product.category]) {
            categoryCounts[product.category]++;
        } else {
            categoryCounts[product.category] = 1;
        }
    }
}

if (productCount === 0) {
    console.log("No products above the minimum price.");
    return;
}

let averagePrice = totalPrice / productCount;

let topCategory = null;
let maxCount = 0;
for (let category in categoryCounts) {
    if (categoryCounts[category] > maxCount) {
        maxCount = categoryCounts[category];
        topCategory = category;
    }
}

console.log("Average price:", averagePrice);
console.log("Most frequent category:", topCategory);
}

analyzeProduct([
    {p: 50, c: "tech" },
    {p: 120, c: "clothes" },
    {p: 300, c: "tech" },
    {p: 90, c: "home" },
    {p: 500, c: "tech" },
], 100);
