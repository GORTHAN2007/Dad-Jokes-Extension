const jokeText = document.getElementById('joke');
const nextJokeBtn = document.querySelector('.next-joke-button');

function fetchJoke() {
    jokeText.innerHTML = "He He BOII!!";
    fetch('https://icanhazdadjoke.com/slack')
    .then(res => res.json())
    .then((data)=>{
        const joke = data.attachments[0].text;
        jokeText.innerHTML = joke;
    })
    .catch((error) => {
        jokeText.innerHTML = "Oops! Couldn't load a joke. Try again.";
    });
}
fetchJoke();
nextJokeBtn.addEventListener('click', fetchJoke);