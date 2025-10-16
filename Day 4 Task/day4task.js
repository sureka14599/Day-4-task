//TASK JS40:
 for (let i = 1; i <= 10; i++) {
    console.log(i);
 }

//TASK JS41:
 for (let i = 2; i <= 20; i += 2) {
    console.log(i);
 }  

//TASK JS42:
 let i = 10;
    while (i >= 1) {  
    console.log(i);
    i--;
 }

//TASK JS43:
 let count = 1;

 do {
    console.log("Hello World");
    count++;
    } while (count <= 5);
 

//TASK JS44:
 const vegetables = ["Carrot", "Broccoli", "Spinach", "Potato", "Cabbage"];

 for ( const vegetable of vegetables) {
    console.log(vegetable);
 }  

//TASK JS45:
 const person = {
    name: "Sureka",
    age: 25,
    city: "Palani"
 };

    for ( const key in person) {        
    console.log(key + ": " , person[key]);
 }  


//TASK JS46:
 let sum = 0;
 for (let i = 1; i <= 10; i++) {
    sum += i;
 }
    console.log("Sum from 1 to 10", sum);


//TASK JS47:
 const value = [12, 35, 46, 51, 60, 72];
 for ( let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50 ) {
        console.log("First number greater than 50 :" , numbers[i]);
        break;
    }
    }

//TASK JS48:
 for (let i = 1; i <= 20; i++) {    
    if (i % 3 === 0) {
        continue;
    }
    console.log(i);
 }

//TASK JS49:
  const num = 5;
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }

//TASK JS50:
 const original = "Sureka";
    let reversed = "";
    for (let i = original.length - 1; i >= 0; i--) {
        reversed += original[i];
    }       
    console.log("Reversed String :" , reversed);

//TASK JS51:
 const str = "Sureka";
    let countVowels = 0;
    const vowels = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            countVowels++;
        }

    }
    console.log("Number of vowels in the string :" , countVowels);


//TASK JS52:
 const numbers = [10, 55, 43, 23, 76, 89, 90];
 let largest = numbers[0];

 for (let i = 1; i < numbers.length; i++) { 
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
    }

    console.log("Largest number :" , largest);
    
