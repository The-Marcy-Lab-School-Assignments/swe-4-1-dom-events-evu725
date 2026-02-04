// Feel free to use this array of fortunes or come up with your own!
const fortunes = [
  "It is certain",
  "It is decidedly so",
  "Without a doubt",
  "Yes definitely",
  "You may rely on it",
  "As I see it, yes",
  "Most likely",
  "Outlook good",
  "Yes",
  "Signs point to yes ",
  "Reply hazy, try again",
  "Ask again later",
  "Better not tell you now",
  "Cannot predict now",
  "Concentrate and ask again ",
  "Don't count on it",
  "My reply is no",
  "My sources say no",
  "Outlook not so good",
  "Very doubtful",
]

/* 
TODO:
- [ ] Add an event listener to the ask button that:
  - [ ] hides the eight ball (hint: adjust the style.display property)
  - [ ] generates a random fortune from the fortunes array
  - [ ] shows the fortune in the answer element
*/


// Select button to make it interactive
const button = document.querySelector('#ask-btn');
const eight = document.querySelector('#eight');
const answer = document.querySelector('#answer');

button.addEventListener('click', () => {
  // hide the 8
  eight.style.display = 'none';

  // pick a random index of a fortune
  const random = Math.floor(Math.random() * fortunes.length);
  // get one fortune 
  const fortune = fortunes[random];

  // put the one fortune text to the answer element
  answer.textContent = fortune;
  // shows the answer
  answer.style.display = 'block';
})