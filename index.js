 const searchForm = document.querySelector('#search-form');
const resultSection = document.querySelector('#word-result');
const errorSection = document.querySelector('#error-message');
const favoritesList = document.querySelector('#favorites-list');

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const word = document.querySelector('#word-input').value;
    fetchWordData(word);
});

async function fetchWordData(word) {
    // Reset UI
    resultSection.classList.add('hidden');
    errorSection.classList.add('hidden');

    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (!response.ok) throw new Error("Word not found. Please try again.");
        
        const data = await response.json();
        renderWord(data[0]);
    } catch (error) {
        showError(error.message);
    }
}

function renderWord(data) {
    const { word, phonetics, meanings } = data;
    const audioUrl = phonetics.find(p => p.audio)?.audio || "";

    resultSection.innerHTML = `
        <div class="word-header">
            <h2>${word}</h2>
            ${audioUrl ? `<button onclick="new Audio('${audioUrl}').play()">Play Pronunciation 🔊</button>` : ""}
            <button id="save-btn">⭐ Save to Favorites</button>
        </div>
        <hr>
        ${meanings.map(m => `
            <div class="meaning">
                <h3>${m.partOfSpeech}</h3>
                <p><strong>Definition:</strong> ${m.definitions[0].definition}</p>
                ${m.synonyms.length ? `<p><strong>Synonyms:</strong> ${m.synonyms.slice(0, 3).join(', ')}</p>` : ""}
            </div>
        `).join('')}
    `;

    resultSection.classList.remove('hidden');

    document.querySelector('#save-btn').addEventListener('click', () => saveWord(word));
}

function saveWord(word) {
    const li = document.createElement('li');
    li.textContent = word;
    li.style.color = "#2ecc71"; 
    li.style.fontWeight = "bold";
    favoritesList.appendChild(li);
}

function showError(msg) {
    errorSection.textContent = msg;
    errorSection.classList.remove('hidden');
}