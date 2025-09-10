const question = document.getElementById("question")
const option1 = document.getElementById("op1")
option1.className = "op"
const option2 = document.getElementById("op2")
option2.className ="op"
const option3 = document.getElementById("op3")
option3.className = "op"
const option4 = document.getElementById("op4")
option4.className = "op"
const optionButtons = document.querySelectorAll(".op");
let currentques = 0;
const nextbutton = document.getElementById("next")
let score = 0;

let quizdata;
const url = "https://opentdb.com/api.php?amount=10&category=11&difficulty=easy&type=multiple"
const api_call = fetch(url).then(function(res){
   return res.json();
   
}).then((incoming)=>{console.log(incoming);
 quizdata = incoming;
display(quizdata)})
.catch((err)=>console.error("THE SERVER IS NOT RESPONDING"))


nextbutton.addEventListener("click",function(){
    currentques++;
    if(currentques < quizdata.results.length){
        display(quizdata);
      
    }
    else{
        question.innerText = `THE QUIZ IS FINISHED YOU SCORED ${score}/10`
        option1.style.display = "none";
        option3.style.display = "none";
        option2.style.display = "none";
        option4.style.display = "none";
        nextbutton.style.display = "none";
      

    }})


function display(data){
   optionButtons.forEach(button => {
  button.style.backgroundColor = "";
  button.disabled = false;
});

   const q = data.results[currentques];
    const ques = data.results[currentques].question;
    
    question.innerHTML = `Q) ${ques}`;
    const options = [q.correct_answer,q.incorrect_answers[0],q.incorrect_answers[1],q.incorrect_answers[2]]
    options.sort(()=> Math.random()-0.5);
    option1.innerHTML = `a) ${options[0]}`;
    option2.innerHTML = `b) ${options[1]}`;
    option3.innerHTML = `c) ${options[2]}`;
    option4.innerHTML = `d) ${options[3]}`;
    
    optionButtons.forEach(button => button.addEventListener("click",function(){
        const selectedans = button.innerText.slice(3);
        console.log(`user selected ${selectedans}`)
        
        if(selectedans == q.correct_answer){
            button.style.backgroundColor = "green";
            score++;
            
        }
        else{
            console.log("Wrong Answer")
              button.style.backgroundColor = "red";
              console.log(`The corrext answer is ${q.correct_answer}`)
              
              
        }
        optionButtons.forEach(button => { 
    button.disabled = true;
    
});
        
}))


}


 