const heights =[34,34,2,3545,767,4545,343];
 function getMax(numbers){
let max = numbers[0] ;
  for(const num of numbers){
    
    if(num > max){
        max = num ;
    }
    
  }
  return max;
 }
const max = getMax(heights);
console.log('max value is',max);

// min number

const short =[232,32325345,55,6,23,42,34,5,45,25,52,5,56,4,14,24];

function getSmall(number){
    let small= short[0];
    for(const num1 of number){
if (num1 < small){
    small = num1;
}
    }
    return small;

}
const small = getSmall( short);
console.log('minimum',small);