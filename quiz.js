
// INFINITY-Minds Quiz Engine
// Local version: No Firebase, Google Login, Cloud Sync or Online Leaderboard.

// --- 1. GAME VARIABLES ---

let xp = parseInt(localStorage.getItem("inf_xp")) || 0;
let level = parseInt(localStorage.getItem("inf_lvl")) || 1;

let hearts = localStorage.getItem("inf_hearts") !== null
    ? parseInt(localStorage.getItem("inf_hearts"))
    : 3;

let currentCategory = "all";
const REFILL_TIME = 3 * 60 * 60 * 1000;


// --- 2. QUESTION DATABASE ---
// Add new questions at the end.
// Every question must have a unique ID.

// Quiz format:
// { id: 2501, type: "quiz", category: "python",
//   q: "Your question?", opt: ["A", "B", "C"], c: "A" }

// Puzzle format:
// { id: 2502, type: "puzzle", category: "puzzle",
//   q: "Your question?", a: "Answer" }

const database = [

    // DSA
    { id: 1, type: 'quiz', category: 'dsa', q: "LIFO data structure?", opt: ["Stack", "Queue", "Tree"], c: "Stack" },
    { id: 2, type: 'quiz', category: 'dsa', q: "Which data structure follows FIFO?", opt: ["Stack", "Queue", "Array"], c: "Queue" },
    { id: 3, type: 'quiz', category: 'dsa', q: "Which of these is a linear data structure?", opt: ["Tree", "Graph", "Array"], c: "Array" },
    { id: 4, type: 'quiz', category: 'dsa', q: "Array index starts with?", opt: ["0", "1", "-1"], c: "0" },
    { id: 5, type: 'quiz', category: 'dsa', q: "Which structure is used for recursion?", opt: ["Stack", "Queue", "Linked List"], c: "Stack" },

    // PUZZLE
    { id: 201, type: 'puzzle', category: 'puzzle', q: "What has a head and a tail but no body?", a: "Coin" },
    { id: 202, type: 'puzzle', category: 'puzzle', q: "What goes up but never comes down?", a: "Age" },
    { id: 203, type: 'puzzle', category: 'puzzle', q: "I shave every day, but my beard stays the same. Who am I?", a: "Barber" },

    // CYBER
    { id: 401, type: 'quiz', category: 'cyber', q: "What is Phishing?", opt: ["Fake link scam", "Virus", "Hardware error"], c: "Fake link scam" },
    { id: 402, type: 'quiz', category: 'cyber', q: "Which of these is a strong password?", opt: ["123456", "p@ssword#2026", "pankaj123"], c: "p@ssword#2026" },
    { id: 403, type: 'quiz', category: 'cyber', q: "What does HTTPS have that HTTP doesn't?", opt: ["Security (SSL)", "Images", "Speed"], c: "Security (SSL)" },
    { id: 404, type: 'quiz', category: 'cyber', q: "Full form of VPN?", opt: ["Virtual Private Network", "Very Private Network", "Visual Plus Node"], c: "Virtual Private Network" },

    // COMPUTER
    { id: 601, type: 'quiz', category: 'computer', q: "Main memory of computer?", opt: ["RAM", "Hard Disk", "CPU"], c: "RAM" },
    { id: 602, type: 'quiz', category: 'computer', q: "1 Terabyte (TB) is equal to?", opt: ["1024 GB", "1000 GB", "1024 MB"], c: "1024 GB" },
    { id: 603, type: 'quiz', category: 'computer', q: "Which of the following is an Output device?", opt: ["Monitor", "Keyboard", "Mouse"], c: "Monitor" },
    { id: 604, type: 'quiz', category: 'computer', q: "What is the brain of the computer?", opt: ["CPU", "RAM", "UPS"], c: "CPU" },
    { id: 605, type: 'quiz', category: 'computer', q: "Full form of ROM?", opt: ["Read Only Memory", "Random Only Memory", "Read Once Memory"], c: "Read Only Memory" },
    { id: 606, type: 'quiz', category: 'computer', q: "Who is known as the father of computer?", opt: ["Charles Babbage", "Alan Turing", "Bill Gates"], c: "Charles Babbage" },
    { id: 607, type: 'quiz', category: 'computer', q: "What is the physical part of computer called?", opt: ["Hardware", "Software", "Operating System"], c: "Hardware" },

    // PYTHON
    { id: 801, type: 'quiz', category: 'python', q: "Python function define karne ka keyword?", opt: ["def", "func", "lambda"], c: "def" },
    { id: 802, type: 'quiz', category: 'python', q: "Python file extension?", opt: [".py", ".pyt", ".python"], c: ".py" },
    { id: 803, type: 'quiz', category: 'python', q: "Which of these is used to define a block of code in Python?", opt: ["Brackets", "Indentation", "Parentheses"], c: "Indentation" },
    { id: 804, type: 'quiz', category: 'python', q: "What is the output of 2**3?", opt: ["6", "8", "9"], c: "8" },
    { id: 805, type: 'quiz', category: 'python', q: "How to add an element to a list?", opt: ["add()", "append()", "push()"], c: "append()" },
    { id: 806, type: 'quiz', category: 'python', q: "Correct way to start a for loop?", opt: ["for x in y:", "for x to y", "for (x in y)"], c: "for x in y:" },

    // C++
    { id: 1001, type: 'quiz', category: 'cpp', q: "C++ output operator?", opt: ["<<", ">>", "cout"], c: "<<" },
    { id: 1002, type: 'quiz', category: 'cpp', q: "Who developed C++?", opt: ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling"], c: "Bjarne Stroustrup" },
    { id: 1003, type: 'quiz', category: 'cpp', q: "Which header file is used for Input/Output?", opt: ["<iostream>", "<stdio.h>", "<conio.h>"], c: "<iostream>" },
    { id: 1004, type: 'quiz', category: 'cpp', q: "What is the extension of a C++ source file?", opt: [".cpp", ".c", ".obj"], c: ".cpp" },
    { id: 1005, type: 'quiz', category: 'cpp', q: "Which operator is used for input?", opt: [">>", "<<", "cin"], c: ">>" },
    { id: 1006, type: 'quiz', category: 'cpp', q: "How do you insert a single line comment in C++?", opt: ["//", "/*", "#"], c: "//" },
    { id: 1007, type: 'quiz', category: 'cpp', q: "Which keyword is used to create a class in C++?", opt: ["class", "struct", "object"], c: "class" },

    // JAVA
    { id: 1201, type: 'quiz', category: 'java', q: "Which keyword is used to define a method in Java?", opt: ["public", "void", "static"], c: "void" },
    { id: 1202, type: 'quiz', category: 'java', q: "Who developed the Java programming language?", opt: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup"], c: "James Gosling" },
    { id: 1203, type: 'quiz', category: 'java', q: "Which keyword is used to create an object in Java?", opt: ["new", "create", "alloc"], c: "new" },
    { id: 1204, type: 'quiz', category: 'java', q: "Which keyword is used to inherit a class in Java?", opt: ["extends", "implements", "inherits"], c: "extends" },
    { id: 1205, type: 'quiz', category: 'java', q: "Which of these is not a primitive data type in Java?", opt: ["int", "boolean", "String"], c: "String" },
    { id: 1206, type: 'quiz', category: 'java', q: "Default value of an int variable?", opt: ["0", "null", "undefined"], c: "0" },

    // JAVASCRIPT
    { id: 1401, type: 'quiz', category: 'javascript', q: "Which is a JS variable declaration?", opt: ["let", "var", "Both"], c: "Both" },
    { id: 1402, type: 'quiz', category: 'javascript', q: "In JS, null is what type?", opt: ["Object", "String", "Undefined"], c: "Object" },
    { id: 1403, type: 'quiz', category: 'javascript', q: "Which popup box is used to show a message?", opt: ["alert()", "msg()", "display()"], c: "alert()" },

    // WEB DEVELOPMENT
    { id: 1601, type: 'quiz', category: 'webdev', q: "Which tag is used for an image?", opt: ["<img>", "<pic>", "<src>"], c: "<img>" },
    { id: 1602, type: 'quiz', category: 'webdev', q: "Largest heading tag?", opt: ["<h1>", "<h6>", "<head>"], c: "<h1>" },
    { id: 1603, type: 'quiz', category: 'webdev', q: "CSS stands for?", opt: ["Cascading Style Sheets", "Color Style", "Creative Sheets"], c: "Cascading Style Sheets" },

    // AI
    { id: 1801, type: 'quiz', category: 'ai', q: "What does AI stand for?", opt: ["Artificial Intelligence", "Automated Info", "All Intel"], c: "Artificial Intelligence" },
    { id: 1802, type: 'quiz', category: 'ai', q: "Which AI is developed by OpenAI?", opt: ["ChatGPT", "Gemini", "Alexa"], c: "ChatGPT" },
    { id: 1803, type: 'quiz', category: 'ai', q: "What does NLP stand for in AI?", opt: ["Natural Language Processing", "Number Line Program", "New Logic Protocol"], c: "Natural Language Processing" },
    { id: 1804, type: 'quiz', category: 'ai', q: "Who is often called the father of AI?", opt: ["John McCarthy", "Elon Musk", "Alan Turing"], c: "John McCarthy" },
    { id: 1805, type: 'quiz', category: 'ai', q: "Which company made Gemini AI?", opt: ["Google", "OpenAI", "Meta"], c: "Google" },

    // MS WORD
    { id: 2001, type: 'quiz', category: 'word', q: "MS Word primarily used for?", opt: ["Documents", "Calculations", "Slides"], c: "Documents" },
    { id: 2002, type: 'quiz', category: 'word', q: "Shortcut for Bold in Word?", opt: ["Ctrl+B", "Ctrl+V", "Ctrl+C"], c: "Ctrl+B" },
    { id: 2003, type: 'quiz', category: 'word', q: "Shortcut for Undo in MS Word?", opt: ["Ctrl+Z", "Ctrl+Y", "Ctrl+U"], c: "Ctrl+Z" },
    { id: 2004, type: 'quiz', category: 'word', q: "Which orientation is vertical?", opt: ["Portrait", "Landscape", "Square"], c: "Portrait" },
    { id: 2005, type: 'quiz', category: 'word', q: "Shortcut to Save a document?", opt: ["Ctrl+S", "Ctrl+P", "Ctrl+A"], c: "Ctrl+S" },
    { id: 2006, type: 'quiz', category: 'word', q: "What is the smallest font size in Word's list?", opt: ["8", "10", "12"], c: "8" },
    { id: 2007, type: 'quiz', category: 'word', q: "Shortcut to Select All text?", opt: ["Ctrl+A", "Ctrl+S", "Ctrl+X"], c: "Ctrl+A" },

    // MS EXCEL
    { id: 2201, type: 'quiz', category: 'excel', q: "Excel formula starts with?", opt: ["=", "@", "#"], c: "=" },
    { id: 2202, type: 'quiz', category: 'excel', q: "Function for average in Excel?", opt: ["AVERAGE()", "AVG()", "MEAN()"], c: "AVERAGE()" },
    { id: 2203, type: 'quiz', category: 'excel', q: "The intersection of a row and a column is called?", opt: ["Cell", "Box", "Table"], c: "Cell" },
    { id: 2204, type: 'quiz', category: 'excel', q: "Shortcut to Find something in Excel?", opt: ["Ctrl+F", "Ctrl+H", "Ctrl+G"], c: "Ctrl+F" },
    { id: 2205, type: 'quiz', category: 'excel', q: "Which function is used to find the largest value?", opt: ["MAX()", "LARGE()", "HIGH()"], c: "MAX()" },
    { id: 2206, type: 'quiz', category: 'excel', q: "How many columns were in older Excel versions (approx)?", opt: ["256", "100", "500"], c: "256" },
    { id: 2207, type: 'quiz', category: 'excel', q: "Shortcut to insert current Date?", opt: ["Ctrl+;", "Ctrl+:", "Ctrl+D"], c: "Ctrl+;" },

    // MS POWERPOINT
    { id: 2401, type: 'quiz', category: 'ppt', q: "MS PowerPoint extension?", opt: [".pptx", ".docx", ".xlsx"], c: ".pptx" },
    { id: 2402, type: 'quiz', category: 'ppt', q: "Key to exit a Slideshow?", opt: ["Esc", "Enter", "Tab"], c: "Esc" },
    { id: 2403, type: 'quiz', category: 'ppt', q: "Which view is used to rearrange slides easily?", opt: ["Slide Sorter", "Normal", "Reading"], c: "Slide Sorter" },
    { id: 2404, type: 'quiz', category: 'ppt', q: "Shortcut to create a New Slide?", opt: ["Ctrl+M", "Ctrl+N", "Ctrl+S"], c: "Ctrl+M" },
    { id: 2405, type: 'quiz', category: 'ppt', q: "Individual pages of a presentation are called?", opt: ["Slides", "Pages", "Sheets"], c: "Slides" },
    { id: 2406, type: 'quiz', category: 'ppt', q: "Which tab is used to add pictures in PPT?", opt: ["Insert", "Design", "Home"], c: "Insert" },
    { id: 2407, type: 'quiz', category: 'ppt', q: "Animation effect that happens when moving slides?", opt: ["Transition", "Motion", "Fly-in"], c: "Transition" },

    // ADD NEW QUESTIONS BELOW THIS LINE
];


// --- 3. HELPER FUNCTIONS ---

function getWeekIdentifier() {
    const d = new Date();
    d.setDate(d.getDate() + 4 - (d.getDay() || 7));

    return `${d.getFullYear()}-W${Math.ceil(
        (((d - new Date(d.getFullYear(), 0, 1)) / 86400000) + 1) / 7
    )}`;
}

function readArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function readObject(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value && typeof value === "object" && !Array.isArray(value)
            ? value
            : {};
    } catch {
        return {};
    }
}

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = String(value);
}


