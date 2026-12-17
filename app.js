const appList = [
  {
    id: "study",
    name: "AI Study Studio",
    category: "learn",
    icon: "learn",
    tagline: "Learn any topic, your way.",
    status: "Local AI ready",
    state: "ready",
    detail: "A Duolingo-like learning space for languages and other subjects: short lessons, practice, and tests tailored to what you want to learn.",
    footnote: "Lesson planning runs locally with deterministic prompts. No API key, account, or network connection is needed."
  },
  {
    id: "games",
    name: "Browser Games",
    category: "play",
    icon: "play",
    tagline: "Play chess against a local bot.",
    status: "Offline bot ready",
    state: "ready",
    detail: "A small chess board with automatic local bot play. Choose a mode and the bot responds in your browser without an account or API key.",
    footnote: "The bot runs privately in this page. No account, API key, or network connection."
  },
  {
    id: "openbot",
    name: "OpenBot Remote",
    category: "tools",
    icon: "jarvis",
    tagline: "Run OpenBot from your website.",
    status: "Remote launcher ready",
    state: "ready",
    detail: "Open a remotely hosted OpenBot workspace from this launchpad without putting a token or password in the website.",
    footnote: "The remote service handles its own sign-in and permissions. This static site only stores the HTTPS endpoint you choose."
  },
  {
    id: "jarvis",
    name: "Jarvis Assistant",
    category: "jarvis",
    icon: "jarvis",
    tagline: "A calm command center for your next move.",
    status: "Local assistant ready",
    state: "ready",
    detail: "Ask Jarvis to shape a plan, explain a topic, draft a note, or suggest which project to open next.",
    footnote: "Jarvis runs locally in this preview with deterministic prompts. Nothing is sent to a server and no API key is required."
  },
  {
    id: "email",
    name: "Email Manager",
    category: "connect",
    icon: "connect",
    tagline: "Bring your inbox into one view.",
    status: "Email provider needed",
    state: "pending",
    detail: "A focused place to review and organize email.",
    footnote: "No mailbox is connected. Email access would require a provider integration and explicit account authorization."
  },
  {
    id: "cookies",
    name: "Cookie Clicker",
    category: "play",
    icon: "cookie",
    tagline: "Click, bake, and automate a tiny bakery.",
    status: "Local save ready",
    state: "ready",
    detail: "A classic incremental clicker: tap the big cookie, hire producers, and watch cookies pile up while you do other things.",
    footnote: "Progress saves in this browser only. Producers keep baking while the tab is closed, with offline earnings capped at 2 hours."
  },
  {
    id: "solitaire",
    name: "Solitaire",
    category: "play",
    icon: "solitaire",
    tagline: "A quiet card game, one move at a time.",
    status: "Local game ready",
    state: "ready",
    detail: "Classic solitaire in your browser. Sort the cards into foundations and clear the table at your own pace.",
    footnote: "Runs locally in this page. No account, no network; your table is saved only in this browser."
  },
  {
    id: "notes",
    name: "Notes",
    category: "tools",
    icon: "note",
    tagline: "Capture a thought before it goes.",
    status: "Local notes ready",
    state: "ready",
    detail: "A quick scratchpad saved only in this browser on this device.",
    footnote: "Notes use this browser’s local storage; they do not sync to an account or cloud."
  },
  {
    id: "calendar",
    name: "Google Calendar",
    category: "connect",
    icon: "overview",
    tagline: "Keep your plans in sight.",
    status: "Google connection needed",
    state: "pending",
    detail: "A calendar panel for upcoming events and a simple view of your schedule.",
    footnote: "No calendar data is available until Google sign-in and authorization are configured."
  },
  {
    id: "remote",
    name: "Remote Desktop",
    category: "tools",
    icon: "tools",
    tagline: "Reach your other computer.",
    status: "Secure host needed",
    state: "pending",
    detail: "A launch point for remote access to a computer you own or are authorized to use.",
    footnote: "Remote control is not enabled. It requires a trusted host, secure sign-in, and your permission."
  },
  {
    id: "vlc",
    name: "VLC in VS Code",
    category: "tools",
    icon: "play",
    tagline: "Media tools beside your code.",
    status: "Planned",
    state: "pending",
    detail: "Your idea for a music and video player built into VS Code, using VLC.",
    footnote: "A static website cannot control a local VS Code or VLC installation; this needs a desktop extension."
  },
  {
    id: "files",
    name: "File Manager",
    category: "tools",
    icon: "tools",
    tagline: "A tidy view of your files.",
    status: "Local cloud vault ready",
    state: "ready",
    detail: "Add files to a private, cloud-style list that stays available in this browser after you reload.",
    footnote: "Files are stored locally in this browser only. Connect a cloud provider later for cross-device sync."
  },
  {
    id: "search",
    name: "Ad-free Web Search",
    category: "connect",
    icon: "search",
    tagline: "Find the useful stuff, skip ads.",
    status: "Provider to choose",
    state: "pending",
    detail: "A search shortcut configured around your preference for results without ads.",
    footnote: "No provider is connected yet, so I can’t promise ad-free results or link to a specific service."
  },
  {
    id: "cloud",
    name: "Cloud",
    category: "connect",
    icon: "cloud",
    tagline: "Your online files and projects.",
    status: "Cloud provider needed",
    state: "pending",
    detail: "A landing page for the cloud service you decide to use.",
    footnote: "No cloud account is connected and no files are stored by this preview."
  },
  {
    id: "groups",
    name: "OpenBot Groups",
    category: "connect",
    icon: "connect",
    tagline: "Talk with your OpenBot bots.",
    status: "OpenBot setup needed",
    state: "pending",
    detail: "A group space for conversations with OpenBot bots.",
    footnote: "Group conversations are not connected to OpenBot in this preview."
  },
  {
    id: "ai-notes",
    name: "AI Notes Taker",
    category: "learn",
    icon: "learn",
    tagline: "Turn information into clear notes.",
    status: "Local AI ready",
    state: "ready",
    detail: "A note-taking space that could summarize material and organize key ideas with AI.",
    footnote: "Outline generation runs locally in this browser. Nothing is sent to an AI service."
  },
  {
    id: "settings",
    name: "Settings",
    category: "tools",
    icon: "settings",
    tagline: "Make the space feel like yours.",
    status: "Theme ready",
    state: "ready",
    detail: "Adjust your local display preference and make this workspace feel more like home.",
    footnote: "Settings in this preview are saved only in this browser."
  },
  {
    id: "login",
    name: "Login / Sign up",
    category: "connect",
    icon: "user",
    tagline: "A personal account, when ready.",
    status: "Preview only",
    state: "pending",
    detail: "Account screens can be added when you choose how the site should securely store accounts.",
    footnote: "This preview does not collect passwords or create accounts."
  }
];

const grid = document.querySelector("#app-grid");
const searchInput = document.querySelector("#app-search");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#app-dialog");
const themeToggle = document.querySelector("#theme-toggle");
const soundToggle = document.querySelector("#sound-toggle");
let activeFilter = "all";
let toastTimer;
const OPENBOT_DEFAULT_URL = "https://openbot.run/";
function icon(name, label = "") {
  const hidden = label ? "" : " aria-hidden=\"true\"";
  return `<svg class="icon" viewBox="0 0 24 24" focusable="false"${hidden}${label ? ` role="img" aria-label="${label}"` : ""}><use href="#icon-${name}"></use></svg>`;
}
function setIcon(button, name) {
  if (button) button.innerHTML = icon(name);
}

const localAi = {
  lesson(topic) {
    const name = topic || "your topic";
    return `Start with the core idea of ${name}, learn three useful examples, then try a short practice task and a quick recall check.`;
  },
  notes(text) {
    const clean = text.trim();
    if (!clean) return "Add a few sentences and the local assistant will organize them into a clear outline.";
    const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
    const points = sentences.slice(0, 4).map((sentence) => sentence.replace(/[.!?]+$/, "").trim());
    return `Key points:\n${points.map((point) => `• ${point}`).join("\n")}\n\nNext step: turn the most important point into a question you can answer from memory.`;
  },
  jarvis(prompt) {
    const clean = prompt.trim();
    if (!clean) return "I’m ready. Tell me what you want to plan, learn, write, or open.";
    const lower = clean.toLowerCase();
    if (/(plan|organize|todo|next)/.test(lower)) return `Here’s a clean starting sequence:\n• Define the outcome for “${clean}”.\n• Pick one 15-minute first step.\n• Review what changed, then choose the next small move.`;
    if (/(learn|explain|what is|how)/.test(lower)) return `Let’s make “${clean}” easier: start with the one-sentence idea, add three concrete examples, then test yourself without looking at the explanation.`;
    if (/(write|draft|note|message)/.test(lower)) return `Draft shape for “${clean}”:\n1. Open with the point.\n2. Add the useful context.\n3. End with the next action or question.`;
    if (/(open|launch|app)/.test(lower)) return "I can point you to the right shelf: Learn for study, Play for chess, Tools for notes and files, or Connect for external providers.";
    return `I heard: “${clean}”. I’d start by naming the desired result, breaking it into one small action, and keeping the next decision visible.`;
  }
};

