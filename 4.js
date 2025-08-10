//  const price = [2332,323,23,23,232,323,23,233,232,32,3];
  
//  function getMin(numbers){
// let min =numbers[0];
// for(const num of numbers){
//     if(num < min){
//         min = num;
    
// }

//  }
//  return min;
//  }
//  const cheap =getMin(price);
//  console.log('cheapeat',cheap);

const phones = [
    { name:'samsang',price:2000  , camera:'12mp'  ,color:'black'},
    { name:'xoami',price:18000   , camera: '12mp' ,color:'black'},
    { name:'oppo',price:28000   , camera: '12mp' ,color:'black'},
    { name:'iphone',price:180000   , camera: '12mp' ,color:'black'},
    { name:'walton',price:15000   , camera: '12mp' ,color:'black'},
    { name:'htc',price:190000, camera: '12mp' ,color:'black'},
   
];
function getCheapestPhone(phones){
let min =phones[0];
    for(const phone of phones){
        if(phone.price < min.price){
            min = phone;
        }
    }
    return min;
}
const cheap = getCheapestPhone(phones);
console.log('cheapest', cheap)