// --- 4. CATEGORY SELECTOR ---

window.setCategory = function(cat) {
    currentCategory = cat;

    document.querySelectorAll(".tab-btn").forEach(btn => {
        const onclick = btn.getAttribute("onclick") || "";
        btn.classList.toggle(
            "active",
            onclick.includes(`'${cat}'`) || onclick.includes(`"${cat}"`)
        );
    });

    generateNextChallenge();
};


// --- 5. GAME ENGINE ---

window.generateNextChallenge = function() {
    const container = document.getElementById("game-container");
    if (!container) return;

    const today = new Date().toDateString();
    const solved = readArray("solved_ids");
    const dailyDone = readObject("daily_completed_cats");

    // Daily category lock
    if (currentCategory !== "all" && dailyDone[currentCategory] === today) {
        showMessage(
            "⏳ Category Locked!",
            `Aapne aaj ke liye ${currentCategory.toUpperCase()} complete kar liya hai.`,
            "Try Other Topics",
            () => setCategory("all")
        );
        return;
    }

    // Question filtering
    let pool = database.filter(item => !solved.includes(item.id));

    if (currentCategory !== "all") {
        pool = pool.filter(item => item.category === currentCategory);
    }

    // Category completion
    if (pool.length === 0) {
        if (currentCategory !== "all") {
            dailyDone[currentCategory] = today;
            localStorage.setItem("daily_completed_cats", JSON.stringify(dailyDone));
        }

        showMessage(
            "🎯 Category Mastered!",
            "You have completed all available questions in this category.",
            "Go Home",
            () => setCategory("all")
        );
        return;
    }

    // Select random question
    const item = pool[Math.floor(Math.random() * pool.length)];

    container.replaceChildren();

    const card = document.createElement("div");
    card.className = "card";

    const badge = document.createElement("div");
    badge.className = "badge";
    badge.textContent = item.category.toUpperCase();

    const heading = document.createElement("h3");
    heading.textContent = `${item.type === "puzzle" ? "🧩" : "💻"} ${item.q}`;

    card.append(badge, heading);

    if (item.type === "puzzle") {
        const input = document.createElement("input");
        input.type = "text";
        input.id = "puzzle-answer";
        input.placeholder = "Type answer...";

        const submit = document.createElement("button");
        submit.className = "btn-main";
        submit.textContent = "Submit 🚀";

        submit.addEventListener("click", () => {
            checkPuzzleAnswer(item.a, item.id);
        });

        input.addEventListener("keydown", event => {
            if (event.key === "Enter") submit.click();
        });

        card.append(input, submit);

    } else {
        const options = document.createElement("div");
        options.className = "options";

        item.opt.forEach(option => {
            const button = document.createElement("button");
            button.textContent = option;

            button.addEventListener("click", () => {
                checkAnswer(button, option, item.c, item.id);
            });

            options.appendChild(button);
        });

        card.appendChild(options);
    }

    container.appendChild(card);
};


