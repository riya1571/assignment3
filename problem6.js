/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

 var salary = startingSalary;

for(let year = 1; year <= experience; year++){
   salary = salary + salary*5/100;
}
console.log(salary.toFixed(2));