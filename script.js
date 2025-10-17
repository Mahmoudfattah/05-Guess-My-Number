let secretNumber = Math.trunc(Math.random() * 20) + 1;
console.log(secretNumber);

let score = 20;
let highscore = 0;

function displayMessage(message) {
  document.querySelector(".message").textContent = message;
  //we can do that with another too
  // document.querySelector(".score").textContent = message;
}

document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);

  if (!guess) {
    displayMessage("no number!");
  } else if (guess !== secretNumber) {
    if (score !== 1) {
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      displayMessage("You lost the game");
      document.querySelector(".score").textContent = 0;
    }
    displayMessage(guess > secretNumber ? "too high!" : "too low!");
  } else if (guess === secretNumber) {
    displayMessage("Correct Number!");

    if (score > highscore) {
      highscore = score;

      document.querySelector(".highscore").textContent = score;
    }

    document.querySelector(".number").textContent = secretNumber;

    document.querySelector(".number").style.width = "30rem";
    document.querySelector("body").style.backgroundColor = "#60b347 ";
  }
});

document.querySelector(".again").addEventListener("click", function () {
  displayMessage("Start guessing...");
  score = 20;
  document.querySelector(".score").textContent = score;

  document.querySelector(".guess").value = "";
  document.querySelector(".number").textContent = " ?";

  document.querySelector(".number").style.width = "15rem";

  document.querySelector("body").style.backgroundColor = "#222 ";
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  console.log(secretNumber);
});

//the old solve but was not good because it does not achive the prinsible of D don't reaped you self
// let secretNumber = Math.trunc(Math.random() * 20) + 1;
// console.log(secretNumber);

// let score = 20;
// let highscore = 0;

// document.querySelector(".check").addEventListener("click", function () {
//   const guess = Number(document.querySelector(".guess").value);

//   if (!guess) {
//     document.querySelector(".message").textContent = "no number!";
//   } else if (guess !== secretNumber) {
//     if (score !== 1) {
//       score--;
//       document.querySelector(".score").textContent = score;
//     } else {
//       document.querySelector(".message").textContent = "You lost the game";
//       document.querySelector(".score").textContent = 0;
//     }
//      document.querySelector(".message").textContent = guess > secretNumber ? "too high!" : 'too low!'

//    //also another way to solve
//     // guess > secretNumber ?
//     // ( document.querySelector(".message").textContent = "too high!")
//     // : guess < secretNumber ?( document.querySelector(".message").textContent = "too low!")
//     // : ''

//     //another way
//     // if (guess > secretNumber) {
//     //   document.querySelector(".message").textContent = "too high!";
//     // } else if (guess < secretNumber) {
//     //   document.querySelector(".message").textContent = "too low!";
//     // }
//   }
//   //another way
//   // else if (guess > secretNumber) {

//   // if ( score !== 1){
//   //    document.querySelector(".message").textContent = "too high!";
//   //   score--
//   //    document.querySelector(".score").textContent = score;
//   // }else{
//   //     document.querySelector(".message").textContent = "You lost the game";
//   //      document.querySelector(".score").textContent = 0;
//   // }
//   //   // const H = Number(document.querySelector(".score").textContent);
//   //   // document.querySelector(".score").textContent = `${H - 1}`;
//   // } else if (guess < secretNumber) {
//   //   if ( score !== 1){
//   //    document.querySelector(".message").textContent = "too low!";
//   //   score--
//   //    document.querySelector(".score").textContent = score;
//   // }else{
//   //     document.querySelector(".message").textContent = "You lost the game";
//   //      document.querySelector(".score").textContent = 0;
//   // }
//   //   // const H = Number(document.querySelector(".score").textContent);
//   //   // document.querySelector(".score").textContent = `${H - 1}`;
//   // }
//   else if (guess === secretNumber) {
//     document.querySelector(".message").textContent = "Correct Number!";

//     if (score > highscore) {
//       highscore = score;

//       document.querySelector(".highscore").textContent = score;
//     }
//     // else {
//     //   document.querySelector(".highscore").textContent = highscore;
//     // }

//     document.querySelector(".number").textContent = secretNumber;

//     document.querySelector(".number").style.width = "30rem";
//     document.querySelector("body").style.backgroundColor = "#60b347 ";
//   }
// });

// document.querySelector(".again").addEventListener("click", function () {
//   document.querySelector(".message").textContent = "Start guessing...";
//   score = 20;
//   document.querySelector(".score").textContent = score;

//   document.querySelector(".guess").value = "";
//   document.querySelector(".number").textContent = " ?";

//   document.querySelector(".number").style.width = "15rem";

//   document.querySelector("body").style.backgroundColor = "#222 ";
//   secretNumber = Math.trunc(Math.random() * 20) + 1;
//   console.log(secretNumber)
// });