// --- 6. SAFE MESSAGE RENDERING ---

function showMessage(title, message, buttonText, action) {
    const container = document.getElementById("game-container");
    if (!container) return;

    container.replaceChildren();

    const card = document.createElement("div");
    card.className = "card";
    card.style.textAlign = "center";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    const button = document.createElement("button");
    button.className = "btn-main";
    button.textContent = buttonText;
    button.addEventListener("click", action);

    card.append(heading, paragraph, button);
    container.appendChild(card);
}


// --- 7. ANSWER CHECKING ---

window.checkAnswer = function(btn, selected, correct, id) {
    if (selected === correct) {
        btn.style.background = "#10b981";
        btn.style.color = "white";

        markAsSolved(id);
        updateXP(20);

        setTimeout(generateNextChallenge, 800);

    } else {
        btn.style.background = "#ef4444";
        btn.style.color = "white";
        btn.disabled = true;

        hearts = Math.max(0, hearts - 1);
        syncStatsUI();

        if (hearts <= 0) {
            handleGameOver();
        } else {
            alert("Wrong! 💔");
        }
    }
};

window.checkPuzzleAnswer = function(correct, id) {
    const input = document.getElementById("puzzle-answer");
    if (!input) return;

    const answer = input.value.trim().toLowerCase();

    if (answer === correct.toLowerCase()) {
        markAsSolved(id);
        updateXP(25);
        generateNextChallenge();

    } else {
        hearts = Math.max(0, hearts - 1);
        syncStatsUI();

        if (hearts <= 0) {
            handleGameOver();
        } else {
            alert("Wrong! 💔");
        }
    }
};


