const containerEl = document.querySelector(".container");
const buttons=document.querySelectorAll(".soundButton");
  buttons.forEach(button =>{
    button.addEventListener("click",()=>{
      changeButtonAttributes(button);
    })
})
const button1=document.getElementById("b1").addEventListener("click",function(){
  playAudio("ThrillerEndLaugh");
});
const button2=document.getElementById("b2").addEventListener("click",function(){
  playAudio("GhostBuster");
});
const button3=document.getElementById("b3").addEventListener("click",function(){
  playAudio("Fart");
});
const button4=document.getElementById("b4").addEventListener("click",function(){
  playAudio("michael")
});
const button5=document.getElementById("b5").addEventListener("click",function(){
  playAudio("Creepy")
});
const button6=document.getElementById("b6").addEventListener("click",function(){
  playAudio("Godzilla")
});
const button7=document.getElementById("b7").addEventListener("click",function(){
  playAudio("Taken")
});
const button8=document.getElementById("b8").addEventListener("click",function(){
  playAudio("Mario")
});

const button9=document.getElementById("b9").addEventListener("click",function(){
  playAudio("Happy")
});
const button10=document.getElementById("b10").addEventListener("click",function(){
  playAudio("GoodBadUgly")
});
const button11=document.getElementById("b11").addEventListener("click",function(){
  playAudio("HeresJohnny")
});

const button12=document.getElementById("b12").addEventListener("click",function(){
  playAudio("Bingo")
});

const button13=document.getElementById("b13").addEventListener("click",function(){
  playAudio("ItsChristmas")
});const button14=document.getElementById("b14").addEventListener("click",function(){
  playAudio("jingle-bells")
});const button15=document.getElementById("b15").addEventListener("click",function(){
  playAudio("Slade")
});const button16=document.getElementById("b16").addEventListener("click",function(){
  playAudio("Bingo")
});const button22=document.getElementById("b22").addEventListener("click",function(){
  playAudio("Winner")
});
const button23=document.getElementById("b23").addEventListener("click",function(){
  playAudio("LetsPlay")
});
const button24=document.getElementById("b24").addEventListener("click",function(){
  playAudioEl.pause();
});


const callNumberEl = createElement(
  containerEl,
  "div",
  "Next Number",
  "btn",
  "nextnumber"
);
const callNumAutoEl = createElement(
  containerEl,
  "div",
  "Auto Play",
  "btn",
  "autocall"
);
const resetGameEl = createElement(containerEl, "div", "Reset", "btn", "reset");
const numbersLeftEl = createElement(
  containerEl,
  "div",
  "Numbers Remaining ",
  "numremain"
);
const numbersRemEl = createElement(numbersLeftEl, "span", "90", "numbersrem");
const numbersCalledEl = createElement(
  containerEl,
  "div",
  "Numbers Called",
  "numcalled"
);
const numbersCalledSp = createElement(
  numbersCalledEl,
  "span",
  "0",
  "numbercalled"
);
const container = createElement(containerEl, "div", "", "bingoboard");
const playAudioEl = createElement(
  containerEl,
  "audio",
  "",
  "playaudio",
  "playaudio"
);
const mulAlreadyCalledEl = createElement(
  containerEl,
  "div",
  "Last Five Numbers",
  "numalreadycalled"
);
const lastFiveEl = createElement(mulAlreadyCalledEl, "span", "", "lastfive");
const arrNumbersCalled = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
  41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
  60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78,
  79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90,
];
const arrNumAlreadyCalled = [];
var numberCount = 0;
var numbersLeft = 90;
let numAlreadyCalled = "";
let autoMode = false;
let item1 = 0;
var item = 0;
const temp1 = callNumberEl.addEventListener("click", callNumber);
const resetGame = resetGameEl.addEventListener("click", reset);
const autoPlayMode = callNumAutoEl.addEventListener("click", autoplay);
function createBingoBoard() {
  for (let i = 1; i < 91; ++i) {
    const temp = createElement(
      container,
      "div",
      `${i}`,
      "segment",
      `segment${i}`
    );
  }
}

createBingoBoard();
let duration=5000
function autoplay() {
  // for(i=1;i<91;i++){
  //   const myTimeout = setTimeout(callNumber, duration*i);
  //   // callNumber()
  // }
    const t = window.setInterval(callNumber, duration);
}

