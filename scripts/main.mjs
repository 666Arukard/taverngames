import {installAalTableControls} from './aal-table-controls.mjs';
import {DoppelkopfSession} from './doppelkopf-session.mjs';
import {DoppelkopfUI} from './doppelkopf-ui.mjs';
import {mahjongSolitaire} from './mahjong-solitaire.mjs';
import {MahjongSession} from './mahjong-session.mjs';
import {MahjongUI} from './mahjong-ui.mjs';
import {DominoSession} from './domino-session.mjs';
import {DominoUI} from './domino-ui.mjs';
import {DOMINO_PROFILE} from './domino-engine.mjs';
import {BattleshipSession} from './battleship-session.mjs';
import {BattleshipUI} from './battleship-ui.mjs';
import {setNameStateReader,prepareGameAlias,renameGameState,namedHtml} from './game-names.mjs';
import {installNameControls,refreshNameRoot,gameNamesMenu,openGameNames} from './game-name-ui.mjs';
import {MatchesUI} from './matches-ui.mjs';
import {RpsSession} from './rps-session.mjs';
import {RpsUI} from './rps-ui.mjs';
import {contestDiceRandom} from './contest-luck.mjs';
import {EnduranceUI} from './endurance-ui.mjs';
import {enduranceNpc,enduranceView} from './endurance-engine.mjs';
import {CheckersUI} from './checkers-ui.mjs';
import {ArmAnimationGate} from './arm-animation.mjs';
import {ArmSession} from './arm-session.mjs';
import {ArmUI} from './arm-ui.mjs';
import {armNpc,armView} from './arm-engine.mjs';
import {ConnectTournamentUI,MorrisTournamentUI,DotsTournamentUI} from './board-tournament-ui.mjs';
import {DotsUI} from './dots-ui.mjs';
import {projectHoardResult} from './hoard-dice.mjs';
import {HoardUI} from './hoard-ui.mjs';
import {Card21Session} from './card21-session.mjs';
import {Card21UI} from './card21-ui.mjs';
import {MorrisUI} from './morris-ui.mjs';
import {divineCard} from './divine-cards.mjs';
import {TicUI} from './tic-tac-toe-ui.mjs';
import {PeterSession} from './old-maid-session.mjs';
import {PeterUI} from './old-maid-ui.mjs';
import {PETER_PROFILE} from './old-maid-engine.mjs';
import {ConnectSession} from './connect-four-session.mjs';
import {ConnectUI} from './connect-four-ui.mjs';
import {DurakSession} from './durak-session.mjs';
import {DurakUI} from './durak-ui.mjs';
import {DURAK_PROFILE} from './durak-engine.mjs';
import {installDiceTableSums} from './dice-table-sums.mjs';
import {luckyNpc} from './lucky-day-engine.mjs';
import {swimNpc} from './swim-engine.mjs';
import {installDiceTableControls} from './dice-table-controls.mjs';
import {NewGamesSession} from './new-games-session.mjs';
import {LuckyUI,SwimUI} from './new-games-ui.mjs';
import {MauSession} from './maumau-session.mjs';
import {MauUI} from './maumau-ui.mjs';
import {CardStacks} from './card-stacks.mjs';
import {resolveCardSet} from './card-sets.mjs';
import {registerTavernControls,syncNativeControls} from './scene-controls.mjs';
import {KingsSession} from './kings-session.mjs';
import {KingsUI} from './kings-ui.mjs';
import {kingsNpcAction} from './kings-engine.mjs';
import {ThirteenSession} from './thirteen-session.mjs';
import {ThirteenUI} from './thirteen-ui.mjs';
import {thirteenNpcAction} from './thirteen-engine.mjs';
import {gameView} from './game-view.mjs';
import {InteractionQueue,farkleInteractionKey,gameInteractionKey,sameInteraction,inputContext,renderSurface,protectPanel} from './interaction-queue.mjs';
import {deliverConnection,connectionQuery,animationAudience,releaseDisconnected} from './connections.mjs';
import {KlippklappSession} from './klippklapp-session.mjs';
import {KlippklappUI} from './klippklapp-ui.mjs';
import {klippNpcAction} from './klippklapp-engine.mjs';
import {installPlayControls,renderPlayControls} from './play-controls.mjs';
import {CONTINUOUS_GAMES} from './continuous-play.mjs';
import {PokerSession} from './poker-session.mjs';
import {PokerUI} from './poker-ui.mjs';
import {pokerNpcAction} from './poker-engine.mjs';
import {divineBook,divineConfigs,divineEdit,divinePayload,divineRandom} from './divine-hand.mjs';
import {DivineUI,divineMenu,installDivineControl,showDivineSummary} from './divine-ui.mjs';
import {ParallelAalGate,aalProjection,aalParticipantState} from './parallel-aal-dice.mjs';
import {seventeenDiceState} from './seventeen-dice.mjs';
import {ParticipantDice,hideThrownEvent} from './participant-dice.mjs';
import {renderStartChoice,setStartChoice} from './start-choice.mjs';
import {AalstechenSession} from './aalstechen-session.mjs';
import {AalstechenUI} from './aalstechen-ui.mjs';
import {aalstechenNpcAction} from './aalstechen-engine.mjs';
import {MeiernSession} from './meiern-session.mjs';
import {MeiernUI} from './meiern-ui.mjs';
import {meiernNpcAction} from './meiern-engine.mjs';
import {prepareTokenState,tokenAction,tokenSnapshot,tokenGuard} from './game-tokens.mjs';
import {TokenUI,installTokenControls} from './token-ui.mjs';
import {SeventeenAnimationGate} from './seventeen-presentation.mjs';
import {SeventeenUI} from './seventeen-ui.mjs';
import {LiarsAnimationGate,LiarsPersistentDice,liarsDiceState,liarsDiceEvent} from './liars-dice.mjs';
import {HoardAnimationGate,hoardPublic,hoardDiceState} from './hoard-dice.mjs';
import {HIDDEN_GAMES,HiddenGameGate,HiddenPersistentDice,hiddenDiceState,hiddenRoll,hiddenView} from './hidden-games-dice.mjs';
import {GAME_CATALOG} from './game-catalog.mjs';
import {SchockenAnimationGate,schockenDiceState,schockenDiceEvent} from './schocken-dice.mjs';
import {SchockenPersistentDice,schockenRollPresentation,dicePresentationDiagnostics} from './schocken-presentation.mjs';
import {withScroll} from './scroll-state.mjs';
import {HELD_GAMES,HeldAnimationGate,heldState} from './held-dice.mjs';
import {FarkleAnimationGate,FarklePersistentDice} from './farkle-dice.mjs';
import {diceMenu} from './dice-diagnostics.mjs';
import {ChoSession} from './chohan.mjs';
import {ChoUI} from './chohan-ui.mjs';
import {DiceEvents,DiceAnimator} from './dice-animation.mjs';
import {OutcomeBets} from './outcome-bets.mjs';
import {BETA_GAMES} from './beta-games-engine.mjs';
import {BetaGameSession} from './beta-games-session.mjs';
import {BetaGameUI} from './beta-games-ui.mjs';
import {t,tr,labelName,translatedNames,logText} from './i18n.mjs';
import {create,act,view,DEFAULT_LABELS,valueName,npcAction,canTurnSix} from "./engine.mjs";
import {createNativeWindow,registerSidebar} from "./native-ui.mjs";
import {guideHTML,NAME_SETS} from "./guide.mjs";
import {checkFoundry} from "./compatibility.mjs";
import {announcement} from "./announcement.mjs";
import {FarkleSession} from './farkle-session.mjs';
import {FarkleUI} from './farkle-ui.mjs';
import {f,farkleError} from './farkle-text.mjs';
import {NEW_GAMES as ENGINE_GAMES,tavernNpcAction} from './tavern-engine.mjs';
import {farkleNpcAction} from './farkle-engine.mjs';
import {TavernSession} from './tavern-session.mjs';
import {KniffelUI} from './kniffel-ui.mjs';
import {TavernUI} from './tavern-ui.mjs';
import {BettingManager,COINS} from './wagers.mjs';
import {PrizeManager} from './prizes.mjs';
import {gameTitle,tavernError} from './tavern-text.mjs';
const NEW_GAMES=[...ENGINE_GAMES,'chohan','meiern','aalstechen','poker','klippklapp','thirteen','kings','maumau','lucky','swim','durak','connectfour','oldmaid','tictactoe','tictournament','morris','card21','dots','connecttournament','morristournament','dotstournament','arm','drink','eat','checkers','rps','matches','battleship','domino','mahjong','doppelkopf'];
const ID="taverngames", QUERY="taverngames.command", GRANT="taverngames.grant";
let state=null, capability=null, panel=null, queue=Promise.resolve(), busy=false;
let initialized=false, wasAuthority=false, savedExists=false, key=null;
let lastGM=null,moderation=null,launcher=null;
const apps=new Map();let guide=null;
const tokens=new Map(), history=[];
let connecting=null;
async function ensureCapability(gm){if(authority()||capability)return;if(!connecting)connecting=gm.query(QUERY,{action:'connect',user:game.user.id},{timeout:8000}).finally(()=>{connecting=null;});await connecting;}
const granting=new Map();
const queryGM=(gm,data,options)=>connectionQuery({ensure:()=>ensureCapability(gm),getToken:()=>capability,invalidate:token=>{if(capability===token)capability=null;},query:(payload,opts)=>gm.query(QUERY,payload,opts)},data,options);
const animationUsers=s=>animationAudience(s,game.users,primary()?.id);
async function refreshConnections(){if(!authority())return;const results=await Promise.all(game.users.filter(u=>u.active&&u.id!==game.user.id).map(grant));const failures=results.filter(r=>r===false).length;ui.notifications[failures?'warn':'info'](failures?f(`Verbindungen erneuert; ${failures} Benutzer derzeit nicht erreichbar.`,`Connections refreshed; ${failures} users currently unreachable.`):f('TavernGames-Verbindungen erneuert.','TavernGames connections refreshed.'));}
function connectionControl(root){if(!root||!game.user.isGM||root.querySelector('[data-connections-refresh]'))return;const b=button(root,f('Verbindungen erneuern','Refresh connections'),refreshConnections,!authority());b.dataset.connectionsRefresh='';}
function installConnectionControl(panel){const draw=panel.drawModeration.bind(panel);panel.drawModeration=(...args)=>{draw(...args);const key=panel.scope==='farkle'?'farkle-moderation':'moderation';connectionControl(panel.windows.get(key)?.root?.querySelector('.schocken-content'));};}
function releaseAnimationConnections(){
 if(releaseDisconnected(schockenGate,game.users))emitSchocken(state,state,'sync');
 if(releaseDisconnected(farkleGate,game.users))diceEvents.add('farkle',game.user.id,[],{farkle:{state:farkleSession.state,lock:farkleGate.project(farkleSession.state)}});
 releaseDisconnected(seventeenGate,game.users);releaseDisconnected(liarsGate,game.users);
 for(const scope of HIDDEN_GAMES)releaseDisconnected(hiddenGates[scope],game.users);
 for(const scope of HELD_GAMES)if(releaseDisconnected(heldGates[scope],game.users))diceEvents.add(scope,game.user.id,[],{held:{scope,state:scope==='hoard'?hoardPublic(sessions[scope].state):sessions[scope].state,lock:heldGates[scope].project(sessions[scope].state)}});
 for(const a of aalGate.entries.values())for(const id of [...a.pending])if(!game.users.get(id)?.active)aalGate.ack(sessions.aalstechen.state,a.id,id);
}
const announced=new Set();
const primary=()=>game.users.activeGM;
const authority=()=>primary()?.id===game.user.id;
const name=id=>state?.npcs?.[id] ?? game.users.get(id)?.name ?? id;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=t(text);if(cls)n.className=cls;return n;};
let capturedDice=null,hoardAnnouncement=null,armAnnouncement=null,armPreparing=null;
const secureSides=sides=>{const a=new Uint32Array(1),limit=Math.floor(4294967296/sides)*sides;do{crypto.getRandomValues(a);}while(a[0]>=limit);return a[0]%sides+1;};
let divineState=divineBook(),divineSource=null;
const randomSides=sides=>{const value=(divineSource??secureSides)(sides);capturedDice?.push({sides,value});return value;};
const randomDie=()=>randomSides(6);
const hasMessage=(flag,value)=>game.messages?.some(m=>(m.getFlag?.(ID,flag)??m.flags?.[ID]?.[flag])===value)??false;
let ledgerUnavailable=false;
const clients={},tavernBusy={},tavernRequests=new Map();const schockenRequests=new InteractionQueue();
let seventeenAnimating=false,seventeenPreparing=null;
const seventeenGate=new SeventeenAnimationGate({onClear:()=>sessions.seventeen.updateNpcWait()});
const gameEnabled=scope=>!GAME_CATALOG.find(entry=>entry.id===scope)?.beta||game.settings.get(ID,'betaTest')===true;
const diceEvents=new DiceEvents();
const schockenGate=new SchockenAnimationGate(),schockenPhases=new Map();let schockenVisual=null,schockenLatest=null;
const schockenPersistent=new ParticipantDice({game:()=>game,scope:'schocken'});

