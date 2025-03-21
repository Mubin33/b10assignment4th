function calculateTax(income, expense) {
  if (income <= 0 || expense > income || expense <= 0) {
    return "Invalid Input";
  } 
  else {
    let diff = income - expense;
    let tax = diff * 0.2;
    return tax;
  }
}