function callNumber() {
  console.log(duration);
  duration=duration+1000;
  // select random  numbers between 1 and 90 from Array
  item = arrNumbersCalled[Math.floor(Math.random() * arrNumbersCalled.length)];
  // remove number selected from array to prevent being selected again
  const index = arrNumbersCalled.indexOf(item);
  if (index > -1) {
    arrNumbersCalled.splice(index, 1);
  }
  // change background color to idicated number has been called
  const numberSel = document.getElementById(`segment${item}`);
  numberSel.style.backgroundColor = "red";
  numberSel.style.color = "white";
  // increment numbers called counter and decrement number left counter
  // and update counters visually
  numberCount++;
  numbersLeft--;
  numbersRemEl.textContent = numbersLeft;
  numbersCalledSp.textContent = numberCount;
  // play audio for number called

  playAudio(item);
  // add number called to end of array (arrnumAlreadyCalled)
  arrNumAlreadyCalled.push(item);
  // creates array lastFiveNumbers by splicing off
  //  last five values from array arrNumAlreadyCalled
  const lastFiveNumbers = arrNumAlreadyCalled.slice(-5);
  // converts array lastFiveNumbers to string numbertoString
  let numberstoString = lastFiveNumbers.toString();
  // sets innerHTML to display last five numbers called
  // mulAlreadyCalledEl.innerHTML=numberstoString;
  lastFiveEl.innerHTML = numberstoString;
  updateBingoCard(bingoTicket1,item,1);
  updateBingoCard(bingoTicket2,item,28);
  updateBingoCard(bingoTicket3,item,55);
  updateBingoCard(bingoTicket4,item,82);
  updateBingoCard(bingoTicket5,item,109);
  updateBingoCard(bingoTicket6,item,136);
}

function playAudio(item) {
  playAudioEl.src = `Audio/bingo${item}.mp3`;
  playAudioEl.play();
}

function reset() {
  autoMode = false;
  window.location.reload();
}

function createElement(parent, elementType, html, elementClass, elementId) {
  const ele = document.createElement(elementType);
  ele.innerHTML = html;
  ele.classList.add(elementClass);
  ele.id = elementId;
  return parent.appendChild(ele);
}
// 
// from bingoTicket1 array fill html bingo card
function fillBingoCard(){
  for(let n=0;n<3;n++){
  bingoTicket1[n].forEach((score,item) => {
      if(score!=0){
          const numberSel = document.getElementById(`box${item+1+(9*n)}`);
          numberSel.innerHTML=score;
      };
    });
  }
}

let noSel=0;
let noSel1=0;
let noSel2=0;
// identifies numbers called on bingo Ticket 
function updateBingoCard(b,item,tn){
  for(let p=0;p<3;p++){
    if(b[p].includes(item)){
      
      // calcs postion of number called in bingoTicket array
      // for each row of multi dimesional array
      let nuPos=(b[p].indexOf(item));
      const elem=document.getElementById(`box${nuPos+tn+(9*p)}`);
      // changes background of selected no.
      elem.classList.add("selected");
      // keeps running total of numbers called for each row of bingo Ticket
        switch(p){
          case 0:
            noSel++
            break
          case 1:
             noSel1++
              break
          case 2:
            noSel2++
        }
    // checkForWin(noSel,noSel1,noSel2);
    }
  }
}


function checkForWin(l1,l2,l3){
  if (l1+l2+l3===15){console.log("FULLHOUSE")
  const t1=document.querySelector("#ticket1");
  t1.classList.add("blink");
  
};
  if (l1+l2===10 || l1+l3===10 || l2+l3===10){console.log("2 LINES")}
  if(l1===5 || l2===5 || l3===5){console.log("ONE LINE")}
  console.log(l1,l2,l3);
}

// Creates an array of numbers simulating bingo card
// note columns are not sorted in acending order at
// this stage

let bingoTicketCols=[0,1,2,3,4,5,6,7,8];

const bingoTicket1=[
  ["","","","","","","","",""],
  ["","","","","","","","",""],
  ["","","","","","","","",""]
];
const bingoTicket2=[
  ["","","","","","","","",""],
  ["","","","","","","","",""],
  ["","","","","","","","",""]
];
const bingoTicket3=[
  ["","","","","","","","",""],
  ["","","","","","","","",""],
  ["","","","","","","","",""]
];
const bingoTicket4=[
  ["","","","","","","","",""],
  ["","","","","","","","",""],
  ["","","","","","","","",""]
];
const bingoTicket5=[
  ["","","","","","","","",""],
  ["","","","","","","","",""],
  ["","","","","","","","",""]
];
const bingoTicket6=[
  ["","","","","","","","",""],
  ["","","","","","","","",""],
  ["","","","","","","","",""]
];

