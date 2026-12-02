/*
  Mini Cheat Panel for the supplied game
  Add this script AFTER the game's main JavaScript has loaded.
  It uses the game's existing window.exposeCheats() function.
*/
(() => {
  'use strict';
  if (window.__miniCheatPanelLoaded) return;
  window.__miniCheatPanelLoaded = true;

  const style = document.createElement('style');
  style.textContent = `
    #mini-cheat-toggle{position:fixed;right:18px;bottom:18px;z-index:2147483000;background:#6d4aff;color:#fff;border:0;border-radius:12px;padding:11px 15px;font:700 13px Arial;cursor:pointer;box-shadow:0 5px 22px #0006}
    #mini-cheat-panel{position:fixed;right:18px;bottom:68px;width:300px;max-height:72vh;overflow:auto;z-index:2147483000;background:#171923;color:#f5f5f7;border:1px solid #555b72;border-radius:13px;box-shadow:0 12px 35px #0009;font:13px Arial,sans-serif;display:none}
    #mini-cheat-panel *{box-sizing:border-box}#mini-cheat-head{padding:12px 14px;background:#24283a;border-radius:12px 12px 0 0;display:flex;justify-content:space-between;align-items:center;cursor:move;font-weight:700}
    #mini-cheat-panel .mc-body{padding:12px}#mini-cheat-panel .mc-section{font-weight:700;color:#b9aaff;margin:8px 0}
    #mini-cheat-panel input{width:100%;background:#0f1119;color:#fff;border:1px solid #555b72;border-radius:7px;padding:8px;margin:4px 0 8px}
    #mini-cheat-panel button{background:#5140bd;color:white;border:0;border-radius:7px;padding:8px 9px;cursor:pointer;font-weight:600}
    #mini-cheat-panel button:hover,#mini-cheat-toggle:hover{filter:brightness(1.15)}
    #mini-cheat-panel .mc-row{display:flex;gap:7px;margin:5px 0}.mc-row button{flex:1}
    #mini-cheat-panel .mc-muted{color:#aeb2c2;font-size:11px;line-height:1.4}
    #mini-cheat-panel .mc-stat{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #ffffff12}
    #mini-cheat-panel #mc-close{background:#44495a;padding:4px 8px}
  `;
  document.head.appendChild(style);

  const toggle = document.createElement('button');
  toggle.id = 'mini-cheat-toggle';
  toggle.textContent = 'CHEATS';
  const panel = document.createElement('section');
  panel.id = 'mini-cheat-panel';
  panel.innerHTML = `
    <div id="mini-cheat-head"><span>Mini Cheat Panel</span><button id="mc-close">✕</button></div>
    <div class="mc-body">
      <div class="mc-muted" id="mc-status">Connecting to game…</div>
      <div class="mc-section">Honey</div>
      <label for="mc-honey">Set honey amount</label><input id="mc-honey" type="number" min="0" step="1" value="1000000">
      <div class="mc-row"><button id="mc-set-honey">Set honey</button><button id="mc-add-honey">Add honey</button></div>
      <div class="mc-section">Pollen & capacity</div>
      <label for="mc-pollen">Set pollen amount</label><input id="mc-pollen" type="number" min="0" step="1" value="100000">
      <div class="mc-row"><button id="mc-set-pollen">Set pollen</button><button id="mc-fill-pollen">Fill capacity</button></div>
      <label for="mc-capacity">Set capacity</label><input id="mc-capacity" type="number" min="1" step="1" value="1000000">
      <div class="mc-row"><button id="mc-set-capacity">Set capacity</button><button id="mc-double-capacity">Double capacity</button></div>
      <div class="mc-section">Quick actions</div>
      <div class="mc-row"><button id="mc-convert">Convert pollen to honey</button></div>
      <div class="mc-row"><button id="mc-refresh">Refresh stats</button></div>
      <div class="mc-section">Live game stats</div>
      <div id="mc-stats"><div class="mc-muted">Waiting for game…</div></div>
      <p class="mc-muted">This panel changes local game values. Some changes may reset when the game reloads or saves.</p>
    </div>`;
  document.body.append(toggle, panel);

  const $ = id => panel.querySelector('#' + id);
  let game = null;
  function connect() {
    try {
      if (typeof window.exposeCheats === 'function') window.exposeCheats();
      if (window.player) game = { player: window.player, items: window.items, effects: window.effects, flowers: window.flowers, NPCs: window.NPCs, objects: window.objects };
    } catch (e) { /* The game may still be starting. */ }
    return !!(game && game.player);
  }
  function numberFrom(id) {
    const n = Number($(id).value);
    return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  }
  function withPlayer(action) {
    if (!connect()) { $('mc-status').textContent = 'Game not ready. Wait for it to finish loading.'; return; }
    try { action(game.player); $('mc-status').textContent = 'Cheat applied.'; updateStats(); }
    catch (e) { $('mc-status').textContent = 'Could not apply that change: ' + e.message; }
  }
  function updateStats() {
    if (!connect()) return;
    const p = game.player;
    const rows = [
      ['Honey', p.honey], ['Pollen', p.pollen], ['Capacity', p.capacity],
      ['NPCs', Array.isArray(game.NPCs) ? game.NPCs.length : '—'],
      ['Game objects', game.objects ? Object.keys(game.objects).length + ' groups' : '—']
    ];
    $('mc-stats').innerHTML = rows.map(([k,v]) => `<div class="mc-stat"><span>${k}</span><b>${typeof v === 'number' ? Math.floor(v).toLocaleString() : String(v ?? '—')}</b></div>`).join('');
    $('mc-status').textContent = 'Connected to game.';
  }

  toggle.addEventListener('click', () => { panel.style.display = panel.style.display === 'block' ? 'none' : 'block'; updateStats(); });
  $('mc-close').addEventListener('click', () => { panel.style.display = 'none'; });
  $('mc-set-honey').addEventListener('click', () => withPlayer(p => { p.honey = numberFrom('mc-honey'); }));
  $('mc-add-honey').addEventListener('click', () => withPlayer(p => { p.honey = (Number(p.honey) || 0) + numberFrom('mc-honey'); }));
  $('mc-set-pollen').addEventListener('click', () => withPlayer(p => { p.pollen = numberFrom('mc-pollen'); }));
  $('mc-fill-pollen').addEventListener('click', () => withPlayer(p => { if (typeof p.capacity !== 'number') throw new Error('Capacity value not found'); p.pollen = p.capacity; }));
  $('mc-set-capacity').addEventListener('click', () => withPlayer(p => { p.capacity = Math.max(1, numberFrom('mc-capacity')); if (p.pollen > p.capacity) p.pollen = p.capacity; }));
  $('mc-double-capacity').addEventListener('click', () => withPlayer(p => { if (typeof p.capacity !== 'number') throw new Error('Capacity value not found'); p.capacity *= 2; $('mc-capacity').value = Math.floor(p.capacity); }));
  $('mc-convert').addEventListener('click', () => withPlayer(p => { const amount = Math.max(0, Number(p.pollen) || 0); const rate = Number(p.honeyPerPollen) || 1; p.honey = (Number(p.honey) || 0) + Math.floor(amount * rate); p.pollen = 0; }));
  $('mc-refresh').addEventListener('click', updateStats);

  // Make the panel draggable by its title bar.
  const head = $('mini-cheat-head');
  let dragging = false, startX = 0, startY = 0, startRight = 0, startBottom = 0;
  head.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    dragging = true; head.setPointerCapture(e.pointerId);
    const r = panel.getBoundingClientRect(); startX = e.clientX; startY = e.clientY;
    startRight = window.innerWidth - r.right; startBottom = window.innerHeight - r.bottom;
  });
  head.addEventListener('pointermove', e => {
    if (!dragging) return;
    panel.style.right = Math.max(0, startRight - (e.clientX - startX)) + 'px';
    panel.style.bottom = Math.max(0, startBottom - (e.clientY - startY)) + 'px';
  });
  head.addEventListener('pointerup', () => { dragging = false; });
  head.addEventListener('pointercancel', () => { dragging = false; });

  // The main game may finish loading just after this file runs.
  let attempts = 0;
  const waitForGame = setInterval(() => {
    attempts++;
    if (connect()) { clearInterval(waitForGame); updateStats(); }
    else if (attempts >= 40) { clearInterval(waitForGame); $('mc-status').textContent = 'Could not find the game yet. Check that this script is placed after the game script.'; }
  }, 500);
})();
