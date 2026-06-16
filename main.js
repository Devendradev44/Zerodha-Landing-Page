// let array = [1,2,3,4,5,6,7,8];
// let max = 0;
// for(let i=0;i<array.length;i++){
//     if(array[i]<=array[i+1]){
//         max = array[i]
//     }
// }
// console.log(max);

// const person = ["max","verstappen","grace"];
// const gender = ["male","male","female"];
// for(let i=0;i<person.length;i++){
//     if(gender[i]=="male"){
//         console.log(person[i]);
//     }
// }

// const users1 = [{
//     firstName: "max",
//     gender : "male",
//     metadata : {
//         age:"qwertys",
//         address:""
//     }
// },{
//     firstName: "verstappen",
//     gender : "male",
//     metadata : {
//         age:"qwert3y",
//         address:""
//     }
// },{
//     firstName: "sara",
//     gender : "female",
//     metadata : {
//         age:"qwerty",
//         address:""
//     }
// }]

// for(let i=0;i<users1.length;i++){
//     if(users1[i]["metadata"]["age"]=="qwerty"){
//         console.log(users1[i]["firstName"]);
//     }
// }

// function sumOfTwoNumbers(a,b){
//     return a+b;
// }
// const value = sumOfTwoNumbers(333,435);
// console.log(value);

// function sum(num1, num2){
//     let result = num1+num2;
//     return result;   
// }

// function displayResult(data){
//     console.log("Result of the sum is : "+data);
// }

// function displayResultPassive(data){
//     console.log("Sum's Result is : "+ data);
// }

// const ans = sum(1,2);
// displayResult(ans); 
// displayResultPassive(ans);

// callback function
// function calculateArithmetic(a,b,arthmeticFunction){
//     // function arthmeticFunction(a,b){
//     //     return a+b;
//     // }
//     const ans = arthmeticFunction(a,b);
//     return ans;
// }

// function sum(a,b){
//     return a+b;
// }

// const value = calculateArithmetic(1,2,sum);
// console.log(value);


//set time out function

// function greet(){
//     console.log("Hello world");
// }

// // setTimeout(greet,1*1000)
// setInterval(greet,1*1000)



// const user = {
//     name:"dev",
//     age:21,
//     address:{
//         housenumber:"11",
//         street:2
//     }
// }
// console.log(user["address"]["housenumber"]);
// const address = user["address"];
// const housenumber = user['housenumber']


//create a counter in js(counts from 30 to 0).
//calculate the time it takes between a settimeout calls and the inner function actually running.
//create a terminal clock (hh:mm:ss)

//6 days, 

// const value = "devendra";
// let ans = value.substr(2,5);
// let ans2 = value.slice(2,5);
// console.log(ans);
// console.log(ans2);

// function log1(){
//     console.log("log1");
// }

//callback function

// function log2(){
//     console.log("log2");
// }

// function fn(fn){
//     fn();
// }

// fn(log2);

// const uchicha = {
//     name:"itachi",
//     age:19,
//     powers:"mangekyu"
// }
// const uzumaki = {
//     name:"naruto",
//     age:20,
//     powers:"nine tails"
// }
// function printStr(clan){
//     console.log(clan.name + " has age of " + clan.age + " and has power of " + clan["powers"]);
// }
// printStr(uchicha);
// printStr(uzumaki);

// class Naruto{
//     constructor(name,clan,powers){
//         this.name = name;
//         this.clan = clan;
//         this.powers = powers;
//     }
//     static dev(){
//         console.log("hey dev");
//     }
//     exam(){
//         console.log(this.name + " has entered the war from the clan of " + this.clan + " who has " + this.powers);
//     }
// }
// console.log(Naruto.dev()); //works without any objects.
// console.log(itachi.dev()); //does not work with objects.

// let itachi = new Naruto("itachi","uchicha","mangekyu");
// itachi.exam();

// function dateMethods(){
//     const currentDate  = new Date();
//     console.log('currentDate:',currentDate);
//     console.log("Date:",currentDate.getDate());
//     console.log("Month:",currentDate.getMonth()+1);
//     console.log("Year:",currentDate.getFullYear());
//     console.log("Hours:",currentDate.getHours());
//     console.log("Minutes:",currentDate.getMinutes());
//     console.log("Seconds:",currentDate.getSeconds());

//     currentDate.setFullYear(2019);
//     console.log("After setFullYear : ",currentDate);

//     currentDate.setMonth(7);
//     console.log("After setmonth: ", currentDate);

//     console.log("Time in milliseconds since 1970: ",currentDate.getTime());
//     const newDate = new Date(2010,2,15);
//     console.log("New date:",newDate);


// }
// dateMethods();

// function calculateSum(n){
//     let a = 0;
//     for(let i=0;i<n;i++){
//         a = a + i;
//     }
//     return a;
// }
// const beforeDate = new Date();
// const beforeTimeTaken = beforeDate.getTime();
// calculateSum(10000000000);
// const afterDate = new Date();
// const afterTimeTaken = beforeDate.getTime();
// const timeTaken = afterTimeTaken - beforeTimeTaken;
// console.log("Time taken to execute the function is : " + timeTaken + " milliseconds");

// function currentTimePrint(){
//     console.log(new Date().getTime());
// }

// setInterval(currentTimePrint,1000);

// const user = {
//     name : "dev",
//     gender : "male"
// }
// const finalString = JSON.stringify(user);
// const finalObject = JSON.parse(finalString);
// console.log(finalString);
// console.log(finalObject);

// let newObj = Object.assign({},user,{age:21});
// console.log(newObj);
// console.log(user);