//  Two dimensional array of possible nos
//  for each the 9 Columns on Bingo Card
const allColumns=[
    [1,2,3,4,5,6,7,8,9,],
    [10,11,12,13,14,15,16,17,18,19],
    [20,21,22,23,24,25,26,27,28,29],
    [30,31,32,33,34,35,36,37,38,39],
    [40,41,42,43,44,45,46,47,48,49],
    [50,51,52,53,54,55,56,57,58,59],
    [60,61,62,63,64,65,66,67,68,69],
    [70,71,72,73,74,75,76,77,78,79],
    [80,81,82,83,84,85,86,87,88,89,90]
]

ShuffleTwoDimArray();

createTicket(6);
// addDobber();
populateTicket1(bingoTicket1);
populateTicket1(bingoTicket2);
populateTicket1(bingoTicket3);
populateTicket1(bingoTicket4);
populateTicket1(bingoTicket5);
populateTicket1(bingoTicket6);
populateTicket1a(bingoTicket1);
populateTicket1a(bingoTicket2);
populateTicket1a(bingoTicket3);
populateTicket1a(bingoTicket4);
populateTicket1a(bingoTicket5);
populateTicket1a(bingoTicket6);

// Sort each column into ascending order leaving blanks("") in 
// original position
sortBT(bingoTicket1);
sortBT(bingoTicket2);
sortBT(bingoTicket3);
sortBT(bingoTicket4);
sortBT(bingoTicket5);
sortBT(bingoTicket6);

fillBingoCard(bingoTicket1,1);
fillBingoCard(bingoTicket2,28);
fillBingoCard(bingoTicket3,55);
fillBingoCard(bingoTicket4,82);
fillBingoCard(bingoTicket5,109);
fillBingoCard(bingoTicket6,136);

createDobber(1);
// From bingoTicket arrays fill html bingo card
function fillBingoCard(bt,tn){
  for(let n=0;n<3;n++){
    bt[n].forEach((score,item) => {
      if(score!=0){
        const numberSel = document.getElementById(`box${item+tn+(9*n)}`);
        numberSel.innerHTML=score;
      };
    });
  };
}; 

function sortBT(ArrBT){
// Temp array to hold values of each column of Arr1
let tempArr1=[];
let count1=0;
let zeroPosition1;

  for(let col=0;col<9;col++){
  // Create array to hold values of one column of Arr1
  // ie 6,5,7 for first loop col=0.
  fillTempArr1(col);
  countNoNulls();

   switch (count1){
    case 0:
     tempArr1.sort();
    break;
    case 1:
      getZeroPos();
      switch(zeroPosition1){
        case 0:
            if (tempArr1[2] < tempArr1[1]) {
                const temp = tempArr1[2];
                tempArr1[2] = tempArr1[1];
                tempArr1[1] = temp;
                } 
                break;
        case 1:
            if (tempArr1[2] < tempArr1[0]) {
                const temp = tempArr1[2];
                tempArr1[2] = tempArr1[0];
                tempArr1[0] = temp;
                } 
                break;
        case 2:
            if (tempArr1[0] > tempArr1[1]) {
                const temp = tempArr1[1];
                tempArr1[1] = tempArr1[0];
                tempArr1[0] = temp;
                } 
                break;
      }
      break;
  }
  updateArr1(col);
 }

// Transfers each column of multi dimension Arr1
// into tempArr1 ready to sort into correct order
function fillTempArr1(c){
  for (let v = 0; v < 3; v++) {
    tempArr1[v]=ArrBT[v][c];
  } 
}
//  Counts number of "" in tempArr1
  function countNoNulls(){
    count1=0;
    for (let i = 0; i < 3; i++) {
      if (tempArr1[i] === "") {
      count1++
      } 
    }
  }
// Update Arr1 with sorted tempArr1 values
  function updateArr1(v) {
    ArrBT[0][v] = tempArr1[0];
    ArrBT[1][v] = tempArr1[1];
    ArrBT[2][v] = tempArr1[2];
}

  function getZeroPos(){
    tempArr1.forEach(findZeroPos1)
      function findZeroPos1(value, index) {
        if (value === "") {
          zeroPosition1 = index;
        }
      } 
    }
}

function createTicket(nt){
  let s=1;
   for(let n=1;n<nt+1;n++){
     const bingoTicket=document.querySelector(".bingoTicket");
      createElement(bingoTicket,"div","","ticket",`ticket${n}`);
     const ticket1=document.querySelector(`#ticket${n}`);
      for (let i=s;i<s+27;i++){
        createElement(ticket1,"div","","box",`box${i}`);
        // const box=document.querySelector(`#box${i}`);
        // createElement(box,"div",".","boxdobber",`boxdobber${i}`);
      }
  s=s+27;
   }
}
 
