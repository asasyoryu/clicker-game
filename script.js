const STORAGE_KEY = "clickerGameSave";

const defaultState = {
  count: 0,
  clickPower: 1,
  powerCost: 10,
};

let state = loadState();

const countEl = document.getElementById("count");
const clickPowerEl = document.getElementById("clickPower");
const powerCostEl = document.getElementById("powerCost");
const clickButton = document.getElementById("clickButton");
const resetButton = document.getElementById("resetButton");
const buyPowerButton = document.getElementById("buyPowerButton");
const toastEl = document.getElementById("toast");

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch (e) {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  countEl.textContent = state.count;
  clickPowerEl.textContent = state.clickPower;
  powerCostEl.textContent = state.powerCost;
  buyPowerButton.disabled = state.count < state.powerCost;
}

function bumpCount() {
  countEl.classList.remove("bump");
  // force reflow so the animation can restart
  void countEl.offsetWidth;
  countEl.classList.add("bump");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 1500);
}

clickButton.addEventListener("click", () => {
  state.count += state.clickPower;
  bumpCount();
  render();
  saveState();
});

buyPowerButton.addEventListener("click", () => {
  if (state.count < state.powerCost) return;
  state.count -= state.powerCost;
  state.clickPower += 1;
  state.powerCost = Math.round(state.powerCost * 1.6);
  render();
  saveState();
  showToast("クリック強化を購入しました！");
});

resetButton.addEventListener("click", () => {
  if (!confirm("本当にリセットしますか？進行状況がすべて消えます。")) return;
  state = { ...defaultState };
  render();
  saveState();
  showToast("リセットしました");
});

render();