let liarsPreparing=false,liarsAnnouncement=null,liarsLatest=null;
const liarsPhases=new Map(),liarsPersistent=new ParticipantDice({game:()=>game,scope:'liars'});
const liarsGate=new LiarsAnimationGate({onClear:()=>{sessions.liars.updateNpcWait();void enqueue(async()=>{
 const message=liarsAnnouncement;liarsAnnouncement=null;
 if(message&&sessions.liars.state?.phase==='finished'&&sessions.liars.state.gameId===message.flags.taverngames.gameId&&!hasMessage('gameId',sessions.liars.state.gameId))await ChatMessage.create(message);
 await settleOutcome('liars');if(sessions.liars.state)emitLiars(sessions.liars.state,null,'sync');tavernUIs.liars.draw();
});}});
function liarsLock(raw){if(!game.settings.get(ID,'diceSoNiceBeta'))return null;const a=authority()?liarsGate.project(sessions.liars.state):raw?.liarsAnimation;return a&&Date.now()<a.until?a:null;}
function liarsProjected(){const raw=authority()?sessions.liars.project(game.user):clients.liars;if(liarsPreparing?.action==='roll')return {...raw,hands:Object.fromEntries(Object.entries(raw?.hands??{}).filter(([id])=>id!==liarsPreparing.actor)),animationPending:true,animationWaiting:true};const a=liarsLock(raw);if(!a)return raw;const next=structuredClone(raw),pending=liarsPhases.get(a.id)!=='done';if(next&&pending&&a.action==='roll')delete next.hands[a.actor];return {...next,animationPending:pending&&a.action==='roll',animationWaiting:true};}
function emitLiars(state,actor,action){for(const user of game.users.filter(u=>u.active)){const e=liarsDiceEvent(state,user,actor,action,liarsGate.project(state));diceEvents.add('liars',actor??user.id,e.dice,{privateTo:[user.id],liars:e.liars});}}
async function syncLiars(next,indices=null){let timer;try{await Promise.race([indices?liarsPersistent.beginRoll(next,indices):liarsPersistent.sync(next),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Liars dice API timeout')),8000);})]);}catch(error){console.warn('Taverngames: Liars dice',error);}finally{clearTimeout(timer);}}
async function liarsAction(actor,action,fn){
 if(['read','tokenRead','diceRead','diceDiagnostics','liarsAnimationAck','connect'].includes(action))return fn();
 const enabled=game.settings.get(ID,'diceSoNiceBeta')&&game.modules?.get('dice-so-nice')?.active;
 if(!enabled)return diceActionBase('liars',actor,action,fn);
 const before=sessions.liars.state,values=[];capturedDice=values;liarsPreparing={actor,action,before};
 try{const result=await fn(),after=sessions.liars.state;diceEvents.record('liars',action,values.length);
  if(before?.revision!==after?.revision){if(action==='roll'&&values.length||action==='challenge')liarsGate.open(after,actor,action,animationUsers(after));else if(['abort','next','lobby','restart'].includes(action))liarsGate.clear();emitLiars(after,actor,action);}return result;
 }finally{capturedDice=null;liarsPreparing=false;if(before?.revision!==sessions.liars.state?.revision)tavernUIs.liars.draw();}
}
async function presentLiars(event){const {state:next,animation:a,indices,action}=event.liars;
 if(!game.settings.get(ID,'diceSoNiceBeta'))return syncLiars(null);
 if(a&&(Date.now()>=a.until||liarsLatest&&liarsLatest.gameId!==next.gameId||liarsLatest?.round>next.round||liarsLatest?.sourcePhase==='aborted')){await requestFinance('liars','liarsAnimationAck',{id:a.id}).catch(()=>{});return;}
 if(a&&['roll','challenge'].includes(action)){
  liarsPhases.set(a.id,'rolling');tavernUIs.liars.draw();
  if(action==='roll'&&indices.length){await syncLiars(next,indices);const result=await diceAnimator.play(event);const live=liarsLatest??next;if(result==='confirmed'&&game.settings.get(ID,'diceSoNiceBeta')&&live.gameId===next.gameId&&live.round===next.round&&live.sourcePhase!=='aborted')liarsPersistent.capture(next,indices,event.id);}
  const live=liarsLatest??next;await syncLiars(game.settings.get(ID,'diceSoNiceBeta')&&live.gameId===next.gameId&&live.round===next.round&&live.sourcePhase!=='aborted'?next:null);
  liarsPhases.set(a.id,'done');if(liarsPhases.size>80)liarsPhases.delete(liarsPhases.keys().next().value);await requestFinance('liars','liarsAnimationAck',{id:a.id}).catch(()=>{});
 }else if(!liarsLatest||next.revision>=liarsLatest.revision)await syncLiars(next);
 tavernUIs.liars.draw();if(!authority()&&!a)void requestTavern('liars','read');
}

const aalGate=new ParallelAalGate({onClear:()=>{sessions.aalstechen.updateNpcWait();void enqueue(async()=>{if(aalGate.active(sessions.aalstechen.state).length)return;const message=aalAnnouncement;aalAnnouncement=null;if(message&&sessions.aalstechen.state?.phase==='finished'&&message.flags.taverngames.gameId===sessions.aalstechen.state.gameId&&!hasMessage('gameId',message.flags.taverngames.gameId))await ChatMessage.create(message);await settleOutcome('aalstechen');tavernUIs.aalstechen.draw();});}});
let aalPreparing=false,aalPreview=null;
function projectedAal(){const s=authority()?sessions.aalstechen.state:clients.aalstechen;return aalProjection(s,game.settings.get(ID,'diceSoNiceBeta')?(authority()?[...aalGate.project(s),...(aalPreview?[aalPreview]:[])]:s?.aalAnimations??[]):[]);}
async function aalDiceAction(actor,action,fn){if(['read','tokenRead','diceRead','connect','aalAnimationAck'].includes(action))return fn();const before=structuredClone(sessions.aalstechen.state),values=[];capturedDice=values;const enabled=game.settings.get(ID,'diceSoNiceBeta')&&game.modules?.get('dice-so-nice')?.active;aalPreparing=enabled&&action==='roll';if(aalPreparing&&before)aalPreview={gameId:before.gameId,round:before.round,actor,until:Date.now()+15000,beforeLast:structuredClone(before.last[actor]??null),beforeRemaining:structuredClone(before.remaining[actor]??[])};
 try{const result=await fn(),after=sessions.aalstechen.state;if(after?.revision!==before?.revision&&enabled){let animations;if(action==='roll'&&values.length)animations=aalGate.open(before,after,actor,animationUsers(after));else{if(['abort','lobby','restart','next'].includes(action))aalGate.clear();animations=aalGate.project(after);}diceEvents.add('aalstechen',actor,values,{aal:{action,state:after,animations}});}return result;}finally{capturedDice=null;aalPreparing=false;aalPreview=null;}}
async function presentAal(event,play){const {state:next,action,animations}=event.aal;if(!game.settings.get(ID,'diceSoNiceBeta'))return heldRenderers.aalstechen.clear();if(!authority()&&next.revision>=(clients.aalstechen?.revision??-1))clients.aalstechen={...next,aalAnimations:animations};const animation=animations.find(a=>a.actor===event.actor&&a.round===next.round),visual=aalParticipantState(next,event.actor);if(action==='roll'&&animation){
 if(Date.now()>=animation.until)return;await heldRenderers.aalstechen.beginRoll(visual,visual.cup.dice.map((_,i)=>i));await play();const live=authority()?sessions.aalstechen.state:clients.aalstechen;if(live?.gameId===next.gameId&&live.round===next.round&&live.phase!=='aborted'){heldRenderers.aalstechen.capture(visual,visual.cup.dice.map((_,i)=>i),event.id);await heldRenderers.aalstechen.sync(visual);}const ack=await requestFinance('aalstechen','aalAnimationAck',{id:animation.id}).catch(()=>null);if(!authority()&&ack&&clients.aalstechen?.gameId===next.gameId)clients.aalstechen={...clients.aalstechen,aalAnimations:ack.animations};
 }else if(!['rolling','roundEnd','betting','finished'].includes(next.phase)||action==='next')await heldRenderers.aalstechen.clear();tavernUIs.aalstechen.draw();}
const seventeenPersistent=new ParticipantDice({game:()=>game,scope:'seventeen'});
async function syncSeventeen(){if(!game.settings.get(ID,'diceSoNiceBeta'))return seventeenPersistent.clear();const s=authority()?seventeenGate.project(sessions.seventeen.state,game.user):clients.seventeen;if(s&&!s.animationPending)await seventeenPersistent.sync(seventeenDiceState(s,game.user));}
const hiddenPreparing={},hiddenLatest={},hiddenMessages={},hiddenGatePhases=new Map();
const hiddenRenderers=Object.fromEntries(HIDDEN_GAMES.map(scope=>[scope,new ParticipantDice({game:()=>game,scope})]));
const hiddenGates=Object.fromEntries(HIDDEN_GAMES.map(scope=>[scope,new HiddenGameGate({onClear:()=>void enqueue(()=>finishHidden(scope))})]));
async function finishHidden(scope){const s=scopeState(scope),message=hiddenMessages[scope];delete hiddenMessages[scope];
 if(message&&((s?.gameId===message.flags.taverngames.gameId&&s.phase==='finished')||(scope==='thirteen'&&s?.phase==='roundEnd'&&message.flags.taverngames.gameId===s.gameId+':pot:'+s.rollNumber))&&!hasMessage('gameId',message.flags.taverngames.gameId))await ChatMessage.create(message);
 await settleOutcome(scope);
 if(scope==='lottery'&&s?.phase==='finished'&&s.winners?.length&&s.prizeUuid)try{await deliverPrize(s,game.user);}catch(e){ui.notifications.warn(tavernError(e.message));}
 if(['meiern','poker','klippklapp','thirteen','kings'].includes(scope))sessions[scope].updateNpcWait();if(s)emitHidden(scope,s,'sync');tavernUIs[scope].draw();
}
function emitHidden(scope,s,action){for(const user of game.users.filter(u=>u.active)){const next=hiddenDiceState(s,user);diceEvents.add(scope,next.participant??user.id,[],{privateTo:[user.id],hidden:{scope,state:next,action,animation:hiddenGates[scope].project(s)}});}}
function hiddenLock(scope,raw){if(!game.settings.get(ID,'diceSoNiceBeta'))return null;const a=authority()?hiddenGates[scope].project(scopeState(scope)):raw?.hiddenAnimation;return a&&Date.now()<a.until?a:null;}
function hiddenProjected(scope){const raw=authority()?hiddenView(scopeState(scope),game.user):clients[scope];if(hiddenPreparing[scope])return {...hiddenView(hiddenPreparing[scope],game.user),animationPending:true,animationWaiting:true};const a=hiddenLock(scope,raw);if(!a)return raw;return {...(authority()?hiddenView(hiddenGates[scope].before,game.user):raw.hiddenBefore??raw),animationPending:hiddenGatePhases.get(a.id)!=='done',animationWaiting:true};}
async function syncHidden(scope,s,indices=null,retarget=false){let timer;try{await Promise.race([retarget?hiddenRenderers[scope].retarget(s):indices?hiddenRenderers[scope].beginRoll(s,indices):hiddenRenderers[scope].sync(s),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Hidden dice API timeout')),1000);})]);}catch(e){console.warn('Taverngames: hidden dice',e);}finally{clearTimeout(timer);}}
async function hiddenAction(scope,actor,action,fn){if(['read','tokenRead','diceRead','diceDiagnostics','hiddenAnimationAck','connect'].includes(action))return fn();const before=structuredClone(scopeState(scope)),values=[];capturedDice=values;const enabled=game.settings.get(ID,'diceSoNiceBeta')&&game.modules?.get('dice-so-nice')?.active;
 if(enabled&&['roll','draw'].includes(action))hiddenPreparing[scope]=before;
 try{const result=await fn(),after=scopeState(scope);diceEvents.record(scope,action,values.length);if(enabled&&after?.revision!==before?.revision){if(values.length&&['roll','draw'].includes(action))hiddenGates[scope].open(before,after,animationUsers(after));else if(['abort','lobby','restart'].includes(action))hiddenGates[scope].clear();emitHidden(scope,after,action);}return result;
 }finally{capturedDice=null;delete hiddenPreparing[scope];if(before?.revision!==scopeState(scope)?.revision)tavernUIs[scope].draw();}}
async function presentHidden(event){const {scope,state:next,action,animation:a}=event.hidden;if(!HIDDEN_GAMES.includes(scope))return;if(!game.settings.get(ID,'diceSoNiceBeta'))return syncHidden(scope,null);
 const latest=hiddenLatest[scope];if(latest&&latest.revision>next.revision){if(a&&['roll','draw'].includes(action))await requestFinance(scope,'hiddenAnimationAck',{id:a.id}).catch(()=>{});return;}
 const roll=['roll','draw'].includes(action)&&a&&Date.now()<a.until;
 if(roll){hiddenGatePhases.set(a.id,'rolling');tavernUIs[scope].draw();await syncHidden(scope,next,next.indices??[0,1]);const result=next.cup?await diceAnimator.play(hiddenRoll(event)):null;
  const current=hiddenLatest[scope]??next,valid=game.settings.get(ID,'diceSoNiceBeta')&&current.gameId===next.gameId&&current.phase==='playing';
  if(valid&&result==='confirmed')hiddenRenderers[scope].capture(next,next.indices??[0,1],event.id);await syncHidden(scope,valid?next:null);hiddenGatePhases.set(a.id,'done');if(hiddenGatePhases.size>80)hiddenGatePhases.delete(hiddenGatePhases.keys().next().value);
  await requestFinance(scope,'hiddenAnimationAck',{id:a.id}).catch(()=>{});
 }else await syncHidden(scope,next,null,true);
 tavernUIs[scope].draw();if(!authority())void requestTavern(scope,'read');
}
function schockenLock(){if(!game.settings.get(ID,'diceSoNiceBeta'))return null;const a=authority()?schockenGate.project(state):Object.hasOwn(state??{},'schockenAnimation')?state.schockenAnimation:schockenVisual?.animation;return a&&Date.now()<a.until&&a.gameId===state?.gameId?a:null;}
async function syncSchocken(next,indices=null,retarget=false){let timer;try{await Promise.race([retarget?schockenPersistent.retarget(next):indices?schockenPersistent.beginRoll(next,indices):schockenPersistent.sync(next),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Schocken dice API timeout')),1000);})]);}catch(error){console.warn('Taverngames: Schocken 3D',error);}finally{clearTimeout(timer);}}
function emitSchocken(before,after,action){for(const user of game.users.filter(u=>u.active)){const e=schockenDiceEvent(before,after,user,action,schockenGate.project(after));diceEvents.add('schocken',e.actor,e.dice,{privateTo:[user.id],schocken:e.schocken});}}
async function schockenAction(actor,action,fn){
 if(['read','tokenRead','diceRead','diceDiagnostics','schockenAnimationAck','connect'].includes(action))return fn();
 const before=structuredClone(state),values=[];capturedDice=values;
 try{const result=await fn();diceEvents.record('schocken',action,values.length);
  if(state?.revision!==before?.revision&&game.settings.get(ID,'diceSoNiceBeta')&&game.modules?.get('dice-so-nice')?.active){
   if(['roll','hold','return','six','reveal'].includes(action)){const lock=schockenGate.open(state,animationUsers(state));if(action!=='roll')schockenPhases.set(lock.id,'display');}
   else if(['finish','abort','undo','start','lobby','begin','nextHalf'].includes(action))schockenGate.clear();
   emitSchocken(before,state,action);
  }return result;
 }finally{capturedDice=null;if(panel||moderation)draw();}
}
async function presentSchocken(event,play){
 const data=event.schocken,next=data.state,a=data.animation;
 if(!game.settings.get(ID,'diceSoNiceBeta'))return syncSchocken(null);
 const knownAtStart=state?.revision>=next?.revision?schockenDiceState(state,game.user):next,newest=(schockenLatest?.revision??-1)>=(knownAtStart?.revision??-1)?schockenLatest:knownAtStart;
 if(a&&(Date.now()>=a.until||newest?.revision>next?.revision&&(newest.gameId!==next.gameId||newest.turnNumber!==next.turnNumber||newest.phase!=='playing'))){await syncSchocken(null);await requestFinance('schocken','schockenAnimationAck',{id:a.id}).catch(()=>{});return;}
 if(next?.revision<(schockenVisual?.state?.revision??-1)){if(a&&['roll','hold','return','six','reveal'].includes(data.action))await requestFinance('schocken','schockenAnimationAck',{id:a.id}).catch(()=>{});return;}
 schockenVisual=data;if(!authority()&&next?.phase==='aborted'&&state?.gameId===next.gameId&&state.revision<=next.revision)state={...state,phase:'aborted',revision:next.revision,cup:null,results:[],lastResults:[],paused:true,schockenAnimation:null};if(!authority()&&state?.gameId===next?.gameId&&state.revision<=next.revision)state={...state,schockenAnimation:a};
 if(data.action==='undo'){await schockenPersistent.clear();draw();return;}
 const animate=a&&['roll','hold','return','six','reveal'].includes(data.action)&&schockenPhases.get(a.id)!=='done';
 if(animate){schockenPhases.set(a.id,data.action==='roll'?'rolling':'display');draw();
  if(data.action==='roll'){
   await syncSchocken(next,data.indices);const result=await diceAnimator.play(schockenRollPresentation(event));
   if(result==='confirmed'&&game.settings.get(ID,'diceSoNiceBeta'))schockenPersistent.capture(next,data.indices,event.id);
  }else await syncSchocken(next,null,true);
  const known=state?.gameId===next?.gameId&&state.revision>=next.revision?schockenDiceState(state,game.user):next,live=(schockenLatest?.revision??-1)>=(known?.revision??-1)?schockenLatest:known;await syncSchocken(game.settings.get(ID,'diceSoNiceBeta')&&live?.gameId===next?.gameId&&live.turnNumber===next?.turnNumber&&live.phase==='playing'?next:null);
  const ack=await requestFinance('schocken','schockenAnimationAck',{id:a.id}).catch(()=>null);if(!authority()&&state?.schockenAnimation?.id===a.id&&ack)state={...state,schockenAnimation:ack.animation};
  schockenPhases.set(a.id,'done');if(schockenPhases.size>80)schockenPhases.delete(schockenPhases.keys().next().value);
 }else await syncSchocken(next);
 draw();
}
const farkleGate=new FarkleAnimationGate();
const heldGates=Object.fromEntries(HELD_GAMES.map(scope=>[scope,new (scope==='hoard'?HoardAnimationGate:HeldAnimationGate)({onClear:()=>{if(scope==='aalstechen'){sessions.aalstechen.updateNpcWait();void enqueue(async()=>{const message=aalAnnouncement;aalAnnouncement=null;if(message&&sessions.aalstechen.state?.phase==='finished'&&sessions.aalstechen.state.gameId===message.flags.taverngames.gameId&&!hasMessage('gameId',message.flags.taverngames.gameId))await ChatMessage.create(message);await settleOutcome('aalstechen');});}if(scope==='pig')sessions.pig.updateNpcWait();if(scope==='hoard'){sessions.hoard.updateNpcWait();void enqueue(async()=>{const message=hoardAnnouncement;hoardAnnouncement=null;if(message&&sessions.hoard.state?.phase==='finished'&&sessions.hoard.state.gameId===message.flags.taverngames.gameId&&!hasMessage('gameId',message.flags.taverngames.gameId))await ChatMessage.create(message);await settleOutcome('hoard');});}}})])),heldPreparing={},heldPhases=new Map(),heldRenderers=Object.fromEntries(HELD_GAMES.map(scope=>[scope,new ParticipantDice({game:()=>game,scope})]));
let aalAnnouncement=null;
let farklePreparing=null;const farklePhases=new Map();
const farklePersistent=new ParticipantDice({scope:'farkle',game:()=>game,warn:()=>ui.notifications.warn(f('Taverngames: Liegende 3D-Würfel benötigen die geprüfte Dice-So-Nice-Schnittstelle 6.4.4.','Taverngames: held 3D dice require the checked Dice So Nice 6.4.4 API.'))});
const diceAnimator=new DiceAnimator({game:()=>game,present:presentDice,enabled:()=>game.settings.get(ID,'diceSoNiceBeta')===true,warn:()=>ui.notifications.warn(f('Taverngames: Dice-So-Nice-Animation nicht verfügbar. Die normale Würfeldarstellung bleibt aktiv.','Taverngames: Dice So Nice animation unavailable. Standard dice display remains active.'))});
let dicePolling=false;
async function pollDice(){if(dicePolling||!primary()||game.settings.get(ID,'diceSoNiceBeta')!==true)return;dicePolling=true;try{const batch=await requestFinance('schocken','diceRead',{after:diceAnimator.cursor});for(const event of batch?.events??[]){const next=event.schocken?.state;if(next&&next.revision>=(schockenLatest?.revision??-1))schockenLatest=next;const h=event.held;if(!authority()&&h?.scope==='hoard'&&h.state?.revision>=(clients.hoard?.revision??-1)){clients.hoard={...h.state,animation:h.animation??h.lock??null};if(h.state.phase==='aborted')tavernUIs.hoard.draw();}}for(const event of batch?.events??[]){const h=event.hidden;if(h?.state&&h.state.revision>=(hiddenLatest[h.scope]?.revision??-1)){hiddenLatest[h.scope]=h.state;if(!authority()&&h.state.sourcePhase==='aborted'&&clients[h.scope]?.gameId===h.state.gameId){clients[h.scope]={...clients[h.scope],phase:'aborted',revision:h.state.revision,hiddenAnimation:null};tavernUIs[h.scope].draw();}}}for(const event of batch?.events??[]){const l=event.liars?.state;if(l&&l.revision>=(liarsLatest?.revision??-1)){liarsLatest=l;liarsPersistent.latest=l;if(!authority()&&l.sourcePhase==='aborted'&&clients.liars?.gameId===l.gameId){clients.liars={...clients.liars,phase:'aborted',revision:l.revision,liarsAnimation:null};tavernUIs.liars.draw();}}}diceAnimator.consume(batch);}catch{diceAnimator.stats.status='connection-error';diceAnimator.stats.errors++;}finally{dicePolling=false;}}
function farkleProjected(){const raw=authority()?farkleSession.state:farkleClient;if(farklePreparing)return {...farklePreparing,animationPending:true};const a=authority()?farkleGate.project(raw):raw?.animation;if(!a||Date.now()>=a.until||!game.settings.get(ID,'diceSoNiceBeta')||raw?.phase==='aborted')return raw;const phase=farklePhases.get(a.id);if(phase==='done')return {...raw,animationWaiting:false,animationNextWaiting:true};return {...structuredClone(phase==='bust'?a.preview:a.before),animationPending:phase!=='bust',animationBust:phase==='bust',animationWaiting:true};}
const waitDice=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function safeFarkleSync(state,indices=null){let timer;try{await Promise.race([indices?farklePersistent.beginRoll(state,indices):farklePersistent.sync(state),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Held dice API timeout')),1000);})]);}catch(error){console.warn('Taverngames: held 3D dice failed',error);}finally{clearTimeout(timer);}}
const armGate=new ArmAnimationGate({onClear:()=>{sessions.arm.wait=Date.now()+1200;tavernUIs.arm.draw();void enqueue(async()=>{const message=armAnnouncement;armAnnouncement=null;if(message&&sessions.arm.state?.phase==='finished'&&sessions.arm.state.gameId===message.flags.taverngames.gameId&&!hasMessage('gameId',message.flags.taverngames.gameId))await ChatMessage.create(message);await settleOutcome('arm');});}});

const endurancePreparing={},enduranceAnnouncements={};
const enduranceGates=Object.fromEntries(['drink','eat'].map(scope=>[scope,new ArmAnimationGate({view:enduranceView,onClear:()=>{sessions[scope].wait=Date.now()+1200;tavernUIs[scope].draw();void enqueue(async()=>{const message=enduranceAnnouncements[scope];delete enduranceAnnouncements[scope];if(message&&sessions[scope].state?.phase==='finished'&&sessions[scope].state.gameId===message.flags.taverngames.gameId&&!hasMessage('gameId',message.flags.taverngames.gameId))await ChatMessage.create(message);await settleOutcome(scope);});}})]));
function enduranceProjected(scope,s,user){if(game.settings.get(ID,'diceSoNiceBeta'))return enduranceGates[scope].project(s,user,endurancePreparing[scope]);enduranceGates[scope].clear();return enduranceView(s,user);}
async function enduranceDiceAction(scope,actor,action,fn){const before=structuredClone(sessions[scope].state),values=[];capturedDice=values;const enabled=game.settings.get(ID,'diceSoNiceBeta')&&game.modules?.get('dice-so-nice')?.active;if(action==='roll'&&enabled)endurancePreparing[scope]=before;try{const result=await fn();if(enabled&&action==='roll'&&values.length){const id=enduranceGates[scope].open(before,sessions[scope].state,animationUsers(sessions[scope].state));diceEvents.add(scope,actor,values,{arm:{id}});}else if(['abort','lobby','restart'].includes(action))enduranceGates[scope].clear();return result;}finally{capturedDice=null;delete endurancePreparing[scope];if(!values.length&&enduranceAnnouncements[scope])void enqueue(async()=>{const message=enduranceAnnouncements[scope];delete enduranceAnnouncements[scope];if(message&&sessions[scope].state?.phase==='finished'&&sessions[scope].state.gameId===message.flags.taverngames.gameId&&!hasMessage('gameId',message.flags.taverngames.gameId))await ChatMessage.create(message);await settleOutcome(scope);});}}
function armProjected(s,user){if(game.settings.get(ID,'diceSoNiceBeta'))return armGate.project(s,user,armPreparing);armGate.clear();return armView(s,user);}
let hoardDisplay=null;
function heldProjected(scope){const s=heldProjectedRaw(scope);return scope==='hoard'?projectHoardResult(s,hoardDisplay):s;}
function heldProjectedRaw(scope){const raw=authority()?(scope==='hoard'?sessions.hoard.project(game.user):sessions[scope].state):clients[scope],before=heldPreparing[scope];if(before)return {...before,animationPending:true,animationWaiting:true};const a=authority()?heldGates[scope].project(raw):raw?.animation;if(!a||Date.now()>=a.until||!game.settings.get(ID,'diceSoNiceBeta')||raw?.phase==='aborted')return raw;if(heldPhases.get(a.id)==='done')return {...raw,animationWaiting:false,animationNextWaiting:true};return {...a.before,animationPending:true,animationWaiting:true};}
async function syncHeld(scope,state,indices=null){let timer;try{await Promise.race([indices?heldRenderers[scope].beginRoll(scope==='hoard'?hoardDiceState(state):heldState(state),indices):heldRenderers[scope].sync(scope==='hoard'?hoardDiceState(projectHoardResult(state,hoardDisplay)):heldState(state)),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Held dice API timeout')),1000);})]);}catch(error){console.warn('Taverngames: held dice API',error);}finally{clearTimeout(timer);}}
async function presentHeld(event,play){const {scope,animation:a,state:next}=event.held;if(!HELD_GAMES.includes(scope))return;if(!game.settings.get(ID,'diceSoNiceBeta'))return syncHeld(scope,null);if(!authority()&&next&&next.revision>=(clients[scope]?.revision??-1))clients[scope]={...next,animation:a??event.held.lock??null};
 if(!a){const current=authority()?sessions[scope].state:clients[scope];await syncHeld(scope,scope==='hoard'&&current?.revision>=next?.revision?current:next);tavernUIs[scope].draw();return;}
 const live=authority()?sessions[scope].state:clients[scope];if(live?.gameId!==a.gameId||live?.phase==='aborted'||Date.now()>=a.until){await requestFinance(scope,'heldAnimationAck',{id:a.id}).catch(()=>{});return;}
 heldPhases.set(a.id,'rolling');tavernUIs[scope].draw();await syncHeld(scope,a.preview,a.indices);const result=await play();if(scope==='hoard'){const current=authority()?sessions.hoard.state:clients.hoard;if(!game.settings.get(ID,'diceSoNiceBeta')||current?.gameId!==a.gameId||current?.phase==='aborted')return syncHeld(scope,null);}if(result==='confirmed')heldRenderers[scope].capture(scope==='hoard'?hoardDiceState(a.preview):heldState(a.preview),a.indices,event.id);if(scope==='hoard'){hoardDisplay={id:next.hoardResultId,until:Date.now()+3000};heldPhases.set(a.id,'done');await syncHeld(scope,next);tavernUIs.hoard.draw();await new Promise(resolve=>setTimeout(resolve,3000));const current=authority()?sessions.hoard.state:clients.hoard;if(current?.gameId===a.gameId&&current.hoardResultId===next.hoardResultId){await heldRenderers.hoard.clear();hideThrownEvent(game,event.id);}}const acknowledgement=requestFinance(scope,'heldAnimationAck',{id:a.id}).catch(()=>null);await syncHeld(scope,game.settings.get(ID,'diceSoNiceBeta')?(authority()?sessions[scope].state:clients[scope]):null);const ack=await acknowledgement;if(!authority()&&clients[scope]?.animation?.id===a.id&&ack)clients[scope]={...clients[scope],animation:ack.animation};heldPhases.set(a.id,'done');if(heldPhases.size>80)heldPhases.delete(heldPhases.keys().next().value);tavernUIs[scope].draw();}
async function heldAction(scope,actor,action,fn){const before=structuredClone(sessions[scope].state),values=[];capturedDice=values;const enabled=game.settings.get(ID,'diceSoNiceBeta')&&game.modules?.get('dice-so-nice')?.active;if(['roll','resolveGuess'].includes(action)&&enabled)heldPreparing[scope]=scope==='hoard'?hoardPublic(before):before;
 try{const result=await fn();diceEvents.record(scope,action,values.length);const after=sessions[scope].state;if(enabled&&after?.revision!==before?.revision){if(['roll','resolveGuess'].includes(action)&&values.length){const animation=heldGates[scope].open(before,after,values,animationUsers(after));diceEvents.add(scope,actor,scope==='kniffel'&&after.variant==='extreme'?values.map(d=>d.sides===10?{...d,zeroBased:true}:d):values,{held:{scope,animation,state:scope==='hoard'?hoardPublic(after):after}});}else{if(['abort','lobby','restart','undo'].includes(action))heldGates[scope].clear();diceEvents.add(scope,actor,[],{held:{scope,state:scope==='hoard'?hoardPublic(after):after,lock:heldGates[scope].project(after)}});}}return result;}finally{capturedDice=null;delete heldPreparing[scope];if(!['read','heldAnimationAck'].includes(action)&&before?.revision!==sessions[scope].state?.revision)tavernUIs[scope].draw();}}
async function presentDice(event,play){
 if(event.arm){const scope=event.scope;try{await play();}finally{hideThrownEvent(game,event.id);const response=await requestFinance(scope,'armAnimationAck',{id:event.arm.id}).catch(()=>null);if(!authority()&&response)clients[scope]=response;tavernUIs[scope].draw();}return;}
 if(event.lucky){await play();const result=await requestFinance('lucky','luckyAnimationAck',{id:event.lucky.id}).catch(()=>null);if(!authority()&&result)clients.lucky=result;tavernUIs.lucky.draw();return;}

 if(event.aal)return presentAal(event,play);
 if(event.scope==='seventeen'){seventeenAnimating=true;tavernUIs.seventeen.drawTable();try{const state=authority()?sessions.seventeen.state:clients.seventeen;if(state?.phase==='aborted'||event.seventeen&&Date.now()>=event.seventeen.until||event.seventeen&&state&&state.gameId!==event.seventeen.gameId)return;return await play();}finally{hideThrownEvent(game,event.id);if(event.seventeen){const next=await requestFinance('seventeen','seventeenAnimationAck',{id:event.seventeen.id}).catch(()=>null);if(!authority()&&next?.game==='seventeen')clients.seventeen=next;}seventeenAnimating=false;await syncSeventeen();tavernUIs.seventeen.drawTable();}}
 if(event.liars)return presentLiars(event);
 if(event.hidden)return presentHidden(event);
 if(event.schocken)return presentSchocken(event,play);
 if(event.held)return presentHeld(event,play);
 if(!event.farkle)return play();const data=event.farkle;
 if(!game.settings.get(ID,'diceSoNiceBeta')){await safeFarkleSync(null);return;}
 if(!authority()&&data.state&&data.state.revision>=(farkleClient?.revision??-1))farkleClient={...data.state,animation:data.animation??data.lock??null};
 if(data.animation){
  const a=data.animation,live=authority()?farkleSession.state:farkleClient;if(live?.gameId!==a.gameId||live?.phase==='aborted'||Date.now()>=a.until){await requestFinance('farkle','farkleAnimationAck',{id:a.id}).catch(()=>{});return;}farklePhases.set(a.id,'rolling');farkleUI.draw();
  await safeFarkleSync(a.preview,a.indices);const result=await play();
  if(result==='confirmed'&&!a.bust)farklePersistent.capture(a.preview,a.indices,event.id);
  
  const current=authority()?farkleSession.state:farkleClient;
  if(current?.gameId===a.gameId&&current.phase!=='aborted'&&game.settings.get(ID,'diceSoNiceBeta')&&a.bust){farklePhases.set(a.id,'bust');farkleUI.draw();await waitDice(2000);}
  if(a.bust){hideThrownEvent(game,event.id);await farklePersistent.discardUnheld(a.preview);}
  // Animation has finished; copying inert display pieces need not delay the ACK.
  const acknowledgement=requestFinance('farkle','farkleAnimationAck',{id:a.id}).catch(()=>null);
  await safeFarkleSync(game.settings.get(ID,'diceSoNiceBeta')?(authority()?farkleSession.state:farkleClient):null);
  hideThrownEvent(game,event.id);const ack=await acknowledgement;if(!authority()&&farkleClient?.animation?.id===a.id&&ack)farkleClient={...farkleClient,animation:ack.animation};farklePhases.set(a.id,'done');if(farklePhases.size>40)farklePhases.delete(farklePhases.keys().next().value);farkleUI.draw();
 }else{await safeFarkleSync(data.state);farkleUI.draw();}
}
async function diceAction(scope,actor,action,fn,args={}){
 const previous=divineSource;let selected;
 divineSource=sides=>{selected??=['arm','drink','eat'].includes(scope)?contestDiceRandom({state:scopeState(scope),actor,action,config:divineConfigs(divineState,scope,scopeState(scope)),raw:secureSides}):divineRandom({scope,state:scopeState(scope),actor,action,args,config:divineConfigs(divineState,scope,scopeState(scope)),raw:secureSides});return selected(sides);};
 try{return await diceActionInternal(scope,actor,action,fn);}finally{divineSource=previous;}
}
async function diceActionInternal(scope,actor,action,fn){
 if(action?.startsWith('divine'))return fn();
 if(action==='tokenRead')return fn();
 if(scope==='aalstechen')return aalDiceAction(actor,action,fn);
 if(scope==='liars')return liarsAction(actor,action,fn);
 if(HIDDEN_GAMES.includes(scope))return hiddenAction(scope,actor,action,fn);
 if(scope==='schocken')return schockenAction(actor,action,fn);
 if(scope==='seventeen')return seventeenDiceAction(actor,action,fn);
 if(HELD_GAMES.includes(scope))return heldAction(scope,actor,action,fn);
 if(scope!=='farkle')return diceActionBase(scope,actor,action,fn);
 const before=structuredClone(farkleSession.state),values=[];capturedDice=values;
 const enabled=game.settings.get(ID,'diceSoNiceBeta')===true&&game.modules?.get('dice-so-nice')?.active===true;
 if(action==='roll'&&enabled)farklePreparing=before;
 try{const result=await fn();diceEvents.record(scope,action,values.length);
  const after=farkleSession.state;
  if(enabled&&after?.revision!==before?.revision){
   if(action==='roll'&&values.length){const animation=farkleGate.open(before,after,values,animationUsers(after));diceEvents.add(scope,actor,values,{farkle:{animation,state:after}});}
   else{if(['abort','lobby','restart','undo'].includes(action))farkleGate.clear();diceEvents.add(scope,actor,[],{farkle:{state:after,lock:farkleGate.project(after)}});}
  }
  return result;
 }finally{capturedDice=null;farklePreparing=null;if(action!=='read'&&action!=='diceRead'&&action!=='diceDiagnostics'&&action!=='farkleAnimationAck')farkleUI.draw();}
}
function seventeenProjected(){const s=authority()?(seventeenPreparing?{...sessions.seventeen.project(game.user),...seventeenGate.project(seventeenPreparing,game.user),animationPending:true,animationWaiting:true}:seventeenGate.project(sessions.seventeen.state,game.user)):clients.seventeen;return s?{...s,localAnimation:seventeenAnimating}:null;}
async function seventeenDiceAction(actor,action,fn){
 if(['read','tokenRead','diceRead','diceDiagnostics','connect','seventeenAnimationAck'].includes(action))return fn();if(['begin','bankRoll'].includes(action))actor='@bank';const before=structuredClone(sessions.seventeen.state),values=[];capturedDice=values;const animated=game.settings.get(ID,'diceSoNiceBeta')&&game.modules?.get('dice-so-nice')?.active;
 if(animated&&['begin','roll','bankRoll'].includes(action))seventeenPreparing=before;
 try{const result=await fn(),after=sessions.seventeen.state;if(after?.revision!==before?.revision){if(['abort','lobby','restart','undo'].includes(action))seventeenGate.clear();if(animated&&['begin','roll','bankRoll'].includes(action)){const dice=values.filter(d=>[6,8,12].includes(d.sides));if(dice.length){diceEvents.record('seventeen',action,dice.length);const privateTo=action==='begin'?game.users.filter(u=>u.active&&u.isGM).map(u=>u.id):action==='roll'&&!before.hands[actor]?.length?[actor,...(before.npcs[actor]&&before.npcManual[actor]?[game.user.id]:[])]:null,recipients=game.users.filter(u=>u.active&&(!privateTo||privateTo.includes(u.id))).map(u=>u.id),animation=seventeenGate.open(after,actor,action,recipients.filter(id=>animationUsers(after).includes(id)));for(const id of recipients)diceEvents.add('seventeen',actor,dice,{privateTo:[id],seventeen:animation});}}}return result;
 }finally{capturedDice=null;seventeenPreparing=null;if(before?.revision!==sessions.seventeen.state?.revision)tavernUIs.seventeen.draw();}
}
async function diceActionBase(scope,actor,action,fn){if(['drink','eat'].includes(scope))return enduranceDiceAction(scope,actor,action,fn);if(['maumau','swim','durak','oldmaid','tictactoe','tictournament','morris','card21','dots','connectfour','connecttournament','morristournament','dotstournament','checkers','rps','matches','battleship','domino','mahjong','doppelkopf'].includes(scope))return fn();const beforeArm=scope==='arm'?structuredClone(sessions.arm.state):null;const values=[];capturedDice=values;if(scope==='arm'&&action==='roll'&&game.settings.get(ID,'diceSoNiceBeta'))armPreparing=beforeArm;try{const result=await fn();diceEvents.record(scope,action,values.length);if(game.settings.get(ID,'diceSoNiceBeta')===true){const current=scopeState(scope);if(scope==='arm'){if(action==='roll'&&values.length){const id=armGate.open(beforeArm,current,animationUsers(current));diceEvents.add(scope,actor,values,{arm:{id}});}else if(['abort','lobby','restart'].includes(action))armGate.clear();return result;}if(scope==='lucky'){if(values.length){const start=(current.hands[actor]?.length??values.length)-values.length;for(const u of game.users.filter(u=>u.active)){const own=u.id===actor||u.isGM&&current.npcs[actor]&&current.npcManual[actor];diceEvents.add(scope,actor,values.map((d,i)=>own||current.revealed[actor]?.[start+i]?d:{sides:d.sides,value:1,blank:true}),{privateTo:[u.id],lucky:sessions.lucky.rollAnimation?{id:sessions.lucky.rollAnimation.id}:null});}}if(action==='reveal'){const dice=current.hands[actor]?.filter((v,index)=>current.revealed[actor]?.[index]).map(value=>({sides:6,value}))??[];diceEvents.add(scope,actor,dice);}return result;}if(['roll','draw','resolveGuess'].includes(action)){let privateTo=null;if(scope==='liars')privateTo=[actor,...(current?.npcs?.[actor]&&current?.npcManual?.[actor]?[game.user.id]:[])];if(scope==='schocken')privateTo=current?.cup?.concealed?[]:[actor];if(scope==='chohan')privateTo=[];if(scope==='lucky')privateTo=[actor,...(current?.npcs[actor]&&current?.npcManual[actor]?[game.user.id]:[])];diceEvents.add(scope,actor,values,{privateTo});}if(scope==='liars'&&action==='challenge'&&current?.reveal)for(const [id,hand]of Object.entries(current.reveal.hands))diceEvents.add(scope,id,hand.map(value=>({sides:6,value})));if(scope==='schocken'&&action==='reveal'){const cup=current?.cup;const result=current?.results?.find(r=>r.id===actor);const dice=cup?.revealed?cup.dice:result&&!result.hidden?result.dice:[];diceEvents.add(scope,actor,(dice??[]).filter(Number.isInteger).map(value=>({sides:6,value})));}}return result;}finally{capturedDice=null;if(scope==='arm')armPreparing=null;}}
const card21Stacks=new CardStacks({scope:'card21',title:'17 und 4'});
const peterStacks=new CardStacks({scope:'oldmaid',title:'Schwarzer Peter'});
const dominoStacks=new CardStacks({scope:'domino',title:'Kartendomino'});
const cardStacks=new CardStacks(),swimStacks=new CardStacks({scope:'swim',title:'Schwimmen'}),durakStacks=new CardStacks({scope:'durak',title:'Durak'});
const sessions=Object.fromEntries(NEW_GAMES.map(scope=>[scope,new (scope==='doppelkopf'?DoppelkopfSession:scope==='mahjong'?MahjongSession:scope==='domino'?DominoSession:scope==='battleship'?BattleshipSession:scope==='rps'?RpsSession:['arm','drink','eat'].includes(scope)?ArmSession:scope==='card21'?Card21Session:scope==='oldmaid'?PeterSession:['connectfour','tictactoe','tictournament','morris','card21','dots','connecttournament','morristournament','dotstournament','arm','drink','eat','checkers','rps','matches','battleship','domino','mahjong','doppelkopf'].includes(scope)?ConnectSession:scope==='durak'?DurakSession:['lucky','swim'].includes(scope)?NewGamesSession:scope==='maumau'?MauSession:scope==='kings'?KingsSession:scope==='thirteen'?ThirteenSession:scope==='klippklapp'?KlippklappSession:scope==='poker'?PokerSession:scope==='aalstechen'?AalstechenSession:scope==='meiern'?MeiernSession:scope==='chohan'?ChoSession:BETA_GAMES.includes(scope)?BetaGameSession:TavernSession)(scope,{animationsEnabled:()=>game.settings.get(ID,'diceSoNiceBeta')===true&&game.modules?.get('dice-so-nice')?.active===true,animationAudience:()=>game.users.filter(u=>u.active).map(u=>u.id),stacks:scope==='domino'?dominoStacks:scope==='card21'?card21Stacks:scope==='oldmaid'?peterStacks:scope==='durak'?durakStacks:scope==='swim'?swimStacks:cardStacks,resolveSet:(key,profile)=>resolveCardSet(game,key,['card21','mahjong','doppelkopf'].includes(scope)?profile:scope==='domino'?DOMINO_PROFILE:scope==='oldmaid'?PETER_PROFILE:scope==='durak'?DURAK_PROFILE:undefined),influence:s=>divineConfigs(divineState,scope,s),pickCard:(s,actor,candidates,context)=>divineCard({state:s,actor,candidates,...context,config:divineConfigs(divineState,scope,s)}),enabled:()=>gameEnabled(scope),save:next=>save(next,`${scope}State`),random:['maumau','swim','durak','oldmaid','card21','domino'].includes(scope)?secureSides:randomSides,getName:id=>game.users.get(id)?.name??id,announce:data=>{if(['drink','eat'].includes(scope)&&endurancePreparing[scope]){enduranceAnnouncements[scope]=data;return Promise.resolve();}if(scope==='arm'&&armPreparing){armAnnouncement=data;return Promise.resolve();}if(scope==='aalstechen'&&(heldPreparing.aalstechen||aalPreparing)){aalAnnouncement=data;return Promise.resolve();}if(scope==='liars'&&liarsPreparing){liarsAnnouncement=data;return Promise.resolve();}if(hiddenPreparing[scope]){hiddenMessages[scope]=data;return Promise.resolve();}if(scope==='hoard'&&heldPreparing.hoard){hoardAnnouncement=data;return Promise.resolve();}return ChatMessage.create(data);},hasAnnouncement:id=>hasMessage('gameId',id)})]));
const betting=new BettingManager({isAuthority:authority,save:next=>save(next,'bettingState'),enabled:()=>game.settings.get(ID,'managedBetting')===true,electrum:()=>game.settings.get(ID,'allowElectrum')===true,system:()=>game.system?.id,actor:id=>game.actors?.get(id),character:id=>game.users.get(id)?.character,announce:data=>ChatMessage.create(data),hasMessage:(tx,id)=>game.messages?.some(m=>(m.getFlag?.(ID,'betTx')??m.flags?.[ID]?.betTx)===tx&&(m.getFlag?.(ID,'betActor')??m.flags?.[ID]?.betActor)===id)??false});
const prizes=new PrizeManager({isAuthority:authority,save:next=>save(next,'prizeState'),system:()=>game.system?.id,actor:id=>game.actors?.get(id),item:uuid=>(globalThis.foundry?.utils?.fromUuid??globalThis.fromUuid)(uuid),announce:data=>ChatMessage.create(data),hasMessage:id=>hasMessage('prizeAward',id)});
const moneyUI=new TokenUI({request:requestFinance});
const outcomes=new OutcomeBets({isAuthority:authority,save:next=>save(next,'outcomeState'),user:id=>game.users.get(id),announce:data=>ChatMessage.create(data),hasAnnouncement:id=>hasMessage('outcomeBet',id)});
const outcomeUI=new TokenUI({request:requestFinance});const outcomeOpen=outcomeUI.open.bind(outcomeUI);outcomeUI.open=scope=>outcomeOpen(scope,'bets');
async function settleOutcome(scope){if(enduranceGates[scope]&&(endurancePreparing[scope]||enduranceGates[scope].active(sessions[scope].state)))return;if(scope==='arm'&&(armPreparing||armGate.active(sessions.arm.state)))return;if(scope==='lucky'&&sessions.lucky.animationActive())return;if(scope==='aalstechen'&&(aalPreparing||aalGate.active(sessions.aalstechen.state).length))return;if(scope==='liars'&&(liarsPreparing||liarsGate.active(sessions.liars.state)))return;if(HIDDEN_GAMES.includes(scope)&&(hiddenPreparing[scope]||hiddenGates[scope].active(scopeState(scope))))return;if(scope==='hoard'&&(heldPreparing.hoard||heldGates.hoard.active(sessions.hoard.state)))return;await announceTokens(scope);}
const tavernUIs=Object.fromEntries(NEW_GAMES.map(scope=>[scope,new (scope==='doppelkopf'?DoppelkopfUI:scope==='mahjong'?MahjongUI:scope==='domino'?DominoUI:scope==='battleship'?BattleshipUI:scope==='matches'?MatchesUI:scope==='rps'?RpsUI:scope==='checkers'?CheckersUI:['drink','eat'].includes(scope)?EnduranceUI:scope==='arm'?ArmUI:scope==='connecttournament'?ConnectTournamentUI:scope==='morristournament'?MorrisTournamentUI:scope==='dotstournament'?DotsTournamentUI:scope==='dots'?DotsUI:scope==='card21'?Card21UI:scope==='hoard'?HoardUI:scope==='morris'?MorrisUI:scope==='oldmaid'?PeterUI:['tictactoe','tictournament','morris','card21','dots','connecttournament','morristournament','dotstournament','arm','drink','eat','checkers','rps','matches','battleship','domino','mahjong','doppelkopf'].includes(scope)?TicUI:scope==='connectfour'?ConnectUI:scope==='durak'?DurakUI:scope==='lucky'?LuckyUI:scope==='swim'?SwimUI:scope==='maumau'?MauUI:scope==='kings'?KingsUI:scope==='thirteen'?ThirteenUI:scope==='klippklapp'?KlippklappUI:scope==='poker'?PokerUI:scope==='aalstechen'?AalstechenUI:scope==='meiern'?MeiernUI:scope==='chohan'?ChoUI:BETA_GAMES.includes(scope)?BetaGameUI:scope==='kniffel'?KniffelUI:scope==='seventeen'?SeventeenUI:TavernUI)(scope,{request:(action,args)=>requestTavern(scope,action,args),getState:()=>['drink','eat'].includes(scope)?(authority()?enduranceProjected(scope,sessions[scope].state,game.user):clients[scope]):scope==='arm'?(authority()?armProjected(sessions.arm.state,game.user):clients.arm):scope==='aalstechen'?projectedAal():scope==='liars'?liarsProjected():scope==='seventeen'?seventeenProjected():HIDDEN_GAMES.includes(scope)?hiddenProjected(scope):HELD_GAMES.includes(scope)?heldProjected(scope):authority()?(sessions[scope].project?sessions[scope].project(game.user):sessions[scope].state):clients[scope],openOutcome:scope=>outcomeUI.open(scope),openBetting:scope=>moneyUI.open(scope)})]));
const scopeState=scope=>scope==='schocken'?state:scope==='farkle'?farkleSession.state:sessions[scope]?.state;
const divinePeople=()=>[...new Set([...game.users.map(u=>u.id),...['schocken','farkle',...NEW_GAMES].flatMap(scope=>Object.keys(scopeState(scope)?.npcs??{}))])];
const divineName=id=>game.users.get(id)?.name??['schocken','farkle',...NEW_GAMES].map(scope=>scopeState(scope)?.npcs?.[id]).find(Boolean)??id;
tavernUIs.kniffel.onDiceLayout=()=>{const r=heldRenderers.kniffel;void r.enqueue(()=>r.reflow()).catch(e=>console.warn('Taverngames: Kniffel dice layout',e));};
for(const panel of Object.values(tavernUIs)){if(!['mahjong','doppelkopf'].includes(panel.scope))installTokenControls(panel,scope=>moneyUI.open(scope),scope=>outcomeUI.open(scope));if(!['lucky','connectfour','tictactoe','tictournament','morris','dots','connecttournament','morristournament','dotstournament','checkers','rps','matches','battleship','domino','mahjong','doppelkopf'].includes(panel.scope))installDivineControl(panel,scope=>divineUI.open(scope),scope=>requestFinance(scope,'divineRead'),()=>divineUI.clearAll());installPlayControls(panel);installConnectionControl(panel);installNameControls(panel);protectPanel(panel);}
async function deliverPrize(current,user){const id=current?.winners?.[0],actorId=current?.economy?.mapping?.[id]??betting.state.books[current?.gameId]?.mapping[id]??game.users.get(id)?.character?.id;await prizes.deliver(current,user,actorId);}
let farkleClient=null,farkleBusy=false;const farkleRequests=new InteractionQueue();
const farkleSession=new FarkleSession({save:next=>save(next,'farkleState'),diceSource:randomDie,getName:id=>game.users.get(id)?.name??id,announce:data=>ChatMessage.create(data),hasAnnouncement:id=>game.messages?.some(message=>message.getFlag?.(ID,'gameId')===id)??false,allowBestSelection:()=>game.settings.get(ID,'allowFarkleBestSelection')===true});
const farkleUI=new FarkleUI({request:requestFarkle,getState:farkleProjected,openOutcome:scope=>outcomeUI.open(scope),openBetting:scope=>moneyUI.open(scope)});farkleUI.scope='farkle';installDivineControl(farkleUI,scope=>divineUI.open(scope),scope=>requestFinance(scope,'divineRead'),()=>divineUI.clearAll());installPlayControls(farkleUI);installConnectionControl(farkleUI);installTokenControls(farkleUI,scope=>moneyUI.open(scope),scope=>outcomeUI.open(scope));installNameControls(farkleUI);protectPanel(farkleUI);
const divineUI=new DivineUI({request:requestFinance});
setNameStateReader(scope=>scope==='schocken'?state:scope==='farkle'?farkleProjected():tavernUIs[scope]?.getState());
function refreshAllGameNames(){refreshLauncher();ui.taverngames?.render?.({force:true});for(const panel of Object.values(tavernUIs))panel.draw();farkleUI.draw();draw();if(guide)refreshNameRoot(guide,'schocken',state,request);for(const [kind,app]of apps){const title=app.element?.querySelector?.('.window-title');if(title)title.textContent=gameTitle('schocken')+' · '+(kind==='moderation'?f('Moderation','Moderation'):kind==='guide'?f('Anleitung','Instructions'):f('Spieltisch','Game table'));}gameView.refresh();}

gameView.configure(scope=>scope==='schocken'?state:scope==='farkle'?farkleProjected():tavernUIs[scope]?.getState());
function enqueue(fn) {const result=queue.then(fn);queue=result.catch(()=>{});return result;}
const base64=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)));
const unbase64=text=>Uint8Array.from(atob(text),c=>c.charCodeAt(0));
async function storageKey() {
  if(key)return key;
  const slot=`taverngames.key.${game.world.id}`;
  let raw=localStorage.getItem(slot);
  if(!raw){raw=base64(crypto.getRandomValues(new Uint8Array(32)));localStorage.setItem(slot,raw);}
  key=await crypto.subtle.importKey("raw",unbase64(raw),"AES-GCM",false,["encrypt","decrypt"]);return key;
}
async function save(next,setting='state',rename=false) {
  const scope=setting==='state'?'schocken':setting==='farkleState'?'farkle':NEW_GAMES.find(id=>setting===id+'State');if(scope){prepareGameAlias(next,scopeState(scope),{rename});prepareTokenState(next,scopeState(scope),scope);}
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv},await storageKey(),new TextEncoder().encode(JSON.stringify(next)));
  await game.settings.set(ID,setting,{format:1,iv:base64(iv),cipher:base64(cipher)});if(setting==='state')savedExists=true;
}
async function announceFinished(previous,next) {
  if(next.phase!=='finished'||previous?.phase==='finished'||announced.has(next.gameId))return;
  if(game.messages?.some(m=>m.getFlag?.(ID,'gameId')===next.gameId)){announced.add(next.gameId);return;}
  try {
    await ChatMessage.create(announcement(next,id=>next.npcs?.[id]??game.users.get(id)?.name??id));announced.add(next.gameId);
  }catch(e){ui.notifications.warn(tr`Schocken: Spiel gespeichert, Chat-Ankündigung fehlgeschlagen: ${t(e.message)}`);}
}
function tokenPayload(scope,s,user){if(enduranceGates[scope])s=endurancePreparing[scope]??enduranceGates[scope].active(s)?.before??s;if(scope==='arm')s=armPreparing??armGate.active(s)?.before??s;if(scope==='lucky'&&sessions.lucky.animationActive())s=sessions.lucky.rollAnimation.before;const payload=tokenSnapshot(scope,s);if(user.isGM)payload.legacy=structuredClone({settlements:Object.values(betting.state.books).filter(b=>b.scope===scope),outcomeBets:Object.values(outcomes.state.books).filter(b=>b.scope===scope),virtualGoldAccounts:outcomes.state.accounts});return payload;}
async function announceTokens(scope){
 const s=scopeState(scope),e=s?.economy;if(scope==='chohan'&&e?.mode==='none'&&s.phase==='finished'){const flag=s.gameId+':no-stakes';if(!hasMessage('tokenSettlement',flag))try{await ChatMessage.create({content:`<h2>Chō-Han</h2><p>${s.dice.join(' + ')} · ${s.result==='even'?f('Gerade','Even'):f('Ungerade','Odd')} · ${f('Ohne Einsatz','No stakes')}</p>`,flags:{taverngames:{tokenSettlement:flag}}});}catch(error){ui.notifications.warn(error.message);}return;}if(!e?.summary)return;const flag=s.gameId+':'+s.phase;if(hasMessage('tokenSettlement',flag))return;const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const label=id=>esc(s.npcs?.[id]??e.bets?.npcs?.[id]??game.users.get(id)?.name??id);
 try{await ChatMessage.create({...(['seventeen','card21'].includes(scope)?{whisper:game.users.filter(u=>u.isGM).map(u=>u.id)}:{}),content:`<h2>${esc(gameTitle(scope))} · ${f('Spieltoken-Abrechnung','Game token settlement')}</h2><p>${f('Keine Charakter-Geldbuchung.','No character currency transaction.')}</p>${scope==='chohan'&&s.phase==='finished'?`<p>${s.dice.join(' + ')} · ${s.result==='even'?f('Gerade','Even'):f('Ungerade','Odd')} · ${f('Gewonnen','Winners')}: ${(s.winners??[]).map(label).join(', ')||'–'}</p>`:''}<ul>${Object.entries(e.summary.net).map(([id,n])=>`<li>${label(id)} · ${f('Einsatz / Sicherheit','Stake / security')}: ${e.summary.stakes[id]??0} · ${f('Auszahlung / Freigabe','Payout / release')}: ${e.summary.payouts[id]??0} = ${Math.abs(n)} ${f('Spieltoken','game tokens')} ${n>=0?f('Gewinn','profit'):f('Verlust','loss')}</li>`).join('')}</ul><p>${f('Bankbestand','Bank balance')}: ${e.bank} · ${f('Bankschuld','Bank debt')}: ${Math.max(0,-e.bank)}</p>${e.bets?.payouts?`<h3>${f('Ausgangswetten','Outcome bets')}</h3><ul>${e.bets.bets.map(b=>`<li>${label(b.id)} → ${label(b.target)} · ${b.amount} → ${e.bets.payouts[b.id]??0} ${f('Spieltoken','game tokens')}</li>`).join('')}</ul>`:''}`,flags:{taverngames:{tokenSettlement:flag}}});}catch(error){ui.notifications.warn(error.message);}
}
async function initializeAuthority() {
  if(!authority()||initialized)return;
  const unreadable=[];
  tokens.clear();history.length=0;state=null;
  const saved=game.settings.get(ID,"state");savedExists=!!saved;
  if(saved)try {
    const bytes=await crypto.subtle.decrypt({name:"AES-GCM",iv:unbase64(saved.iv)},await storageKey(),unbase64(saved.cipher));
    state=JSON.parse(new TextDecoder().decode(bytes));
    if(state.version!==1)throw new Error(t("Unbekanntes Format"));
  }catch {state=null;unreadable.push(gameTitle("schocken"));}
  farkleSession.restore(null);
  const farkleSaved=game.settings.get(ID,'farkleState');
  if(farkleSaved)try{
    const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:unbase64(farkleSaved.iv)},await storageKey(),unbase64(farkleSaved.cipher));
    farkleSession.restore(JSON.parse(new TextDecoder().decode(bytes)));
  }catch{unreadable.push(gameTitle('farkle'));}
  ledgerUnavailable=false;
  for(const [setting,session] of [...NEW_GAMES.map(scope=>[`${scope}State`,sessions[scope]]),['bettingState',betting],['prizeState',prizes],['outcomeState',outcomes]]){
    session.restore(null);const encrypted=game.settings.get(ID,setting);if(!encrypted)continue;
    try{const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:unbase64(encrypted.iv)},await storageKey(),unbase64(encrypted.cipher));session.restore(JSON.parse(new TextDecoder().decode(bytes)));}
    catch{if(['bettingState','prizeState','outcomeState'].includes(setting))ledgerUnavailable=true;unreadable.push(setting.endsWith('State')&&NEW_GAMES.includes(setting.slice(0,-5))?gameTitle(setting.slice(0,-5)):setting);}
  }
  divineState=divineBook();const divineSaved=game.settings.get(ID,'divineState');
  if(divineSaved)try{const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:unbase64(divineSaved.iv)},await storageKey(),unbase64(divineSaved.cipher)),restored=JSON.parse(new TextDecoder().decode(bytes));if(restored.version!==1||!Number.isSafeInteger(restored.revision)||!Number.isInteger(restored.defaultStrength)||restored.defaultStrength<0||restored.defaultStrength>100||!restored.games)throw Error('Invalid Divine Hand save');divineState=restored;}catch{unreadable.push(f('Göttliche Hand','Divine Hand'));}
  if(unreadable.length)ui.notifications.warn(f(
    'TavernGames: Dieser SL-Browser kann gespeicherte Daten nicht entschlüsseln. Für die Fortsetzung dieser Partien den ursprünglichen SL-Browser verwenden. Betroffen: ',
    'TavernGames: This GM browser cannot decrypt saved data. Use the original GM browser to resume these games. Affected: '
  )+[...new Set(unreadable)].join(', '));
  initialized=true;
  for(const user of game.users)void grant(user);
}
async function grant(user) {
  if(!authority() || !user.active || user.id===game.user.id) return;
  return deliverConnection(tokens,granting,user.id,token=>user.query(GRANT,{token},{timeout:5000}));
}
async function command(data,local=false){const scope=data?.game??'schocken',before=scopeState(scope),user=local?game.user:game.users.get(data?.user),actor=['arm','drink','eat'].includes(scope)?(user?.isGM&&before?.npcs?.[data?.args?.id]?data.args.id:user?.id):scope==='aalstechen'?(user?.isGM&&before?.npcs?.[data?.args?.id]&&before.npcManual[data.args.id]?data.args.id:user?.id):scope==='liars'?(user?.isGM&&before?.npcs?.[data?.args?.id]?data.args.id:user?.id):(before?.order?.[before.turn]??data?.user);const result=await diceAction(scope,actor,data?.action,()=>commandCore(data,local),data?.args??{});if(['drink','eat'].includes(scope)&&result?.game===scope)return enduranceProjected(scope,result,user);if(scope==='arm'&&result?.game==='arm')return armProjected(result,user);if(scope==='aalstechen'&&result?.game==='aalstechen')return aalProjection(result,aalGate.project(sessions.aalstechen.state));if(scope==='seventeen'&&result?.game==='seventeen')return seventeenGate.project(sessions.seventeen.state,user);if(scope==='liars'&&result?.game==='liars')return {...result,liarsAnimation:liarsLock(result)};if(HIDDEN_GAMES.includes(scope)&&result?.game===scope){const a=hiddenLock(scope,result),before=a?hiddenView(hiddenGates[scope].before,user):null;return {...(scope==='lottery'&&a?{...before,revision:result.revision}:result),hiddenAnimation:a,hiddenBefore:before};}return scope==='schocken'&&result?.version===1&&Array.isArray(result.order)?{...result,schockenAnimation:game.settings.get(ID,'diceSoNiceBeta')?schockenGate.project(state):null}:HELD_GAMES.includes(scope)&&result?.game===scope?{...result,animation:game.settings.get(ID,'diceSoNiceBeta')?heldGates[scope].project(sessions[scope].state):null}:scope==='farkle'&&result?.game==='farkle'?{...result,animation:game.settings.get(ID,'diceSoNiceBeta')?farkleGate.project(farkleSession.state):null}:result;}

async function commandCore(data, local=false) {
  if(game.modules?.get('schocken')?.active)throw new Error(t('Altes Modul Schocken zuerst deaktivieren.'));
  const compatibility=checkFoundry(game.release,game.version);if(!compatibility.supported)throw new Error(compatibility.message);
  if(!authority()) throw new Error(t("Die aktive GM-Verbindung hat gewechselt. Bitte Fenster neu öffnen."));
  await initializeAuthority();
  // Bootstrap only delivers a secret to the actual targeted Foundry User.
  // It never returns a secret or game state to the caller claiming that ID.
  if(data?.action==="connect") {const target=game.users.get(data.user);if(target)await grant(target);return null;}
  const user=local?game.user:game.users.get(data?.user);
  if(!user?.active || (!local && (!tokens.has(user.id) || tokens.get(user.id)!==data?.token))) throw new Error(t("Verbindung noch nicht bereit. GM kann Verbindungen erneuern."));
  releaseAnimationConnections();
  if(data.action?.startsWith('divine')){
   if(!user.isGM)throw Error('GM only.');const scope=data.game??'schocken';
   if(data.action!=='divineRead'){const next=divineEdit(divineState,scope,scopeState(scope),user,data.action,data.args??{},divinePeople());await save(next,'divineState');divineState=next;for(const panel of Object.values(tavernUIs))panel.drawModeration();farkleUI.drawModeration();drawModeration();}
   const payload=divinePayload(divineState,scope,scopeState(scope),user,divineName,divinePeople());const scene=game.scenes?.get?.(user.viewedScene)??globalThis.canvas?.scene;if(scene){const actors=new Set([...(scene.tokens??[])].map(t=>t.actorId??t.actor?.id));payload.players=payload.players.filter(p=>{const u=game.users.get(p.id);return u?actors.has(u.character?.id)||[...(scene.tokens??[])].some(t=>(t.actor?.ownership?.[u.id]??0)>=3):!!scopeState(scope)?.npcs?.[p.id];});payload.effective=payload.effective.filter(p=>payload.players.some(u=>u.id===p.target)||p.target==='@bank');payload.entries=payload.entries.filter(p=>payload.players.some(u=>u.id===p.id)||p.id==='@bank');if(!payload.players.some(p=>p.id===payload.target)&&payload.target!=='@bank'){payload.target='';payload.strength=0;}}return payload;
  }
  if(data.action==='armAnimationAck'){const gate=data.game==='arm'?armGate:enduranceGates[data.game];if(!gate)throw Error('Unknown game.');gate.active(sessions[data.game].state);gate.ack(data.args?.id,user.id);return data.game==='arm'?armProjected(sessions.arm.state,user):enduranceProjected(data.game,sessions[data.game].state,user);}
  if(enduranceGates[data.game]&&game.settings.get(ID,'diceSoNiceBeta')&&enduranceGates[data.game].active(sessions[data.game].state)&&!['read','tokenRead','abort','pause','npcControl'].includes(data.action))throw Error('Please wait for the dice animation to finish.');
  if(data.game==='arm'&&game.settings.get(ID,'diceSoNiceBeta')&&armGate.active(sessions.arm.state)&&!['read','tokenRead','abort','pause','npcControl'].includes(data.action))throw Error('Please wait for the dice animation to finish.');
  if(data.action==='schockenAnimationAck'){
   if((data.game??'schocken')!=='schocken')throw Error('Unknown game.');
   const current=schockenGate.active(state);if(current?.id===data.args?.id&&current.pending.has(user.id)){schockenGate.ack(current.id,user.id);if(!schockenGate.active(state)){emitSchocken(state,state,'sync');draw();}}
   return {animation:schockenGate.project(state)};
  }
  if((data.game??'schocken')==='schocken'&&game.settings.get(ID,'diceSoNiceBeta')&&schockenGate.active(state)&&!['read','tokenRead','diceRead','diceDiagnostics','connect','abort','pause','npcControl'].includes(data.action))throw Error(f('Bitte das Ende der Würfelanimation abwarten.','Please wait for the dice animation to finish.'));
  if(data.action==='liarsAnimationAck'){if(data.game!=='liars')throw Error('Unknown game.');const c=liarsGate.active(sessions.liars.state);if(c?.id===data.args?.id&&c.pending.has(user.id))liarsGate.ack(c.id,user.id);return {animation:liarsGate.project(sessions.liars.state)};}
  if(data.game==='liars'&&liarsLock(sessions.liars.state)&&!['read','tokenRead','abort','pause','npcControl'].includes(data.action))throw Error(f('Bitte das Ende der Würfelanimation abwarten.','Please wait for the dice animation to finish.'));
  if(data.action==='hiddenAnimationAck'){if(!HIDDEN_GAMES.includes(data.game))throw Error('Unknown game.');const g=hiddenGates[data.game],c=g.active(scopeState(data.game));if(c?.id===data.args?.id&&c.pending.has(user.id))g.ack(c.id,user.id);return {animation:g.project(scopeState(data.game))};}
  if(HIDDEN_GAMES.includes(data.game)&&hiddenLock(data.game,scopeState(data.game))&&!['read','tokenRead','abort','pause','npcControl'].includes(data.action))throw Error(f('Bitte das Ende der Würfelanimation abwarten.','Please wait for the dice animation to finish.'));
  if(data.action==='aalAnimationAck'){if(data.game!=='aalstechen')throw Error('Unknown game.');aalGate.ack(sessions.aalstechen.state,data.args?.id,user.id);return {animations:aalGate.project(sessions.aalstechen.state)};}
  if(data.game==='aalstechen'&&aalGate.active(sessions.aalstechen.state).length&&!['roll','read','tokenRead','diceRead','abort','pause','npcControl'].includes(data.action))throw Error('Please wait for all dice animations to finish.');
  if(data.action==='heldAnimationAck'){if(!HELD_GAMES.includes(data.game))throw Error('Unknown game.');const current=heldGates[data.game].active(sessions[data.game].state);if(current?.id!==data.args?.id||!current?.pending.has(user.id))return {animation:heldGates[data.game].project(sessions[data.game].state)};heldGates[data.game].ack(data.args?.id,user.id);const animation=heldGates[data.game].project(sessions[data.game].state);diceEvents.add(data.game,user.id,[],{held:{scope:data.game,state:data.game==='hoard'?hoardPublic(sessions.hoard.state):sessions[data.game].state,lock:animation}});return {animation};}
  if(HELD_GAMES.includes(data.game)&&game.settings.get(ID,'diceSoNiceBeta')&&heldGates[data.game].active(sessions[data.game].state)&&!['read','tokenRead','abort','pause','npcControl'].includes(data.action)&&!(['hold','return'].includes(data.action)&&!heldGates[data.game].current.pending.has(user.id)))throw Error(f('Bitte das Ende der Würfelanimation abwarten.','Please wait for the dice animation to finish.'));
  if(data.action==='farkleAnimationAck'){const current=farkleGate.active(farkleSession.state);if(current?.id!==data.args?.id||!current?.pending.has(user.id))return {animation:farkleGate.project(farkleSession.state)};farkleGate.ack(data.args?.id,user.id);const animation=farkleGate.project(farkleSession.state);diceEvents.add('farkle',user.id,[],{farkle:{state:farkleSession.state,lock:animation}});farkleUI.draw();return {animation};}
  if(data.game==='farkle'&&game.settings.get(ID,'diceSoNiceBeta')&&farkleGate.active(farkleSession.state)&&!['read','tokenRead','abort','pause','npcControl'].includes(data.action)&&!(['toggle','select','best'].includes(data.action)&&!farkleGate.current.pending.has(user.id))){throw Error(f('Bitte das Ende der Würfelanimation abwarten.','Please wait for the dice animation to finish.'));}
  if(data.game==='seventeen'&&data.action==='seventeenAnimationAck'){seventeenGate.ack(data.args?.id,user.id);return gameEnabled('seventeen')?seventeenGate.project(sessions.seventeen.state,user):null;}
  if(data.action==='diceDiagnostics'){if(!user.isGM)throw Error('GM only.');return diceEvents.diagnostics();}
  if(data.action==='diceRead'){const batch=diceEvents.read(user,Number.isSafeInteger(data.args?.after)?data.args.after:0);return game.settings.get(ID,'diceSoNiceBeta')===true?batch:{cursor:batch.cursor,events:[]};}
  const scope=data.game??'schocken';
  if(!['schocken','farkle',...NEW_GAMES].includes(scope))throw new Error('Unknown game.');
  if(!gameEnabled(scope)&&!(data.action==='abort'&&user.isGM))throw new Error('Beta testing is disabled.');
  if(scope==='seventeen'&&seventeenGate.active(sessions.seventeen.state)&&!['read','tokenRead','abort','pause','npcControl','bankControl'].includes(data.action))throw Error(f('Bitte das Ende der Würfelanimation abwarten.','Please wait for the dice animation to finish.'));
  if(data.action==='endSeries'){const old=scopeState(scope);if(!user.isGM||!CONTINUOUS_GAMES.includes(scope)||old?.phase!=='finished'||data.revision!==old.revision)throw Error('GM only.');if(old.carry){return sessions[scope].handle({...data,action:'abort'},user);}const next={...structuredClone(old),seriesClosed:true,revision:old.revision+1};await sessions[scope].commit(next);return sessions[scope].project(user);}
  if(data.action==='gameName'){const next=renameGameState(scopeState(scope),data.args?.name,user,data.revision);await save(next,scope==='schocken'?'state':scope==='farkle'?'farkleState':scope+'State',true);if(scope==='schocken')state=next;else if(scope==='farkle')farkleSession.state=next;else sessions[scope].state=next;refreshAllGameNames();return scope==='schocken'?view(next,user.id,user.isGM):scope==='farkle'?structuredClone(next):sessions[scope].project(user);}
  if(data.action==='starterChoice'){const next=setStartChoice(scopeState(scope),data.args?.selection,user,data.revision);await save(next,scope==='schocken'?'state':scope==='farkle'?'farkleState':scope+'State');if(scope==='schocken')state=next;else if(scope==='farkle')farkleSession.state=next;else sessions[scope].state=next;return scope==='schocken'?view(next,user.id,user.isGM):scope==='farkle'?structuredClone(next):sessions[scope].project? sessions[scope].project(user):structuredClone(next);}
  if(data.action==='tokenRead')return tokenPayload(scope,scopeState(scope),user);
  if(data.action.startsWith('token')){
    if(scope==='lucky'&&sessions.lucky.animationActive())throw Error('Please wait for the dice animation to finish.');
    const next=tokenAction(scope,scopeState(scope),data.action,data.args??{},user,{users:game.users.map(u=>u.id)});await save(next,scope==='schocken'?'state':scope==='farkle'?'farkleState':scope+'State');if(scope==='schocken')state=next;else if(scope==='farkle')farkleSession.state=next;else{sessions[scope].state=next;sessions[scope].updateNpcWait?.();}if(scope==='schocken')draw();else if(scope==='farkle')farkleUI.draw();else tavernUIs[scope].draw();return tokenPayload(scope,next,user);
  }
  if(data.action.startsWith('outcome'))throw Error(f('Alte Goldwetten sind nur noch historische Nachweise. Neue Wetten über Spieltoken öffnen.','Legacy gold bets are historical records. Open new bets through game tokens.'));
  if(data.action.startsWith('bet'))throw Error(f('Direkte Charakter-Geldbuchungen wurden entfernt. Bitte Spieltoken verwenden.','Direct character currency transactions have been removed. Please use game tokens.'));
  await settleOutcome(scope);tokenGuard(scope,scopeState(scope),data.action);
  if(ledgerUnavailable&&['awardPrize','waivePrize'].includes(data.action))throw new Error('Resume in the original GM browser before modifying wallets or items.');
  if(['awardPrize','waivePrize'].includes(data.action)){
    if(!user.isGM||scope!=='lottery')throw new Error('GM only.');
    if(data.revision!==sessions.lottery.state?.revision)throw new Error('The game state changed. Please try again.');
    if(data.action==='waivePrize')await prizes.waive(sessions.lottery.state,user);else await deliverPrize(sessions.lottery.state,user);return structuredClone(sessions.lottery.state);
  }
  if(['start','lobby','restart'].includes(data.action)&&prizes.pending(scopeState(scope)))throw new Error('Complete the pending settlement or prize delivery first.');
  if(NEW_GAMES.includes(scope)){
    if(scope==='lottery'&&data.action==='begin'&&sessions.lottery.state?.prizeUuid){if(!user.isGM)throw new Error('GM only.');const item=await (globalThis.foundry?.utils?.fromUuid??globalThis.fromUuid)(sessions.lottery.state.prizeUuid);if(item?.documentName!=='Item'||!Number.isSafeInteger(item.system?.quantity)||item.system.quantity<1)throw new Error('The prize item is missing or out of stock.');}
    const previous=sessions[scope].state,result=await sessions[scope].handle(data,user);
    await settleOutcome(scope);if(data.action!=='read')tavernUIs[scope].draw();
    if(scope==='lottery'&&result?.phase==='finished'&&previous?.phase!=='finished'&&!hiddenPreparing.lottery)try{await deliverPrize(result,game.user);}catch(e){ui.notifications.warn(tavernError(e.message));}
    return result;
  }
  if(data.game==='farkle'){
    const result=await farkleSession.handle(data,user);await settleOutcome(scope);if(data.action!=='read')farkleUI.draw();return result;
  }
  if(data.game!==undefined&&data.game!=='schocken')throw new Error('Unknown game.');
  if(data.action==="read") return view(state,user.id,user.isGM);
  if(!['join','leave'].includes(data.action)&&!(data.action==='abort'&&user.isGM)&&data.revision!== (state?.revision ?? -1)) throw new Error(t("Spielstand wurde inzwischen geändert. Bitte erneut versuchen."));
  let next;
  if(data.action==='restart'){
    if(!user.isGM||!state||!['finished','aborted'].includes(state.phase))throw Error('Finish or end the current game first.');next=create(state.players,{npcs:state.npcs,labels:state.labels,loading:state.loadAtStart,allowReturn:state.rules.allowReturn,hiddenThird:state.rules.hiddenThird,lobby:true});next.gameId=crypto.randomUUID();next.revision=state.revision+1;
  }else if(data.action==="start"||data.action==="lobby") {
    if(!user.isGM) throw new Error(t("Nur GM kann starten."));
    const ids=data.action==='lobby'?[]:data.args?.ids;
    if(!Array.isArray(ids)||ids.some(id=>!game.users.get(id)?.active)) throw new Error(t("Nur verbundene Spieler auswählen."));
    const npcNames=data.args?.npcs??[];
    if(!Array.isArray(npcNames)||npcNames.length>20||npcNames.some(n=>typeof n!=='string'||!n.trim()||n.length>60))throw new Error(t("NPC-Namen müssen 1–60 Zeichen haben (maximal 20 Teilnehmer insgesamt)."));
    const npcs=Object.fromEntries(npcNames.map(n=>[`npc-${crypto.randomUUID()}`,n.trim()]));
    next=create([...ids,...Object.keys(npcs)],{npcs,labels:data.args?.labels,loading:data.args?.loading,allowReturn:data.args?.allowReturn,hiddenThird:data.args?.hiddenThird,lobby:data.action==='lobby'});next.gameId=crypto.randomUUID();next.revision=(state?.revision??0)+1;
  } else if(data.action==="undo") {
    if(!user.isGM || !history.length || state?.phase==='aborted') throw new Error(t("Kein Schritt zum Zurücknehmen."));
    next=structuredClone(history.at(-1));next.revision=state.revision+1;next.paused=state.paused;next.labels=structuredClone(state.labels);next.npcManual=structuredClone(state.npcManual??{});
  } else next=act(state,user.id,data.action,data.args,randomDie,user.isGM);
  // Persist first; a failed save must never advance the in-memory table.
  await save(next);
  if(data.action==="undo")history.pop();else if(state&&!['pause','labels','npcControl','abort'].includes(data.action)) {history.push(structuredClone(state));if(history.length>30)history.shift();}
  const previous=state;state=next;await announceFinished(previous,next);await settleOutcome('schocken');return view(state,user.id,user.isGM);
}
function request(action,args={}){
 const key=inputContext('schocken')??gameInteractionKey('schocken',state,game.user.id);
 return schockenRequests.run(action,()=>performSchocken(action,args,key));
}
async function performSchocken(action,args,key){
  busy=true;
  try {
    if(action!=='read'&&!sameInteraction(action,key,gameInteractionKey('schocken',state,game.user.id)))throw Error(t('Spielstand geändert. Bitte erneut versuchen.'));
    const data={action,args,revision:state?.revision??-1,user:game.user.id,token:capability};
    const gm=primary();if(!gm)throw new Error(t("Für Schocken muss ein GM verbunden sein."));
    await ensureCapability(gm);data.token=capability;
    const previous=state?.revision,previousAnimation=schockenLock()?.id;
    const result=authority()?await enqueue(()=>command(data,true)):await queryGM(gm,data,{timeout:8000});
    if(!authority())state=result;
    if(action!=="read"){if(action!=='roll'&&result?.schockenAnimation)schockenPhases.set(result.schockenAnimation.id,'display');void pollDice();}
    if(!result?.schockenAnimation&&(state?.revision??-1)>=(schockenVisual?.state?.revision??-1)){schockenVisual={state:schockenDiceState(state,game.user),animation:null};if(game.settings.get(ID,'diceSoNiceBeta'))void syncSchocken(schockenVisual.state);}
    if(action!=="read"||previous!==state?.revision||previousAnimation||result?.schockenAnimation)draw();
  }catch(e){ui.notifications.warn(`Schocken: ${t(e.message)}`);}finally{busy=false;}
}
function button(parent,text,fn,disabled=false) {const b=el("button",text);b.type="button";b.disabled=disabled;b.addEventListener("click",fn);parent.append(b);return b;}
function requestTavern(scope,action,args={}){
 const key=inputContext(scope)??gameInteractionKey(scope,scopeStateForClient(scope),game.user.id);
 if(!tavernRequests.has(scope))tavernRequests.set(scope,new InteractionQueue());
 return tavernRequests.get(scope).run(action,()=>performTavern(scope,action,args,key));
}
const scopeStateForClient=scope=>authority()?sessions[scope].state:clients[scope];
async function performTavern(scope,action,args,key){
  tavernBusy[scope]=true;
  try{
    const gm=primary();if(!gm)throw new Error('A GM must be connected.');
    await ensureCapability(gm);
    if(action!=='read'&&!sameInteraction(action,key,gameInteractionKey(scope,scopeStateForClient(scope),game.user.id)))throw Error('The game state changed. Please try again.');
    const old=authority()?sessions[scope].state:clients[scope];if(scope==='aalstechen'&&action==='roll')args={...args,gameId:old?.gameId,round:old?.round};const previousPresentation=tavernUIs[scope].lastReadPresentation,previousAnimation=clients[scope]?.animation?.id,data={game:scope,action,args,user:game.user.id,token:capability,revision:old?.revision??-1};
    const result=authority()?await enqueue(()=>command(data,true)):await queryGM(gm,data,{timeout:15000});
    const presentation=scope==='aalstechen'?JSON.stringify(result?.aalAnimations??[]):scope==='lucky'?JSON.stringify([!!result?.animationWaiting,result?.luckyAnimation?.id??null]):scope==='seventeen'?JSON.stringify([!!result?.animationWaiting,!!result?.animationPending,result?.seventeenAnimation?.id??null]):null;if(['seventeen','aalstechen','lucky'].includes(scope))tavernUIs[scope].lastReadPresentation=presentation;if(action!=='read')void pollDice();if(!authority())clients[scope]=result;if(scope==='seventeen')void syncSeventeen();if(scope==='liars'&&!liarsLock(result)&&game.settings.get(ID,'diceSoNiceBeta')){const visual=liarsDiceState(result,game.user);liarsPersistent.latest=visual;void syncLiars(visual);}if(action!=='read'||old?.revision!==result?.revision||['arm','drink','eat'].includes(scope)&&old?.animationWaiting!==result?.animationWaiting||['seventeen','aalstechen','lucky'].includes(scope)&&previousPresentation!==presentation||scope==='liars'&&(result?.liarsAnimation||old?.liarsAnimation)||HIDDEN_GAMES.includes(scope)&&(result?.hiddenAnimation||old?.hiddenAnimation)||HELD_GAMES.includes(scope)&&result?.animation?.id!==previousAnimation)tavernUIs[scope].draw();
  }catch(e){ui.notifications.warn(`${gameTitle(scope)}: ${tavernError(e.message)}`);}finally{tavernBusy[scope]=false;}
}
async function requestFinance(scope,action,args={}){
  const gm=primary();if(!gm)throw new Error(tavernError('A GM must be connected.'));
  await ensureCapability(gm);
  const data={game:scope,action,args,revision:args.revision,user:game.user.id,token:capability};
  try{const result=authority()?await enqueue(()=>command(data,true)):await queryGM(gm,data,{timeout:30000});if(!authority()&&action.startsWith('token')&&action!=='tokenRead'){if(scope==='schocken')void request('read');else if(scope==='farkle')void requestFarkle('read');else void requestTavern(scope,'read');}return result;}catch(e){throw new Error(tavernError(e.message));}
}
function requestFarkle(action,args={}){
  const {interactionKey,...payload}=args,key=interactionKey??inputContext('farkle')??farkleInteractionKey(authority()?farkleSession.state:farkleClient);
  return farkleRequests.run(action,()=>performFarkle(action,payload,key));
}
async function performFarkle(action,args,key){
  farkleBusy=true;
  try{
    const gm=primary();if(!gm)throw new Error(f('Für Farkle muss ein GM verbunden sein.','A GM must be connected to play Farkle.'));
    await ensureCapability(gm);
    if(action!=='read'&&!sameInteraction(action,key,farkleInteractionKey(authority()?farkleSession.state:farkleClient)))throw Error('The game state changed. Please try again.');
    const previous=(authority()?farkleSession.state:farkleClient)?.revision,previousAnimation=farkleClient?.animation?.id;
    const data={game:'farkle',action,args,user:game.user.id,token:capability,revision:previous??-1};
    const result=authority()?await enqueue(()=>command(data,true)):await queryGM(gm,data,{timeout:8000});
    if(action!=='read')void pollDice();if(!authority())farkleClient=result;if(action!=='read'||previous!==result?.revision||result?.animation||previousAnimation)farkleUI.draw();if(!result?.animation&&game.settings.get(ID,'diceSoNiceBeta'))void farklePersistent.sync(result).catch(()=>{});
  }catch(error){ui.notifications.warn(`Farkle: ${farkleError(t(error.message))}`);}finally{farkleBusy=false;}
}
function dice(parent,values,held=[],interactive=false) {
  const row=el("div",undefined,"schocken-dice");
  values.forEach((n,i)=>{const b=button(row,n===null?"?":String(n),()=>request(held[i]?"return":"hold",{index:i}),!interactive||(held[i]&&!state?.rules?.allowReturn));b.title=t(held[i]?(state?.rules?.allowReturn?"Wieder hereinnehmen":"Herausgelegt"):"Zum Herauslegen anklicken");if(held[i])b.classList.add("held");});parent.append(row);
}
const schockenDrawKeys=new WeakMap();
function drawSchockenSurface(root,key,render){
  key+=JSON.stringify([game.settings.get(ID,'customNamesBeta'),gameTitle('schocken')]);
  if(!root)return;
  return renderSurface(root,()=>{if(schockenDrawKeys.get(root)===key)return;withScroll(root,render);refreshNameRoot(root,'schocken',state,request,root===moderation);if(game.user.isGM){const c=root.querySelector('.schocken-content');renderPlayControls(c,'schocken',state,request);if(root===moderation)void requestFinance('schocken','divineRead').then(p=>showDivineSummary(c,p)).catch(()=>{});}schockenDrawKeys.set(root,key);},()=>({scope:'schocken',key:gameInteractionKey('schocken',state,game.user.id)}));
}
function schockenPresence(){return game.users.map(u=>[u.id,u.name,u.active,u.isGM]);}
function drawModeration(){return drawSchockenSurface(moderation,JSON.stringify([state,schockenPresence(),primary()?.id,game.settings.get(ID,'showLauncher'),game.user.isGM?divineState.revision:0]),drawModerationContent);}
function drawModerationContent() {
  if(!moderation||!game.user.isGM)return;
  const drafts=new Map([...moderation.querySelectorAll('[data-draft]')].map(n=>[n.dataset.draft,{value:n.value,checked:n.checked}]));
  const openDetails=new Set([...moderation.querySelectorAll('details[data-section][open]')].map(n=>n.dataset.section));
  const focused=document.activeElement?.dataset?.draft;
  const existingSetup=moderation.querySelector('details[data-section="setup"]');
  const active=document.activeElement,selection=active?.dataset?.draft?{start:active.selectionStart,end:active.selectionEnd,direction:active.selectionDirection}:null;
  moderation.replaceChildren();
  const content=el('div',undefined,'schocken-content');moderation.append(content);
  content.append(el('p',`Schocken ${game.modules.get(ID)?.version??''} · ${checkFoundry(game.release,game.version).message}`,'schocken-help'));
  button(content,'Spieltisch öffnen',()=>open(false));button(content,'Anleitung',openGuide);button(content,f('Einsätze & Spieltoken','Stakes & game tokens'),()=>moneyUI.open('schocken'),!state);button(content,f('Wetten','Bets'),()=>outcomeUI.open('schocken'));
  renderStartChoice(content,state,(a,b)=>request(a,b),name);button(content,f('Göttliche Hand','Divine Hand'),()=>divineUI.open('schocken'));button(content,f('Göttlichen Einfluss beenden','End divine influence'),()=>divineUI.clearAll());
  const showLabel=el('label',undefined,'schocken-choice'),show=el('input');show.type='checkbox';show.checked=game.settings.get(ID,'showLauncher');show.addEventListener('change',async()=>{try{await game.settings.set(ID,'showLauncher',show.checked);}catch(e){ui.notifications.warn(t(e.message));drawModeration();}});showLabel.append(show,document.createTextNode(t('Unteren Schocken-Button für alle einblenden')));content.append(showLabel);
  if(game.user.isGM) {
    const setup=el("details");setup.dataset.section='setup';setup.append(el("summary","Spieler, NPCs & neues Spiel"));
    setup.append(el('p','Menschen treten freiwillig über den Spieltisch bei. Der SL kann ebenfalls beitreten. NPCs hier vor dem Öffnen der Lobby eintragen.'));
    const npcLabel=el('label','NPCs – ein Name pro Zeile'),npcInput=el('textarea');npcInput.rows=3;npcInput.dataset.draft='npcs';npcInput.value=Object.values(state?.npcs??{}).join('\n');npcLabel.append(npcInput);setup.append(npcLabel);
    const loadLabel=el('label',undefined,'schocken-choice'),loadInput=el('input');loadInput.type='checkbox';loadInput.dataset.draft='loading';loadInput.checked=state?.loadAtStart??true;loadLabel.append(loadInput,document.createTextNode(t('Mit Laden beginnen (jede Hälfte / Finale)')));setup.append(loadLabel);
    const returnLabel=el('label',undefined,'schocken-choice'),returnInput=el('input');returnInput.type='checkbox';returnInput.dataset.draft='allowReturn';returnInput.checked=state?.rules?.allowReturn??false;returnLabel.append(returnInput,document.createTextNode(t('Würfel wieder hereinnehmen erlauben')));setup.append(returnLabel);
    const hiddenLabel=el('label',undefined,'schocken-choice'),hiddenInput=el('input');hiddenInput.type='checkbox';hiddenInput.dataset.draft='hiddenThird';hiddenInput.checked=state?.rules?.hiddenThird??true;hiddenLabel.append(hiddenInput,document.createTextNode(t('3. Wurf standardmäßig verdeckt')));setup.append(hiddenLabel);
    const naming=el('details');naming.dataset.section='labels';naming.append(el('summary','Wurfarten umbenennen'));
    const readLabels=()=>Object.fromEntries([...naming.querySelectorAll('input')].map(n=>[n.dataset.kind,n.value]));
    for(const [kind,title] of Object.entries(DEFAULT_LABELS)){const label=el('label',title,'schocken-label'),input=el('input');input.type='text';input.maxLength=60;input.dataset.kind=kind;input.dataset.draft=`label-${kind}`;input.value=labelName(state?.labels?.[kind]??title);label.append(input);naming.append(label);}
    button(naming,'Standardnamen wiederherstellen',()=>{
      for(const input of naming.querySelectorAll('input'))input.value=labelName(DEFAULT_LABELS[input.dataset.kind]);
      if(state)void request('labels',{labels:{...DEFAULT_LABELS}});
    });
    for(const [set,title] of [['standard','Standardset'],['tavern','Tavernenset']])button(naming,title,()=>{for(const input of naming.querySelectorAll('input'))input.value=labelName(NAME_SETS[set][input.dataset.kind]);if(state)void request('labels',{labels:NAME_SETS[set]});});
    button(naming,'Wurfnamen übernehmen',()=>{if(state)void request('labels',{labels:readLabels()});});setup.append(naming);
    button(setup,"Lobby öffnen",()=>{if((state||savedExists) && !confirm(t("Gespeichertes Schockenspiel durch ein neues ersetzen?")))return;request("lobby",{npcs:npcInput.value.split('\n').map(n=>n.trim()).filter(Boolean),labels:readLabels(),loading:loadInput.checked,allowReturn:returnInput.checked,hiddenThird:hiddenInput.checked});});
    connectionControl(setup);content.append(existingSetup??setup);
  }
  for(const n of moderation.querySelectorAll('details[data-section]'))n.open=openDetails.has(n.dataset.section);
  for(const n of moderation.querySelectorAll('[data-draft]')){const old=drafts.get(n.dataset.draft);if(old){n.value=old.value;n.checked=old.checked;}if(n.dataset.draft===focused){n.focus({preventScroll:true});if(selection&&typeof selection.start==='number')n.setSelectionRange(selection.start,selection.end,selection.direction);}}

  if(!state)return;
  const s=state;
  const tools=el('div',undefined,'schocken-actions');if(['aborted','finished'].includes(s.phase))button(tools,f('Nächste Partie vorbereiten','Prepare next game'),()=>request('restart'));if(!['aborted','finished'].includes(s.phase)){if(s.phase==='lobby')button(tools,'Spiel starten',()=>request('begin'),s.paused||s.players.length<2);button(tools,s.paused?'Fortsetzen':'Pause',()=>request('pause'));button(tools,'Rückgängig',()=>request('undo'));button(tools,'Spiel beenden',()=>{if(confirm(t('Spiel für alle Teilnehmer einschließlich der aktiven Runde beenden?')))void request('abort');});}content.append(tools);
  if(Object.keys(s.npcs??{}).length) {
    content.append(el('h3','NPC-Steuerung'));
    for(const id of Object.keys(s.npcs)) {
      const row=el('div',undefined,'schocken-npc');row.append(el('span',`${name(id)} · ${t(s.npcManual?.[id]?'GM steuert':'Automatisch')}`));
      button(row,s.npcManual?.[id]?'Automatik einschalten':'Selbst steuern',()=>request('npcControl',{id,manual:!s.npcManual?.[id]}),['aborted','finished'].includes(s.phase));content.append(row);
    }
  }
  const log=el("details");log.append(el("summary","Moderationsprotokoll"));for(const line of s.log) {let text=typeof line==='string'?line:tr`${name(line.id)} erhält ${line.amount} Deckel (${valueName(line.value,translatedNames(s.labels))}).`;for(const id of s.players)text=text.replaceAll(id,name(id));log.append(el("p",logText(text)));}content.append(log);
}
function createWindow(kind) {
  const root=el('section',undefined,'taverngames-surface');
  const app=createNativeWindow(foundry,kind,root,()=>{apps.delete(kind);if(kind==='table')panel=null;else if(kind==='moderation')moderation=null;else guide=null;});apps.set(kind,app);return root;
}
function draw() {
  drawModeration();
  const animation=schockenLock();
  return drawSchockenSurface(panel,JSON.stringify([view(state,game.user.id,game.user.isGM),schockenPresence(),primary()?.id,animation?.id??null,animation?schockenPhases.get(animation.id)??'rolling':null]),drawTableContent);
}
function drawTableContent() {
  if(!panel)return;
  panel.replaceChildren();
  const content=el('div',undefined,'schocken-content');panel.append(content);
  button(content,f('Wetten','Bets'),()=>outcomeUI.open('schocken'));
  if(game.user.isGM)button(content,'Moderation öffnen',openModeration);
  if(!primary())content.append(el('p','Spiel pausiert: kein GM verbunden. Der gespeicherte Stand bleibt erhalten.'));
  if(!state){content.append(el("p","Der SL öffnet eine Lobby. Danach kannst du freiwillig beitreten."));return;}
  const s=view(state,game.user.id,game.user.isGM),current=s.order[s.turn],mine=current===game.user.id,can=mine||game.user.isGM;
  content.append(el("p",tr`${s.half===3?t("Finale"):tr`Hälfte ${s.half}`} · Durchgang ${s.round} · Mitte: ${s.pot} Deckel`,"schocken-meta"));
  if(s.paused)content.append(el("p","⏸ Spiel pausiert"));
  for(const id of s.players) {const r=el("div",`${id===current?"▶ ":""}${name(id)}${s.npcs?.[id]?" (NPC)":game.users.get(id)?.active?"":" (offline)"} · ${s.lids[id]}${t(" Deckel")}${s.losers.includes(id)?t(" · Hälfte verloren"):""}`,"schocken-player");content.append(r);}
  if(s.phase==='lobby') {
    content.append(el('h3','Lobby · Schocken'));
    button(content,s.players.includes(game.user.id)?'Lobby verlassen':'Beitreten',()=>request(s.players.includes(game.user.id)?'leave':'join'));
    if(game.user.isGM)button(content,'Spiel starten',()=>request('begin'),s.players.length<2);
    content.append(el('p',tr`Regeln: Laden ${t(s.loadAtStart?'an':'aus')} · Wiederhereinnehmen ${t(s.rules.allowReturn?'an':'aus')} · Dritter Wurf verdeckt ${t(s.rules.hiddenThird?'an':'aus')}`));
  } else if(s.phase==='aborted')content.append(el('h3','Spiel durch den GM beendet'));
  else if(s.phase==="finished")content.append(el("h3",tr`Spiel beendet: ${name(s.loser)} verliert.`));
  else if(s.phase==="half") {content.append(el("h3","Hälfte beendet."));if(game.user.isGM||s.players.includes(game.user.id))button(content,s.half===1?"Zweite Hälfte starten":"Finale starten",()=>request("nextHalf"));}
  else {
    content.append(el("h3",tr`${name(current)} ist am Zug`));
    content.append(el("p",tr`${s.loading?t("Laden · "):""}${s.cup?.rolls??0} / ${s.limit} Würfe${s.npcManual?.[current]?t(" · NPC wartet auf GM"):""}${game.user.isGM&&!mine?t(" · GM übernimmt bei Bedarf"):""}`));
    const animation=schockenLock(),waiting=!!animation,rolling=waiting&&!['done','display'].includes(schockenPhases.get(animation.id));
    if(waiting)content.append(el('p',f(rolling?'Die 3D-Würfel rollen …':'Noch auf die Würfelanimation der Mitspieler warten …',rolling?'The 3D dice are rolling …':'Waiting for the other players’ dice animation …'),'schocken-help'));
    if(s.cup)dice(content,rolling?s.cup.dice.map((v,i)=>s.cup.held[i]?v:null):s.cup.dice,s.cup.held,can&&!s.paused&&!waiting&&s.cup.rolls<s.limit);
    if(can&&!s.paused) {
      const controls=el("div",undefined,"schocken-actions");
      button(controls,"Würfeln",()=>request("roll"),waiting||s.cup?.rolls>=s.limit);
      if(s.cup?.concealed)button(controls,'Aufdecken',()=>request('reveal',{current:game.user.isGM&&!mine}),waiting);
      button(controls,"Sechsen drehen",()=>request("six"),waiting||!canTurnSix(s));
      button(controls,"Offen beenden",()=>request("finish"),waiting||!s.cup||s.cup.mustRoll||s.cup.concealed);
      button(controls,"Verdeckt beenden",()=>request("finish",{hidden:true}),waiting||!s.cup||s.cup.mustRoll);content.append(controls);
    }
    if(s.pot===0&&s.players.includes(game.user.id)&&!s.order.includes(game.user.id)&&(s.half!==3||s.losers.includes(game.user.id)))button(content,"Einkaufen / wieder mitspielen",()=>request("buy"));
  }
  if(s.phase==='playing'&&s.results.some(r=>r.id===game.user.id&&r.hidden))button(content,'Eigenen Wurf aufdecken',()=>request('reveal'),!!schockenLock());
  for(const [title,results] of [["Dieser Durchgang",s.results],["Letzter abgeschlossener Durchgang",s.lastResults]]) {
    if(!results?.length)continue;const section=el("details");section.open=true;section.append(el("summary",title));
    for(const r of results) {section.append(el("p",tr`${name(r.id)} · ${r.rolls} Wurf/Würfe · ${r.value?valueName(r.value,translatedNames(s.labels)):t("verdeckt")}`));dice(section,r.dice,r.held);}content.append(section);
  }
  content.append(el("p",tr`Herausgelegte Würfel ${t(s.rules?.allowReturn?"dürfen vor weiteren Würfen zurückgenommen werden":"bleiben liegen")}. ${labelName(s.labels.straight)} und ${labelName(s.labels.triple)} zählen nur auf Hand. ${labelName(s.labels.schock2)} liegt unter ${labelName(s.labels.triple)}.`,"schocken-help"));
}
function open(withModeration=true) {
  const compatibility=checkFoundry(game.release,game.version);if(!compatibility.supported){ui.notifications.warn(compatibility.message);return;}
  if(!panel)panel=createWindow('table');
  if(game.user.isGM&&withModeration&&!moderation)moderation=createWindow('moderation');
  draw();void request('read');
  for(const kind of ['table','moderation'])if(apps.get(kind)?.rendered)apps.get(kind).bringToFront();
}
function openModeration() {
  if(!game.user.isGM)return;
  const compatibility=checkFoundry(game.release,game.version);if(!compatibility.supported){ui.notifications.warn(compatibility.message);return;}
  if(!moderation)moderation=createWindow('moderation');drawModeration();void request('read');if(apps.get('moderation')?.rendered)apps.get('moderation').bringToFront();
}
function syncLauncherVisibility(){
 if(!launcher)return;for(const button of launcher.querySelectorAll('[data-tavern]')){const open=[...gameView.entries.values()].some(e=>e.role==='table'&&e.scope===button.dataset.tavern&&e.app.element?.isConnected);if(button.hidden!==open)button.hidden=open;}const hidden=[...launcher.children].every(b=>b.hidden);if(launcher.hidden!==hidden)launcher.hidden=hidden;
}
function refreshLauncher() {
  launcher?.remove();launcher=null;
  const showSchocken=game.settings.get(ID,'showLauncher'),showFarkle=game.settings.get(ID,'showFarkleLauncher')===true;
  const extra=NEW_GAMES.filter(scope=>gameEnabled(scope)&&game.settings.get(ID,`show${scope}Launcher`)===true);
  if(!showSchocken&&!showFarkle&&!extra.length)return;
  launcher=el('div',undefined,'taverngames-launchers');
  if(showSchocken){const start=el('button','⚄ '+gameTitle('schocken'),'schocken-launcher');start.dataset.tavern='schocken';start.addEventListener('click',()=>open());launcher.append(start);}
  if(showFarkle){const start=el('button','⚄ '+gameTitle('farkle'),'farkle-launcher');start.dataset.tavern='farkle';start.addEventListener('click',()=>farkleUI.open());launcher.append(start);}
  for(const scope of extra){const start=el('button',`⚄ ${gameTitle(scope)}`,'farkle-launcher');start.dataset.tavern=scope;start.addEventListener('click',()=>tavernUIs[scope].open());launcher.append(start);}
  document.body.append(launcher);syncLauncherVisibility();
}
function openGuide() {
  if(!game.user.isGM)return;
  if(!guide)guide=createWindow('guide');guide.replaceChildren();
  const content=el('div',undefined,'schocken-content');content.innerHTML=namedHtml(guideHTML(state),'schocken',undefined,state);guide.append(content);
  button(content,'Anleitung in den Chat posten',async()=>{if(!game.user.isGM)return;try{await ChatMessage.create({content:namedHtml(guideHTML(state),'schocken',undefined,state)});}catch(e){ui.notifications.warn(t(e.message));}});
  apps.get('guide')?.bringToFront();
}
Hooks.once("init",()=>{
  const languageSetting={name:'TAVERNGAMES.LanguageSetting',scope:'world',config:true,restricted:true,type:String,
    choices:{en:'English',de:'Deutsch'},default:'en',requiresReload:true};
  game.settings.register(ID,'language',languageSetting);
  const registeredLanguage=game.settings.settings?.get(ID+'.language')??languageSetting;
  registeredLanguage.name=f('TavernGames: Sprache','TavernGames: Language');
  registeredLanguage.hint=f(
    'Sprache für Spieltisch, Moderation und Chat in dieser Welt. Geprüfte englische Anleitungen sind verfügbar; weitere folgen nach Prüfung. Die Sprache ist unabhängig vom Beta-Test wählbar.',
    'Language for the game table, moderation and chat throughout this world. Reviewed English guides are available; more will follow after review. Language selection is independent of Beta Test.'
  );

  game.settings.register(ID,'customNamesBeta',{scope:'world',config:false,restricted:true,type:Boolean,default:true}); // legacy migration key; naming is stable

  game.settings.register(ID,'gameAliases',{scope:'world',config:false,restricted:true,type:Object,default:{},onChange:refreshAllGameNames});
  if(game.settings.registerMenu)game.settings.registerMenu(ID,'gameNames',{name:f('Spielnamen','Game names'),label:f('Spielnamen bearbeiten','Edit game names'),hint:f('Originalnamen, Wunschnamen und Standard wiederherstellen.','Set custom names or restore defaults.'),icon:'fas fa-pen',restricted:true,type:gameNamesMenu(foundry)});

  game.settings.register(ID,'divineState',{scope:'world',config:false,restricted:true,type:Object,default:null});
  if(game.settings.registerMenu)game.settings.registerMenu(ID,'divineHand',{name:f('TavernGames: Göttliche Hand','TavernGames: Divine Hand'),label:f('SL-Einfluss einstellen','Configure GM influence'),hint:f('Geheime Wahrscheinlichkeitssteuerung für künftige Würfe, Kartenverteilungen und Ziehaktionen.','Private probability controls for future throws, card deals and draws.'),icon:'fas fa-hand-sparkles',restricted:true,type:divineMenu(foundry,()=>divineUI.open())});
  game.settings.register(ID,'favorites',{scope:'client',config:false,restricted:true,type:Array,default:[],onChange:()=>{ui.taverngames?.render?.({force:true});}});
  game.settings.register(ID,"showLauncher",{name:t("Taverngames: unteren Startbutton einblenden"),hint:t("Für alle Teilnehmer. Auch über den eigenen Taverngames-Reiter erreichbar."),scope:"world",config:false,restricted:true,type:Boolean,default:true,onChange:()=>{refreshLauncher();drawModeration();}});
  game.settings.register(ID,"state",{scope:"world",config:false,restricted:true,type:Object,default:null});
  game.settings.register(ID,'farkleState',{scope:'world',config:false,restricted:true,type:Object,default:null});
  game.settings.register(ID,'showFarkleLauncher',{scope:'world',config:false,restricted:true,type:Boolean,default:false,onChange:()=>{refreshLauncher();farkleUI.drawModeration();}});
  game.settings.register(ID,'allowFarkleBestSelection',{scope:'world',config:false,restricted:true,type:Boolean,default:false,onChange:()=>farkleUI.draw()});
  game.settings.register(ID,'kniffelSheetLocation',{scope:'world',config:false,restricted:true,type:String,choices:{field:'Playing field',lobby:'Lobby'},default:'field',onChange:()=>tavernUIs.kniffel.draw()});
  game.settings.register(ID,'rpsRuleSets',{scope:'world',config:false,restricted:true,type:Array,default:[]});
  for(const scope of NEW_GAMES){game.settings.register(ID,`${scope}State`,{scope:'world',config:false,restricted:true,type:Object,default:null});game.settings.register(ID,`show${scope}Launcher`,{scope:'world',config:false,restricted:true,type:Boolean,default:false,onChange:()=>{refreshLauncher();tavernUIs[scope].drawModeration();}});}
  for(const setting of ['bettingState','prizeState','outcomeState'])game.settings.register(ID,setting,{scope:'world',config:false,restricted:true,type:Object,default:null});
  for(const [setting,de,en] of [['managedBetting','Verwaltetes Setzen','Managed betting'],['allowElectrum','Elektrum verwenden','Use electrum']])game.settings.register(ID,setting,{name:`Taverngames: ${f(de,en)}`,scope:'world',config:false,restricted:true,type:Boolean,default:false,onChange:()=>{moneyUI.draw();for(const panel of Object.values(tavernUIs))panel.drawModeration();}});
  game.settings.register(ID,'gameViewMode',{name:f('TavernGames: Spielansicht','TavernGames: game view'),hint:f('Die Reiteransicht ist Standard. Teilnehmer erhalten links ein klappbares Spielmenü, die SL-Moderation erscheint im TavernGames-Reiter. Die klassische Fensteransicht bleibt optional.','The sidebar view is standard. Participants receive a collapsible left game menu; GM moderation appears in the TavernGames tab. Classic windows remain optional.'),scope:'client',config:true,type:String,choices:{panel:f('Reiteransicht (Standard)','Sidebar view (default)'),windows:f('Fensteransicht','Window view')},default:'panel',onChange:()=>gameView.refresh()});
  game.settings.register(ID,'dominoSortBySuit',{scope:'client',config:false,type:Boolean,default:false,onChange:()=>{
    tavernUIs.domino.cardRenderKey=null;
    tavernUIs.domino.drawTable();
  }});
  game.settings.register(ID,'dominoSortHand',{scope:'client',config:false,type:Boolean,default:false,onChange:()=>{
    tavernUIs.domino.cardRenderKey=null;
    tavernUIs.domino.drawTable();
  }});
  game.settings.register(ID,'battleshipBoardLayout',{scope:'client',config:false,type:String,choices:{side:'Side by side',stacked:'Target above fleet'},default:'side',onChange:()=>tavernUIs.battleship.draw()});
  game.settings.register(ID,'markedDiceAction',{name:f('Markierte Würfel','Marked dice'),hint:f('Bedeutung der Markierung bei frei wählbaren Neuwürfen. Spielregeln und gesperrte Würfel bleiben erhalten.','Meaning of the marker for freely chosen rerolls. Game rules and locked dice remain enforced.'),scope:'client',config:true,type:String,choices:{keep:f('Behalten','Keep'),reroll:f('Erneut würfeln','Reroll')},default:'keep',onChange:()=>{draw();farkleUI.draw();for(const panel of Object.values(tavernUIs))panel.draw();}});
  game.settings.register(ID,'betaTest',{name:f('Taverngames: Beta-Test','Taverngames: Beta testing'),hint:f('Kartendomino, Mahjong und Doppelkopf als Beta freischalten. Schiffe versenken und alle bisherigen Spiele sowie vier Turniere sind stabil.',"Enable Card Dominoes, Mahjong and Doppelkopf as betas. Battleship, all previous games and four tournaments are stable."),scope:'world',config:true,restricted:true,type:Boolean,default:false,onChange:()=>{refreshLauncher();for(const id of ['oldmaid','tictactoe','tictournament','morris','card21','dots','connecttournament','morristournament','dotstournament','arm','drink','eat','checkers','rps','matches','battleship','domino','mahjong','doppelkopf'])if(!gameEnabled(id)){clients[id]=null;enduranceGates[id]?.clear();void tavernUIs[id].close();}if(!gameEnabled('maumau')){clients.maumau=null;void tavernUIs.maumau.close();}if(!gameEnabled('kings')){clients.kings=null;hiddenGates.kings.clear();void hiddenRenderers.kings.clear();void tavernUIs.kings.close();}if(!gameEnabled('thirteen')){clients.thirteen=null;hiddenGates.thirteen.clear();void hiddenRenderers.thirteen.clear();void tavernUIs.thirteen.close();}tavernUIs.kniffel.drawModeration();sessions.chohan.updateNpcWait();if(!gameEnabled('aalstechen')){aalGate.clear();clients.aalstechen=null;heldGates.aalstechen.clear();void heldRenderers.aalstechen.clear();void tavernUIs.aalstechen.close();}if(!gameEnabled('klippklapp')){clients.klippklapp=null;hiddenGates.klippklapp.clear();void hiddenRenderers.klippklapp.clear();void tavernUIs.klippklapp.close();}if(!gameEnabled('poker')){clients.poker=null;hiddenGates.poker.clear();void hiddenRenderers.poker.clear();void tavernUIs.poker.close();}if(!gameEnabled('meiern')){clients.meiern=null;hiddenGates.meiern.clear();void hiddenRenderers.meiern.clear();void tavernUIs.meiern.close();}if(!gameEnabled('chohan')){clients.chohan=null;void tavernUIs.chohan.close();}ui.taverngames?.render?.({force:true});}});
  game.settings.register(ID,'diceSoNiceBeta',{name:f('Taverngames: 3D-Würfel mit Dice So Nice','Taverngames: 3D dice with Dice So Nice'),hint:f('Optionale 3D-Wurfanimationen und liegende Spielwürfel. Dice So Nice muss installiert und aktiv sein. Die Auswahl erfolgt im Spielfenster.','Optional 3D roll animations and resting game dice. Dice So Nice must be installed and active. Select dice in the game window.'),scope:'world',config:true,restricted:true,type:Boolean,default:false,onChange:()=>{aalGate.clear();void seventeenPersistent.clear();seventeenGate.clear();seventeenPreparing=null;tavernUIs.seventeen.draw();diceEvents.clear();liarsGate.clear();liarsLatest=null;liarsPersistent.latest={sourcePhase:'aborted'};void liarsPersistent.clear();tavernUIs.liars.draw();for(const scope of HIDDEN_GAMES){hiddenGates[scope].clear();delete hiddenLatest[scope];void hiddenRenderers[scope].clear();tavernUIs[scope].draw();}schockenGate.clear();schockenVisual=null;schockenLatest=null;void schockenPersistent.clear();draw();diceAnimator.warned=false;farkleGate.clear();void farklePersistent.clear();farkleUI.draw();for(const scope of HELD_GAMES){heldGates[scope].clear();void heldRenderers[scope].clear();tavernUIs[scope].draw();}}});
  if(game.settings.registerMenu)game.settings.registerMenu(ID,'diceDiagnostics',{name:f('Taverngames: 3D-Würfel prüfen','Taverngames: check3D dice'),label:f('Test & Diagnose öffnen','Open test & diagnostics'),hint:f('Lokaler3D-Test und Diagnose ohne geheime Würfelwerte.','Local3D test and diagnostics without secret dice values.'),icon:'fas fa-dice',restricted:true,type:diceMenu(foundry,{test:()=>diceAnimator.play({actor:game.user.id,dice:[{sides:6,value:3},{sides:6,value:5}]},{test:true}),diagnostics:async()=>({codeVersion:'6.2.4',moduleVersion:game.modules.get(ID)?.version??game.modules.get(ID)?.manifest?.version,dsnVersion:game.modules.get('dice-so-nice')?.version,dsnActive:game.modules.get('dice-so-nice')?.active===true,animationEnabled:game.settings.get(ID,'diceSoNiceBeta')===true,local:{...structuredClone(diceAnimator.stats),presentation:dicePresentationDiagnostics(game),restingDice:{liars:liarsPersistent.meshes.size,schocken:schockenPersistent.meshes.size,farkle:farklePersistent.meshes.size,kniffel:heldRenderers.kniffel.meshes.size,ship:heldRenderers.ship.meshes.size,pig:heldRenderers.pig.meshes.size,hoard:heldRenderers.hoard.meshes.size,lottery:hiddenRenderers.lottery.meshes.size,chohan:hiddenRenderers.chohan.meshes.size}},authority:await requestFinance('schocken','diceDiagnostics')})})});
  if(!registerSidebar(CONFIG,globalThis.foundry,game,{open:()=>open(),guide:openGuide,farkle:()=>farkleUI.open(),farkleGuide:()=>farkleUI.guide(),tavern:scope=>scope==='mahjongsolitaire'?mahjongSolitaire.open():tavernUIs[scope]?.open(),tavernGuide:scope=>scope==='mahjongsolitaire'?mahjongSolitaire.guide():tavernUIs[scope]?.guide(),refreshConnections}))ui.notifications.warn(t('Taverngames: native Sidebar-Schnittstelle fehlt. Einstieg über den unteren Button bleibt verfügbar.'));
  CONFIG.queries[GRANT]=({token})=>{if(typeof token!=="string"||token.length>100)throw new Error(t("Ungültige Verbindung."));capability=token;return true;};
  CONFIG.queries[QUERY]=data=>enqueue(()=>command(data));
});
Hooks.once("ready",async()=>{
  const compatibility=checkFoundry(game.release,game.version);
  if(game.modules.get('schocken')?.active){ui.notifications.warn(t('Bitte zuerst das alte Modul Schocken deaktivieren. Taverngames startet nicht parallel.'));return;}
  if(!globalThis.foundry?.applications?.api?.ApplicationV2){ui.notifications.warn(t('Taverngames: Die native ApplicationV2-Schnittstelle fehlt in dieser Foundry-Version.'));return;}
  if(!compatibility.target)ui.notifications.warn(compatibility.message);
  if(game.settings.get(ID,'gameViewMode')==='panel-beta')await game.settings.set(ID,'gameViewMode','panel');
  wasAuthority=authority();lastGM=primary()?.id;await initializeAuthority();
  installDiceTableSums({game:()=>game,view:gameView,renderers:scope=>scope==='seventeen'?seventeenPersistent:scope==='liars'?liarsPersistent:scope==='farkle'?farklePersistent:scope==='schocken'?schockenPersistent:heldRenderers[scope]??hiddenRenderers[scope]});
  installAalTableControls({game:()=>game,view:gameView,getState:scope=>tavernUIs[scope]?.getState(),panels:scope=>tavernUIs[scope]});
  installDiceTableControls({game:()=>game,view:gameView,getState:scope=>scope==='farkle'?farkleProjected():scope==='schocken'?state:tavernUIs[scope]?.getState(),renderers:scope=>scope==='farkle'?farklePersistent:scope==='schocken'?schockenPersistent:heldRenderers[scope]??hiddenRenderers[scope],panels:scope=>tavernUIs[scope],request:(scope,action,args)=>scope==='schocken'?request(action,args):scope==='farkle'?requestFarkle(action,args):requestTavern(scope,action,args)});
  if(authority()){if(sessions.maumau.state)await sessions.maumau.repair();if(sessions.swim.state)await sessions.swim.repair();if(sessions.durak.state)await sessions.durak.repair();if(sessions.oldmaid.state)await sessions.oldmaid.repair();if(sessions.domino.state)await sessions.domino.repair();}
  game.modules.get(ID).api={openGameNames,open,openModeration,openGuide,openFarkle:()=>farkleUI.open(),openGame:scope=>scope==='mahjongsolitaire'?mahjongSolitaire.open():tavernUIs[scope]?.open(),openBets:scope=>outcomeUI.open(scope)};
  refreshLauncher();gameView.observePresentation(syncLauncherVisibility);

  setInterval(()=>void pollDice(),750);
  // Poll presentation receipts promptly for every open game, without redrawing inputs.
  setInterval(()=>{if((panel||moderation)||farkleUI.isOpen||Object.values(tavernUIs).some(panel=>panel.isOpen))void pollDice();},150);
  setInterval(()=>{
    if(lastGM!==primary()?.id){lastGM=primary()?.id;capability=null;}
    if(wasAuthority!==authority()) {wasAuthority=authority();initialized=false;capability=null;void enqueue(initializeAuthority);}
    if((panel||moderation)&&!busy&&primary())void request("read");
    if(outcomeUI.root&&!outcomeUI.busy&&primary()&&gameEnabled(outcomeUI.scope))void outcomeUI.send('tokenRead');if(moneyUI.root&&!moneyUI.busy&&primary())void moneyUI.send('tokenRead');
    if(farkleUI.isOpen&&!farkleBusy&&primary())void requestFarkle('read');
    if(primary())for(const scope of NEW_GAMES)if(gameEnabled(scope)&&tavernUIs[scope].isOpen&&!tavernBusy[scope])void requestTavern(scope,'read');
  },2500);
  setInterval(()=>{
    if(!authority()||!initialized)return;
    void enqueue(async()=>{
      if(!authority())return;
      if(game.settings.get(ID,'diceSoNiceBeta')&&schockenGate.active(state))return;
      const move=state&&npcAction(state);if(!move)return;
      await diceAction('schocken',move.id,move.action,async()=>{const next=act(state,move.id,move.action,move.args,randomDie);
      await save(next);history.push(structuredClone(state));if(history.length>30)history.shift();const previous=state;state=next;await announceFinished(previous,next);await settleOutcome('schocken');if(panel||moderation)draw();});
    }).catch(e=>ui.notifications.warn(`Schocken-NPC: ${t(e.message)}`));
  },1400);
  setInterval(()=>{
    if(!authority()||!initialized)return;
    void enqueue(async()=>{if(!authority()||(game.settings.get(ID,'diceSoNiceBeta')&&farkleGate.active(farkleSession.state)))return;const move=farkleSession.state&&farkleNpcAction(farkleSession.state);await diceAction('farkle',move?.id,move?.action,async()=>{if(await farkleSession.npcStep()){await settleOutcome('farkle');farkleUI.draw();}});}).catch(error=>ui.notifications.warn(`Farkle-NPC: ${farkleError(error.message)}`));
  },1400);
  let aalNpcTickPending=false;
  setInterval(()=>{
    if(!authority()||!initialized||aalNpcTickPending)return;aalNpcTickPending=true;
    void enqueue(async()=>{
      if(!authority())return;
      for(let i=0;i<10;i++){
        const move=aalstechenNpcAction(sessions.aalstechen.state);if(!move)return;
        // Like humans, NPC rollers need not wait for another participant's animation.
        if(move.action!=='roll'&&aalGate.active(sessions.aalstechen.state).length)return;
        let changed=false;
        await diceAction('aalstechen',move.id,move.action,async()=>{changed=await sessions.aalstechen.npcStep();if(changed){await settleOutcome('aalstechen');tavernUIs.aalstechen.draw();}});
        if(!changed)return;
      }
    }).catch(e=>ui.notifications.warn(tavernError(e.message))).finally(()=>{aalNpcTickPending=false;});
  },250);
  let npcTickPending=false;
  setInterval(()=>{
    if(!authority()||!initialized||npcTickPending)return;npcTickPending=true;
    void enqueue(async()=>{if(!authority())return;for(const scope of NEW_GAMES){if(scope==='aalstechen')continue;if(enduranceGates[scope]&&game.settings.get(ID,'diceSoNiceBeta')&&enduranceGates[scope].active(sessions[scope].state))continue;if(scope==='arm'&&game.settings.get(ID,'diceSoNiceBeta')&&armGate.active(sessions.arm.state))continue;if(scope==='seventeen'&&seventeenGate.active(sessions.seventeen.state))continue;if(scope==='liars'&&game.settings.get(ID,'diceSoNiceBeta')&&liarsGate.active(sessions.liars.state))continue;if(HELD_GAMES.includes(scope)&&game.settings.get(ID,'diceSoNiceBeta')&&heldGates[scope].active(sessions[scope].state))continue;if(HIDDEN_GAMES.includes(scope)&&game.settings.get(ID,'diceSoNiceBeta')&&hiddenGates[scope].active(scopeState(scope)))continue;const old=sessions[scope].state,move=old&&['drink','eat'].includes(scope)?enduranceNpc(old):old&&scope==='arm'?armNpc(old):old&&scope==='lucky'?luckyNpc(old):old&&scope==='swim'?swimNpc(old):old&&scope==='aalstechen'?aalstechenNpcAction(old):old&&scope==='kings'?kingsNpcAction(old):old&&scope==='thirteen'?thirteenNpcAction(old):old&&scope==='klippklapp'?klippNpcAction(old):old&&scope==='poker'?pokerNpcAction(old):old&&scope==='meiern'?meiernNpcAction(old):old&&!['chohan','maumau','swim','lucky','durak','connectfour','oldmaid','tictactoe','tictournament','morris','card21','dots','connecttournament','morristournament','dotstournament','arm','drink','eat','checkers','rps','matches','battleship','domino','mahjong','doppelkopf'].includes(scope)?tavernNpcAction(old):null;if(!move&&!['chohan','maumau','durak','lucky','connectfour','oldmaid','tictactoe','tictournament','morris','card21','dots','connecttournament','morristournament','dotstournament','arm','drink','eat','checkers','rps','matches','battleship','domino','mahjong','doppelkopf'].includes(scope))continue;await diceAction(scope,move?.id,move?.action,async()=>{if(await sessions[scope].npcStep()){await settleOutcome(scope);tavernUIs[scope].draw();}},move?.args??{});}}).catch(e=>ui.notifications.warn(tavernError(e.message))).finally(()=>{npcTickPending=false;});
  },250);
});
Hooks.on("userConnected",(user,connected)=>{if(connected)void grant(user);else if(authority())void enqueue(releaseAnimationConnections);if(panel||moderation)draw();});


Hooks.on('canvasReady',()=>{gameView.refresh();if(divineUI.root)void divineUI.send('divineRead');});
Hooks.on('getSceneControlButtons',controls=>registerTavernControls(controls));
Hooks.on('renderSceneControls',()=>{syncNativeControls();gameView.refresh();});
Hooks.on('renderTavernSidebar',()=>gameView.refresh());
