const EventEmitter = require('events');

// Create custom EventEmitter
const myEmitter = new EventEmitter();

// Register greet event
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// Register exit event
myEmitter.on('exit', (code) => {
    console.log(`Exit event received with code ${code}.`);
});

// Simulate button click events
const button = new EventEmitter();

button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

// Emit custom events
myEmitter.emit('greet', 'Student');
myEmitter.emit('exit', 0);

// Emit click event
button.emit('click');

// Event Loop demonstration
console.log('1. Synchronous start');

process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');