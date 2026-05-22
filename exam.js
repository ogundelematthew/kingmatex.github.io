const questions = [

{
  question:"What does HTML stand for?",

  options:[
    "Hyper Text Markup Language",
    "Hyper Tool Main Language",
    "Home Text Language",
    "Hyperlinks Markup"
  ],

  answer:"Hyper Text Markup Language"
},

{
  question:"Which language is used for styling web pages?",

  options:[
    "HTML",
    "CSS",
    "PHP",
    "Python"
  ],

  answer:"CSS"
},

{
  question:"JavaScript is mainly used for?",

  options:[
    "Styling",
    "Interactivity",
    "Database",
    "Hosting"
  ],

  answer:"Interactivity"
}

];

let currentQuestion = 0;
let score = 0;

function loadQuestion(){

  document.getElementById("question").innerHTML =
  questions[currentQuestion].question;

  let optionHTML = "";

  questions[currentQuestion].options.forEach(option => {

    optionHTML += `
      <div class="option"
      onclick="selectOption('${option}')">

      ${option}

      </div>
    `;
  });

  document.getElementById("options").innerHTML = optionHTML;
}

function selectOption(selected){

  if(selected === questions[currentQuestion].answer){
    score++;
  }
}

function nextQuestion(){

  currentQuestion++;

  if(currentQuestion < questions.length){

    loadQuestion();

  }else{

    localStorage.setItem("examScore", score);

    window.location.href = "result.html";
  }
}

loadQuestion();

let time = 600;

setInterval(() => {

  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  document.getElementById("timer").innerHTML =
  `${minutes}:${seconds}`;

  time--;

  if(time < 0){

    localStorage.setItem("examScore", score);

    window.location.href = "result.html";
  }

},1000);