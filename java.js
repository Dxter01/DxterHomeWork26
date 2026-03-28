import { handleButtonClick, trackMousePosition, setupEventDelegation } from './main.js'

// #1
handleButtonClick('buttonId', 'Button clicked!');

// #2
console.log(trackMousePosition())

// #3
console.log(setupEventDelegation('#testList'))