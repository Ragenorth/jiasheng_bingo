// Define your custom words for the bingo card
const customWords = [
    "Joever", "Sex", "*Shows Tongue*", "Jufa", "Gay", 
    "Dot", "Cakap benar", "Brandon", "Jien", "Slave",
    "Kyrie", "No way", "Vanguard", "TCG", "*Moans*", 
    "Imagine", "Yes", "Cum", "Balls", "Zhiqi",
    "Thick", "Fuck", "Cyber", "You know", "Best"
];

let bingoProgress = 0;
let completedLines = new Set(); // to prevent double-counting same line


function generateCard() {
    // Reset bingo progress
    bingoProgress = 0;
    completedLines.clear();

    // Reset BINGO title letters
    const bingoLetters = ['B', 'I', 'N', 'G', 'O'];
    for (const letter of bingoLetters) {
        const el = document.getElementById(`letter-${letter}`);
        el.classList.remove('letter-won');
    }

    // Shuffle and fill words
    const shuffledWords = customWords.slice();
    for (let i = shuffledWords.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledWords[i], shuffledWords[j]] = [shuffledWords[j], shuffledWords[i]];
    }

    for (let i = 0; i < 25; i++) {
        const cell = document.getElementById('cell-' + i);
        if (i === 12) {
            cell.textContent = 'Free Space';
            cell.classList.add('marked'); // always mark center
        } else {
            cell.textContent = shuffledWords[i];
            cell.classList.remove('marked');
        }
    }

    // Re-attach click handlers
    addClickListeners();

    // Check if Free Space triggered any bingo at the start
    checkForBingo();
}

function checkForBingo() {
    const bingoLetters = ['B', 'I', 'N', 'G', 'O'];

    const rows = [
        [0, 1, 2, 3, 4],
        [5, 6, 7, 8, 9],
        [10, 11, 12, 13, 14],
        [15, 16, 17, 18, 19],
        [20, 21, 22, 23, 24]
    ];

    const columns = [
        [0, 5, 10, 15, 20],
        [1, 6, 11, 16, 21],
        [2, 7, 12, 17, 22],
        [3, 8, 13, 18, 23],
        [4, 9, 14, 19, 24]
    ];

    const diagonals = [
        [0, 6, 12, 18, 24],
        [4, 8, 12, 16, 20]
    ];

    let foundNewLine = false;

    // Check rows
    for (let i = 0; i < rows.length; i++) {
        const lineId = `row-${i}`;
        if (!completedLines.has(lineId) &&
            rows[i].every(index => document.getElementById(`cell-${index}`).classList.contains('marked'))) {
            completedLines.add(lineId);
            foundNewLine = true;
        }
    }

    // Check columns
    for (let i = 0; i < columns.length; i++) {
        const lineId = `col-${i}`;
        if (!completedLines.has(lineId) &&
            columns[i].every(index => document.getElementById(`cell-${index}`).classList.contains('marked'))) {
            completedLines.add(lineId);
            foundNewLine = true;
        }
    }

    // Check diagonals
    for (let i = 0; i < diagonals.length; i++) {
        const lineId = `diag-${i}`;
        if (!completedLines.has(lineId) &&
            diagonals[i].every(index => document.getElementById(`cell-${index}`).classList.contains('marked'))) {
            completedLines.add(lineId);
            foundNewLine = true;
        }
    }

    // Handle new line found
    if (foundNewLine) {
        if (bingoProgress < 5) {
            const letter = bingoLetters[bingoProgress];
            alert(`BINGO! You got a line: ${letter}`);
            // 🔥 Make the letter red
            document.getElementById(`letter-${letter}`).classList.add('letter-won');
            document.title = `BINGO (${bingoLetters.slice(0, bingoProgress + 1).join('')}) Card`;
            bingoProgress++;
        } else {
            alert("BINGO complete! You've got all 5 lines!");
        }
    }
}

// Add click listeners to each cell after generating the card
function addClickListeners() {
    for (let i = 0; i < 25; i++) {
        const cell = document.getElementById('cell-' + i);

        // Skip if it's the center "Free Space"
        if (i === 12) continue;

        cell.addEventListener('click', function () {
            if (!cell.classList.contains('marked')) {
                const confirmMark = confirm('Mark this spot?');
                if (confirmMark) {
                    cell.classList.add('marked');
                    checkForBingo(); // 🧠 Check for Bingo after marking
                }
            }
        });
    }
}

