/*
  Expanded local-game cheat panel.
  Load AFTER the game's main JavaScript file.
  The main game's exposeCheats() must expose mobs, shops and gear.
*/
(() => {
  'use strict';
  if (window.__expandedCheatPanelLoaded) return;
  window.__expandedCheatPanelLoaded = true;

  const css = document.createElement('style');
  css.textContent = `
    #mini-cheat-toggle{position:fixed;top:14px;right:14px;z-index:2147483000;background:#6d4aff;color:#fff;border:0;border-radius:10px;padding:10px 14px;font:700 13px Arial;cursor:pointer;box-shadow:0 5px 22px #0006}
    #mini-cheat-panel{position:fixed;top:58px;right:14px;width:min(355px,calc(100vw - 28px));max-height:78vh;overflow:auto;z-index:2147483000;background:#171923;color:#f5f5f7;border:1px solid #555b72;border-radius:13px;box-shadow:0 12px 35px #0009;font:13px Arial,sans-serif;display:none}
    #mini-cheat-panel *{box-sizing:border-box}#mini-cheat-head{padding:12px 14px;background:#24283a;border-radius:12px 12px 0 0;display:flex;justify-content:space-between;align-items:center;cursor:move;font-weight:700;position:sticky;top:0}
    #mini-cheat-panel .mc-body{padding:12px}#mini-cheat-panel .mc-section{font-weight:700;color:#b9aaff;margin:12px 0 7px}
    #mini-cheat-panel input,#mini-cheat-panel select{width:100%;background:#0f1119;color:#fff;border:1px solid #555b72;border-radius:7px;padding:8px;margin:4px 0 8px}
    #mini-cheat-panel button{background:#5140bd;color:white;border:0;border-radius:7px;padding:8px 9px;cursor:pointer;font-weight:600}
    #mini-cheat-panel button:hover,#mini-cheat-toggle:hover{filter:brightness(1.15)}
    #mini-cheat-panel .mc-row{display:flex;gap:7px;margin:5px 0}.mc-row button{flex:1}
    #mini-cheat-panel .mc-muted{color:#aeb2c2;font-size:11px;line-height:1.4}
    #mini-cheat-panel .mc-stat{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #ffffff12;gap:8px}
    #mini-cheat-panel #mc-close{background:#44495a;padding:4px 8px}
  `;
  document.head.appendChild(css);
  const toggle=document.createElement('button');toggle.id='mini-cheat-toggle';toggle.textContent='CHEATS';
  const panel=document.createElement('section');panel.id='mini-cheat-panel';
  panel.innerHTML=`
    <div id="mini-cheat-head"><span>Expanded Cheat Panel</span><button id="mc-close">✕</button></div>
    <div class="mc-body">
      <div class="mc-muted" id="mc-status">Connecting to game…</div>
      <div class="mc-section">Honey, pollen & capacity</div>
      <label>Amount<input id="mc-number" type="number" min="0" step="1" value="1000000"></label>
      <div class="mc-row"><button id="mc-honey-set">Set honey</button><button id="mc-honey-add">Add honey</button></div>
      <div class="mc-row"><button id="mc-pollen-set">Set pollen</button><button id="mc-pollen-fill">Fill capacity</button></div>
      <div class="mc-row"><button id="mc-capacity-set">Set capacity</button><button id="mc-capacity-double">Double capacity</button></div>
      <div class="mc-section">Add or set any inventory item</div>
      <label>Item<select id="mc-item"></select></label>
      <label>Quantity<input id="mc-item-amount" type="number" min="0" step="1" value="100"></label>
      <div class="mc-row"><button id="mc-item-add">Add quantity</button><button id="mc-item-set">Set quantity</button></div>
      <div class="mc-section">Boss / enemy controls</div>
      <label>Living or defeated enemy<select id="mc-mob"></select></label>
      <label>Health amount<input id="mc-health" type="number" min="0" step="1" value="1000"></label>
      <div class="mc-row"><button id="mc-health-set">Set current health</button><button id="mc-health-max">Set max + current</button></div>
      <label>Respawn timer (seconds)<input id="mc-respawn" type="number" min="0" step="1" value="0"></label>
      <div class="mc-row"><button id="mc-respawn-set">Set respawn timer</button><button id="mc-respawn-now">Respawn now</button></div>
      <div class="mc-section">Shop price editor</div>
      <label>Shop item<select id="mc-shop-item"></select></label>
      <label>Cost entry<select id="mc-cost-index"></select></label>
      <label>New cost amount<input id="mc-price" type="number" min="0" step="1" value="0"></label>
      <div class="mc-row"><button id="mc-price-set">Change selected price</button><button id="mc-price-free">Make selected cost free</button></div>
      <p class="mc-muted">Only fixed numeric shop costs can be edited here. Costs calculated by a function are left unchanged.</p>
      <div class="mc-section">Quick actions</div>
      <div class="mc-row"><button id="mc-convert">Convert pollen to honey</button><button id="mc-refresh">Refresh</button></div>
      <div class="mc-section">Live stats</div><div id="mc-stats"><div class="mc-muted">Waiting for game…</div></div>
    </div>`;
  document.body.append(toggle,panel);
  const $=id=>panel.querySelector('#'+id);
  let game=null;
  function connect(){try{if(typeof window.exposeCheats==='function')window.exposeCheats();if(window.player)game={player:window.player,items:window.items||{},objects:window.objects||{},mobs:window.mobs||window.objects?.mobs||[],shops:window.shops||{},gear:window.gear||{}};}catch(e){}return !!game?.player;}
  const num=id=>{const n=Number($(id).value);return Number.isFinite(n)?Math.max(0,Math.floor(n)):0;};
  function status(s){$('mc-status').textContent=s;}
  function act(fn){if(!connect()){status('Game not ready. Check that the updated main game script loads first.');return;}try{fn(game);status('Cheat applied.');refresh();}catch(e){status('Could not apply: '+e.message);}}
  function fillSelect(el,entries,placeholder){const old=el.value;el.innerHTML='';if(!entries.length){const o=document.createElement('option');o.value='';o.textContent=placeholder;el.append(o);return;}for(const [v,t] of entries){const o=document.createElement('option');o.value=v;o.textContent=t;el.append(o);}if(entries.some(x=>x[0]===old))el.value=old;}
  function mobLabel(m,i){return `${m.type||m.id||m.constructor?.name||'Enemy'} #${i+1}${Number.isFinite(m.health)?` (HP ${Math.floor(m.health)})`:''}`;}
  function refreshLists(){if(!connect())return;
    fillSelect($('mc-item'),Object.keys(game.items).sort().map(k=>[k,`${k} (${Math.floor(Number(game.items[k]?.amount)||0)})`]),'No inventory items found');
    fillSelect($('mc-mob'),game.mobs.map((m,i)=>[String(i),mobLabel(m,i)]),'No active enemy objects found');
    const shopEntries=[];for(const [shopKey,shop] of Object.entries(game.shops)){for(let i=0;i<(shop.items||[]).length;i++){const it=shop.items[i];shopEntries.push([`${shopKey}|${i}`,`${shopKey} — ${it.name||it.slot||'item'}`]);}}
    fillSelect($('mc-shop-item'),shopEntries,'No shop items found');updateCosts();
  }
  function selectedShopItem(){const [sk,ix]=($('mc-shop-item').value||'|').split('|');return game?.shops?.[sk]?.items?.[Number(ix)];}
  function getCostArray(it){if(!it)return null;if(it.slot==='item'||it.slot==='beequip')return it.cost;if(game.gear?.[it.slot]?.[it.name])return game.gear[it.slot][it.name].cost;return null;}
  function updateCosts(){if(!connect())return;const arr=getCostArray(selectedShopItem());const entries=Array.isArray(arr)?arr.map((c,i)=>[String(i),`${i+1}: ${typeof c==='function'?'calculated cost':String(c)}`]):[];fillSelect($('mc-cost-index'),entries,'No editable costs');const c=arr?.[Number($('mc-cost-index').value)];const match=typeof c==='string'?c.match(/^\s*([\d.]+)/):null;if(match)$('mc-price').value=match[1];}
  function refresh(){if(!connect())return;const p=game.player;const stats=[['Honey',p.honey],['Pollen',p.pollen],['Capacity',p.capacity],['Items tracked',Object.keys(game.items).length],['Enemies / bosses active',game.mobs.length],['Shops',Object.keys(game.shops).length]];$('mc-stats').innerHTML=stats.map(([k,v])=>`<div class="mc-stat"><span>${k}</span><b>${typeof v==='number'?Math.floor(v).toLocaleString():String(v??'—')}</b></div>`).join('');}
  toggle.addEventListener('click',()=>{panel.style.display=panel.style.display==='block'?'none':'block';refreshLists();refresh();});$('mc-close').addEventListener('click',()=>panel.style.display='none');
  $('mc-honey-set').onclick=()=>act(g=>g.player.honey=num('mc-number'));$('mc-honey-add').onclick=()=>act(g=>g.player.honey=(Number(g.player.honey)||0)+num('mc-number'));
  $('mc-pollen-set').onclick=()=>act(g=>g.player.pollen=num('mc-number'));$('mc-pollen-fill').onclick=()=>act(g=>{if(typeof g.player.capacity!=='number')throw Error('Capacity unavailable');g.player.pollen=g.player.capacity;});
  $('mc-capacity-set').onclick=()=>act(g=>{g.player.capacity=Math.max(1,num('mc-number'));if(g.player.pollen>g.player.capacity)g.player.pollen=g.player.capacity;});$('mc-capacity-double').onclick=()=>act(g=>{g.player.capacity*=2;});
  $('mc-item-add').onclick=()=>act(g=>{const it=g.items[$('mc-item').value];if(!it||typeof it.amount!=='number')throw Error('Selected item has no amount field');it.amount+=num('mc-item-amount');});
  $('mc-item-set').onclick=()=>act(g=>{const it=g.items[$('mc-item').value];if(!it||typeof it.amount!=='number')throw Error('Selected item has no amount field');it.amount=num('mc-item-amount');});
  function selectedMob(){const m=game?.mobs?.[Number($('mc-mob').value)];if(!m)throw Error('Select an enemy that currently exists in the game');return m;}
  $('mc-health-set').onclick=()=>act(()=>{const m=selectedMob();if(typeof m.health!=='number')throw Error('This enemy has no editable health');m.health=num('mc-health');});
  $('mc-health-max').onclick=()=>act(()=>{const m=selectedMob();if(typeof m.health!=='number')throw Error('This enemy has no editable health');m.maxHealth=num('mc-health');m.health=m.maxHealth;});
  $('mc-respawn-set').onclick=()=>act(()=>{const m=selectedMob();if(!('respawnTimer'in m))throw Error('This enemy does not use a respawn timer');m.respawnTimer=num('mc-respawn');if(m.state==='dead'&&m.respawnTimer===0&&typeof m.health==='number'){m.health=m.maxHealth;m.state='hide';}});
  $('mc-respawn-now').onclick=()=>act(()=>{const m=selectedMob();if('respawnTimer'in m){m.respawnTimer=0;if(typeof m.maxHealth==='number')m.health=m.maxHealth;if(m.state==='dead')m.state='hide';}else if(typeof m.health==='number'&&typeof m.maxHealth==='number'){m.health=m.maxHealth;}else throw Error('This enemy has no respawn controls');});
  $('mc-shop-item').addEventListener('change',updateCosts);$('mc-cost-index').addEventListener('change',updateCosts);
  function setPrice(value){const it=selectedShopItem(),arr=getCostArray(it),idx=Number($('mc-cost-index').value);if(!Array.isArray(arr)||!arr.length)throw Error('No editable cost found');if(typeof arr[idx]!=='string')throw Error('This cost is calculated dynamically and cannot be edited safely');const old=arr[idx];const match=old.match(/^\s*[\d.]+(\s+.*)$/);if(!match)throw Error('Could not read this cost format');arr[idx]=String(value)+match[1];}
  $('mc-price-set').onclick=()=>act(()=>setPrice(num('mc-price')));$('mc-price-free').onclick=()=>act(()=>setPrice(0));
  $('mc-convert').onclick=()=>act(g=>{const amount=Math.max(0,Number(g.player.pollen)||0),rate=Number(g.player.honeyPerPollen)||1;g.player.honey=(Number(g.player.honey)||0)+Math.floor(amount*rate);g.player.pollen=0;});$('mc-refresh').onclick=()=>{refreshLists();refresh();};
  const head=$('mini-cheat-head');let dragging=false,sx=0,sy=0,sr=0,st=0;head.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;dragging=true;head.setPointerCapture(e.pointerId);const r=panel.getBoundingClientRect();sx=e.clientX;sy=e.clientY;sr=innerWidth-r.right;st=r.top;});head.addEventListener('pointermove',e=>{if(!dragging)return;panel.style.right=Math.max(0,sr-(e.clientX-sx))+'px';panel.style.top=Math.max(0,st+(e.clientY-sy))+'px';});head.addEventListener('pointerup',()=>dragging=false);head.addEventListener('pointercancel',()=>dragging=false);
  let tries=0;const timer=setInterval(()=>{tries++;if(connect()){clearInterval(timer);refreshLists();refresh();status('Connected.');}else if(tries>=40){clearInterval(timer);status('Could not connect. Use the updated main game file linked with this panel.');}},500);
})();
