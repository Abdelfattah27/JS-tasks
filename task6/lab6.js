
// 1- Write a function that greets a user,
// using a default parameter for the name.

function greatUser(name = "world") {
  console.log("hello", name);
}
greatUser("ahmed"); //hello ahmed

greatUser(); //hello world

// 2- Write a function that calculates the total price with
//  a default tax rate parameter.
function totalPrice(price, tax = 0.2) {
  console.log(price * (1 + tax));
}

totalPrice(120, 0.3); //156
totalPrice(120, 0.2); //144

// 3- Write a function that creates a user object,
// using a default role parameter.
function creteUser(name, age, role = "user") {
  return {
    name,
    age,
    role,
  };
}
console.log(creteUser("ahmed", 13, "admin")); //{name: 'ahmed', age: 13, role: 'admin'}
console.log(creteUser("ahmed", 13)); //{name: 'ahmed', age: 13, role: 'user'}

// 4- Write a function that multiplies any number
// of arguments using the rest operator.

function product(...nums) {
  return nums.reduce((acc, num) => acc * num, 1);
}

console.log(product(1, 2)); // 2
console.log(product(1, 2, 4, 5)); // 40

// 5- Write a function that multiplies
// the first argument by the sum of all the rest using the rest operator.

function sumProduct(start, ...nums) {
  return start * nums.reduce((acc, num) => acc + num, 0);
}
console.log(sumProduct(5, 2, 3)); // 25
console.log(sumProduct(5, 2, 4, 5)); // 55

// 6- Write a function that takes a variable number of strings
// and returns them as a single array using the rest operator.

function combineStringsIntoArray(...strs) {
  return strs;
}
console.log(combineStringsIntoArray("ahmed", "ali", "mohsen")); // ["ahmed", "ali", "mohsen"]

// 7- Create a new array by combining
// two arrays using the spread operator.

const arr1 = [1, 2, 4];
const arr2 = [5, 6, 7];
const arrTotal = [...arr1, ...arr2];
console.log(arrTotal); // [1, 2, 4, 5, 6, 7]

// 8- Copy an array using the spread operator.

const arr3 = [...arrTotal];
console.log(arr3); // [1, 2, 4, 5, 6, 7]

// 9- Merge two objects into one using the spread operator.

const user1 = {
  name: "ahmed",
  age: 14,
};
const user2 = {
  address: "cairo",
  gpa: 3.8,
};
const combineUser = {
  ...user1,
  ...user2,
};
console.log(combineUser); // {name: 'ahmed', age: 14, address: 'cairo', gpa: 3.8}

// 10- Update a property in an object
//  the spread operator to create a new object.

const newuser = {
  ...combineUser,
  name: "abdelfattah",
};
console.log(newuser); // {name: 'abdelfattah', age: 14, address: 'cairo', gpa: 3.8}

// 11- Destructure an array to get the
//  first and second elements into variables.

const [a, b] = arrTotal; // [1, 2, 4, 5, 6, 7]
console.log(a, b); // 1,2
// 12- Destructure an array to get the first
// element and the rest into another array.
const [c, ...d] = arrTotal;
console.log(c, d); // 1 , [2, 4, 5, 6, 7]

// 13- Destructure an object to
// extract two properties into variables.
const { name, age } = newuser;
console.log(name, age); // abdelfattah

// 14- Destructure an object
// and rename the extracted properties.

const { name: userName } = newuser;

console.log(userName); // abdelfattah

// 15- Write a function that takes an object as a parameter and uses
// destructuring in the parameter list to extract specific properties.

function extractParameter(obj, param) {
  const { [param]: data } = obj;
  return data;
}

console.log(extractParameter(newuser, "age")); // 14
console.log(extractParameter(newuser, "name")); // abdelfattah