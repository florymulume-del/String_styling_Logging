// PROGRAM 1: Basic Colored Text

// \x1b[31m → sets text color to red
console.log("\x1b[31mThis is RED text\x1b[0m");  
// Prints green-colored text
console.log("\x1b[32mThis is GREEN text\x1b[0m");
// Prints yellow-colored text
console.log("\x1b[33mThis is YELLOW text\x1b[0m");
// Prints blue-colored text
console.log("\x1b[34mThis is BLUE text\x1b[0m");

// PROGRAM 2: Styled Text (Bold, Underline, Background)
// \x1b[1m → makes text bold
console.log("\x1b[1mBold Text\x1b[0m");

// \x1b[4m → underlines the text
console.log("\x1b[4mUnderlined Text\x1b[0m");

// \x1b[41m → sets red background color
console.log("\x1b[41mWhite text on Red background\x1b[0m");

// PROGRAM 3: Reusable Color Functions
// Function that returns text colored red
function red(text) {
  // Wraps the text inside red color codes
  return `\x1b[31m${text}\x1b[0m`;
}

// Function that returns text colored green
function green(text) {
  return `\x1b[32m${text}\x1b[0m`;
}

// Prints error message in red
console.log(red("Error: Invalid input"));

// Prints success message in green
console.log(green("Success: Data saved"));

// PROGRAM 4:Logging Levels (INFO, WARN, ERROR)
// Function for informational messages
function logInfo(msg) {
  // Prints INFO label in blue color
  console.log(`\x1b[34m[INFO]\x1b[0m ${msg}`);
}

// Function for warning messages
function logWarn(msg) {
  // Prints WARN label in yellow color
  console.log(`\x1b[33m[WARN]\x1b[0m ${msg}`);
}

// Function for error messages
function logError(msg) {
  // Prints ERROR label in red color
  console.log(`\x1b[31m[ERROR]\x1b[0m ${msg}`);
}

// Example logs
logInfo("Server started");
logWarn("Low disk space");
logError("Connection failed");

// PROGRAM 5:Timestamped Logs
// General logging function
function log(message, type = "INFO") {

  // Gets the current time in readable format
  const time = new Date().toLocaleTimeString();

  // Object that stores colors for each log type
  const colors = {
    INFO: "\x1b[34m",   // Blue
    WARN: "\x1b[33m",   // Yellow
    ERROR: "\x1b[31m"   // Red
  };

  // Prints the log with color, type, time, and message
  console.log(
    `${colors[type]}[${type}] ${time}\x1b[0m - ${message}`
  );
}

// Example usage
log("App initialized");
log("Memory usage high", "WARN");
log("App crashed", "ERROR");

// PROGRAM 6: User Input + Colored Output
// Imports the readline module for user input
const readline = require("readline");

// Creates an interface for input and output
const rl = readline.createInterface({
  input: process.stdin,   // Reads input from terminal
  output: process.stdout  // Displays output in terminal
});

// Asks the user for their name
rl.question("Enter your name: ", (name) => {

  // Prints welcome message in green color
  console.log(`\x1b[32mWelcome, ${name}!\x1b[0m`);

  // Closes the input interface
  rl.close();
});


// PROGRAM 7: Mini Status Dashboard

// Prints dashboard title in cyan color
console.log("\x1b[36m=== SYSTEM STATUS ===\x1b[0m");

// Green check mark means service is working
console.log("\x1b[32m✔ Database: Connected\x1b[0m");

// Yellow warning means slow or unstable service
console.log("\x1b[33m⚠ API: Slow response\x1b[0m");

// Red cross means service is down
console.log("\x1b[31m✖ Auth Service: Down\x1b[0m");
