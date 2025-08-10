const products = [
    {name:'shampo', price: 300  },
    {name:'chiruni', price: 500 },
    {name:'shirt', price: 600 },
    {name:'pent', price: 400 },
    {name:'nothing', price: 2000 }
];
function getShoppingTotal(products){
    let total= 0;
    for(const product of products){
        total = total + product.price;

    }
    return total;

}

const total = getShoppingTotal(products);
console.log('total ajke', total);