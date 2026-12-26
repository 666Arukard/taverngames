import {MauUI} from './maumau-ui.mjs';
import {node,control,selectField} from './tavern-ui.mjs';
import {listCardSets,SUITS,BACK} from './card-sets.mjs';
import {DOMINO_PROFILE,dominoLegal,dominoRanks} from './domino-engine.mjs';
import {f} from './farkle-text.mjs';
export class DominoUI extends MauUI{
 async open(){if(game.user.isGM)this.sets=await listCardSets(game,DOMINO_PROFILE);this.window('table');if(game.user.isGM)this.window('moderation');this.draw();void this.request('read');}
 cardActor(s){const active=s.order[s.turn];return game.user.isGM&&s.npcs[active]&&s.npcManual[active]?active:game.user.id;}
 drawModeration(){const root=this.windows.get('moderation')?.root;if(!root||!game.user.isGM)return;const s=this.getState(),drafts=new Map([...root.querySelectorAll('[data-draft]')].map(e=>[e.dataset.draft,e.type==='checkbox'?e.checked:e.value]));root.replaceChildren();const c=node('div',undefined,'schocken-content');root.append(c);c.append(node('h2',f('Kartendomino · Beta','Card Dominoes · Beta')));
  control(c,f('Spieltisch öffnen','Open game table'),()=>{this.window('table');this.drawTable();});control(c,f('Anleitung','Instructions'),()=>this.guide());const launch=node('label',undefined,'schocken-choice'),show=node('input');show.type='checkbox';show.checked=game.settings.get('taverngames','showdominoLauncher')===true;show.onchange=()=>game.settings.set('taverngames','showdominoLauncher',show.checked);launch.append(show,document.createTextNode(f('Unteren Spielbutton einblenden','Show bottom game button')));c.append(launch);
  const set=selectField(c,f('Kartenset – 52 Karten, keine Joker','Card set – 52 cards, no jokers'),this.sets.map(v=>[v.key,v.label]),drafts.get('set')??s?.cardSet.key??this.sets[0]?.key??'','set');if(!this.sets.length)c.append(node('p',f('Kein geeignetes Kartenset vorhanden. Unter Cards / Card Decks ein vollständiges Deck anlegen oder importieren.','No suitable card set. Create or import a complete deck under Cards / Card Decks.')));
  const opts={};for(const [key,de,en]of [['aceLow','Ass unter der Zwei statt über dem König','Ace below two instead of above king'],['voluntaryPass','Freiwilliges Passen erlauben','Allow voluntary passing'],['passFee','1 Spieltoken pro Passen','1 game token per pass'],['remainingFee','1 Spieltoken je verbliebener Handkarte','1 game token per remaining card']]){const label=node('label',undefined,'schocken-choice'),e=node('input');e.type='checkbox';e.dataset.draft=key;e.checked=drafts.get(key)??s?.[key]??false;label.append(e,document.createTextNode(f(de,en)));c.append(label);opts[key]=e;}
  const limitLabel=node('label',f('Rundenanzahl (0 = unbegrenzt, höchstens 100)','Rounds (0 = unlimited, up to 100)')),limit=node('input');limit.type='number';limit.min=0;limit.max=100;limit.dataset.draft='roundLimit';limit.value=drafts.get('roundLimit')??s?.roundLimit??0;limitLabel.append(limit);c.append(limitLabel);const npcLabel=node('label',f('NPCs – ein Name pro Zeile, insgesamt 2–8 Teilnehmer','NPCs – one name per line, 2–8 participants in total')),names=node('textarea');names.dataset.draft='npcs';names.value=drafts.get('npcs')??Object.values(s?.npcs??{}).join('\n');npcLabel.append(names);c.append(npcLabel);
  c.append(node('p',f('Alle Karten werden ausgeteilt. Nach zwei vollständigen Tischumläufen ohne ausgespielte Karte endet die Runde; der Topf geht an die interne Tavernenbank. Gebühren gelten nur mit Spieltoken; fehlende Deckung wird als interne Spielerschuld geführt.','All cards are dealt. Two complete table cycles without a card end the round; the pot goes to the internal tavern bank. Fees apply only with game tokens; uncovered fees become internal player debt.')));
  control(c,f('Lobby öffnen','Open lobby'),()=>this.request('lobby',{set:set.value,roundLimit:Number(limit.value),...Object.fromEntries(Object.entries(opts).map(([k,e])=>[k,e.checked])),npcs:names.value.split('\n').map(v=>v.trim()).filter(Boolean)}),!this.sets.length||s&&!['lobby','finished','aborted'].includes(s.phase));if(s){control(c,f('Kartenbestände wiederherstellen','Restore card stacks'),()=>this.request('repairCards'));if(!['finished','aborted'].includes(s.phase))control(c,s.paused?f('Fortsetzen','Resume'):f('Pause','Pause'),()=>this.request('pause'));for(const [id,name]of Object.entries(s.npcs))control(c,name+' · '+(s.npcManual[id]?f('SL steuert','GM controls'):f('Automatisch','Automatic')),()=>this.request('npcControl',{id,manual:!s.npcManual[id]}));}
 }
 drawTable(){const root=this.windows.get('table')?.root;if(!root)return;root.replaceChildren();const c=node('div',undefined,'schocken-content'),s=this.getState();root.append(c);c.append(node('h2',f('Kartendomino · Beta','Card Dominoes · Beta')));if(!s)return;const active=s.order[s.turn],actor=this.cardActor(s),can=s.phase==='playing'&&!s.paused&&actor===active&&(actor===game.user.id||game.user.isGM&&s.npcs[actor]&&s.npcManual[actor]),legal=new Set(dominoLegal(s,actor));
  const sortHand=game.settings.get('taverngames','dominoSortHand');
  const sortBySuit=game.settings.get('taverngames','dominoSortBySuit')===true;
  const ranks=dominoRanks(s);
  const handCards=s.hands[actor]??[];
  const displayedCards=sortHand||sortBySuit?handCards.slice().sort((a,b)=>{
    const suitOrder=sortBySuit?SUITS.indexOf(s.cards[a]?.suit)-SUITS.indexOf(s.cards[b]?.suit):0;
    return suitOrder||(sortHand?ranks.indexOf(s.cards[a]?.rank)-ranks.indexOf(s.cards[b]?.rank):0);
  }):handCards;
  if(s.phase==='lobby'){const joined=s.players.includes(game.user.id);control(c,joined?f('Lobby verlassen','Leave lobby'):f('Beitreten','Join'),()=>this.request(joined?'leave':'join'),s.paused||!joined&&s.players.length>=8);}
  if(['playing','finished'].includes(s.phase)){const notice=node('section',s.phase==='playing'?this.name(active)+f(' ist am Zug',' is taking a turn'):s.bankWins?f('Zwei Passumläufe – Topf an die Tavernenbank','Two passing cycles – pot to tavern bank'):s.winners.map(id=>this.name(id)).join(', ')+f(' gewinnt',' wins'),'taverngames-game-notice');notice.setAttribute('role','status');c.append(notice);
   const table=node('div',undefined,'taverngames-card-table taverngames-domino-table');for(const suit of SUITS){const row=node('section',undefined,'taverngames-domino-row');row.dataset.dominoSuit=suit;const seven=Object.values(s.cards).find(card=>card.suit===suit&&card.rank==='7');row.append(node('h3',seven?.name??suit));const cards=node('div',undefined,'taverngames-domino-layout');for(const rank of ranks){const card=s.discard.map(id=>s.cards[id]).find(card=>card.suit===suit&&card.rank===rank),slot=node('div',undefined,'taverngames-domino-slot');slot.dataset.dominoRank=rank;if(card)this.card(slot,card);else slot.append(node('span',rank==='7'?'7':rank==='ace'?'A':rank==='king'?'K':rank==='queen'?f('D','Q'):rank==='jack'?f('B','J'):rank));cards.append(slot);}row.append(cards);table.append(row);}table.append(node('p',f('Aufeinanderfolgende Pässe: ','Consecutive passes: ')+s.consecutivePasses+'/'+(s.players.length*2)));if(handCards.some(Boolean)){
     for(const [key,checked,de,en] of [
       ['dominoSortHand',sortHand,'Handkarten nach Wert sortieren','Sort hand by rank'],
       ['dominoSortBySuit',sortBySuit,'Handkarten nach Farbe sortieren','Sort hand by suit']
     ]){
       const label=node('label',undefined,'schocken-choice'),toggle=node('input');
       toggle.type='checkbox';
       toggle.checked=checked===true;
       toggle.onchange=()=>game.settings.set('taverngames',key,toggle.checked);
       label.append(toggle,document.createTextNode(f(de,en)));
       table.append(label);
     }
   }
   if(can){
     const mustPlay=!s.voluntaryPass&&legal.size>0;
     control(table,f('Passen','Pass'),()=>this.request('pass'),mustPlay);
     if(mustPlay){
       table.append(node('p',f('Lege eine gold umrandete Karte. Passen ist nur ohne legbare Karte erlaubt.','Play a gold-outlined card. You can pass only when you have no playable card.'),'schocken-help'));
     }
   }
   c.append(table);
  }
  if(s.seriesClosed&&s.seriesWinners)c.append(node('p',f('Höchste Siegpunktzahl der Partie: ','Highest session win score: ')+s.seriesWinners.map(id=>this.name(id)).join(', ')));for(const id of s.players){const row=node('section',undefined,'schocken-player');row.dataset.mauPlayer=id;row.append(node('h3',(s.phase==='playing'&&id===active?'▶ ':'')+this.name(id)+' · '+(s.hands[id]?.length??0)+' '+f('Karten','cards')+' · '+(s.scores[id]??0)+' '+f('Punkte','points')));const hand=node('div',undefined,'taverngames-card-hand');for(const card of id===actor?displayedCards:[]){const button=this.card(hand,card?s.cards[card]:null,card?null:Object.values(s.cards)[0]?.back??BACK,can&&id===actor&&legal.has(card)?()=>this.request('play',{card}):null);if(card)button.dataset.dominoCard=card;if(can&&id===actor&&legal.has(card))button.classList.add('is-playable');}row.append(hand);c.append(row);}
 }
}
