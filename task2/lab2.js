
# answer

1. Convert the string "258.90" to:
   a integer
   b floating number. Store in two variables.

```js
var x = "258.90";

// a
var y = +x;
// b
var z = parseFloat(x);
```

2. Format the number 7.45678 to exactly 2 decimal places (string) then convert it back to a number.

```js
var x = 7.45678;
var y = Number(x.toFixed(2));
```

3. Check if the value 'abc' is NaN. Also show a case where isNaN returns false for a non-number.

   ```js
   var x = isNaN("abc"); // true
   Number.isNaN("abc"); // false
   ```

4. Floating point: Show that (0.1 + 0.2) != 0.3. Produce a corrected decimal string with exactly 1 decimal place using toFixed.

```js
var x = 0.1 + 0.2;
var y = 0.3;
console.log(x == y); // false
console.log(x.toFixed(1) == y); // true
```

5. Write a function to safely parse a string that may contain trailing text (e.g. "120px") returning the integer part or null if it starts with non-digit.

```js
function salflyParse(str) {
  var parsedStr = parseInt(str.trim());
  if (isNaN(parsedStr)) {
    return null;
  }
  return parsedStr;
}
```

6. Implement isFiniteNumber(value) that returns true only for finite numeric values (reject numeric strings, Infinity, NaN, null, etc.) WITHOUT using Number.isFinite. Provide 4 passing and 4 failing test examples (comments).

```js
function isFiniteNumber(value) {
  if (typeof value == "number" && !isNaN(value) && isFinite(value)) {
    return true;
  } else {
    return false;
  }
}
isFiniteNumber(Infinity); // false
isFiniteNumber(NaN); // false
isFiniteNumber(null); // false
isFiniteNumber("123"); // false
isFiniteNumber(123); // true
isFiniteNumber(0); // true
isFiniteNumber(-10); // true
isFiniteNumber(10); // true
```

7. Remove leading and trailing spaces from the string " hello world ".

```js
var x = " hello world ";
console.log(x.trim());
```

8. Get the substring "script" from "javascript" using two different methods (slice + substring).

```js
var x = "javascript";
console.log(x.substring(4));
console.log(x.slice(4));
```

9. Count how many times the letter 'a' appears in "Banana Mania" (case-insensitive).

```js
var x = "Banana Mania";
console.log(x.split("a").length + x.split("A").length - 2);
```

10. Write a function reverseString(s) without using array reverse (iterate backwards).

```js
function reverseString(str) {
  var reversed = "";

  for (var i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
```

3. Write a function capitalizeWords(sentence) that turns "hello there friend" into "Hello There Friend".

```js
function capitalizeWords(sentence) {
  var x = sentence.split(" ");

  return x.map((ele) => ele[0].toUpperCase() + ele.slice(1)).join(" ");
}
```

1. Extract the domain (without protocol and path) from a URL string like "https://example.com/path/to/page" (result: example.com) using indexOf + slice.

```js
function extractDomain(url) {
  url.slice(url.indexOf("://") + 3, url.indexOf(".") + 4);
}
```

2. Implement a simple substring search function naiveIndexOf(haystack, needle) that returns first index or -1 (do not call built-in indexOf inside the loop).

```js
function naiveIndexOf(haystack, needle) {
  var res = -1;
  for (var i = 0; i <= haystack.length - needle.length; i++) {
    if (needle == haystack.slice(i, i + needle.length)) {
      res = i;
      break;
    }
  }
  return res;
}
```

1. Buggy code: var s = 'hello'; if (s.toUpperCase = 'HELLO') { console.log('match'); } // Fix and explain issue.

```js
var s = "hello";
if (s.toUpperCase() == "HELLO") {
  console.log("match");
}
```

2. Create an array of the numbers 1..5, then push 6 and unshift 0.

```js
d = [1, 2, 3, 4, 5];
d.push(6);
d.unshift(0);
// d == [0, 1, 2, 3, 4, 5, 6]
```