const chessStart = [
  ["♜","♞","♝","♛","♚","♝","♞","♜"],
  ["♟","♟","♟","♟","♟","♟","♟","♟"],
  ["","","","","","","",""], ["","","","","","","",""],
  ["","","","","","","",""], ["","","","","","","",""],
  ["♙","♙","♙","♙","♙","♙","♙","♙"],
  ["♖","♘","♗","♕","♔","♗","♘","♖"]
];
const chessFiles = "abcdefgh";
const chessPieceValues = { "♙": 1, "♟": 1, "♘": 3, "♞": 3, "♗": 3, "♝": 3, "♖": 5, "♜": 5, "♕": 9, "♛": 9, "♔": 20, "♚": 20 };
function isWhitePiece(piece) { return "♙♘♗♖♕♔".includes(piece); }
function chessPieceType(piece) { return { "♙":"p", "♟":"p", "♘":"n", "♞":"n", "♗":"b", "♝":"b", "♖":"r", "♜":"r", "♕":"q", "♛":"q", "♔":"k", "♚":"k" }[piece] || ""; }
function chessSquare(row, col) { return `${chessFiles[col]}${8 - row}`; }
function chessMoveLabel(from, to) { return `${chessSquare(from[0], from[1])}–${chessSquare(to[0], to[1])}`; }
function chessMovesFrom(board, r, c) {
  const piece = board[r][c];
  if (!piece) return [];
  const white = isWhitePiece(piece), type = chessPieceType(piece);
  const moves = [];
  const add = (nr, nc) => {
    if (nr < 0 || nr > 7 || nc < 0 || nc > 7) return false;
    const target = board[nr][nc];
    if (!target) { moves.push([nr, nc]); return true; }
    if (isWhitePiece(target) !== white) moves.push([nr, nc]);
    return false;
  };
  if (type === "p") {
    const dir = white ? -1 : 1;
    if (r + dir >= 0 && r + dir < 8 && !board[r + dir][c]) {
      moves.push([r + dir, c]);
      if ((white && r === 6 || !white && r === 1) && !board[r + 2 * dir][c]) moves.push([r + 2 * dir, c]);
    }
    [-1, 1].forEach((dc) => {
      const nr = r + dir, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && board[nr][nc] && isWhitePiece(board[nr][nc]) !== white) moves.push([nr, nc]);
    });
  }
  if (type === "n") [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(([dr, dc]) => add(r + dr, c + dc));
  if (type === "b" || type === "r" || type === "q") {
    const dirs = type === "b" ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : type === "r" ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
    dirs.forEach(([dr, dc]) => { let nr = r + dr, nc = c + dc; while (add(nr, nc)) { nr += dr; nc += dc; } });
  }
  if (type === "k") for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) add(r + dr, c + dc);
  return moves;
}
function chessGenerate(board, whiteTurn) {
  const list = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    if (board[r][c] && isWhitePiece(board[r][c]) === whiteTurn) {
      chessMovesFrom(board, r, c).forEach((to) => list.push({ from: [r, c], to, capture: board[to[0]][to[1]] }));
    }
  }
  return list;
}
function chessMaterial(board) {
  let score = 0;
  for (const row of board) for (const piece of row) {
    if (!piece) continue;
    const value = chessPieceValues[piece] || 0;
    score += isWhitePiece(piece) ? value : -value;
  }
  return score;
}
function chessApply(board, move) {
  const captured = board[move.to[0]][move.to[1]];
  let piece = board[move.from[0]][move.from[1]];
  board[move.from[0]][move.from[1]] = "";
  if (piece === "♙" && move.to[0] === 0) piece = "♕";
  if (piece === "♟" && move.to[0] === 7) piece = "♛";
  board[move.to[0]][move.to[1]] = piece;
  return captured;
}
function chessSearch(board, whiteTurn, depth, random) {
  const moves = chessGenerate(board, whiteTurn);
  if (!moves.length) return { score: chessMaterial(board), move: null };
  let bestScore = whiteTurn ? -Infinity : Infinity;
  const bestMoves = [];
  for (const move of moves) {
    const next = board.map((row) => row.slice());
    chessApply(next, move);
    const score = (move.capture === "♔" || move.capture === "♚" || depth === 1)
      ? chessMaterial(next)
      : chessSearch(next, !whiteTurn, depth - 1, random).score;
    if (score === bestScore) bestMoves.push(move);
    else if (whiteTurn ? score > bestScore : score < bestScore) {
      bestScore = score;
      bestMoves.length = 0;
      bestMoves.push(move);
    }
  }
  return { score: bestScore, move: bestMoves[Math.floor(random() * bestMoves.length)] };
}
function chessChoose(board, mode, random) {
  const roll = random || Math.random;
  const moves = chessGenerate(board, false);
  if (!moves.length) return null;
  const pick = (list) => list[Math.floor(roll() * list.length)];
  if (mode === "easy") return pick(moves);
  const captures = moves.filter((move) => move.capture);
  if (mode === "medium") return pick(captures.length ? captures : moves);
  if (mode === "hard") {
    if (!captures.length) return pick(moves);
    const best = Math.max(...captures.map((move) => chessPieceValues[move.capture] || 0));
    return pick(captures.filter((move) => (chessPieceValues[move.capture] || 0) === best));
  }
  return chessSearch(board, false, mode === "grandmaster" ? 3 : 2, roll).move;
}

function setupGames(extra) {
  extra.innerHTML = `<div class="chess-module">
    <div class="chess-toolbar"><label for="chess-mode">Bot mode</label><select id="chess-mode">
      <option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
      <option value="impossible">Impossible</option><option value="grandmaster">Grandmaster</option>
    </select><button class="button button-quiet" id="chess-reset" type="button">New game</button></div>
    <p class="chess-help">You play White. Select a piece, then a highlighted square. The local bot replies automatically.</p>
    <div class="chess-board" id="chess-board" role="grid" aria-label="Chess board"></div>
    <p class="module-output" id="chess-status" aria-live="polite">Your move — White to play.</p>
    <p class="local-note">Automatic local AI: no API keys, sign-in, network requests, or saved game data.</p>
  </div>`;
  const board = extra.querySelector("#chess-board");
  const status = extra.querySelector("#chess-status");
  const mode = extra.querySelector("#chess-mode");
  let state = chessStart.map((row) => row.slice());
  let selected = null;
  let botBusy = false;
  let gameOver = false; // set when a King is captured; blocks further moves
  let botTimer = null;
  function renderBoard() {
    const legal = new Set();
    if (selected) chessMovesFrom(state, selected[0], selected[1]).forEach(([mr, mc]) => legal.add(`${mr},${mc}`));
    board.innerHTML = state.map((row, r) => row.map((piece, c) => {
      const selectedClass = selected && selected[0] === r && selected[1] === c ? " selected" : "";
      const legalClass = legal.has(`${r},${c}`) ? " legal" : "";
      const dark = (r + c) % 2 ? " dark" : " light";
      return `<button class="chess-square${dark}${selectedClass}${legalClass}" data-row="${r}" data-col="${c}" type="button" aria-label="${chessSquare(r,c)} ${piece || "empty"}">${piece || ""}</button>`;
    }).join("")).join("");
  }
  function movesFor(r, c) { return chessMovesFrom(state, r, c); }
  function botTurn() {
    botBusy = true;
    status.textContent = `${mode.options[mode.selectedIndex].text} bot is thinking…`;
    const delay = mode.value === "easy" ? 180 : mode.value === "grandmaster" ? 520 : 360;
    botTimer = setTimeout(() => {
      botTimer = null;
      if (!botBusy || gameOver) return;
      const chosen = chessChoose(state, mode.value);
      if (!chosen) {
        status.textContent = "The bot has no legal moves — new game?";
        botBusy = false;
        return;
      }
      const moving = state[chosen.from[0]][chosen.from[1]];
      const captured = chessApply(state, chosen);
      renderBoard();
      const promo = moving === "♟" && chosen.to[0] === 7 ? " and promoted to a Queen" : "";
      if (captured === "♔") {
        gameOver = true;
        status.textContent = `Bot played ${chessMoveLabel(chosen.from, chosen.to)}${promo} and captured your King — the bot wins. Start a New game.`;
      } else {
        status.textContent = `Bot played ${chessMoveLabel(chosen.from, chosen.to)}${promo}. Your move — White to play.`;
      }
      botBusy = false;
    }, delay);
  }
  board.addEventListener("click", (event) => {
    const square = event.target.closest(".chess-square");
    if (!square || botBusy || gameOver) return;
    const r = Number(square.dataset.row), c = Number(square.dataset.col);
    if (!selected) {
      if (state[r][c] && isWhitePiece(state[r][c])) {
        selected = [r, c];
        renderBoard();
        status.textContent = "Choose a highlighted destination.";
      }
      return;
    }
    const valid = movesFor(selected[0], selected[1]).some(([mr, mc]) => mr === r && mc === c);
    if (!valid) {
      if (state[r][c] && isWhitePiece(state[r][c])) {
        selected = [r, c];
        renderBoard();
        status.textContent = "Choose a highlighted destination.";
        return;
      }
      selected = null;
      renderBoard();
      status.textContent = "That move is not available. Choose a White piece.";
      return;
    }
    const from = selected;
    const moving = state[from[0]][from[1]];
    const captured = chessApply(state, { from, to: [r, c] });
    selected = null;
    renderBoard();
    const promo = moving === "♙" && r === 0 ? " and promoted to a Queen" : "";
    if (captured === "♚") {
      gameOver = true;
      status.textContent = `You played ${chessMoveLabel(from, [r, c])}${promo} and captured the Black King — you win! Start a New game.`;
      return;
    }
    status.textContent = `You played ${chessMoveLabel(from, [r, c])}${promo}.`;
    botTurn();
  });
  extra.querySelector("#chess-reset").addEventListener("click", () => { if (botTimer) { clearTimeout(botTimer); botTimer = null; } state=chessStart.map((row)=>row.slice());selected=null;botBusy=false;gameOver=false;renderBoard();status.textContent="Your move — White to play."; });
  renderBoard();
}


// --- Solitaire storage (top level so it can be unit-tested without a DOM) ---
const SOL_STORAGE_KEY = "ruffryan13-solitaire";
const SOL_SUITS = ["spades", "hearts", "diamonds", "clubs"];

// A saved table must be one complete, legal deck before we trust it: corrupt
// or hand-edited storage falls back to a fresh deal instead of a broken game.
function solStateValid(state) {
  if (!state || typeof state !== "object") return false;
  if (!Array.isArray(state.stock) || !Array.isArray(state.waste) || !Array.isArray(state.tableau)) return false;
  if (state.tableau.length !== 7 || !state.foundations || typeof state.foundations !== "object") return false;
  if (!SOL_SUITS.every((suit) => Array.isArray(state.foundations[suit]))) return false;
  const all = [...state.stock, ...state.waste, ...state.tableau.flat(), ...SOL_SUITS.flatMap((suit) => state.foundations[suit])];
  if (all.length !== 52) return false;
  const seen = new Set();
  for (const card of all) {
    if (!card || typeof card.id !== "string" || !SOL_SUITS.includes(card.suit)) return false;
    if (!Number.isInteger(card.rank) || card.rank < 1 || card.rank > 13 || typeof card.faceUp !== "boolean") return false;
    if (seen.has(card.id)) return false;
    seen.add(card.id);
  }
  return Number.isFinite(state.moves) && state.moves >= 0;
}

function solSaveGame(state, seconds) {
  return writeLocal(SOL_STORAGE_KEY, JSON.stringify({ state, seconds }));
}

