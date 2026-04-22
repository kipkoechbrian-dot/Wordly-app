const form = document.getElementById("form");
const input = document.getElementById("search-input");
const result = document.getElementById("result");
const audio = document.getElementById("audio");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const word = input.value.trim();
  if (!word) return;

  fetchWord(word);
});

function fetchWord(word) {
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(res => {
      if (!res.ok) throw new Error("Word not found");
      return res.json();
    })
    .then(data => displayResult(data[0]))
    .catch(err => showError(err.message));
}

function displayResult(data) {
  const word = data.word;
  const phonetic = data.phonetic || "N/A";

  const meaning = data.meanings[0];
  const definition = meaning.definitions[0].definition;
  const example = meaning.definitions[0].example || "No example";
  const partOfSpeech = meaning.partOfSpeech;
  const synonyms = meaning.synonyms?.join(", ") || "None";

  // Audio
  const audioSrc = data.phonetics.find(p => p.audio)?.audio;

  if (audioSrc) {
    audio.src = audioSrc;
    audio.style.display = "block";
  } else {
    audio.style.display = "none";
  }

  result.innerHTML = `
    <h2 class="highlight">${word}</h2>
    <p><strong>Pronunciation:</strong> ${phonetic}</p>
    <p><strong>Part of Speech:</strong> ${partOfSpeech}</p>
    <p><strong>Definition:</strong> ${definition}</p>
    <p><strong>Example:</strong> ${example}</p>
    <p><strong>Synonyms:</strong> ${synonyms}</p>
  `;
}

function showError(message) {
  result.innerHTML = `<p class="error">${message}</p>`;
  audio.style.display = "none";
}