<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximumscale=1.0, user-scalable=no" />
OC/lilliliMdbtttt>
<<>nrraeoo eeaeevy lt<>
esy{
t roo:f#1110b7g: ;
--#2116ldnaaep: ;
--#222863l4naep: ;
---f#2344db5rreo: ;
--ff#17tteeex: ;
--#0893bdtmea: u;
--f#67tnaccecc: ;
--f#d775nraecg: ;
--}
* { }
iihillhihikbbdbbtttttrnrnnrrroaasseocoeoeaoppgggzxwx: : ; ; ------{
dboy 0imrnag: ;
fffiillitttnmrnmmssoaeeasessessapp: u;
yyy-----, , ()kbbdrrncaoagg: vu;
--()lttrrcooae: vx;
--100hhihdtegv: ;
filldaesp: x;
yflliidtrnmnceocoe: xu;
-flhiddrneoeow: v;
}
* *//
PBdtrra asas ae {
btr oap.display: flex;
align-items: center;
gap: 6px;
padding: 8px 10px;
background: var(--panel);
border-bottom: 1px solid var(--border);
overflow-x: auto;
white-space: nowrap;
}
.folder-btn {
padding: 7px 12px;
border-radius: 10px;
border: 1px solid var(--border);
background: var(--panel-2);
color: var(--muted);
font-size: 13px;
flex-shrink: 0;}
f.older-btn.active {
background: var(--accent);
color: #f;
border-color: var(--accent);
font-weight: 600;
}
/* Área livre com janelas sobrepostas */
#stage {
position: relative;
flex: 1;
overflow: hidden;
background-image: radial-gradient(#252938 1px, transparent 1px);
background-size: 18px 18px;
touch-action: none;
}
/* Janela Flutuante */
.win {
position: absolute;
width: 88vw;
max-width: 340px;
min-height: 140px;
max-height: 70dvh;
background: var(--panel);
border: 1px solid var(--border);
border-radius: 14px;
box-shadow: 0 12px 30px rgba(0,0,0,.5);
display: flex;
flex-direction: column;
overflow: hidden;
}
.win.minimized { height: 42px !important; min-height: 42px !important; }
.win.minimized .win-body { display: none; }
.win-bar {
display: flex;
align-items: center;
gap: 8px;
padding: 9px 12px;
background: var(--panel-2);
border-bottom: 1px solid var(--border);
font-size: 13px;
font-weight: 600;
user-select: none;
touch-action: none;
}
.win-title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.win-action {
background: transparent;border: none;
color: var(--muted);
font-size: 15px;
padding: 2px 6px;
}
.win-body {
padding: 10px;
overflow: auto;
display: flex;
flex-direction: column;
gap: 8px;
flex: 1;
}
/* Inputs e Botões */
input, textarea, select {
width: 100%;
padding: 8px 10px;
border-radius: 8px;
border: 1px solid var(--border);
background: var(--bg);
color: var(--text);
font-size: 14px;
}
button.primary {
background: var(--accent);
color: #f;
border: none;
padding: 9px 12px;
border-radius: 8px;
font-weight: 600;
font-size: 13px;
}
/* Calculadora */
.calc-grid {
display: grid;
grid-template-columns: repeat(4, 1fr);
gap: 6px;
}
.calc-grid button {
padding: 12px 0;
border-radius: 8px;
border: 1px solid var(--border);
background: var(--panel-2);
color: var(--text);
font-size: 16px;
}
.calc-grid button.op { background: #313552; }
.calc-grid button.eq { background: var(--accent); border-color: var(--accent); }/* Dock Inferior Mobile */
.dock {
display: grid;
grid-template-columns: repeat(6, 1fr);
gap: 4px;
padding: 8px 6px calc(8px + env(safe-area-inset-bottom));
background: var(--panel);
border-top: 1px solid var(--border);
}
.dock button {
background: var(--panel-2);
border: 1px solid var(--border);
color: var(--text);
border-radius: 10px;
padding: 8px 2px;
font-size: 11px;
display: flex;
flex-direction: column;
align-items: center;
gap: 2px;
g.preview { max-width: 100%; border-radius: 8px; display: block; }
iframe.pdf { width: 100%; height: 320px; border: 0; border-radius: 8px; background: #f; }
pre.api-out {
margin: 0;
padding: 8px;
border-radius: 8px;
background: #090b10;
color: #a6f3a6;
font-size: 11px;
max-height: 180px;
overflow: auto;
white-space: pre-wrap;
word-break: break-word;
}
</style>
</head>
}
im<body>
<header class="topbar" id="foldersBar"></header>
<main id="stage"></main>
<nav class="dock">
<button onclick="addNote()"><span>📝</span>Nota</button>
<button onclick="addPDF()"><span>📄</span>PDF</button>
<button onclick="addPhoto()"><span>🖼</span>Foto</button>
<button onclick="addCalc()"><span>🧮</span>Calc</button>
<button onclick="addAPI()"><span>🔌</span>API</button><button onclick="addFolder()"><span>📁</span>+Pasta</button>
</nav>
<!-- Inputs ocultos para carregar ficheiros no mobile -->
<input type="file" id="pdfInput" accept="application/pdf" hidden />
<input type="file" id="photoInput" accept="image/*" hidden />
<script>
const KEY = "caderno_mobile_overlay_v1";
let topZ = 10;
const blobCache = {}; // Guarda URLs temporários de PDFs/fotos na sessão
let state = JSON.parse(localStorage.getItem(KEY) || "null") || {
activeFolder: 0,
folders: [
{ name: "Geral", windows: [] }
]
};
const foldersBar = document.getElementById("foldersBar");
const stage = document.getElementById("stage");
function save() {
// Remove referências temporárias se quiseres persistir só metadados
localStorage.setItem(KEY, JSON.stringify(state));
}
function currentFolder() {
return state.folders[state.activeFolder];
}
function renderFolders() {
foldersBar.innerHTML = "";
state.folders.forEach((f, idx) => {
const btn = document.createElement("button");
btn.className = "folder-btn" + (idx === state.activeFolder ? " active" : "");
btn.textContent = "📁 " + f.name;
btn.onclick = () => { state.activeFolder = idx; save(); render(); };
foldersBar.appendChild(btn);
});
}
function bringToFront(win, el) {
topZ += 1;
win.z = topZ;
el.style.zIndex = topZ;
save();
}function makeDraggable(bar, win, el) {
let active = false, startX = 0, startY = 0, origX = 0, origY = 0;
const onStart = (e) => {
if (e.target.closest("button")) return;
active = true;
bringToFront(win, el);
const p = e.touches ? e.touches[0] : e;
startX = p.clientX;
startY = p.clientY;
origX = win.x;
origY = win.y;
};
const onMove = (e) => {
if (!active) return;
const p = e.touches ? e.touches[0] : e;
win.x = Math.max(0, origX + (p.clientX - startX));
win.y = Math.max(0, origY + (p.clientY - startY));
el.style.left = win.x + "px";
el.style.top = win.y + "px";
};
const onEnd = () => {
if (active) { active = false; save(); }
};
bar.addEventListener("pointerdown", onStart);
window.addEventListener("pointermove", onMove);
window.addEventListener("pointerup", onEnd);
}
function createWindow(win) {
const el = document.createElement("section");
el.className = "win" + (win.min ? " minimized" : "");
el.style.left = win.x + "px";
el.style.top = win.y + "px";
el.style.zIndex = win.z || 1;
el.addEventListener("pointerdown", () => bringToFront(win, el));
const bar = document.createElement("div");
bar.className = "win-bar";
bar.innerHTML = `
<span class="win-title">${win.title}</span>
<button class="win-action" title="Minimizar">—</button>
<button class="win-action" title="Fechar">✕</button>
`;
const [minBtn, closeBtn] = bar.querySelectorAll("button");
minBtn.onclick = () => { win.min = !win.min; el.classList.toggle("minimized"); save(); };closeBtn.onclick = () => {
currentFolder().windows = currentFolder().windows.filter(w => w.id !== win.id);
save(); render();
};
makeDraggable(bar, win, el);
const body = document.createElement("div");
body.className = "win-body";
if (win.type === "note") {
const ta = document.createElement("textarea");
ta.rows = 6;
ta.placeholder = "Escreva aqui...";
ta.value = win.data || "";
ta.oninput = () => { win.data = ta.value; save(); };
body.appendChild(ta);
}
if (win.type === "photo") {
const src = blobCache[win.id] || win.data;
if (src) {
const img = document.createElement("img");
img.className = "preview";
img.src = src;
body.appendChild(img);
} else {
body.innerHTML = `<div style="color:var(--muted);font-size:13px;">Recarregue a foto
(sessão anterior).</div>`;
}
}
if (win.type === "pdf") {
const src = blobCache[win.id];
if (src) {
const iframe = document.createElement("iframe");
iframe.className = "pdf";
iframe.src = src;
body.appendChild(iframe);
const link = document.createElement("a");
link.href = src; link.target = "_blank"; link.textContent = "Abrir PDF em ecrã inteiro";
link.style.cssText = "color:var(--accent);font-size:12px;";
body.appendChild(link);
} else {
body.innerHTML = `<div style="color:var(--muted);font-size:13px;">Ficheiro: $
{win.title}. Carregue novamente para visualizar.</div>`;
}
}if (win.type === "calc") {
let expr = win.data || "";
const disp = document.createElement("input");
disp.readOnly = true; disp.value = expr || "0";
disp.style.textAlign = "right"; disp.style.fontSize = "20px";
const grid = document.createElement("div");
grid.className = "calc-grid";
const keys = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","C","+","(",")","⌫","="];
keys.forEach(k => {
const b = document.createElement("button");
b.textContent = k;
if (["/","*","-","+"].includes(k)) b.className = "op";
if (k === "=") b.className = "eq";
b.onclick = () => {
if (k === "C") expr = "";
else if (k === "⌫") expr = expr.slice(0, -1);
else if (k === "=") {
try { expr = String(Function('"use strict";return (' + expr + ')')()); }
catch { expr = "Erro"; }
} else {
if (expr === "Erro") expr = "";
expr += k;
isp.value = expr || "0";
win.data = expr;
save();
};
grid.appendChild(b);
}
d});
body.append(disp, grid);
}
if (win.type === "api") {
win.data = win.data || { url: "", method: "GET", body: "" };
const urlInput = document.createElement("input");
urlInput.placeholder = "https:/sua-api.com/endpoint";
urlInput.value = win.data.url;
const methodSel = document.createElement("select");
["GET", "POST", "PUT", "DELETE"].forEach(m => {
const o = document.createElement("option");
o.value = m; o.textContent = m;
if (win.data.method === m) o.selected = true;
methodSel.appendChild(o);
});
const payload = document.createElement("textarea");
payload.rows = 3;
payload.placeholder = 'Body JSON (ex: {"nome":"Teste"})';
payload.value = win.data.body;const sendBtn = document.createElement("button");
sendBtn.className = "primary"; sendBtn.textContent = "Chamar API";
const out = document.createElement("pre");
out.className = "api-out"; out.textContent = "Aguardando pedido...";
const sync = () => {
win.data.url = urlInput.value.trim();
win.data.method = methodSel.value;
win.data.body = payload.value;
save();
};
urlInput.oninput = sync; methodSel.onchange = sync; payload.oninput = sync;
sendBtn.onclick = async () => {
sync();
if (!win.data.url) return out.textContent = "Informe uma URL.";
out.textContent = "A carregar...";
try {
const opts = { method: win.data.method, headers: { "Content-Type": "application/
json" } };
if (win.data.method !== "GET" && win.data.body.trim()) opts.body = win.data.body;
const res = await fetch(win.data.url, opts);
const text = await res.text();
try { out.textContent = JSON.stringify(JSON.parse(text), null, 2); }
catch { out.textContent = text; }
} catch (err) {
out.textContent = "Erro de rede / CORS: " + err.message;
}
};
body.append(urlInput, methodSel, payload, sendBtn, out);
}
el.append(bar, body);
return el;
}
function render() {
renderFolders();
stage.innerHTML = "";
currentFolder().windows.forEach(w => {
topZ = Math.max(topZ, w.z || 1);
stage.appendChild(createWindow(w));
});
}
function addWin(type, title, data, idOverride) {
topZ += 1;
const ofset = (currentFolder().windows.length % 4) * 18;currentFolder().windows.push({
id: idOverride || ("w_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6)),
type, title, x: 16 + ofset, y: 16 + ofset, z: topZ, min: false, data
});
save(); render();
}
function addNote() { addWin("note", "Nota", ""); }
function addCalc() { addWin("calc", "Calculadora", ""); }
function addAPI() { addWin("api", "