function solLoadGame() {
  try {
    const raw = JSON.parse(readLocal(SOL_STORAGE_KEY, ""));
    if (!raw || !solStateValid(raw.state)) return null;
    const state = raw.state;
    // Normalize orientation: only tableau cards may ever be face down.
    state.stock.forEach((card) => { card.faceUp = false; });
    state.waste.forEach((card) => { card.faceUp = true; });
    SOL_SUITS.forEach((suit) => state.foundations[suit].forEach((card) => { card.faceUp = true; }));
    const seconds = Number.isFinite(raw.seconds) && raw.seconds > 0 ? Math.floor(raw.seconds) : 0;
    return { state, seconds };
  } catch {
    return null;
  }
}

function setupSolitaire(extra) {
  const suits = ["spades","hearts","diamonds","clubs"];
  const suitIcon = { spades:"spade", hearts:"heart", diamonds:"diamond", clubs:"club" };
  const red = (s) => s === "hearts" || s === "diamonds";
  const ranks = [1,2,3,4,5,6,7,8,9,10,11,12,13];
  const rankLabel = (r) => ({1:"A",11:"J",12:"Q",13:"K"})[r] || String(r);

  function makeDeck() {
    const deck = [];
    suits.forEach((suit) => ranks.forEach((rank) => deck.push({ suit, rank, faceUp: false, id: suit+"-"+rank })));
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  function deal() {
    const deck = makeDeck();
    const tableau = [[],[],[],[],[],[],[]];
    for (let col = 0; col < 7; col++) {
      for (let row = 0; row <= col; row++) {
        const card = deck.pop();
        card.faceUp = row === col;
        tableau[col].push(card);
      }
    }
    return { stock: deck, waste: [], foundations: { spades:[], hearts:[], diamonds:[], clubs:[] }, tableau, moves: 0, won: false };
  }

  // Restore the visitor's saved table when there is one (storage was granted
  // for this private project); otherwise start a fresh deal.
  const loaded = solLoadGame();
  let state = loaded ? loaded.state : deal();
  let seconds = loaded ? loaded.seconds : 0;
  let selected = null; // { source, pile, index }
  let history = [];    // undo snapshots: { state, seconds }
  let tick = null;
  let storageOk = true;

  extra.innerHTML = `
    <div class="solitaire-module">
      <div class="sol-toolbar">
        <span class="sol-score" id="sol-moves">Moves: 0</span>
        <span class="sol-score" id="sol-time">Time 0:00</span>
        <span class="sol-score" id="sol-home">0/52 home</span>
        <span class="sol-actions">
          <button class="button button-quiet" id="sol-undo" type="button" disabled>Undo</button>
          <button class="button button-quiet" id="sol-new" type="button">New game</button>
        </span>
      </div>
      <p class="sol-hint" id="sol-status" aria-live="polite"></p>
      <div class="sol-top">
        <div class="sol-pile-group">
          <button class="sol-stock sol-slot" id="sol-stock" type="button" aria-label="Draw from stock"></button>
          <button class="sol-waste sol-slot" id="sol-waste" type="button" aria-label="Waste pile"></button>
        </div>
        <div class="sol-foundations" id="sol-foundations" role="group" aria-label="Foundations"></div>
      </div>
      <div class="sol-tableau" id="sol-tableau" role="group" aria-label="Tableau"></div>
      <p class="local-note">Classic solitaire. Tap a card to pick it up, then tap where it goes; tap the same card again to send it home. Your table is kept in this browser and restores when you come back.</p>
    </div>`;

  const stockEl = extra.querySelector("#sol-stock");
  const wasteEl = extra.querySelector("#sol-waste");
  const foundEl = extra.querySelector("#sol-foundations");
  const tabEl = extra.querySelector("#sol-tableau");
  const statusEl = extra.querySelector("#sol-status");
  const movesEl = extra.querySelector("#sol-moves");
  const timeEl = extra.querySelector("#sol-time");
  const homeEl = extra.querySelector("#sol-home");
  const undoBtn = extra.querySelector("#sol-undo");
  const newBtn = extra.querySelector("#sol-new");

  function say(message) { statusEl.textContent = message; }
  function fmtTime(total) { return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`; }
  function persist() {
    // writeLocal already toasts once on failure; the flag stops retry spam.
    if (storageOk && !solSaveGame(state, seconds)) storageOk = false;
  }
  function snapshot() {
    history.push(JSON.stringify({ state, seconds }));
    if (history.length > 100) history.shift();
    undoBtn.disabled = false;
  }
  function startTick() {
    if (tick) return;
    tick = setInterval(() => {
      if (state.won) { stopTick(); return; }
      seconds += 1;
      timeEl.textContent = `Time ${fmtTime(seconds)}`;
      if (seconds % 5 === 0) persist();
    }, 1000);
  }
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }

  function cardFace(card) {
    const color = red(card.suit) ? " red" : " black";
    return `<span class="sol-card face${color}">
      <span class="sol-card-corner"><b>${rankLabel(card.rank)}</b><i aria-hidden="true">${icon(suitIcon[card.suit])}</i></span>
      <span class="sol-card-suit" aria-hidden="true">${icon(suitIcon[card.suit])}</span>
      <span class="sol-card-corner bottom"><b>${rankLabel(card.rank)}</b><i aria-hidden="true">${icon(suitIcon[card.suit])}</i></span>
    </span>`;
  }
  function cardBack() {
    return `<span class="sol-card back" aria-hidden="true"><span class="sol-back-mark">${icon("card-back")}</span></span>`;
  }
  function emptySlot(iconName) {
    return `<span class="sol-card empty">${iconName ? `<span class="sol-empty-mark" aria-hidden="true">${icon(iconName)}</span>` : ""}</span>`;
  }
  function isSelected(source, pile, index) {
    return selected && selected.source === source && selected.pile === pile && selected.index === index;
  }

  function canMoveToFoundation(card) {
    const pile = state.foundations[card.suit];
    const need = pile.length ? pile[pile.length - 1].rank + 1 : 1;
    return card.rank === need;
  }
  function canMoveToTableau(card, destCol) {
    const pile = state.tableau[destCol];
    if (!pile.length) return card.rank === 13;
    const top = pile[pile.length - 1];
    if (!top.faceUp) return false;
    return red(top.suit) !== red(card.suit) && top.rank === card.rank + 1;
  }

  function topWaste() { return state.waste.length ? state.waste[state.waste.length - 1] : null; }
  function selectedCard() {
    if (!selected) return null;
    if (selected.source === "waste") return topWaste();
    if (selected.source === "foundation") {
      const pile = state.foundations[selected.pile];
      return pile[pile.length - 1] || null;
    }
    const pile = state.tableau[selected.pile];
    return pile[selected.index] || null;
  }

  function checkWin() {
    state.won = suits.every((s) => state.foundations[s].length === 13);
    return state.won;
  }

  function render() {
    // Remember keyboard focus so re-rendering the board doesn't drop it.
    const active = document.activeElement;
    let focusKey = null;
    if (active && extra.contains(active)) {
      if (active.id) focusKey = `#${active.id}`;
      else if (active.dataset.foundation) focusKey = `[data-foundation="${active.dataset.foundation}"]`;
      else if (active.dataset.col !== undefined && active.dataset.index !== undefined) focusKey = `[data-col="${active.dataset.col}"][data-index="${active.dataset.index}"]`;
    }

    if (state.stock.length) {
      stockEl.innerHTML = cardBack();
      stockEl.setAttribute("aria-label", `Draw from stock, ${state.stock.length} cards left`);
    } else {
      stockEl.innerHTML = emptySlot("left");
      stockEl.setAttribute("aria-label", "Recycle waste pile to stock");
    }
    stockEl.disabled = false; // always clickable: draw, or recycle when empty

    const w = topWaste();
    wasteEl.innerHTML = w ? cardFace(w) : emptySlot();
    wasteEl.classList.toggle("selected", !!(selected && selected.source === "waste"));
    wasteEl.setAttribute("aria-pressed", String(!!(selected && selected.source === "waste")));
    wasteEl.setAttribute("aria-label", w ? `Waste pile, top card ${rankLabel(w.rank)} of ${w.suit}` : "Waste pile empty");
    wasteEl.disabled = !w;

    foundEl.innerHTML = suits.map((suit) => {
      const pile = state.foundations[suit];
      const top = pile[pile.length - 1];
      const sel = selected && selected.source === "foundation" && selected.pile === suit;
      return `<button class="sol-slot sol-foundation${sel ? " selected" : ""}" type="button" data-foundation="${suit}" aria-pressed="${sel ? "true" : "false"}" aria-label="${suit} foundation${top ? ", top " + rankLabel(top.rank) : ", empty"}">
        ${top ? cardFace(top) : emptySlot(suitIcon[suit])}
      </button>`;
    }).join("");

    tabEl.innerHTML = state.tableau.map((pile, col) => {
      const cards = pile.map((card, index) => {
        if (!card.faceUp) {
          return `<span class="sol-card back stack" aria-hidden="true"><span class="sol-back-mark">${icon("card-back")}</span></span>`;
        }
        const sel = isSelected("tableau", col, index);
        return `<button class="sol-table-card${sel ? " selected-card" : ""}" type="button" data-col="${col}" data-index="${index}" aria-pressed="${sel ? "true" : "false"}" aria-label="${rankLabel(card.rank)} of ${card.suit}">
          ${cardFace(card)}
        </button>`;
      }).join("");
      const empty = !pile.length ? `<button class="sol-table-card empty-target" type="button" data-col="${col}" data-index="-1" aria-label="Empty column ${col + 1}">${emptySlot()}</button>` : "";
      return `<div class="sol-column" data-col="${col}" role="group" aria-label="Column ${col + 1}, ${pile.length} cards">${cards}${empty}</div>`;
    }).join("");

    movesEl.textContent = `Moves: ${state.moves}`;
    timeEl.textContent = `Time ${fmtTime(seconds)}`;
    homeEl.textContent = `${suits.reduce((n, s) => n + state.foundations[s].length, 0)}/52 home`;
    undoBtn.disabled = history.length === 0;

    if (focusKey) {
      const el = extra.querySelector(focusKey);
      if (el && !el.disabled) el.focus();
    }
    persist();
  }

  function clearSelection() { selected = null; }

  function tryMoveToFoundationFrom(source, pile, index) {
    let card;
    if (source === "waste") { card = topWaste(); if (!card) return false; }
    else if (source === "tableau") { const col = state.tableau[pile]; if (index !== col.length - 1) return false; card = col[index]; }
    else return false;
    if (!canMoveToFoundation(card)) return false;
    snapshot();
    if (source === "waste") state.waste.pop(); else state.tableau[pile].pop();
    state.foundations[card.suit].push(card);
    if (source === "tableau") { const col = state.tableau[pile]; if (col.length && !col[col.length - 1].faceUp) col[col.length - 1].faceUp = true; }
    state.moves += 1;
    clearSelection();
    const won = checkWin();
    if (won) {
      stopTick();
      say(`You cleared the table in ${state.moves} moves and ${fmtTime(seconds)}. Nice and tidy.`);
      playSfx("save");
      showToast(`Solitaire cleared in ${state.moves} moves — ${fmtTime(seconds)}.`);
    } else {
      say(`${rankLabel(card.rank)} of ${card.suit} home.`);
      playSfx("soft");
    }
    render();
    return true;
  }

  function tryMoveToTableau(destCol) {
    if (!selected) return false;
    if (selected.source === "waste") {
      const card = topWaste(); if (!card || !canMoveToTableau(card, destCol)) return false;
      snapshot();
      state.waste.pop(); state.tableau[destCol].push(card); state.moves += 1;
      clearSelection();
      say(`Moved ${rankLabel(card.rank)} of ${card.suit} to column ${destCol + 1}.`);
      playSfx("soft"); render(); return true;
    }
    if (selected.source === "tableau") {
      if (selected.pile === destCol) return false;
      const src = state.tableau[selected.pile];
      const moving = src.slice(selected.index);
      if (!moving.length || !moving[0].faceUp) return false;
      if (!canMoveToTableau(moving[0], destCol)) return false;
      snapshot();
      state.tableau[selected.pile] = src.slice(0, selected.index);
      state.tableau[destCol] = state.tableau[destCol].concat(moving);
      const left = state.tableau[selected.pile];
      if (left.length && !left[left.length - 1].faceUp) left[left.length - 1].faceUp = true;
      state.moves += 1;
      clearSelection();
      say(moving.length > 1 ? `Moved ${moving.length} cards to column ${destCol + 1}.` : `Moved ${rankLabel(moving[0].rank)} of ${moving[0].suit} to column ${destCol + 1}.`);
      playSfx("soft"); render(); return true;
    }
    if (selected.source === "foundation") {
      const pile = state.foundations[selected.pile];
      const card = pile[pile.length - 1]; if (!card || !canMoveToTableau(card, destCol)) return false;
      snapshot();
      pile.pop(); state.tableau[destCol].push(card); state.moves += 1;
      clearSelection();
      say(`Moved ${rankLabel(card.rank)} of ${card.suit} to column ${destCol + 1}.`);
      playSfx("soft"); render(); return true;
    }
    return false;
  }

  stockEl.addEventListener("click", () => {
    if (state.won) return;
    if (state.stock.length) {
      snapshot();
      const card = state.stock.pop();
      card.faceUp = true;
      state.waste.push(card);
      state.moves += 1;
      say(`Drew ${rankLabel(card.rank)} of ${card.suit}.`);
      playSfx("soft");
    } else if (state.waste.length) {
      snapshot();
      state.stock = state.waste.reverse().map((c) => ({ ...c, faceUp: false }));
      state.waste = [];
      state.moves += 1;
      say("Waste recycled to the stock.");
      playSfx("soft");
    } else {
      say("No cards left to draw.");
    }
    clearSelection();
    render();
  });

  wasteEl.addEventListener("click", () => {
    const card = topWaste(); if (!card || state.won) return;
    if (selected && selected.source === "waste") {
      // second tap on the waste card: try to send it home
      if (tryMoveToFoundationFrom("waste", null, state.waste.length - 1)) return;
      say("That card can't go to a foundation yet.");
      render();
      return;
    }
    selected = { source: "waste", pile: null, index: state.waste.length - 1 };
    say(`Picked up ${rankLabel(card.rank)} of ${card.suit}.`);
    render();
  });

  foundEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-foundation]");
    if (!btn || state.won) return;
    const suit = btn.dataset.foundation;
    if (selected) {
      if (selected.source === "foundation" && selected.pile === suit) {
        clearSelection(); say("Selection cleared."); render(); return;
      }
      const card = selectedCard();
      if (card && card.suit === suit) {
        if (tryMoveToFoundationFrom(selected.source, selected.pile, selected.index)) return;
        say(selected.source === "tableau" && selected.index < state.tableau[selected.pile].length - 1
          ? "Only the bottom card of a run can go home."
          : "That card can't go to a foundation yet.");
        render(); return;
      }
      // Keep the visitor's selection; just explain why the tap did nothing.
      say("Foundations build up in one suit — that card belongs elsewhere.");
      render(); return;
    }
    const pile = state.foundations[suit];
    if (pile.length) {
      selected = { source: "foundation", pile: suit, index: pile.length - 1 };
      say(`Picked up ${rankLabel(pile[pile.length - 1].rank)} of ${suit}.`);
      render();
    }
  });

  tabEl.addEventListener("click", (event) => {
    const el = event.target.closest("[data-col]");
    if (!el || state.won) return;
    const col = Number(el.dataset.col);
    if (el.dataset.index === undefined) { // clicked the column background
      if (selected) { clearSelection(); say("Selection cleared."); render(); }
      return;
    }
    const index = Number(el.dataset.index);
    if (index === -1) { // empty column target
      if (selected && tryMoveToTableau(col)) return;
      say("Only a King can start an empty column.");
      return;
    }
    const pile = state.tableau[col];
    const card = pile[index];
    if (!card || !card.faceUp) return;
    if (selected && selected.source === "tableau" && selected.pile === col && selected.index === index) {
      // second tap on the same card: try to send it home
      if (tryMoveToFoundationFrom("tableau", col, index)) return;
      say(index === pile.length - 1 ? "That card can't go to a foundation yet." : "Only the bottom card of a run can go home.");
      render();
      return;
    }
    if (selected && tryMoveToTableau(col)) return;
    // No move happened: pick the clicked card up instead.
    selected = { source: "tableau", pile: col, index };
    say(`Picked up ${rankLabel(card.rank)} of ${card.suit}.`);
    render();
  });

  undoBtn.addEventListener("click", () => {
    const last = history.pop();
    if (!last) { say("Nothing to undo yet."); return; }
    let snap;
    try { snap = JSON.parse(last); } catch { say("Couldn't undo that."); return; }
    state = snap.state;
    seconds = snap.seconds;
    selected = null;
    if (state.won) stopTick(); else startTick();
    say("Move undone.");
    playSfx("close");
    render();
  });

  newBtn.addEventListener("click", () => {
    if (newBtn.dataset.confirm !== "yes") {
      newBtn.dataset.confirm = "yes";
      newBtn.textContent = "Click again to confirm";
      say("Press again to deal a fresh game.");
      setTimeout(() => {
        if (newBtn.isConnected && newBtn.dataset.confirm === "yes") {
          newBtn.dataset.confirm = "";
          newBtn.textContent = "New game";
        }
      }, 3000);
      return;
    }
    newBtn.dataset.confirm = "";
    newBtn.textContent = "New game";
    state = deal();
    seconds = 0;
    selected = null;
    history = [];
    say("Fresh deal. Good luck!");
    playSfx("nav");
    startTick();
    render();
  });

  // Clean up the timer and keep the saved table current when the dialog closes
  // or the tab is hidden; listeners remove themselves so reopening never stacks.
  function onHidden() { if (document.hidden) persist(); }
  function teardown() {
    stopTick();
    persist();
    document.removeEventListener("visibilitychange", onHidden);
    dialog.removeEventListener("close", teardown);
  }
  dialog.addEventListener("close", teardown);
  document.addEventListener("visibilitychange", onHidden);

  checkWin();
  render();
  if (state.won) {
    say(`You cleared the table in ${state.moves} moves and ${fmtTime(seconds)}. Nice and tidy.`);
    stopTick();
  } else {
    say(loaded ? "Welcome back — your table was restored." : "Tap a card to pick it up, then tap where it goes. Tap the stock to draw.");
    startTick();
  }
}

