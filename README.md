# Dad Jokes Generator

A lightweight single-page web app built with HTML, CSS, and vanilla JavaScript that fetches random jokes on load and on demand from the keyless `icanhazdadjoke.com` JSON API.

**Live Demo:** [https://rishav-raj-genx.github.io/Jokes_Generator/](https://rishav-raj-genx.github.io/Jokes_Generator/)

## Features

- **Instant Load & On-Demand Fetch:** Loads a joke automatically on page open and fetches a fresh one on clicking `Get Another Joke`.
- **Keyless Public API:** Uses `fetch("https://icanhazdadjoke.com/", { headers: { Accept: "application/json" } })` with zero API keys required.
- **Loading & Error States:** Disables repeated clicks during inflight requests and displays a clean inline error state if the API is unreachable.

## Tech Stack

- HTML5 & CSS3 (responsive card layout with accessible `aria-live` output)
- Vanilla JavaScript (`ES6+`, `async`/`await`, `fetch`)
- [icanhazdadjoke API](https://icanhazdadjoke.com/api)

## Project Structure

```text
Jokes_Generator/
├── index.html   # Card markup, aria-live joke region, inline SVG favicon
├── joke.css     # Responsive card layout and button/error states
├── joke.js      # Async fetch logic, response validation, loading guard
└── LICENSE      # MIT License
```

## Running Locally

No build step or API key is required. Serve the repository directory over HTTP:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Limitations

- Requires internet access to reach `icanhazdadjoke.com`; offline usage displays the fallback error message.
- No automated test suite is configured.

## License

Licensed under the [MIT License](LICENSE).