1. Remove the last element and store it. Remove the first element and store it.

```js
last_element = d.pop(); // 6
first_element = d.shift(); // 0
```

1. Use slice to copy the first 3 elements of [10,20,30,40,50] into a new array.

```js
var x = [10, 20, 30, 40, 50];
var y = x.slice(0, 3);
```

2. Use splice on [1,2,3,4,5] to remove 3 and 4 and insert 'a','b'. Result should be [1,2,'a','b',5].

```js
var x = [1, 2, 3, 4, 5];
x.splice(2, 2, "a", "b");
// x ==>  [1, 2, 'a', 'b', 5]
```

1. Demonstrate the difference between slice and splice on the same starting array (show original after each).

   - slice : used for take substring from the array without changing it
   - splice : using to delete and insert elements in the array and change it's values

```js
var x = [10, 20, 30, 40, 50];
var y = x.slice(0, 3); // [10, 20, 30]
// x still  [10, 20, 30, 40, 50]

var x = [1, 2, 3, 4, 5];
x.splice(2, 2, "a", "b");
// x becomes [1, 2, 'a', 'b', 5]
```

2. Create a sparse array by assigning index 7 on a fresh [] then log length.

```js
var fresh = [];
fresh[7] = 55;
console.log(fresh.length); // 8
// [empty × 7, 55]
```

3. Write a function compact(array) that returns a new array without falsy values (manual loop, no filter).

```js
var eles = [1, 2, 0, "", "ahmed", NaN];
var newEles = [];
for (var ele of eles) {
  if (ele) {
    newEles.push(ele);
  }
}
console.log(newEles);
```

1. Implement a manual array clone deepClone1D(a) for a 1D array without using slice/concat

```js
function deepClone1D(arr) {
  var newArr = [];
  for (var ele of arr) {
    newArr.push(ele);
  }
  return newArr;
}
```

2. Map [1,2,3] to their squares using map.

```js
var x = [1, 2, 4];

var y = x.map((ele) => ele * ele); // [1, 4, 16]
```

3. Filter [5,10,15,20] to keep values >= 12.

```js
var x = [5, 10, 15, 20];

var y = x.filter((ele) => ele >= 12); // [1, 4, 16]
```

4. Reduce [2,4,6] to product.

```js
var x = [2, 4, 6];

var y = x.reduce((acc, ele) => acc * ele, 1);

// 48
```

5. Implement arraySum(a) using reduce; then implement arraySumLoop(a) using a for loop. Confirm outputs equal.

```js
var x = [2, 4, 6];
function arraySum(arr) {
  var res = arr.reduce((acc, ele) => acc + ele, 0);
  return res;
}
function arraySumLoop(arr) {
  var sum = 0;

  for (var ele of arr) {
    sum += ele;
  }
  return sum;
}

if (arraySum(x) == arraySumLoop(x)) {
  console.log("yes");
} else {
  console.log("no");
}

//yes
```

1. Given ['Ali','Sara','Kareem'] produce ['A','S','K'] (first letters) without using map (use for loop).

```js
var x = ["Ali", "Sara", "Kareem"];

var y = [];
for (var ele of x) {
  y.push(ele[0]);
}
console.log(y);
// ['A', 'S', 'K']
```

2. Implement unique(a) returning new array with duplicates removed (no ES6 Set). Complexity target: O(n^2) acceptable; comment how to improve.

```js
var x = [2, 4, 6, 2];

var y = x.filter((ele, i) => i == x.indexOf(ele));

// get the first occurness of the element
// [2, 4, 6]
```

3. Flatten one level: flatten1([1,[2,3],[4],5]) => [1,2,3,4,5] without using concat inside a loop (manual pushing and detection of Array).

```js
var x = [1, [2, 3], [4], 5];

function flatten1(arr) {
  var y = [];
  for (var ele of arr) {
    if (ele.length) {
      for (var e of ele) {
        y.push(e);
      }
    } else {
      y.push(ele);
    }
  }
  return y;
}

console.log(flatten1(x)); // [1,2,3,4,5]
```

