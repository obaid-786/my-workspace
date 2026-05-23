// Import readline
const readline = require('readline');

// Create interface for input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Ask the user for their name
rl.question('Enter your name: ', (name_as) => {
  console.log(`You entered: ${name_as}`);
  rl.close(); // close the interface
});
