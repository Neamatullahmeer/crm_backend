//console.log("hi js")
//let totalLeads = 0;

//leads.forEach(lead => {
//  totalLeads++;
//}//);
let result = 0;

setTimeout(() => {
  result = 10;
}, 0);

console.log(result);



let result2 = 0;

setTimeout(() => {
  result2 = 10;
  console.log(result2); // ✅ yahan 10 milega
}, 0);

let eloop = 8;
setTimeout(() => {
  eloop = 10;
}, 0);
console.log(eloop);

let eloop2 = 3;
setTimeout(() => {
  eloop2 = 5;
  console.log(eloop2);
}, 3000);