/*
  Fixed local-game cheat panel.
  Load this AFTER game-with-quest-requirement-cheats.js.
*/
(() => {
  'use strict';
  if (window.__fixedCheatPanelLoaded) return;
  window.__fixedCheatPanelLoaded = true;

  const css = document.createElement('style');
  css.textContent = `
    #mini-cheat-toggle{position:fixed;top:14px;right:14px;z-index:2147483000;background:#6d4aff;color:#fff;border:0;border-radius:10px;padding:10px 14px;font:700 13px Arial;cursor:pointer;box-shadow:0 5px 22px #0006}
    #mini-cheat-panel{position:fixed;top:58px;right:14px;width:min(370px,calc(100vw - 28px));max-height:82vh;overflow:auto;z-index:2147483000;background:#171923;color:#f5f5f7;border:1px solid #555b72;border-radius:13px;box-shadow:0 12px 35px #0009;font:13px Arial,sans-serif;display:none}
    #mini-cheat-panel *{box-sizing:border-box}#mini-cheat-head{padding:12px 14px;background:#24283a;border-radius:12px 12px 0 0;display:flex;justify-content:space-between;align-items:center;cursor:move;font-weight:700;position:sticky;top:0}
    #mini-cheat-panel .mc-body{padding:12px}#mini-cheat-panel .mc-section{font-weight:700;color:#b9aaff;margin:13px 0 7px}
    #mini-cheat-panel input,#mini-cheat-panel select{width:100%;background:#0f1119;color:#fff;border:1px solid #555b72;border-radius:7px;padding:8px;margin:4px 0 8px}
    #mini-cheat-panel button{background:#5140bd;color:white;border:0;border-radius:7px;padding:8px 9px;cursor:pointer;font-weight:600}
    #mini-cheat-panel button:hover,#mini-cheat-toggle:hover{filter:brightness(1.15)}
    #mini-cheat-panel .mc-row{display:flex;gap:7px;margin:5px 0}.mc-row button{flex:1}
    #mini-cheat-panel .mc-muted{color:#aeb2c2;font-size:11px;line-height:1.4}
    #mini-cheat-panel .mc-stat{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #ffffff12;gap:8px}
    #mini-cheat-panel #mc-close{background:#44495a;padding:4px 8px}
  `;
  document.head.appendChild(css);

  const toggle=document.createElement('button');
  toggle.id='mini-cheat-toggle';
  toggle.textContent='CHEATS';

  const panel=document.createElement('section');
  panel.id='mini-cheat-panel';
  panel.innerHTML=`
    <div id="mini-cheat-head"><span>Expanded Cheat Panel</span><button id="mc-close">✕</button></div>
    <div class="mc-body">
      <div class="mc-muted" id="mc-status">Connecting to game…</div>

      <div class="mc-section">Player health</div>
      <label>Health value (can be over 100)<input id="mc-player-health" type="number" min="0" step="1" value="100"></label>
      <div class="mc-row"><button id="mc-player-health-set">Set health</button><button id="mc-player-health-full">Full health</button></div>

      <div class="mc-section">Honey, pollen & capacity</div>
      <label>Amount<input id="mc-number" type="number" min="0" step="1" value="1000000"></label>
      <div class="mc-row"><button id="mc-honey-set">Set honey</button><button id="mc-honey-add">Add honey</button></div>
      <div class="mc-row"><button id="mc-pollen-set">Set pollen</button><button id="mc-pollen-fill">Fill capacity</button></div>
      <div class="mc-row"><button id="mc-capacity-set">Set capacity</button><button id="mc-capacity-double">Double capacity</button></div>

      <div class="mc-section">Quest requirement editor</div>
      <label>Active quest<select id="mc-quest"></select></label>
      <label>Quest requirement<select id="mc-quest-req"></select></label>
      <div class="mc-muted" id="mc-quest-info">Open the panel while you have an active quest, then refresh the quest list.</div>
      <label>New required amount<input id="mc-quest-amount" type="number" min="1" step="1" value="1"></label>
      <div class="mc-row"><button id="mc-quest-apply">Change requirement</button><button id="mc-quest-complete-req">Complete requirement</button></div>
      <div class="mc-row"><button id="mc-quest-complete-all">Complete whole quest</button><button id="mc-quest-refresh">Refresh quests</button></div>
      <div class="mc-muted">Changes the real requirement values used by quest progress. You can lower or raise a target, complete one task, or complete every task in the selected quest. Includes Beesmas quests.</div>

      <div class="mc-section">Inventory items</div>
      <label>Item<select id="mc-item"></select></label>
      <label>Quantity<input id="mc-item-amount" type="number" min="0" step="1" value="100"></label>
      <div class="mc-row"><button id="mc-item-add">Add quantity</button><button id="mc-item-set">Set quantity</button></div>

      <div class="mc-section">Item cooldown controls</div>
      <label>Item<select id="mc-cooldown-item"></select></label>
      <div class="mc-muted" id="mc-cooldown-info">Select an item to view its cooldown.</div>
      <div class="mc-row"><button id="mc-cooldown-toggle">Disable selected cooldown</button><button id="mc-cooldown-clear">Clear current wait</button></div>
      <div class="mc-row"><button id="mc-cooldown-all">Disable ALL cooldowns</button><button id="mc-cooldown-restore">Restore normal cooldowns</button></div>
      <div class="mc-muted">Disabling a cooldown lets you use that item repeatedly without waiting. This applies to mouse, drag-use, hotbar keys, and auto-use. Settings last until you reload the game.</div>

      <div class="mc-section">Boss / enemy health</div>
      <label>Active boss or enemy<select id="mc-mob"></select></label>
      <label>Health amount<input id="mc-health" type="number" min="0" step="1" value="1000"></label>
      <div class="mc-row"><button id="mc-health-set">Set current HP</button><button id="mc-health-max">Set max + current HP</button></div>
      <div class="mc-muted">Only enemies currently present in the game are listed. Use Refresh if a boss has just spawned.</div>

      <div class="mc-section">Enemy respawn controls</div>
      <label>Respawn timer (seconds)<input id="mc-respawn" type="number" min="0" step="1" value="0"></label>
      <div class="mc-row"><button id="mc-respawn-set">Set respawn timer</button><button id="mc-respawn-now">Respawn / revive now</button></div>
      <div class="mc-muted">Works with normal respawning mobs and the Coconut Crab / Stump Snail countdowns. Other bosses can be revived only while their object still exists.</div>

      <div class="mc-section">Shop price editor</div>
      <label>Shop item<select id="mc-shop-item"></select></label>
      <label>Cost entry<select id="mc-cost-index"></select></label>
      <label>New cost amount<input id="mc-price" type="number" min="0" step="1" value="0"></label>
      <div class="mc-row"><button id="mc-price-set">Set this cost</button><button id="mc-price-free">Make it free</button></div>
      <div class="mc-muted">Supports fixed prices and calculated prices. For calculated prices, this replaces that cost with the amount you enter, while keeping its resource type (honey, ticket, etc.).</div>

      <div class="mc-section">Puffshroom spawner</div>
      <label>Rarity<select id="mc-puff-rarity">
        <option value="puffshroom">Common</option>
        <option value="rarePuffshroom">Rare</option>
        <option value="epicPuffshroom">Epic</option>
        <option value="legendaryPuffshroom">Legendary</option>
        <option value="mythicPuffshroom">Mythic</option>
      </select></label>
      <label>Level<input id="mc-puff-level" type="number" min="1" max="20" step="1" value="5"></label>
      <label>Number to spawn<input id="mc-puff-count" type="number" min="1" max="5" step="1" value="1"></label>
      <div class="mc-row"><button id="mc-puff-spawn">Spawn in current field</button></div>
      <div class="mc-muted">Puffshrooms spawn at random valid positions in the field you are currently standing in. Maximum 5 at once per click to help prevent lag.</div>

      <div class="mc-section">Spawn any enemy in the current field</div>
      <label>Enemy type<select id="mc-enemy-type"></select></label>
      <label>Enemy level (1–20)<input id="mc-enemy-level" type="number" min="1" max="20" step="1" value="5"></label>
      <div class="mc-row"><button id="mc-enemy-spawn">Spawn enemy here</button></div>
      <div class="mc-muted">Includes regular pests, bosses, Robo Bear enemies, and ant types. Enemies are created using the game's own enemy classes and placed in the field you are currently in.</div>

      <div class="mc-section">Summon any token</div>
      <label>Token type<select id="mc-token-type"></select></label>
      <label>Item token amount (Honey or item quantity)<input id="mc-token-amount" type="number" min="1" step="1" value="100"></label>
      <label>Number of tokens<input id="mc-token-count" type="number" min="1" max="20" step="1" value="1"></label>
      <div class="mc-row"><button id="mc-token-spawn">Summon token(s) near me</button></div>
      <div class="mc-muted">The list includes ability tokens such as Link and item-drop tokens such as Honey. Tokens appear a short distance from your character inside the current field.</div>

      <div class="mc-section">Recovery</div>
      <div class="mc-row"><button id="mc-force-reset" style="background:#a83245">Save & return to main menu</button></div>
      <div class="mc-muted">Saves your game, then reloads the page to return to the main menu. Unsaved changes are saved first when possible.</div>

      <div class="mc-section">Quick actions</div>
      <div class="mc-row"><button id="mc-convert">Convert pollen to honey</button><button id="mc-refresh">Refresh lists</button></div>
      <div class="mc-section">Live stats</div>
      <div id="mc-stats"><div class="mc-muted">Waiting for game…</div></div>
    </div>`;
  document.body.append(toggle,panel);

  const $=id=>panel.querySelector('#'+id);
  let game=null;

  function connect(){
    try{
      if(typeof window.exposeCheats==='function'){
        const exposed=window.exposeCheats();
        if(exposed && exposed.player) game=exposed;
      }
      if(!game && window.player){
        game={
          player:window.player,
          items:window.items||{},
          objects:window.objects||{},
          mobs:window.mobs||window.objects?.mobs||[],
          shops:window.shops||{},
          gear:window.gear||{},
          Puffshroom:window.Puffshroom,
          fieldInfo:window.fieldInfo,
          flowers:window.flowers,
          effects:window.effects,
          NPCs:window.NPCs
        };
      }
      if(game){
        game.mobs=game.objects?.mobs||game.mobs||window.mobs||[];
        game.items=game.items||window.items||{};
        game.shops=game.shops||window.shops||{};
        game.gear=game.gear||window.gear||{};
      }
    }catch(e){
      console.error('Cheat panel connection error:',e);
    }
    return !!game?.player;
  }

  const num=id=>{
    const n=Number($(id).value);
    if(!Number.isFinite(n)) throw new Error('Enter a valid number');
    return Math.max(0,Math.floor(n));
  };
  function status(s){$('mc-status').textContent=s;}
  function act(fn){
    if(!connect()){status('Game not ready. Check the two script tags and their order.');return;}
    try{
      const result=fn(game);
      status(typeof result==='string'?result:'Applied successfully.');
      refresh();
    }catch(e){
      status('Could not apply: '+(e?.message||e));
      console.error(e);
    }
  }
  function fillSelect(el,entries,placeholder){
    const old=el.value;
    el.innerHTML='';
    if(!entries.length){
      const o=document.createElement('option');
      o.value='';
      o.textContent=placeholder;
      el.append(o);
      return;
    }
    for(const [v,t] of entries){
      const o=document.createElement('option');
      o.value=String(v);
      o.textContent=t;
      el.append(o);
    }
    if(entries.some(x=>String(x[0])===old)) el.value=old;
  }
  function activeHealthMobs(){
    return (game?.mobs||[]).map((m,i)=>({m,i})).filter(x=>
      x.m && typeof x.m.health==='number' && typeof x.m.maxHealth==='number'
    );
  }
  function mobLabel(m,i){
    const name=m.formalName||m.grammaredName||m.type||m.id||m.constructor?.name||'Enemy';
    const state=m.state|| (m.isDead>0?'respawning':'active');
    return `${name} [${state}] — HP ${Math.floor(m.health)}/${Math.floor(m.maxHealth)} (#${i+1})`;
  }
  function getShopCost(it){
    if(!it) return null;
    if(it.slot==='item'||it.slot==='beequip') return it.cost;
    return game.gear?.[it.slot]?.[it.name]?.cost||null;
  }
  function selectedShopItem(){
    const raw=$('mc-shop-item').value;
    if(!raw) return null;
    const split=raw.lastIndexOf('|');
    const shopKey=raw.slice(0,split);
    const index=Number(raw.slice(split+1));
    return game?.shops?.[shopKey]?.items?.[index]||null;
  }
  function parseCost(value){
    if(typeof value!=='string') return null;
    const m=value.trim().match(/^([\d.]+)\s+([A-Za-z0-9_]+)$/);
    return m?{amount:m[1],resource:m[2]}:null;
  }
  function costPreview(cost,it,shop){
    if(typeof cost==='function'){
      const inc=shop?.increments?.[shop.currentIncrement]||1;
      return cost.call(it,Number(it?.amountPurchased)||0,inc);
    }
    return cost;
  }
  function updateCosts(){
    if(!connect()) return;
    const it=selectedShopItem();
    const arr=getShopCost(it);
    if(!Array.isArray(arr)){
      fillSelect($('mc-cost-index'),[],'No cost entries for this item');
      return;
    }
    const shopKey=$('mc-shop-item').value.slice(0,$('mc-shop-item').value.lastIndexOf('|'));
    const shop=game.shops[shopKey];
    const entries=arr.map((c,i)=>{
      let preview;
      try{preview=costPreview(c,it,shop);}catch(e){preview='unavailable';}
      const parsed=parseCost(preview);
      return [i,`${i+1}: ${typeof c==='function'?'calculated — ':''}${parsed?`${parsed.amount} ${parsed.resource}`:String(preview)}`];
    });
    fillSelect($('mc-cost-index'),entries,'No cost entries');
    const idx=Number($('mc-cost-index').value);
    const preview=costPreview(arr[idx],it,shop);
    const parsed=parseCost(preview);
    if(parsed) $('mc-price').value=parsed.amount;
  }
  function questEntries(){
    return Array.isArray(game?.player?.quests) ? game.player.quests : [];
  }
  function selectedQuest(){
    const index=Number($('mc-quest').value);
    const quest=questEntries()[index];
    if(!quest) throw new Error('Choose an active quest first');
    return {quest,index};
  }
  function selectedQuestRequirement(){
    const {quest}=selectedQuest();
    const index=Number($('mc-quest-req').value);
    const req=quest.req?.[index];
    if(!Array.isArray(req)||req.length<3) throw new Error('Choose a valid requirement first');
    return {quest,req,index};
  }
  function prettyStat(stat){
    return String(stat??'Unknown stat').replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/_/g,' ').replace(/^./,c=>c.toUpperCase());
  }
  function requirementProgress(g,req){
    const statValue=Number(g.player.stats?.[req[0]]);
    const baseline=Number(req[2]);
    const target=Number(req[1]);
    if(!Number.isFinite(statValue)||!Number.isFinite(baseline)||!Number.isFinite(target)||target<=0) return null;
    return {current:Math.max(0,statValue-baseline),target,complete:(statValue-baseline)>=target};
  }
  function syncQuestCompletion(g,quest){
    const complete=(quest.req||[]).every(req=>{
      const progress=requirementProgress(g,req);
      return !!progress?.complete;
    });
    quest.completed=complete;
    const npc=g.NPCs?.[quest.NPC];
    if(npc){
      const activeKey='activeQuest'+(quest.isBeesmasQuest?'_beesmas':'');
      npc[activeKey]=!complete;
    }
    return complete;
  }
  function updateQuestRequirementInfo(){
    if(!game) return;
    try{
      const {quest,req}=selectedQuestRequirement();
      const progress=requirementProgress(game,req);
      $('mc-quest-info').textContent=`${quest.name||'Quest'} — ${prettyStat(req[0])}: `+
        (progress?`${Math.floor(progress.current).toLocaleString()} / ${Math.floor(progress.target).toLocaleString()}${progress.complete?' (complete)':''}`:'progress unavailable')+
        ` | NPC: ${quest.NPC||'Unknown'}`+(quest.isBeesmasQuest?' | Beesmas quest':'');
      if(document.activeElement!==$('mc-quest-amount')) $('mc-quest-amount').value=Math.max(1,Math.floor(Number(req[1])||1));
    }catch(e){
      $('mc-quest-info').textContent=questEntries().length?'Select a quest requirement.':'No active quests found.';
    }
  }
  function updateQuestControls(){
    if(!game) return;
    const quests=questEntries();
    fillSelect($('mc-quest'),quests.map((q,i)=>[i,`${q.name||'Quest'} — ${q.NPC||'Unknown NPC'}${q.isBeesmasQuest?' (Beesmas)':''}${q.completed?' ✓':''}`]),'No active quests');
    let reqEntries=[];
    const q=quests[Number($('mc-quest').value)];
    if(q&&Array.isArray(q.req)) reqEntries=q.req.map((req,i)=>{
      const progress=requirementProgress(game,req);
      const detail=progress?` — ${Math.floor(progress.current)}/${Math.floor(progress.target)}`:'';
      return [i,`${i+1}. ${prettyStat(req[0])}${detail}`];
    });
    fillSelect($('mc-quest-req'),reqEntries,'No requirements found');
    updateQuestRequirementInfo();
  }

  function refreshLists(){
    if(!connect()) return;
    const itemEntries=Object.keys(game.items).filter(k=>game.items[k]&&typeof game.items[k].amount==='number')
      .sort().map(k=>[k,`${k} (${Math.floor(game.items[k].amount)})`]);
    fillSelect($('mc-item'),itemEntries,'No inventory items found');
    const cooldownEntries=Object.keys(game.items||{}).sort().map(k=>{
      const label=k.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/^./,c=>c.toUpperCase());
      return [k,label];
    });
    fillSelect($('mc-cooldown-item'),cooldownEntries,'No items found');
    updateCooldownControls();

    const mobs=activeHealthMobs();
    fillSelect($('mc-mob'),mobs.map(x=>[x.i,mobLabel(x.m,x.i)]),'No active enemies with health found');

    const shopEntries=[];
    for(const [shopKey,shop] of Object.entries(game.shops)){
      for(let i=0;i<(shop.items||[]).length;i++){
        const it=shop.items[i];
        if(!it || shop.isBeesmasTree) continue;
        if(!Array.isArray(getShopCost(it))) continue;
        shopEntries.push([`${shopKey}|${i}`,`${shopKey} — ${it.name||it.slot||'item'}`]);
      }
    }
    fillSelect($('mc-shop-item'),shopEntries,'No editable shop items found');

    fillSelect($('mc-enemy-type'),(game.enemyTypes||[]).map(([v,t])=>[v,t]),'No enemy types available');
    const tokenEntries=[];
    for(const [key,effect] of Object.entries(game.effects||{})){
      if(!effect||!Number.isFinite(effect.tokenLife)||!Number.isFinite(effect.u)||!Number.isFinite(effect.v)) continue;
      if(typeof effect.func==='function'&&effect.func.length>0) continue;
      const label=key.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/^./,c=>c.toUpperCase());
      tokenEntries.push([`ability|${key}`,`Ability — ${label}`]);
    }
    for(const [key,item] of Object.entries(game.items||{})){
      if(!item||!Number.isFinite(item.u)||!Number.isFinite(item.v)) continue;
      const label=key.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/^./,c=>c.toUpperCase());
      tokenEntries.push([`loot|${key}`,`Item — ${label}`]);
    }
    tokenEntries.push(['loot|honey','Item — Honey']);
    tokenEntries.sort((a,b)=>a[1].localeCompare(b[1]));
    fillSelect($('mc-token-type'),tokenEntries,'No summonable tokens found');
    updateCosts();
    updateQuestControls();
  }
  function selectedMob(){
    const index=Number($('mc-mob').value);
    const mob=game?.mobs?.[index];
    if(!mob || typeof mob.health!=='number') throw new Error('Select an active enemy or boss from the list');
    return mob;
  }
  function refresh(){
    if(!connect()) return;
    updateCooldownControls();
    updateQuestControls();
    const p=game.player;
    const stats=[
      ['Player health',p.health],
      ['Honey',p.honey],
      ['Pollen',p.pollen],
      ['Capacity',p.capacity],
      ['Inventory item types',Object.keys(game.items).length],
      ['Active enemies / bosses',activeHealthMobs().length],
      ['Shops',Object.keys(game.shops).length]
    ];
    $('mc-stats').innerHTML=stats.map(([k,v])=>
      `<div class="mc-stat"><span>${k}</span><b>${typeof v==='number'?Math.floor(v).toLocaleString():String(v??'—')}</b></div>`
    ).join('');
    if(document.activeElement!==$('mc-player-health')) $('mc-player-health').value=Math.max(0,Math.floor(Number(p.health)||0));
  }

  toggle.addEventListener('click',()=>{
    panel.style.display=panel.style.display==='block'?'none':'block';
    refreshLists();
    refresh();
  });
  $('mc-close').addEventListener('click',()=>panel.style.display='none');

  $('mc-quest').addEventListener('change',updateQuestControls);
  $('mc-quest-req').addEventListener('change',updateQuestRequirementInfo);
  $('mc-quest-refresh').onclick=()=>{
    if(!connect()){status('Game not ready.');return;}
    updateQuestControls();
    status(`Found ${questEntries().length} active quest(s).`);
  };
  $('mc-quest-apply').onclick=()=>act(g=>{
    const {quest,req}=selectedQuestRequirement();
    const amount=Math.max(1,num('mc-quest-amount'));
    req[1]=amount;
    req[3]=undefined;
    const complete=syncQuestCompletion(g,quest);
    updateQuestControls();
    return `Changed ${prettyStat(req[0])} requirement to ${amount.toLocaleString()}${complete?' — quest is now complete.':'.'}`;
  });
  $('mc-quest-complete-req').onclick=()=>act(g=>{
    const {quest,req}=selectedQuestRequirement();
    const current=Number(g.player.stats?.[req[0]]);
    const target=Number(req[1]);
    if(!Number.isFinite(current)||!Number.isFinite(target)||target<=0) throw new Error('This requirement does not have a numeric progress stat');
    req[2]=current-target;
    req[3]=true;
    const complete=syncQuestCompletion(g,quest);
    updateQuestControls();
    return `${prettyStat(req[0])} requirement completed${complete?' — the whole quest is complete.':'.'}`;
  });
  $('mc-quest-complete-all').onclick=()=>act(g=>{
    const {quest}=selectedQuest();
    const updates=(quest.req||[]).map(req=>{
      if(!Array.isArray(req)||req.length<3) throw new Error('The selected quest contains an unsupported requirement');
      const current=Number(g.player.stats?.[req[0]]);
      const target=Number(req[1]);
      if(!Number.isFinite(current)||!Number.isFinite(target)||target<=0) throw new Error(`Cannot complete ${prettyStat(req[0])}: progress stat unavailable`);
      return {req,baseline:current-target};
    });
    for(const item of updates){ item.req[2]=item.baseline; item.req[3]=true; }
    syncQuestCompletion(g,quest);
    updateQuestControls();
    return `Completed all ${updates.length} requirement(s) for ${quest.name||'the selected quest'}. Talk to ${quest.NPC||'the quest NPC'} to turn it in.`;
  });

  $('mc-player-health-set').onclick=()=>act(g=>{
    if(typeof g.player.health!=='number') throw new Error('Player health is unavailable');
    const value=num('mc-player-health');
    g.player.cheatMaxHealth=Math.max(100,value);
    g.player.health=value;
    g.player.dead=false;
  });
  $('mc-player-health-full').onclick=()=>act(g=>{
    g.player.cheatMaxHealth=100;
    g.player.health=100;
    g.player.dead=false;
  });

  $('mc-honey-set').onclick=()=>act(g=>g.player.honey=num('mc-number'));
  $('mc-honey-add').onclick=()=>act(g=>g.player.honey=(Number(g.player.honey)||0)+num('mc-number'));
  $('mc-pollen-set').onclick=()=>act(g=>g.player.pollen=num('mc-number'));
  $('mc-pollen-fill').onclick=()=>act(g=>{
    if(typeof g.player.capacity!=='number') throw new Error('Capacity unavailable');
    g.player.pollen=g.player.capacity;
  });
  $('mc-capacity-set').onclick=()=>act(g=>{
    g.player.capacity=Math.max(1,num('mc-number'));
    if(g.player.pollen>g.player.capacity) g.player.pollen=g.player.capacity;
  });
  $('mc-capacity-double').onclick=()=>act(g=>g.player.capacity=Math.max(1,Number(g.player.capacity)||1)*2);

  function updateInventoryUI(){
    if(typeof game.player.updateInventory==='function') game.player.updateInventory();
  }
  function selectedCooldownItem(){
    const key=$('mc-cooldown-item').value;
    const item=game?.items?.[key];
    if(!key||!item||typeof item!=='object') throw new Error('Select an item first');
    return {key,item};
  }
  function updateCooldownControls(){
    if(!game||!$('mc-cooldown-item')) return;
    const key=$('mc-cooldown-item').value;
    const item=game.items?.[key];
    if(!key||!item){
      $('mc-cooldown-info').textContent='Select an item to view its cooldown.';
      $('mc-cooldown-toggle').textContent='Disable selected cooldown';
      return;
    }
    const max=Number(item.maxCooldown);
    const remaining=Number.isFinite(max)?Math.max(0,max-(Date.now()-(Number(item.cooldown)||0))):0;
    const cooldownText=Number.isFinite(max)?`${(max/1000).toFixed(2)} seconds`:(max===Infinity?'No finite cooldown':'Not defined');
    $('mc-cooldown-info').textContent=`Normal cooldown: ${cooldownText}. Current wait: ${(remaining/1000).toFixed(2)} seconds. No-cooldown mode: ${item.cheatNoCooldown===true?'ON':'OFF'}.`;
    $('mc-cooldown-toggle').textContent=item.cheatNoCooldown===true?'Enable selected cooldown':'Disable selected cooldown';
  }
  $('mc-cooldown-item').addEventListener('change',updateCooldownControls);
  $('mc-cooldown-toggle').onclick=()=>act(g=>{
    const key=$('mc-cooldown-item').value;
    const item=g.items?.[key];
    if(!key||!item||typeof item!=='object') throw new Error('Select an item first');
    item.cheatNoCooldown=item.cheatNoCooldown!==true;
    updateCooldownControls();
    return `${key}: no-cooldown mode ${item.cheatNoCooldown?'enabled':'disabled'}.`;
  });
  $('mc-cooldown-clear').onclick=()=>act(g=>{
    const key=$('mc-cooldown-item').value;
    const item=g.items?.[key];
    if(!key||!item||typeof item!=='object') throw new Error('Select an item first');
    item.cooldown=0;
    updateCooldownControls();
    return `Cleared the current cooldown wait for ${key}.`;
  });
  $('mc-cooldown-all').onclick=()=>act(g=>{
    let changed=0;
    for(const item of Object.values(g.items||{})){
      if(item&&typeof item==='object'){
        item.cheatNoCooldown=true;
        changed++;
      }
    }
    updateCooldownControls();
    return `Disabled cooldowns for ${changed} item types.`;
  });
  $('mc-cooldown-restore').onclick=()=>act(g=>{
    let changed=0;
    for(const item of Object.values(g.items||{})){
      if(item&&typeof item==='object'&&item.cheatNoCooldown===true){
        delete item.cheatNoCooldown;
        changed++;
      }
    }
    updateCooldownControls();
    return `Restored normal cooldowns for ${changed} item types.`;
  });
  $('mc-item-add').onclick=()=>act(g=>{
    const it=g.items[$('mc-item').value];
    if(!it||typeof it.amount!=='number') throw new Error('Selected item does not have an amount field');
    it.amount+=num('mc-item-amount');
    updateInventoryUI();
    refreshLists();
  });
  $('mc-item-set').onclick=()=>act(g=>{
    const it=g.items[$('mc-item').value];
    if(!it||typeof it.amount!=='number') throw new Error('Selected item does not have an amount field');
    it.amount=num('mc-item-amount');
    updateInventoryUI();
    refreshLists();
  });

  $('mc-health-set').onclick=()=>act(()=>{
    const m=selectedMob();
    m.health=num('mc-health');
  });
  $('mc-health-max').onclick=()=>act(()=>{
    const m=selectedMob();
    const value=num('mc-health');
    m.maxHealth=value;
    m.health=value;
  });

  $('mc-respawn-set').onclick=()=>act(g=>{
    const m=selectedMob();
    const seconds=num('mc-respawn');
    if(m.id && g.player.extraInfo && Object.prototype.hasOwnProperty.call(g.player.extraInfo,m.id)){
      if(m.state!=='dead') throw new Error('This enemy must be defeated before its respawn countdown can be changed');
      m.respawnTimer=seconds;
      g.player.extraInfo[m.id]=seconds;
      return;
    }
    if(typeof m.isDead==='number'){
      m.isDead=seconds;
      if(m.field==='CoconutField') g.player.extraInfo.mob_coco=seconds;
      if(m.field==='StumpField') g.player.extraInfo.mob_snail=seconds;
      return;
    }
    if(typeof m.respawnTimer==='number'){
      if(m.state!=='dead') throw new Error('This enemy must be defeated before its respawn countdown can be changed');
      m.respawnTimer=seconds;
      return;
    }
    throw new Error('This boss does not have a respawn countdown while it is alive');
  });

  $('mc-respawn-now').onclick=()=>act(g=>{
    const m=selectedMob();
    if(m.id && g.player.extraInfo && Object.prototype.hasOwnProperty.call(g.player.extraInfo,m.id)){
      m.health=m.maxHealth;
      m.respawnTimer=0;
      m.state='hide';
      g.player.extraInfo[m.id]=0;
      return;
    }
    if(typeof m.isDead==='number'){
      m.isDead=0;
      m.health=m.maxHealth;
      if(m.field==='CoconutField') g.player.extraInfo.mob_coco=0;
      if(m.field==='StumpField'){
        g.player.extraInfo.mob_snail=0;
        g.player.extraInfo.mob_snail_health=m.maxHealth;
      }
      return;
    }
    if(m.state==='dead'){
      m.state='attack';
      m.health=m.maxHealth;
      if(typeof m.timeLimit==='number' && typeof m.maxTimeLimit==='number') m.timeLimit=m.maxTimeLimit;
      return;
    }
    if(typeof m.health==='number'){
      m.health=m.maxHealth;
      return;
    }
    throw new Error('This enemy cannot be revived using its current game state');
  });

  $('mc-shop-item').addEventListener('change',updateCosts);
  $('mc-cost-index').addEventListener('change',updateCosts);

  function setPrice(value){
    const it=selectedShopItem();
    const arr=getShopCost(it);
    const idx=Number($('mc-cost-index').value);
    if(!Array.isArray(arr)||!arr[idx] && arr[idx]!==0) throw new Error('Select a shop item and cost entry first');

    const oldEntry=arr[idx];
    const shopKey=$('mc-shop-item').value.slice(0,$('mc-shop-item').value.lastIndexOf('|'));
    const shop=game.shops[shopKey];
    const preview=costPreview(oldEntry,it,shop);
    const parsed=parseCost(preview);
    if(!parsed) throw new Error('Could not read the selected cost or its resource type');

    if(typeof oldEntry==='function'){
      const resource=parsed.resource;
      arr[idx]=function(){
        return `${value} ${resource}`;
      };
    }else{
      arr[idx]=`${value} ${parsed.resource}`;
    }

    // The purchase code reads this cost array directly, so the new price applies
    // immediately. Re-enter the shop to refresh its displayed price label.
  }
  $('mc-price-set').onclick=()=>act(()=>setPrice(num('mc-price')));
  $('mc-price-free').onclick=()=>act(()=>setPrice(0));

  $('mc-puff-spawn').onclick=()=>act(g=>{
    const field=g.player.fieldIn;
    if(!field || !g.fieldInfo?.[field] || !g.flowers?.[field]) {
      throw new Error('You must be standing inside a field first');
    }
    if(typeof g.Puffshroom!=='function') {
      throw new Error('Puffshroom constructor is not exposed. Use the updated main game file.');
    }
    const info=g.fieldInfo[field];
    const rarity=$('mc-puff-rarity').value;
    let level=Math.max(1,Math.min(20,num('mc-puff-level')));
    const count=Math.max(1,Math.min(5,num('mc-puff-count')));
    const allowed=['puffshroom','rarePuffshroom','epicPuffshroom','legendaryPuffshroom','mythicPuffshroom'];
    if(!allowed.includes(rarity)) throw new Error('Choose a valid Puffshroom rarity');
    const minimumLevel={puffshroom:1,rarePuffshroom:5,epicPuffshroom:9,legendaryPuffshroom:11,mythicPuffshroom:14}[rarity];
    level=Math.max(level,minimumLevel);
    // Puffshroom coordinates must be INTEGER flower-grid indexes.
    // The constructor indexes flowers[field][z][x] directly, so random
    // decimal coordinates make it fail before the mob can be added.
    const width=Math.floor(Number(info.width));
    const length=Math.floor(Number(info.length));
    if(!Number.isFinite(width)||!Number.isFinite(length)||width<1||length<1) {
      throw new Error('The current field has invalid dimensions');
    }
    if(!Array.isArray(g.objects?.mobs)) throw new Error('The game mob list is unavailable');
    const grid=g.flowers[field];
    if(!Array.isArray(grid)) throw new Error('The current field flower grid is unavailable');
    const spawned=[];
    for(let i=0;i<count;i++){
      // Match the game's own natural-spawn placement (central 25%-75% area).
      const x=Math.min(width-1,Math.max(0,Math.floor(width*(0.25+Math.random()*0.5))));
      const z=Math.min(length-1,Math.max(0,Math.floor(length*(0.25+Math.random()*0.5))));
      if(!grid[z] || !grid[z][x] || !Array.isArray(grid[z][x].puffshrooms)) {
        throw new Error('Could not find a valid flower tile in the current field');
      }
      const puff=new g.Puffshroom(field,x,z,300,level,rarity);
      g.objects.mobs.push(puff);
      spawned.push(puff);
    }
    status(`Spawned ${spawned.length} ${rarity.replace('Puffshroom','').toLowerCase()||'common'} Puffshroom(s) in ${field}.`);
  });

  $('mc-enemy-spawn').onclick=()=>act(g=>{
    if(typeof g.spawnEnemy!=='function') throw new Error('Enemy spawner API is missing. Replace the main game file with game-with-all-spawners.js.');
    const type=$('mc-enemy-type').value;
    if(!type) throw new Error('Choose an enemy type first');
    const level=Math.max(1,Math.min(20,num('mc-enemy-level')));
    const mob=g.spawnEnemy(type,level);
    const label=mob?.formalName||mob?.grammaredName||mob?.type||type;
    return `Spawned ${label} (Level ${level}) in ${g.player.fieldIn}.`;
  });

  $('mc-token-spawn').onclick=()=>act(g=>{
    if(typeof g.spawnToken!=='function') throw new Error('Token spawner API is missing. Replace the main game file with game-with-all-spawners.js.');
    const selected=$('mc-token-type').value;
    if(!selected) throw new Error('Choose a token type first');
    const split=selected.indexOf('|');
    const group=selected.slice(0,split),type=selected.slice(split+1);
    const amount=Math.max(1,num('mc-token-amount'));
    const count=Math.max(1,Math.min(20,num('mc-token-count')));
    const result=g.spawnToken(group,type,amount,count);
    return `Summoned ${result.count} ${type} token(s) in ${result.field}.`;
  });

  $('mc-force-reset').onclick=()=>{
    if(!connect()) { status('Game not ready.'); return; }
    if(!confirm('Save your current game and return to the main menu? The page will reload.')) return;
    try {
      if(typeof game.resetToMainMenu==='function') {
        game.resetToMainMenu();
      } else {
        status('Reset function unavailable. Use the updated main game file.');
      }
    } catch(e) {
      status('Could not reset: '+(e?.message||e));
      console.error(e);
    }
  };

  $('mc-convert').onclick=()=>act(g=>{
    const amount=Math.max(0,Number(g.player.pollen)||0);
    const rate=Number(g.player.honeyPerPollen)||1;
    g.player.honey=(Number(g.player.honey)||0)+Math.floor(amount*rate);
    g.player.pollen=0;
  });
  $('mc-refresh').onclick=()=>{
    refreshLists();
    refresh();
    status('Lists refreshed.');
  };

  const head=$('mini-cheat-head');
  let dragging=false,sx=0,sy=0,sr=0,st=0;
  head.addEventListener('pointerdown',e=>{
    if(e.target.closest('button')) return;
    dragging=true;
    head.setPointerCapture(e.pointerId);
    const r=panel.getBoundingClientRect();
    sx=e.clientX; sy=e.clientY; sr=innerWidth-r.right; st=r.top;
  });
  head.addEventListener('pointermove',e=>{
    if(!dragging) return;
    panel.style.right=Math.max(0,sr-(e.clientX-sx))+'px';
    panel.style.top=Math.max(0,st+(e.clientY-sy))+'px';
  });
  head.addEventListener('pointerup',()=>dragging=false);
  head.addEventListener('pointercancel',()=>dragging=false);

  let tries=0;
  const timer=setInterval(()=>{
    tries++;
    if(connect()){
      clearInterval(timer);
      refreshLists();
      refresh();
      status('Connected to game.');
    }else if(tries>=60){
      clearInterval(timer);
      status('Could not connect. Check that the main game script loads first.');
    }
  },500);
})();
