function checkDigitsInName(name) {
  let numCheck = false;
  for(i=0; i<name.length; i++){
    if(name[i] >= "0" && name[i] <= "9"){
      numCheck = true
    }
    else{
      numCheck = false
    }
  }

  if (typeof name === "string") {
    if (numCheck === true ) {
      return true;
    } else {
      return false;
    }
  } else {
    return "Invalid Input";
  }
}




console.log(checkDigitsInName("jjl2ddde"))
console.log(checkDigitsInName("jjl2"))

