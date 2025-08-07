// user asking

  // asking about opeartion
  let operation = window.prompt("Which operation would you like to calculate: addition / subtraction / multiplication or division? ");

  // asking about numbers + transform the datatype into "number"
  let num1 = Number(window.prompt("Enter the first number: "));
  let num2 = Number(window.prompt("Enter the second number: "));
 
  // operations function

    // addition function
    function add(num1,num2){
      return num1 + num2;
    }

    // subtraction function
    function sub(num1,num2){
      return num1 - num2;
    }

    // multiplication function
    function mul(num1,num2){
      return num1 * num2;
    }

    // division function
    function div(num1,num2){
      return num1 / num2;
    }

  // check for the choosen opeartion
  if ( operation == "addition" ) {
    let addfunction = add(num1,num2);
    console.log(`The result is: ${addfunction}`);
  }

  else if(operation == "subtraction"){
    let subfunction = sub(num1,num2);
    console.log(`The result is: ${subfunction}`);
  }

  else if(operation == "multiplication"){
    let mulfunction = mul(num1,num2);
    console.log(`The result is: ${mulfunction}`)
  }

  else if(operation == "division"){
    let divfunction = div(num1,num2);
    console.log(`The result is: ${divfunction}`);
  }

  else{
    console.log("You have written something wrong!!")
  };


console.log("Thank you for using the calculator!");
  // end of the code
  // 2nd end of the code
  // end of the code (2nd editing)