function calculateFinalScore(obj) {
  if (typeof obj !== "object") {
    return "Invalid Input";
  } 
  else {
    if (obj.testScore <= 50 && obj.schoolGrade <= 30 && obj.isFFamily === true) {
      let result = obj.testScore + obj.schoolGrade + 20; 
      if (result >= 80) {
        return true;
      } 
      else {
        return false;
      }
    } 
    else {
      return false;
    }
  }
}