// Opt-in Web Audio soundscape: no autoplay, no external audio files, and a
// tiny footprint that works offline with the rest of this static preview.
// The ambient layer is a gentle, spacious, Minecraft-inspired pad: slow minor
// chords, soft detuned oscillators, a touch of delay, and occasional sparse
// piano-like notes. It is intentionally calm and consonant, never jazz.
let audioContext;
let ambience = null;
let ambienceTimer = null;
function audioReady() {
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return false;
    audioContext = new AudioCtor();
  }
  if (audioContext.state === "suspended") { audioContext.resume().catch(() => {}); }
  return true;
}
function volumeScale() {
  const vol = Number(readLocal("ruffryan13-audio-volume", "30"));
  return .03 * (isNaN(vol) ? 30 : Math.max(0, Math.min(60, vol))) / 30;
}
function pianoTone(frequency, when, duration = .9, gainPeak = .05) {
  if (!audioReady()) return;
  const ctx = audioContext;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  osc1.type = "sine";
  osc2.type = "triangle";
  osc1.frequency.value = frequency;
  osc2.frequency.value = frequency * 2;
  osc2.detune.value = -6;
  filter.type = "lowpass";
  filter.frequency.value = 2200;
  filter.Q.value = .6;
  const peak = Math.max(.0001, gainPeak * volumeScale() * 4);
  gain.gain.setValueAtTime(.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + .012);
  gain.gain.exponentialRampToValueAtTime(.0001, when + duration);
  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain).connect(ctx.destination);
  osc1.start(when);
  osc2.start(when);
  osc1.stop(when + duration + .05);
  osc2.stop(when + duration + .05);
}
function playSfx(kind = "soft") {
  if (readLocal("ruffryan13-sfx", "off") !== "on" || !audioReady()) return;
  const ctx = audioContext;
  const now = ctx.currentTime;
  const vol = volumeScale();
  const tones = {
    soft: [523.25],
    open: [261.63, 392.0, 523.25],
    close: [523.25, 392.0, 261.63],
    save: [523.25, 659.25],
    nav: [392.0],
    error: [220.0, 196.0]
  };
  const notes = tones[kind] || tones.soft;
  notes.forEach((note, index) => {
    pianoTone(note, now + index * .07, .22, .06);
  });
}
function setAmbience(enabled) {
  if (!enabled) {
    if (ambienceTimer) { clearInterval(ambienceTimer); ambienceTimer = null; }
    if (ambience && ambience.waterAudio) { ambience.waterAudio.pause(); ambience.waterAudio = null; }
    if (ambience) {
      const ctx = audioContext;
      if (ctx) {
        const now = ctx.currentTime;
        try { ambience.gain.gain.cancelScheduledValues(now); } catch (e) {}
        ambience.gain.gain.setValueAtTime(Math.max(.0001, ambience.gain.gain.value), now);
        ambience.gain.gain.exponentialRampToValueAtTime(.0001, now + .6);
        ambience.oscillators.forEach((oscillator) => { try { oscillator.stop(now + .7); } catch (e) {} });
      }
      ambience = null;
    }
    setIcon(soundToggle, "sound");
    soundToggle.setAttribute("aria-label", "Turn on ambient sound");
    soundToggle.classList.remove("is-on");
    return true;
  }
  // Report success so callers only persist the "on" state when audio
  // actually started; otherwise the toggle and storage desync.
  if (ambience) return true;
  if (!audioReady()) return false;
  const ctx = audioContext;
  const master = ctx.createGain();
  const lowpass = ctx.createBiquadFilter();
  const delay = ctx.createDelay(1.2);
  const feedback = ctx.createGain();
  // A minor-flavored pad: A2, E3, A3, C4
  const padFreqs = [130.81, 164.81, 196.0, 261.63]; // C major, bright and warm
  const oscillators = padFreqs.map((frequency, index) => {
    const oscillator = ctx.createOscillator();
    oscillator.type = index % 2 === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    oscillator.detune.value = (index - 1.5) * 7;
    oscillator.connect(lowpass);
    oscillator.start();
    return oscillator;
  });
  lowpass.type = "lowpass";
  lowpass.frequency.value = 900;
  lowpass.Q.value = .5;
  delay.delayTime.value = .38;
  feedback.gain.value = .28;
  lowpass.connect(master);
  master.connect(ctx.destination);
  master.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(ctx.destination);
  // Real waterfall audio (CC0, from BigSoundBank) layered under the pad.
  const waterAudio = new Audio("ambient-music.wav");
  waterAudio.loop = true;
  waterAudio.volume = Math.min(1, .45 * (isNaN(Number(readLocal("ruffryan13-audio-volume", "30"))) ? 30 : Number(readLocal("ruffryan13-audio-volume", "30"))) / 30);
  waterAudio.play().catch(() => {});

  master.gain.value = .0001;
  master.gain.exponentialRampToValueAtTime(Math.max(.0001, .018 * (isNaN(Number(readLocal("ruffryan13-audio-volume", "30"))) ? 30 : Number(readLocal("ruffryan13-audio-volume", "30"))) / 30), ctx.currentTime + 1.6);
  ambience = { gain: master, oscillators, delay, feedback, waterAudio };
  // Slow LFO on the filter for gentle movement
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = .07;
  lfoGain.gain.value = 220;
  lfo.connect(lfoGain).connect(lowpass.frequency);
  lfo.start();
  ambience.oscillators.push(lfo);
  // Sparse piano notes in A minor pentatonic, high octave
  // Use a wide span of the keyboard (C major scale across several octaves)
  const pentatonic = [261.63,293.66,329.63,349.23,392.0,440.0,493.88,523.25,587.33,659.25,698.46,783.99,880.0,987.77,1046.5];
  let lastNotes = [];
  ambienceTimer = setInterval(() => {
    if (!ambience || readLocal("ruffryan13-soundscape", "off") !== "on") return;
    if (Math.random() > .72) return;
    // Pick a note that does not repeat more than twice in a row
    let note;
    let tries = 0;
    do {
      note = pentatonic[Math.floor(Math.random() * pentatonic.length)];
      tries++;
    } while (tries < 8 && lastNotes.length >= 2 && lastNotes[lastNotes.length-1] === note && lastNotes[lastNotes.length-2] === note);
    lastNotes.push(note);
    if (lastNotes.length > 4) lastNotes.shift();
    pianoTone(note, audioContext.currentTime + .05, 1.6, .035);
    // Occasional lower-octave companion note for a fuller, gentler phrase
    if (Math.random() > .6) {
      pianoTone(note / 2, audioContext.currentTime + .18, 1.4, .02);
    }
  }, 1700);
  setIcon(soundToggle, "sound");
  soundToggle.setAttribute("aria-label", "Turn off ambient sound");
  soundToggle.classList.add("is-on");
  return true;
}

