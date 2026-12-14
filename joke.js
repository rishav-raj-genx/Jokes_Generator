const jokeText = document.getElementById("jokeText");
const nextJokeBtn = document.getElementById("nextJokeBtn");

const API_URL = "https://icanhazdadjoke.com/";

async function fetchJoke() {
  nextJokeBtn.disabled = true;
  jokeText.classList.remove("is-error");
  jokeText.textContent = "Fetching a joke...";

  try {
    const response = await fetch(API_URL, {
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data || typeof data.joke !== "string") {
      throw new Error("Invalid joke response");
    }

    jokeText.textContent = data.joke;
  } catch {
    jokeText.classList.add("is-error");
    jokeText.textContent = "Unable to fetch a joke right now. Please try again.";
  } finally {
    nextJokeBtn.disabled = false;
  }
}

nextJokeBtn.addEventListener("click", fetchJoke);
fetchJoke();
