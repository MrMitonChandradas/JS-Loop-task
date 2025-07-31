// Write a loop 1 to 200. Use break to exit the loop once you find 100.

let n = 1;
while (n <= 200) {
  if (n == 100) {
    console.log("কচি করে পেয়ে গেছি 😊", n);
    break;
  }
  console.log(n);
  n++;
}

// Write a while loop that adds numbers starting from 1, but stops (using break) as soon as the sum reaches or exceeds 100

let n = 1;
let sum = 0;
while (true) {
  sum += n;
  console.log("when n=", n);
  console.log("then sum=", sum);

  if (sum >= 100) {
    break;
  }
  n++;
}

// Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)

let n = 2;
while (n <= 100) {
  let squarenum = Math.sqrt(n);
  if (squarenum == parseInt(squarenum)) {
    console.log("I found the first square number of:", n);
    break;
  }
  n++;
}