// Browser storage can be unavailable (private browsing, blocked cookies, or a
// full quota). Keep the preview usable when that happens instead of allowing a
// StorageError to break dialogs and theme controls.
function readLocal(key, fallback = "") {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    showToast("Browser storage is unavailable; this change will not persist.");
    return false;
  }
}

function readStoredFiles() {
  try {
    const value = JSON.parse(readLocal("ruffryan13-files", "[]"));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeStoredFiles(files) {
  return writeLocal("ruffryan13-files", JSON.stringify(files));
}

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "Unknown size";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function modifiedLabel(createdAt) {
  const time = Number(createdAt);
  return Number.isFinite(time) ? new Date(time).toLocaleDateString() : "Unknown date";
}

function renderFileRows(container, query = "", sort = "newest") {
  // Stored data can be malformed (old or hand-edited storage); skip unusable
  // entries instead of letting one bad row break the whole File Manager.
  const usable = readStoredFiles().filter((file) => file && typeof file.name === "string");
  const files = usable
    .filter((file) => file.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
  container.innerHTML = "";
  // Keep the header count honest: usable files only (never raw/corrupt
  // entries), and refreshed on every render — including right after a delete.
  const count = container.closest(".module-box")?.querySelector("#file-count");
  if (count) count.textContent = `${usable.length} file${usable.length === 1 ? "" : "s"} · saved in this browser`;
  const empty = container.parentElement?.querySelector(".file-empty");
  if (empty) empty.hidden = files.length > 0;
  files.forEach((file) => {
    const row = document.createElement("article");
    row.className = "file-row";
    row.innerHTML = `
      <span class="file-type" aria-hidden="true">${icon(file.type?.startsWith("image/") ? "overview" : "tools")}</span>
      <span class="file-meta"><strong></strong><small>${formatFileSize(file.size)} · ${modifiedLabel(file.createdAt)}</small></span>
      <span class="file-actions"><button class="file-action" type="button" data-file-action="download" aria-label="Download ${file.name}">${icon("arrow-down")}</button><button class="file-action danger" type="button" data-file-action="delete" aria-label="Delete ${file.name}">${icon("close")}</button></span>`;
    row.querySelector("strong").textContent = file.name;
    row.querySelector('[data-file-action="download"]').addEventListener("click", () => {
      const link = document.createElement("a");
      link.href = file.data;
      link.download = file.name;
      link.click();
    });
    row.querySelector('[data-file-action="delete"]').addEventListener("click", () => {
      // Entries written by the app always carry a string id; fall back to a
      // name+date match so a corrupt row can be removed without wiping others.
      const remaining = readStoredFiles().filter((item) => {
        if (!item) return false;
        if (typeof file.id === "string") return item.id !== file.id;
        return !(String(item.name) === String(file.name) && String(item.createdAt) === String(file.createdAt));
      });
      if (writeStoredFiles(remaining)) {
        renderFileRows(container, container.dataset.query || "", container.dataset.sort || "newest");
        showToast(`${file.name} removed from this browser.`);
      }
    });
    container.appendChild(row);
  });
}

function setupFileManager(extra) {
  extra.innerHTML = `
    <div class="module-box file-manager-module">
      <div class="file-window-title"><div><strong>File Explorer</strong><small id="file-count">Files stay after reload</small></div><span class="storage-badge">LOCAL</span></div>
      <div class="file-commandbar" role="toolbar" aria-label="File commands">
        <label class="file-new-button" for="file-picker"><span>${icon("plus")}</span> New<input id="file-picker" type="file" multiple></label>
        <span class="command-divider"></span><button type="button" class="file-command" disabled title="Select a file first">${icon("tools")} <span>Cut</span></button><button type="button" class="file-command" disabled title="Select a file first">${icon("overview")} <span>Copy</span></button><button type="button" class="file-command" disabled title="Select a file first">${icon("arrow-up-right")} <span>Share</span></button>
        <span class="command-spacer"></span><button type="button" class="file-command" aria-label="More options">${icon("more")}</button>
      </div>
      <div class="file-locationbar"><button type="button" class="file-back" aria-label="Back" disabled>${icon("left")}</button><button type="button" class="file-back" aria-label="Forward" disabled>${icon("right")}</button><div class="file-breadcrumb"><span>${icon("overview")}</span><b> This PC</b><i aria-hidden="true">${icon("right")}</i><strong>Local cloud</strong></div><label class="file-search"><span>${icon("search")}</span><input id="file-search" type="search" placeholder="Search Local cloud" aria-label="Search files"></label><select id="file-sort" aria-label="Sort files"><option value="newest">Date modified</option><option value="name">Name</option></select></div>
      <div class="file-explorer-body">
        <nav class="file-places" aria-label="File locations"><span class="places-label">Quick access</span><button type="button" class="place active"><span>${icon("overview")}</span> Home</button><button type="button" class="place"><span>${icon("learn")}</span> Favorites</button><button type="button" class="place"><span>${icon("arrow-up-right")}</span> Downloads</button><span class="places-label">This PC</span><button type="button" class="place active"><span>${icon("cloud")}</span> Local cloud</button></nav>
        <section class="file-content"><div class="file-content-head"><strong>Name</strong><span>Modified</span><span>Size</span><span> </span></div><div class="file-list" id="file-list"></div><p class="file-empty">This folder is empty. Select <b>New</b> to add your first file.</p><div class="file-dropzone" tabindex="0"><span class="drop-icon">${icon("arrow-up-right")}</span><strong>Drop files here to upload</strong><small>or use New above</small></div></section>
      </div>
      <div class="file-statusbar"><span>Stored privately in this browser</span><span>A real cloud provider is needed for sync across devices.</span></div>
    </div>`;
  const picker = extra.querySelector("#file-picker");
  const dropzone = extra.querySelector(".file-dropzone");
  const list = extra.querySelector("#file-list");
  const search = extra.querySelector("#file-search");
  const sort = extra.querySelector("#file-sort");
  const refresh = () => {
    list.dataset.query = search.value;
    list.dataset.sort = sort.value;
    // renderFileRows updates #file-count itself, so deletes stay in sync too.
    renderFileRows(list, search.value, sort.value);
  };
  const addFiles = (chosen) => {
    const files = Array.from(chosen);
    if (!files.length) return;
    Promise.all(files.map((file) => new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve({ id: (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function" ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random()}`), name: file.name, size: file.size, type: file.type, data: reader.result, createdAt: Date.now() });
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    }))).then((added) => {
      const valid = added.filter(Boolean);
      if (writeStoredFiles([...valid, ...readStoredFiles()])) {
        refresh();
        showToast(`${valid.length} file${valid.length === 1 ? "" : "s"} saved to your local cloud.`);
      }
      picker.value = "";
    });
  };
  picker.addEventListener("change", () => addFiles(picker.files));
  ["dragenter", "dragover"].forEach((eventName) => dropzone.addEventListener(eventName, (event) => { event.preventDefault(); dropzone.classList.add("dragging"); }));
  ["dragleave", "drop"].forEach((eventName) => dropzone.addEventListener(eventName, (event) => { event.preventDefault(); dropzone.classList.remove("dragging"); }));
  dropzone.addEventListener("drop", (event) => addFiles(event.dataTransfer.files));
  search.addEventListener("input", refresh);
  sort.addEventListener("change", refresh);
  refresh();
}

function getSafeRemoteUrl(value) {
  try {
    const url = new URL(value.trim());
    const isLocalDevelopment = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
    if (url.protocol !== "https:" && !isLocalDevelopment) return null;
    if (url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function setupOpenBotRemote(extra) {
  const savedEndpoint = readLocal("ruffryan13-openbot-endpoint", OPENBOT_DEFAULT_URL);
  extra.innerHTML = `
    <div class="module-box remote-module">
      <label for="openbot-endpoint">Remote OpenBot URL</label>
      <input id="openbot-endpoint" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://openbot.run/">
      <div class="remote-actions">
        <button class="button button-quiet" id="save-openbot-endpoint" type="button">Save endpoint</button>
        <a class="button button-primary" id="open-openbot" href="${OPENBOT_DEFAULT_URL}" target="_blank" rel="noopener noreferrer">Open OpenBot ${icon("arrow-up-right")}</a>
      </div>
      <p class="module-output" id="openbot-remote-status" aria-live="polite"></p>
      <p class="local-note">Only the URL is saved in this browser. Sign in, tokens, and bot data stay on the remote OpenBot service. HTTPS is required for remote hosts.</p>
    </div>`;
  const input = extra.querySelector("#openbot-endpoint");
  const save = extra.querySelector("#save-openbot-endpoint");
  const link = extra.querySelector("#open-openbot");
  const status = extra.querySelector("#openbot-remote-status");
  input.value = savedEndpoint;
  function applyEndpoint({persist = false} = {}) {
    const endpoint = getSafeRemoteUrl(input.value);
    if (!endpoint) {
      link.href = OPENBOT_DEFAULT_URL;
      status.textContent = "Enter a valid HTTPS URL (or localhost for development).";
      return false;
    }
    link.href = endpoint;
    status.textContent = `Ready to open ${endpoint}`;
    if (persist) {
      writeLocal("ruffryan13-openbot-endpoint", endpoint);
      showToast("OpenBot remote endpoint saved in this browser.");
    }
    return true;
  }
  input.addEventListener("input", () => applyEndpoint());
  save.addEventListener("click", () => applyEndpoint({persist: true}));
  applyEndpoint();
}

const descriptions = {
  learn: "Learn",
  play: "Play",
  tools: "Tools",
  connect: "Connect",
  jarvis: "Jarvis",
  all: "Overview"
};

function renderApps() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = appList.filter((app) => {
    const matchesFilter = activeFilter === "all" || app.category === activeFilter;
    const matchesQuery = `${app.name} ${app.tagline} ${app.status}`.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });

  grid.innerHTML = visible.map((app) => `
    <button class="app-card" type="button" data-app="${app.id}" aria-label="Open ${app.name}">
      <span class="card-top">
        <span class="app-icon" aria-hidden="true">${icon(app.icon)}</span>
        <span class="card-arrow" aria-hidden="true">${icon("arrow-up-right")}</span>
      </span>
      <h3>${app.name}</h3>
      <p>${app.tagline}</p>
      <span class="card-status ${app.state}">${app.status}</span>
    </button>
  `).join("");

  document.querySelector("#app-count").textContent = String(visible.length);
  emptyState.hidden = visible.length > 0;
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll("[data-filter]").forEach((button) => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("active", selected && button.classList.contains("nav-item"));
    button.classList.toggle("selected", selected && button.classList.contains("filter-chip"));
    if (button.classList.contains("filter-chip")) button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelector("#crumb-current").textContent = descriptions[filter] || "Overview";
  document.querySelector("#section-title").innerHTML = `${filter === "all" ? "Your launchpad" : descriptions[filter]}<span class="heading-dot">.</span>`;
  renderApps();
}

// Cookie Clicker: an original incremental game that follows this site's
// conventions — one dialog module, localStorage-only progress (via readLocal/
// writeLocal), opt-in sfx, and no network calls of any kind.
const COOKIE_SAVE_KEY = "ruffryan13-cookies";
const COOKIE_PRODUCERS = [
  { id: "cursor", name: "Wooden Spoon", baseCost: 15, cps: 0.1, note: "A patient hand." },
  { id: "oven", name: "Countertop Oven", baseCost: 100, cps: 1, note: "Bakes while you browse." },
  { id: "grandma", name: "Family Recipe", baseCost: 1100, cps: 8, note: "Secret ingredient: time." },
  { id: "factory", name: "Dough Factory", baseCost: 12000, cps: 47, note: "Assembly-line snacks." },
  { id: "farm", name: "Chip Farm", baseCost: 130000, cps: 260, note: "Grows chocolate chips." },
  { id: "bank", name: "Cookie Bank", baseCost: 1400000, cps: 1400, note: "Interest, but edible." },
  { id: "temple", name: "Dessert Temple", baseCost: 20000000, cps: 7800, note: "Ancient sweet rites." },
  { id: "portal", name: "Crumb Portal", baseCost: 330000000, cps: 44000, note: "Cookies from elsewhere." }
];
function cookieFormat(value) {
  if (!Number.isFinite(value)) return "0";
  const abs = Math.abs(value);
  const units = [
    [1e15, " quadrillion"],
    [1e12, " trillion"],
    [1e9, " billion"],
    [1e6, " million"],
    [1e3, " thousand"]
  ];
  for (const [scale, suffix] of units) {
    if (abs >= scale) return `${(value / scale).toFixed(abs >= scale * 100 ? 0 : 1)}${suffix}`;
  }
  return abs >= 100 ? String(Math.floor(value)) : value.toFixed(abs < 10 && value % 1 ? 1 : 0);
}
function cookieLoad() {
  try {
    const raw = JSON.parse(readLocal(COOKIE_SAVE_KEY, "null"));
    if (!raw || typeof raw !== "object") return null;
    const banks = {};
    COOKIE_PRODUCERS.forEach((p) => {
      const owned = Number(raw.owned?.[p.id]);
      banks[p.id] = Number.isFinite(owned) && owned >= 0 ? Math.floor(owned) : 0;
    });
    const cookies = Number(raw.cookies);
    const total = Number(raw.total);
    return {
      cookies: Number.isFinite(cookies) && cookies >= 0 ? cookies : 0,
      total: Number.isFinite(total) && total >= 0 ? total : 0,
      clicks: Number.isFinite(Number(raw.clicks)) && Number(raw.clicks) >= 0 ? Math.floor(Number(raw.clicks)) : 0,
      owned: banks,
      savedAt: Number.isFinite(Number(raw.savedAt)) ? Number(raw.savedAt) : Date.now()
    };
  } catch {
    return null;
  }
}
function cookieSave(state) {
  writeLocal(COOKIE_SAVE_KEY, JSON.stringify({
    cookies: state.cookies,
    total: state.total,
    clicks: state.clicks,
    owned: state.owned,
    savedAt: Date.now()
  }));
}
function setupCookieClicker(extra) {
  extra.innerHTML = `<div class="cookie-module">
    <div class="cookie-stats">
      <div class="cookie-stat"><strong id="cookie-bank">0</strong><small>cookies</small></div>
      <div class="cookie-stat"><strong id="cookie-rate">0</strong><small>per second</small></div>
      <div class="cookie-stat"><strong id="cookie-click-power">1</strong><small>per click</small></div>
    </div>
    <div class="cookie-stage">
      <button class="big-cookie" id="big-cookie" type="button" aria-label="Bake a cookie">
        <span class="big-cookie-core" aria-hidden="true"></span>
      </button>
      <div class="cookie-floats" id="cookie-floats" aria-hidden="true"></div>
    </div>
    <p class="cookie-hint" id="cookie-hint" aria-live="polite">Click the cookie to bake. Producers bake on their own.</p>
    <div class="cookie-shop" id="cookie-shop" aria-label="Producers"></div>
    <div class="cookie-foot">
      <span class="local-note" id="cookie-saved-note">Progress saves in this browser only.</span>
      <button class="button button-quiet cookie-reset" id="cookie-reset" type="button">Reset bakery</button>
    </div>
  </div>`;

  const bankEl = extra.querySelector("#cookie-bank");
  const rateEl = extra.querySelector("#cookie-rate");
  const powerEl = extra.querySelector("#cookie-click-power");
  const hintEl = extra.querySelector("#cookie-hint");
  const shopEl = extra.querySelector("#cookie-shop");
  const floatsEl = extra.querySelector("#cookie-floats");
  const savedNote = extra.querySelector("#cookie-saved-note");
  const resetBtn = extra.querySelector("#cookie-reset");
  const bigCookie = extra.querySelector("#big-cookie");
  const motionReduced = () =>
    document.documentElement.dataset.motion === "reduced" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = cookieLoad() || {
    cookies: 0, total: 0, clicks: 0,
    owned: Object.fromEntries(COOKIE_PRODUCERS.map((p) => [p.id, 0])),
    savedAt: Date.now()
  };

  // Offline earnings: producers keep baking while the tab is closed, capped
  // at 2 hours so a long absence can't skip the whole game.
  const awaySeconds = Math.min(7200, Math.max(0, (Date.now() - state.savedAt) / 1000));
  const perSecond = () => COOKIE_PRODUCERS.reduce((sum, p) => sum + state.owned[p.id] * p.cps, 0);
  const offlineGain = perSecond() * awaySeconds;
  if (offlineGain > 0) {
    state.cookies += offlineGain;
    state.total += offlineGain;
    hintEl.textContent = `Welcome back — your bakery made ${cookieFormat(offlineGain)} cookies while you were away.`;
  }

  const clickPower = () => 1 + Math.floor(state.total / 500);
  const producerCost = (p) => Math.ceil(p.baseCost * Math.pow(1.15, state.owned[p.id]));

  const shopRows = {};
  COOKIE_PRODUCERS.forEach((p) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "cookie-producer";
    row.dataset.producer = p.id;
    row.innerHTML = `<span class="producer-head"><strong></strong><span class="producer-owned"></span></span>
      <span class="producer-meta"><span class="producer-cost"></span><span class="producer-cps"></span></span>
      <small class="producer-note"></small>`;
    row.querySelector("strong").textContent = p.name;
    row.querySelector(".producer-note").textContent = p.note;
    row.addEventListener("click", () => buyProducer(p));
    shopEl.appendChild(row);
    shopRows[p.id] = row;
  });

  function render() {
    bankEl.textContent = cookieFormat(state.cookies);
    rateEl.textContent = cookieFormat(perSecond());
    powerEl.textContent = cookieFormat(clickPower());
    COOKIE_PRODUCERS.forEach((p) => {
      const cost = producerCost(p);
      const row = shopRows[p.id];
      row.querySelector(".producer-owned").textContent = `×${state.owned[p.id]}`;
      row.querySelector(".producer-cost").textContent = `${cookieFormat(cost)} cookies`;
      row.querySelector(".producer-cps").textContent = `${cookieFormat(p.cps)} each/s`;
      row.disabled = state.cookies < cost;
      row.classList.toggle("cant-afford", state.cookies < cost);
    });
  }

  function floatLabel(text) {
    if (motionReduced()) return;
    const span = document.createElement("span");
    span.className = "cookie-float";
    span.textContent = text;
    span.style.left = `${30 + Math.random() * 40}%`;
    floatsEl.appendChild(span);
    span.addEventListener("animationend", () => span.remove(), { once: true });
    setTimeout(() => span.remove(), 1200);
  }

  function bake(event) {
    const gain = clickPower();
    state.cookies += gain;
    state.total += gain;
    state.clicks += 1;
    floatLabel(`+${cookieFormat(gain)}`);
    if (event && !motionReduced()) {
      bigCookie.classList.remove("is-pressed");
      void bigCookie.offsetWidth;
      bigCookie.classList.add("is-pressed");
    }
    playSfx("soft");
    render();
  }
  bigCookie.addEventListener("click", bake);

  function buyProducer(p) {
    const cost = producerCost(p);
    if (state.cookies < cost) return;
    state.cookies -= cost;
    state.owned[p.id] += 1;
    playSfx("save");
    hintEl.textContent = `${p.name} hired — ${cookieFormat(perSecond())} cookies per second.`;
    render();
  }

  resetBtn.addEventListener("click", () => {
    if (resetBtn.dataset.confirm !== "yes") {
      resetBtn.dataset.confirm = "yes";
      resetBtn.textContent = "Click again to confirm";
      setTimeout(() => {
        if (resetBtn.isConnected && resetBtn.dataset.confirm === "yes") {
          resetBtn.dataset.confirm = "";
          resetBtn.textContent = "Reset bakery";
        }
      }, 3000);
      return;
    }
    state.cookies = 0;
    state.total = 0;
    state.clicks = 0;
    COOKIE_PRODUCERS.forEach((p) => { state.owned[p.id] = 0; });
    resetBtn.dataset.confirm = "";
    resetBtn.textContent = "Reset bakery";
    hintEl.textContent = "Fresh start. Click the cookie to begin again.";
    cookieSave(state);
    playSfx("nav");
    render();
  });

  // Tick: accrue passive cookies ~10×/s while the dialog is open, and persist
  // every 10s so a crash mid-play doesn't lose more than a few seconds.
  let ticksSinceSave = 0;
  const tick = setInterval(() => {
    const gain = perSecond() / 10;
    if (gain > 0) {
      state.cookies += gain;
      state.total += gain;
      render();
    }
    if (++ticksSinceSave >= 100) {
      ticksSinceSave = 0;
      cookieSave(state);
    }
  }, 100);

  // Save when the dialog closes or the page is hidden, and stop the ticker so
  // a closed dialog doesn't keep accruing (offline gain is computed on load).
  function teardown() {
    clearInterval(tick);
    cookieSave(state);
    savedNote.textContent = "Progress saved in this browser.";
    dialog.removeEventListener("close", teardown);
    document.removeEventListener("visibilitychange", onVisibility);
  }
  function onVisibility() {
    if (document.hidden) cookieSave(state);
  }
  dialog.addEventListener("close", teardown);
  document.addEventListener("visibilitychange", onVisibility);

  render();
}

function openApp(id) {
  const app = appList.find((item) => item.id === id);
  if (!app) return;
  playSfx("open");
  document.querySelector("#dialog-icon").innerHTML = icon(app.icon);
  document.querySelector("#dialog-kicker").textContent = `${descriptions[app.category].toUpperCase()} SPACE`;
  document.querySelector("#dialog-title").textContent = app.name;
  document.querySelector("#dialog-status").textContent = app.status;
  document.querySelector("#dialog-description").textContent = app.detail;
  document.querySelector("#dialog-footnote").textContent = app.footnote;
  const extra = document.querySelector("#dialog-extra");
  extra.innerHTML = "";

  if (app.id === "notes") {
    const savedNote = readLocal("ruffryan13-note");
    extra.innerHTML = `
      <div class="module-box">
        <label for="note-text">Your quick note</label>
        <textarea id="note-text" placeholder="Write something you want to remember..."></textarea>
        <button class="button button-primary" id="save-note" type="button">Save on this device</button>
        <p class="local-note">Private to this browser. Clearing site data removes it.</p>
      </div>`;
    extra.querySelector("#note-text").value = savedNote;
    extra.querySelector("#save-note").addEventListener("click", () => {
      if (writeLocal("ruffryan13-note", extra.querySelector("#note-text").value)) {
        showToast("Note saved in this browser.");
      }
    });
  } else if (app.id === "files") {
    setupFileManager(extra);
  } else if (app.id === "games") {
    setupGames(extra);
  } else if (app.id === "cookies") {
    setupCookieClicker(extra);
  } else if (app.id === "solitaire") {
    setupSolitaire(extra);
  } else if (app.id === "openbot") {
    setupOpenBotRemote(extra);
  } else if (app.id === "study" || app.id === "ai-notes") {
    extra.innerHTML = `
      <div class="module-box">
        <label for="topic-input">${app.id === "study" ? "What would you like to learn?" : "What are your notes about?"}</label>
        <input id="topic-input" type="text" maxlength="120" placeholder="${app.id === "study" ? "e.g. astronomy, French, or fractions" : "e.g. a book, class, or project"}">
        <button class="button button-quiet" id="topic-action" type="button">${app.id === "study" ? "Create a local lesson plan" : "Organize these notes"}</button>
        <p class="module-output" id="topic-output" aria-live="polite"></p>
        <p class="local-note">Automatic local assistant: works offline in this browser and never needs an API key.</p>
      </div>`;
    extra.querySelector("#topic-action").addEventListener("click", () => {
      const topic = extra.querySelector("#topic-input").value.trim();
      const output = extra.querySelector("#topic-output");
      output.textContent = app.id === "study"
        ? localAi.lesson(topic)
        : localAi.notes(topic);
    });
  } else if (app.id === "jarvis") {
    extra.innerHTML = `
      <div class="jarvis-module">
        <div class="jarvis-console-head"><span class="jarvis-orb" aria-hidden="true">${icon("jarvis")}</span><div><strong>Jarvis is listening</strong><small>Private local preview · no account needed</small></div><span class="jarvis-live"><i></i>READY</span></div>
        <div class="jarvis-suggestions" aria-label="Jarvis prompts">
          <button type="button" class="jarvis-chip" data-jarvis-prompt="Help me plan my next project">Plan a project</button>
          <button type="button" class="jarvis-chip" data-jarvis-prompt="Explain a topic simply">Explain something</button>
          <button type="button" class="jarvis-chip" data-jarvis-prompt="Draft a quick note">Draft a note</button>
        </div>
        <label class="sr-only" for="jarvis-input">Ask Jarvis</label>
        <textarea id="jarvis-input" placeholder="Ask Jarvis what to do next..." rows="3"></textarea>
        <div class="jarvis-actions"><button class="button button-primary" id="jarvis-ask" type="button">Ask Jarvis ${icon("arrow-up-right")}</button><span>Works offline in this browser</span></div>
        <p class="jarvis-output" id="jarvis-output" aria-live="polite">Your response will appear here.</p>
      </div>`;
    const input = extra.querySelector("#jarvis-input");
    const output = extra.querySelector("#jarvis-output");
    const ask = () => { output.textContent = localAi.jarvis(input.value); };
    extra.querySelector("#jarvis-ask").addEventListener("click", ask);
    extra.querySelectorAll("[data-jarvis-prompt]").forEach((button) => button.addEventListener("click", () => { input.value = button.dataset.jarvisPrompt; ask(); }));
    input.addEventListener("keydown", (event) => { if ((event.metaKey || event.ctrlKey) && event.key === "Enter") ask(); });
  } else if (app.id === "email") {
    const provider = readLocal("ruffryan13-email-provider", "gmail");
    extra.innerHTML = `
      <div class="module-box email-module">
        <label for="email-provider">Mailbox provider</label>
        <select id="email-provider">
          <option value="gmail">Gmail</option>
          <option value="outlook">Outlook</option>
        </select>
        <p class="module-output" id="email-connection-status" aria-live="polite"></p>
        <a class="button button-primary" id="open-email-provider" href="https://mail.google.com/" target="_blank" rel="noopener">Open Gmail inbox ${icon("arrow-up-right")}</a>
        <p class="local-note">This opens your provider in a new tab. Your password and mailbox contents stay with the provider; this preview does not store or transmit them.</p>
      </div>`;

    const select = extra.querySelector("#email-provider");
    const status = extra.querySelector("#email-connection-status");
    const link = extra.querySelector("#open-email-provider");
    select.value = provider;
    function updateEmailProvider() {
      const isGmail = select.value === "gmail";
      link.href = isGmail ? "https://mail.google.com/" : "https://outlook.live.com/mail/";
      link.innerHTML = `Open ${isGmail ? "Gmail" : "Outlook"} inbox ${icon("arrow-up-right")}`;
      status.textContent = `Ready to open ${isGmail ? "Gmail" : "Outlook"}. If you are signed in there, your inbox will appear immediately.`;
      writeLocal("ruffryan13-email-provider", select.value);
    }
    select.addEventListener("change", updateEmailProvider);
    updateEmailProvider();
  } else if (app.id === "settings") {
    setupSettings(extra);
  }

  dialogWasOpen = true;
  dialog.showModal();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  playSfx("save");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

function toggleTheme() {
  playSfx("soft");
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  writeLocal("ruffryan13-theme", next);
  themeToggle.setAttribute("aria-label", `Switch to ${next === "dark" ? "light" : "dark"} theme`);
  setIcon(themeToggle, next === "dark" ? "sun" : "moon");
}

function applyDisplaySettings({persist = false} = {}) {
  const root = document.documentElement;
  const theme = document.querySelector("#settings-theme")?.value || readLocal("ruffryan13-theme", "dark");
  const accent = document.querySelector("#settings-accent")?.value || readLocal("ruffryan13-accent", "violet");
  const density = document.querySelector("#settings-density")?.value || readLocal("ruffryan13-density", "comfortable");
  const motion = document.querySelector("#settings-motion")?.value || readLocal("ruffryan13-motion", "full");
  let soundscape = document.querySelector("#settings-soundscape")?.value || readLocal("ruffryan13-soundscape", "off");
  const sfx = document.querySelector("#settings-sfx")?.value || readLocal("ruffryan13-sfx", "off");
  root.dataset.theme = theme;
  root.dataset.accent = accent;
  root.dataset.density = density;
  root.dataset.motion = motion;
  root.dataset.soundscape = soundscape;
  setIcon(themeToggle, theme === "dark" ? "sun" : "moon");
  themeToggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  if (document.querySelector("#settings-soundscape")) {
    const wantSound = soundscape === "on";
    if (!setAmbience(wantSound) && wantSound) {
      // Audio can't start in this browser: fall back to "off" so the select,
      // the dataset, and anything persisted never claim music is playing.
      soundscape = "off";
      root.dataset.soundscape = "off";
      document.querySelector("#settings-soundscape").value = "off";
      setAmbience(false); // reset the top-bar toggle icon/label to match
      showToast("Ambient sound isn't available in this browser.");
    }
  }
  if (persist) {
    writeLocal("ruffryan13-theme", theme);
    writeLocal("ruffryan13-accent", accent);
    writeLocal("ruffryan13-density", density);
    writeLocal("ruffryan13-motion", motion);
    writeLocal("ruffryan13-soundscape", soundscape);
    writeLocal("ruffryan13-sfx", sfx);
    showToast("Display settings saved in this browser.");
  }
}

function setupSettings(extra) {
  extra.innerHTML = `
    <div class="settings-panel">
      <div class="settings-intro"><div><strong>Shape your workspace</strong><p>These preferences stay on this device and never affect your account.</p></div><span class="settings-orbit" aria-hidden="true">${icon("settings")}</span></div>
      <div class="module-box settings-list">
        <label class="settings-field" for="settings-theme"><span><strong>Theme</strong><small>Choose a calm dark or bright light canvas.</small></span><select id="settings-theme"><option value="dark">Dark night</option><option value="light">Light day</option></select></label>
        <label class="settings-field" for="settings-accent"><span><strong>Accent color</strong><small>Change highlights, focus rings, and active states.</small></span><select id="settings-accent"><option value="violet">Electric violet</option><option value="mint">Fresh mint</option><option value="amber">Warm amber</option><option value="rose">Soft rose</option></select></label>
        <label class="settings-field" for="settings-density"><span><strong>Card density</strong><small>Give the launchpad more breathing room or fit more in view.</small></span><select id="settings-density"><option value="comfortable">Comfortable</option><option value="compact">Compact</option></select></label>
        <label class="settings-field" for="settings-motion"><span><strong>Motion</strong><small>Reduce transitions and card reveals if you prefer a quieter interface.</small></span><select id="settings-motion"><option value="full">Full motion</option><option value="reduced">Reduced</option></select></label>
        <label class="settings-field" for="settings-soundscape"><span><strong>Music</strong><small>Toggle the ambient music (waterfall + synth). Starts only when you choose it.</small></span><select id="settings-soundscape"><option value="off">Quiet</option><option value="on">Focus soundscape</option></select></label>
        <label class="settings-field" for="settings-sfx"><span><strong>Interaction sounds</strong><small>Subtle tones for opening, saving, and navigation.</small></span><select id="settings-sfx"><option value="off">Off</option><option value="on">On</option></select></label>
        <div class="soundscape-card">
          <div class="soundscape-heading"><span class="soundscape-icon" aria-hidden="true">${icon("sound")}</span><span><strong>Soundscape</strong><small>Soft ambient tones, made for focus. No jazz.</small></span><span class="soundscape-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div>
          <label class="volume-field" for="settings-volume"><span>Sound level</span><input id="settings-volume" type="range" min="0" max="60" step="5"><output id="settings-volume-value"></output></label>
          <p class="settings-meta">Audio starts only when you turn it on. Your choices stay in this browser.</p>
        </div>
        <button class="button button-primary settings-reset" id="save-display-settings" type="button">Save display settings</button>
        <p class="settings-meta">Tip: your browser’s reduced-motion preference is respected automatically.</p>
      </div>
    </div>`;
  const controls = ["#settings-theme", "#settings-accent", "#settings-density", "#settings-motion", "#settings-soundscape", "#settings-sfx"].map((selector) => extra.querySelector(selector));
  controls[0].value = readLocal("ruffryan13-theme", "dark");
  controls[1].value = readLocal("ruffryan13-accent", "violet");
  controls[2].value = readLocal("ruffryan13-density", "comfortable");
  controls[3].value = readLocal("ruffryan13-motion", "full");
  controls[4].value = readLocal("ruffryan13-soundscape", "off");
  controls[5].value = readLocal("ruffryan13-sfx", "off");
  controls.forEach((control) => control.addEventListener("change", () => applyDisplaySettings()));
  const volume = extra.querySelector("#settings-volume");
  const volumeValue = extra.querySelector("#settings-volume-value");
  volume.value = readLocal("ruffryan13-audio-volume", "30");
  volumeValue.value = `${volume.value}%`;
  volume.addEventListener("input", () => {
    volumeValue.value = `${volume.value}%`;
    writeLocal("ruffryan13-audio-volume", volume.value);
    if (ambience) {
      const vol = Number(volume.value);
      const safeVol = isNaN(vol) ? 30 : Math.max(0, Math.min(60, vol));
      // Match setAmbience()'s start gain so the slider doesn't jump loudness.
      ambience.gain.gain.setTargetAtTime(Math.max(.0001, .018 * safeVol / 30), audioContext.currentTime, .08);
      if (ambience.waterAudio) ambience.waterAudio.volume = Math.min(1, .45 * safeVol / 30);
    }
  });
  extra.querySelector("#save-display-settings").addEventListener("click", () => applyDisplaySettings({persist: true}));
  applyDisplaySettings();
}

function initializeTheme() {
  const storedTheme = readLocal("ruffryan13-theme");
  const storedAccent = readLocal("ruffryan13-accent");
  const storedDensity = readLocal("ruffryan13-density");
  const storedMotion = readLocal("ruffryan13-motion");
  const storedSoundscape = readLocal("ruffryan13-soundscape");
  document.documentElement.dataset.theme = storedTheme === "light" ? "light" : "dark";
  document.documentElement.dataset.accent = ["violet", "mint", "amber", "rose"].includes(storedAccent) ? storedAccent : "violet";
  document.documentElement.dataset.density = storedDensity === "compact" ? "compact" : "comfortable";
  document.documentElement.dataset.motion = storedMotion === "reduced" ? "reduced" : "full";
  document.documentElement.dataset.soundscape = storedSoundscape === "on" ? "on" : "off";
  setIcon(soundToggle, "sound");
  soundToggle.classList.toggle("is-on", storedSoundscape === "on");
  soundToggle.setAttribute("aria-label", storedSoundscape === "on" ? "Turn off ambient sound" : "Turn on ambient sound");
  applyDisplaySettings();
}

document.addEventListener("click", (event) => {
  // Browsers block autoplay; resume a previously chosen soundscape only after
  // the visitor's first intentional click in this page. If audio still can't
  // start, fall back to "off" so the toggle never claims music is playing.
  if (!ambience && readLocal("ruffryan13-soundscape", "off") === "on" && !setAmbience(true)) {
    document.documentElement.dataset.soundscape = "off";
    setAmbience(false); // reset the top-bar toggle icon/label to match
    writeLocal("ruffryan13-soundscape", "off");
    showToast("Ambient sound isn't available in this browser.");
  }
  const card = event.target.closest("[data-app]");
  if (card) openApp(card.dataset.app);

  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) { playSfx("soft"); setFilter(filterButton.dataset.filter); }

  const openButton = event.target.closest("[data-open]");
  if (openButton) openApp(openButton.dataset.open);
});

searchInput.addEventListener("input", renderApps);
themeToggle.addEventListener("click", toggleTheme);
soundToggle.addEventListener("click", () => {
  const enabled = document.documentElement.dataset.soundscape !== "on";
  if (!setAmbience(enabled)) {
    showToast("Ambient sound isn't available in this browser.");
    return;
  }
  writeLocal("ruffryan13-soundscape", enabled ? "on" : "off");
  document.documentElement.dataset.soundscape = enabled ? "on" : "off";
  if (!enabled) showToast("Music muted.");
});
let dialogWasOpen = false;
// <dialog> fires no "open" event; openApp() sets dialogWasOpen before
// showModal(), so only the close listener is needed here.
dialog.addEventListener("close", () => {
  if (dialogWasOpen) { playSfx("close"); dialogWasOpen = false; }
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#notification-toggle").addEventListener("click", () => {
  const popover = document.querySelector("#notification-popover");
  popover.hidden = !popover.hidden;
});
document.querySelector("#close-notifications").addEventListener("click", () => {
  document.querySelector("#notification-popover").hidden = true;
});
document.addEventListener("click", (event) => {
  const popover = document.querySelector("#notification-popover");
  const toggle = document.querySelector("#notification-toggle");
  if (!popover.hidden && !popover.contains(event.target) && !toggle.contains(event.target)) {
    popover.hidden = true;
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") document.querySelector("#notification-popover").hidden = true;
});

initializeTheme();
renderApps();
