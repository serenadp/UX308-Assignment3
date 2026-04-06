let currentState = welcoming;

// Main handler
export function handleInput(sInput) {
  return currentState(sInput);
}

// State: Welcome
function welcoming() {
  let aReturn = [];
  currentState = ordering;

  aReturn.push("Welcome to Señor Salsa");
  aReturn.push("Would you like a burrito or tacos?");

  return aReturn;
}

// State: Ordering main item
function ordering(sInput) {
  let aReturn = [];

  if (sInput.toLowerCase().includes("burrito")) {
    currentState = burritoOptions;
    aReturn.push("Great choice! What protein would you like?");
    aReturn.push("We have chicken, beef, or veggie.");
  } 
  else if (sInput.toLowerCase().includes("taco")) {
    currentState = tacoOptions;
    aReturn.push("Nice! How many tacos would you like?");
  } 
  else {
    aReturn.push("Sorry, I didn’t get that. Please choose burrito or tacos.");
  }

  return aReturn;
}

// State: Burrito options
function burritoOptions(sInput) {
  let aReturn = [];
  currentState = confirming;

  aReturn.push(`Awesome, a ${sInput} burrito`);
  aReturn.push("Would you like to confirm your order? (yes/no)");

  return aReturn;
}

// State: Taco options
function tacoOptions(sInput) {
  let aReturn = [];
  currentState = confirming;

  aReturn.push(`${sInput} tacos coming right up`);
  aReturn.push("Would you like to confirm your order? (yes/no)");

  return aReturn;
}

// State: Confirming order
function confirming(sInput) {
  let aReturn = [];

  currentState = welcoming; // reset after order

  if (sInput.toLowerCase().startsWith("y")) {
    aReturn.push("Your order has been placed!");
    aReturn.push("It will be ready shortly. Thanks for choosing Señor Salsa!");
  } else {
    aReturn.push("No problem! Let’s start over.");
  }

  return aReturn;
}