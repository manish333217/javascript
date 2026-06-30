// Sum of Digits

let n1 = 4729;
let sum = 0;
while (n1 > 0) {
    sum += n1 % 10;
    n1 = Math.floor(n1 / 10);
}
console.log("Sum of Digits:", sum);


// Count Number of Divisors

let n2 = 36;
let count = 0;
for (let i = 1; i <= n2; i++) {
    if (n2 % i === 0) {
        count++;
    }
}
console.log("Number of Divisors:", count);

// Check Palindrome Number

let n3 = 1221;
let original = n3;
let reverse = 0;
while (n3 > 0) {
    let digit = n3 % 10;
    reverse = reverse * 10 + digit;
    n3 = Math.floor(n3 / 10);
}

console.log("Is Palindrome:", original === reverse);

// Fibonacci Number

let n4 = 10;
if (n4 === 0) {
    console.log("Fibonacci:", 0);
} else if (n4 === 1) {
    console.log("Fibonacci:", 1);
} else {
    let a = 0;
    let b = 1;

    for (let i = 2; i <= n4; i++) {
        let c = a + b;
        a = b;
        b = c;
    }

    console.log("Fibonacci:", b);
}

// Sum of Multiples of k

let N = 20;
let k = 3;
let total = 0;

for (let i = k; i <= N; i += k) {
    total += i;
}
console.log("Sum of Multiples:", total);


// Remove Duplicate Elements

let arr1 = [2, "a", 2, "b", "a", 3];
let unique = [];
for (let i = 0; i < arr1.length; i++) {
    let found = false;
    for (let j = 0; j < unique.length; j++) {

        if (arr1[i] === unique[j]) {
            found = true;
            break;
        }
    }
    if (!found) {
        unique.push(arr1[i]);
    }
}

console.log("Unique Array:", unique);


//  Rotate Array to Right

let arr2 = [1, 2, 3, 4, 5];
let rotate = 2;
rotate = rotate % arr2.length;
for (let i = 0; i < rotate; i++) {
    let last = arr2.pop();
    arr2.unshift(last);
}
console.log("Rotated Array:", arr2);


// Arrange Numbers Before Strings

let arr3 = ["x", 3, "y", 1, 2, "z"];
let result = [];
for (let i = 0; i < arr3.length; i++) {
    if (typeof arr3[i] === "number") {
        result.push(arr3[i]);
    }
}
for (let i = 0; i < arr3.length; i++) {

    if (typeof arr3[i] === "string") {
        result.push(arr3[i]);
    }
}
console.log("Rearranged Array:", result);

// Move Zeros to End

let arr4 = [0, 1, 0, 3, 12];
let newArray = [];
let zeroCount = 0;
for (let i = 0; i < arr4.length; i++) {
    if (arr4[i] !== 0) {
        newArray.push(arr4[i]);
    } else {
        zeroCount++;
    }
}
while (zeroCount > 0) {
    newArray.push(0);
    zeroCount--;
}
console.log("After Moving Zeros:", newArray);


// Merge Two Sorted Arrays

let A = [1, 3, 5];
let B = [2, 4, 6];
let i = 0;
let j = 0;
let merged = [];
while (i < A.length && j < B.length) {

    if (A[i] <= B[j]) {
        merged.push(A[i]);
        i++;
    } else {
        merged.push(B[j]);
        j++;
    }
}
while (i < A.length) {
    merged.push(A[i]);
    i++;
}
while (j < B.length) {
    merged.push(B[j]);
    j++;
}
console.log("Merged Array:", merged);