import {f} from './farkle-text.mjs';

export function aalControlOwner(state,user) {
  if (!state || !['rolling','betting','roundEnd','finished','aborted'].includes(state.phase)) return null;
  if (['finished','aborted'].includes(state.phase)) return user.isGM?user.id:null;
  const eligible=id=>state.players.includes(id)&&!state.folded.includes(id)&&!Object.hasOwn(state.eliminatedAt,id);
  if (state.phase==='roundEnd') return user.isGM||eligible(user.id)?user.id:null;
  if (state.phase==='betting') {
    const id=state.pending[0];
    return id===user.id||user.isGM&&state.npcs[id]&&state.npcManual[id]?id:null;
  }
  if (eligible(user.id)) return user.id;
  return user.isGM?state.players.find(id=>eligible(id)&&state.npcs[id]&&state.npcManual[id]&&!state.rolled.includes(id))??null:null;
}

export function installAalTableControls({game,view,getState}) {
  let root,signature;
  function update() {
    const g=game(),state=getState('aalstechen'),kind='aalstechen-table';
    const entry=view.entries.get(kind),owner=aalControlOwner(state,g.user);
    if (!view.enabled()||view.selected!==kind||!entry||!owner) {
      root?.remove();
      root=null;
      signature=null;
      return;
    }
    const findRow=()=>[...entry.root.querySelectorAll('[data-aal-player]')].find(row=>row.dataset.aalPlayer===owner);
    const source=['roundEnd','finished','aborted'].includes(state.phase)?entry.root:findRow();
    const buttons=[...(source?.querySelectorAll('button')??[])].filter(button=>
      !['roundEnd','finished','aborted'].includes(state.phase)||button.textContent===(state.phase==='roundEnd'?f('Nächste Würfelrunde','Next dice round'):f('Nächste Partie vorbereiten','Prepare next game')));
    const next=JSON.stringify([state.gameId,state.phase,state.revision,owner,state.paused,state.animationActors,
      buttons.map(button=>[button.textContent,button.disabled])]);
    root??=document.createElement('nav');
    root.className='taverngames-table-actions taverngames-aal-actions';
    root.setAttribute('aria-label',f('Aalstechen · Spielaktionen','Aalstechen · Game actions'));
    let bottom=25;
    for (const toolbar of document.querySelectorAll('#hotbar,.taverngames-launchers:not([hidden])')) {
      const bounds=toolbar.getBoundingClientRect();
      if (bounds.width>0&&bounds.height>0&&bounds.top>=0&&bounds.top<innerHeight&&
          getComputedStyle(toolbar).visibility!=='hidden'&&
          getComputedStyle(toolbar).display!=='none') bottom=Math.max(bottom,innerHeight-bounds.top+12);
    }
    root.style.setProperty('--tg-roll-bottom',bottom+'px');
    if (signature===next) return;
    signature=next;
    root.replaceChildren();
    const original=source?.querySelector('[data-aal-raise]');
    let amount;
    if (original) {
      const label=document.createElement('label');
      label.textContent=f('Erhöhen auf','Raise to');
      amount=original.cloneNode();
      amount.removeAttribute('data-aal-raise');
      amount.value=original.value;
      label.append(amount);
      root.append(label);
    }
    for (const button of buttons) {
      const label=button.textContent;
      const copy=document.createElement('button');
      copy.type='button';
      copy.textContent=label;
      copy.disabled=button.disabled||state.paused;
      copy.onclick=()=>{
        const fresh=getState('aalstechen');
        if (view.selected!==kind||fresh?.gameId!==state.gameId||fresh.paused||aalControlOwner(fresh,g.user)!==owner) return;
        const current=['roundEnd','finished','aborted'].includes(fresh.phase)?entry.root:findRow();
        const live=[...(current?.querySelectorAll('button')??[])].find(item=>item.textContent===label);
        if (!live||live.disabled) return;
        if (amount&&label===f('Erhöhen','Raise')) {
          const input=current.querySelector('[data-aal-raise]');
          if (!input) return;
          input.value=amount.value;
        }
        live.click();
      };
      root.append(copy);
    }
    if (!root.isConnected) document.body.append(root);
  }
  const timer=setInterval(update,250);
  timer?.unref?.();
  view.observePresentation(update);
  return update;
}
