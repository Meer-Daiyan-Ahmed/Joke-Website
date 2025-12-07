const URL = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single";
const btn = document.getElementById("joke-btn");
const joke = document.getElementById("joke");

let getJoke = () => {
            fetch (URL)
            .then(data => data.json())
            .then(response => joke.textContent= `${response.joke}`);
}
btn.addEventListener("click", getJoke);
getJoke();