// function addDobber(){
//   const bobber=document.querySelectorAll(".box");
//  for(let b=1;b<163;b++){
// createElement(bobber,"div","","dobber",`dobber${b}`);
//  }
// };
function populateTicket1(Arr){
shuffleArray(bingoTicketCols);
  for(let row=0;row<2;row++){
      for(let col=0;col<5;col++){ 
        if(row===1 && col===4){
          // After having populated each ticket with 9 numbers 5 on row 1 and 4 on row2
          // this reshuffles the fist 4 indexes of bingoTicketCols Array prior to populating the 
          // the fifth number on row2 This ensures as much randomness as posible
          const newArray = bingoTicketCols.filter((element, index) => index < 4);
          shuffleArray(newArray);
          bingoTicketCols.splice(0,4);
          bingoTicketCols.unshift(...newArray);
        };
      // Puts first value from randomize array into selecteColNo 
      // and then deletes value from original array.
      let selectedColNo=bingoTicketCols[0];
      // Pushes selectedColNo to end of bingoTicketCols array
      bingoTicketCols.push(bingoTicketCols.shift());
      // Inserts selected no into bingo ticket array
      Arr[row][selectedColNo]=getNumber(selectedColNo);
      };
  };
}

function populateTicket1a(Arr){
shuffleArray(bingoTicketCols);
// balanceArrLen functions smooths out the numbers of each range
// in arrColumns Array so when reach the last ticket we will
// not have two many of any number range
  if(Arr===bingoTicket1){balanceArrLen(4)};
  if(Arr===bingoTicket2){balanceArrLen(4)};
  if(Arr===bingoTicket3){balanceArrLen(2)};
  if(Arr===bingoTicket4){balanceArrLen(1)};
  if(Arr===bingoTicket5){balanceArrLen(1)};
      for(let col=0;col<5;col++){ 
        // Puts first value from randomize array into selecteColNo 
        // and then deletes value from original array.
        let selectedColNo=bingoTicketCols[0];
        // Pushes selectedColNo to end of bingoTicketCols array
        bingoTicketCols.push(bingoTicketCols.shift());
        // Inserts selected no into bingo ticket array
        Arr[2][selectedColNo]=getNumber(selectedColNo);
      };
      // if despite balancing their are less than 5 numbers on 
      // final row of last ticket then re run entire program (interative process)
      if(Arr===bingoTicket6){
         var noOfSpaces=numberPerRow(Arr);
           if (noOfSpaces !=4){
          reset();
         }
      }
}
function getNumber(column){
  // Selects first value from multi dimension array 
  // allcolumns from column selected from selectedColNo
  let number = allColumns[column][0];
  // Removes selected number from array allColumns
  // to prevent being selected again
  allColumns[column].shift();
    if (allColumns[column].length<1){
      // If allColumns[column] has no more values remove 
      // equivilant referance from bingoTicketsCols to prevent
      // reselection 
      bingoTicketCols.pop();
    }
    return number;
  };

// Shuffles array 
function shuffleArray(array) {
  for (let i = array.length-1 ; i>0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  };
};

// This shuffles each of the allColumns array rows 
function ShuffleTwoDimArray(){
  for (let g=0;g<9;g++){
   shuffleArray(allColumns[g]);
  };
};

// Loops through  the lengths of allColumns array if length (len)
// then moves equivalent index in array bingoTicketCols to 
// end of array this is to balance out no selected from allColumns
// so when reach last ticket do not have more than 3 numbers for
// each coloumn of ticket as only 3 available
function balanceArrLen(len){
  for(let n=0;n<9;n++){
    if(allColumns[n].length>len && allColumns[n].length !==0){
      bingoTicketCols.unshift(bingoTicketCols.splice(bingoTicketCols.indexOf(n), 1)[0]);
    }
  }
}

function numberPerRow(Arr){
  count2=0;
    for(let c=0;c<9;c++){
      let x=Arr[2][c];
       if(x===''){count2++};
    }
  return count2
  }

function createDobber(nt){
    for(let n=1;n<163;n++){       
        const box=document.querySelector(`#box${n}`);
        createElement(box,"div","","boxdobber",`boxdobber${n}`);
      }
    }

function changeButtonAttributes(clickedButton){
  buttons.forEach(btn => {
    btn.classList.remove("active")
  });
  clickedButton.classList.add("active");
}

