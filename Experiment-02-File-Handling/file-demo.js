const fs = require('fs');

// 1. Create and write a file
fs.writeFileSync('student.txt', 'Hello! Welcome to Node.js File Handling.');
console.log('File created and data written successfully.');

// 2. Read the file
let data = fs.readFileSync('student.txt', 'utf8');
console.log('File Content:', data);

// 3. Append data to the file
fs.appendFileSync('student.txt', '\nThis is additional data.');
console.log('Data appended successfully.');

// 4. Read updated file
data = fs.readFileSync('student.txt', 'utf8');
console.log('Updated File Content:\n' + data);

// 5. Delete the file
fs.unlinkSync('student.txt');
console.log('File deleted successfully.');