// --- 8. SOLVED QUESTIONS ---

function markAsSolved(id) {
    const solved = readArray("solved_ids");

    if (!solved.includes(id)) {
        solved.push(id);
        localStorage.setItem("solved_ids", JSON.stringify(solved));
    }
}


// --- 9. XP, LEVEL & WEEKLY XP ---

function updateXP(value) {
    xp += value;

    while (xp >= level * 100) {
        xp -= level * 100;
        level++;
        alert("🎉 LEVEL UP!");
    }

    localStorage.setItem("inf_xp", xp);
    localStorage.setItem("inf_lvl", level);

    // Local weekly XP (no online leaderboard)
    const currentWeek = getWeekIdentifier();
    const lastSavedWeek = localStorage.getItem("last_saved_week");

    let weeklyXP = parseInt(localStorage.getItem("weekly_xp")) || 0;

    if (lastSavedWeek !== currentWeek) {
        weeklyXP = value;
        localStorage.setItem("last_saved_week", currentWeek);
    } else {
        weeklyXP += value;
    }

    localStorage.setItem("weekly_xp", weeklyXP);

    syncStatsUI();
}


// --- 10. STATS UI ---

function syncStatsUI() {
    localStorage.setItem("inf_hearts", hearts);

    setText("user-hearts", hearts);
    setText("user-xp", xp);
    setText("user-level", level);

    setText(
        "display-name",
        localStorage.getItem("user_name") || "Explorer"
    );
}


