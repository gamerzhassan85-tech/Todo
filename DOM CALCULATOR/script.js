var display = document.getElementById("display");

var firstNumber = "";
var operator = "";
var secondNumber = "";


document.getElementById("btn0").addEventListener("click", function(){ pressNumber("0"); });
document.getElementById("btn1").addEventListener("click", function(){ pressNumber("1"); });
document.getElementById("btn2").addEventListener("click", function(){ pressNumber("2"); });
document.getElementById("btn3").addEventListener("click", function(){ pressNumber("3"); });
document.getElementById("btn4").addEventListener("click", function(){ pressNumber("4"); });
document.getElementById("btn5").addEventListener("click", function(){ pressNumber("5"); });
document.getElementById("btn6").addEventListener("click", function(){ pressNumber("6"); });
document.getElementById("btn7").addEventListener("click", function(){ pressNumber("7"); });
document.getElementById("btn8").addEventListener("click", function(){ pressNumber("8"); });
document.getElementById("btn9").addEventListener("click", function(){ pressNumber("9"); });
document.getElementById("btnDot").addEventListener("click", function(){ pressNumber("."); });


document.getElementById("btnPlus").addEventListener("click", function(){ pressOperator("+"); });
document.getElementById("btnMinus").addEventListener("click", function(){ pressOperator("-"); });
document.getElementById("btnMultiply").addEventListener("click", function(){ pressOperator("*"); });
document.getElementById("btnDivide").addEventListener("click", function(){ pressOperator("/"); });


document.getElementById("btnEqual").addEventListener("click", calculate);
document.getElementById("btnClear").addEventListener("click", clearDisplay);
document.getElementById("btnBack").addEventListener("click", backspace);


function pressNumber(num){
  if(operator === ""){
    firstNumber += num;
    display.value = firstNumber;
  } else {
    secondNumber += num;
    display.value = firstNumber + operator + secondNumber;
  }
}

function pressOperator(op){
  if(firstNumber === "") return; 
  if(operator === ""){
    operator = op;
    display.value = firstNumber + operator;
  } else if(secondNumber !== ""){
    calculate();
    operator = op;
    display.value = firstNumber + operator;
  }
}

function calculate(){
  if(firstNumber === "" || operator === "" || secondNumber === ""){
    display.value = "Error";
    return;
  }

  var a = parseFloat(firstNumber);
  var b = parseFloat(secondNumber);
  var result = 0;

  if(operator === "+") result = a + b;
  else if(operator === "-") result = a - b;
  else if(operator === "*") result = a * b;
  else if(operator === "/") result = a / b;

  display.value = result;
  firstNumber = result.toString();
  secondNumber = "";
  operator = "";
}

function backspace(){
  if(secondNumber !== ""){
    secondNumber = secondNumber.slice(0,-1);
    display.value = firstNumber + operator + secondNumber;
  } else if(operator !== ""){
    operator = "";
    display.value = firstNumber;
  } else if(firstNumber !== ""){
    firstNumber = firstNumber.slice(0,-1);
    display.value = firstNumber;
  }
}

function clearDisplay(){
  firstNumber = "";
  secondNumber = "";
  operator = "";
  display.value = "";
}



document.addEventListener("keydown", function(e){
  var key = e.key;

  if("0123456789.".includes(key)) pressNumber(key);
  else if("+-*/".includes(key)) pressOperator(key);
  else if(key === "Enter" || key === "=") calculate();
  else if(key === "Backspace") backspace();
  else if(key.toLowerCase() === "c") clearDisplay();
});