// Select button to make it interactive
const increaseButton = document.querySelector('#increase-number');
const resetButton = document.querySelector('#reset');
const counter = document.querySelector('.counter');

// Increment the counter by 1
let count = 0;
increaseButton.addEventListener('click', (event) => {
    count++;
    counter.textContent = count;
});

// Reset counter to 0
resetButton.addEventListener('click', (event) => {
    count = 0;
    counter.textContent = count;
});