// --- 11. HEARTS & REFILL TIMER ---

function handleGameOver() {
    hearts = 0;

    localStorage.setItem("inf_hearts", "0");
    localStorage.setItem("last_heart_zero_time", Date.now());

    checkHeartStatus();
}

function checkHeartStatus() {
    const lastZero = parseInt(
        localStorage.getItem("last_heart_zero_time")
    );

    const timerScreen = document.getElementById("timer-screen");
    const gameArea = document.getElementById("main-game-area");

    if (!lastZero) {
        if (timerScreen) timerScreen.style.display = "none";
        if (gameArea) gameArea.style.display = "block";
        return;
    }

    const remaining = REFILL_TIME - (Date.now() - lastZero);

    if (remaining > 0) {
        hearts = 0;

        const h = String(Math.floor(remaining / 3600000)).padStart(2, "0");
        const m = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");
        const s = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");

        setText("countdown-display", `${h}:${m}:${s}`);

        if (timerScreen) timerScreen.style.display = "block";
        if (gameArea) gameArea.style.display = "none";

        syncStatsUI();
        return;
    }

    // Refill completed
    localStorage.removeItem("last_heart_zero_time");

    hearts = 3;
    syncStatsUI();

    if (timerScreen) timerScreen.style.display = "none";
    if (gameArea) gameArea.style.display = "block";

    generateNextChallenge();
}


// --- 12. INITIALIZATION ---

function initializeLocalGame() {

    // Weekly XP reset
    const currentWeek = getWeekIdentifier();
    const lastSavedWeek = localStorage.getItem("last_saved_week");

    if (lastSavedWeek !== currentWeek) {
        localStorage.setItem("weekly_xp", "0");
        localStorage.setItem("last_saved_week", currentWeek);
    }

    // Load saved progress
    xp = parseInt(localStorage.getItem("inf_xp")) || 0;
    level = parseInt(localStorage.getItem("inf_lvl")) || 1;

    hearts = localStorage.getItem("inf_hearts") !== null
        ? parseInt(localStorage.getItem("inf_hearts"))
        : 3;

    // Login screen is not needed in local mode
    const loginScreen = document.getElementById("login-screen");

    if (loginScreen) {
        loginScreen.style.display = "none";
    }

    syncStatsUI();
    checkHeartStatus();

    if (!localStorage.getItem("last_heart_zero_time")) {
        generateNextChallenge();
    }

    // Firebase leaderboard is no longer available
    const leaderboard = document.getElementById("leaderboard-list");
    const winners = document.getElementById("winner-list");

    if (leaderboard) {
        leaderboard.textContent = "Online leaderboard is unavailable in local mode.";
    }

    if (winners) {
        winners.textContent = "Weekly winners are unavailable in local mode.";
    }
}


// Run initialization after HTML is loaded
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeLocalGame, { once: true });
} else {
    initializeLocalGame();
}


// Refresh heart timer
setInterval(checkHeartStatus, 1000);