1. Create object person with name and age; add a new property city after creation.

```js
var data = {
  name: "abdelfattah",
  age: 24,
};
data.address = "cairo";
// data => {name: 'abdelfattah', age: 24, address: 'cairo'}
```

2. Access a property via bracket notation with a dynamic key variable.

```js
var data = {
  name: "abdelfattah",
  age: 24,
};
data.address = "cairo";
var val = prompt(); //name
console.log(data[val]); //abdelfattah
```

3. Write function countKeys(obj) returning number of own enumerable properties (use for-in).

```js
function countKeys(obj) {
  var s = 0;
  for (var i in obj) {
    s++;
  }
  return s;
}
console.log(countKeys(data)); //3
```

1. List (as comments) 5 different values that coerce to false in ES5.

```js
`
0;
-0;
undefined;
NaN;
null;
"";
false;
`;
```

1. safeToBoolean(v): return true only if v is strictly true, 'true', 1, or '1'; else false.

```js
function safeToBoolean(v) {
  return String(v) == +"true" || v == 1;
}
safeToBoolean(true); // true
safeToBoolean("true"); // true
safeToBoolean(1); // true
safeToBoolean("1"); // true
safeToBoolean(" "); // false
safeToBoolean(""); // false
```

1. Create a Date for Jan 1, 2025 00:00 local.

```js
var x = new Date(2025, 0, 1);
// Wed Jan 01 2025 00:00:00 GMT+0300 (Arabian Standard Time) {}
```

2. Get the current year from new Date().

```js
var x = new Date().getFullYear(); // 2025
```

3. Write function daysBetween(d1, d2) returning whole day difference (ignore DST intricacies; ms/(1000*60*60\*24)).

```js
function daysBetween(d1, d2) {
  var d1Times = d1.getTime();
  var d2Times = d2.getTime();

  var days = Math.abs(d1Times - d2Times) / (1000 * 60 * 60 * 24);
  return days;
}

// daysBetween(new Date(2025 , 0 , 1) , new Date(2025 , 0 , 5)) ==> 4
```

1. Generate a random integer 1..100.

```js
var x = parseInt(Math.random() * 100 + 1);
```

2. Round 4.567 to nearest integer, round down, and round up (three results).

```js
var x = 4.567;

console.log(Math.round(x));
console.log(Math.floor(x));
console.log(Math.ceil(x));
```

1. randomIntArray(n, min, max): return array of length n with random ints (loop + push).

```js
function randomIntArray(n, min, max) {
  res = [];
  for (var i = 0; i < n; i++) {
    var ele = Math.random() * (max - min);

    res.push(parseInt(ele + min));
  }
  return res;
}

// randomIntArray(20 , 3 , 20)
(20)[(10, 19, 8, 11, 10, 3, 5, 3, 10, 6, 19, 14, 17, 19, 7, 3, 15, 18, 8, 3)];
```

2. parsePriceList(str): Given "Apple:2.50;Orange:1.75;Banana:3" return object {Apple:2.5, Orange:1.75, Banana:3} (strings to numbers).

```js
function parsePriceList(str) {
  var d = str.split(";");
  var res = {};
  for (var ele of d) {
    var dd = ele.split(":");

    res[dd[0]] = dd[1];
  }
  return res;
}

// parsePriceList("Apple:2.50;Orange:1.75;Banana:3")
// {Apple: '2.50', Orange: '1.75', Banana: '3'}
```

1. filterAndSortNumbers(mixedArray): keep only finite numbers then sort ascending (provide sample input and output). Use a numeric compare fn.

```js
function filterAndSortNumbers(mixedArray) {
  return mixedArray
    .filter((ele) => isFinite(ele) && ele != "")
    .sort((a, b) => a - b)
    .map((ele) => Number(ele));
}

// filterAndSortNumbers([1, 2, 3, "4", "", "ahmed", NaN]);
// (4) [1, 2, 3, 4]
```
