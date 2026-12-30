/* docktalk. the map of the South Fork, all of tonight's page behind the list. Asked for together with tonight's deals (mapAsk in index.html).
   It brings its own styles and words, shares the page's filters and list, and tells the list its hour and its town (tonightFrom). */
(()=>{
const ISLE_WORDS={en:{isleLocked:"Looking ahead is free with an account.",isleOn:"On now",isleBack:"Back to now",isleToday:"Today",isleTonight:"Tonight",isleTomorrow:"Tomorrow",isleFromTo:"{a} to {b}",isleTill:"until {b}",isleFrom:"from {a}",isleNextOne:"Next deal",isleStepOut:"Zoom out",isleOutOne:"Back to the whole South Fork",isleWhole:"South Fork",isleMany:"{n} deals on",isleOne:"1 deal on",isleNone:"Nothing on",isleNow:"Now",isleNext:"Next at {t}",isleNeigh:"neigh.|neeeigh.|he does this for everyone.",isleSwords:"still no winner.|touché.|en garde.",isleBeacon:"still up all night.|yes, i saw when you got home.|i always blink first.",isleRider:"still faster than 27 in august.|giddyup.|no parking ticket yet.",isleSong:"one more song.|ok, one more.|last one. promise.",isleSteel:"they only dance when nobody’s looking.|shh. they heard you.",isleQuack:"quack.|quack quack.|built in 1931. still just quack.",isleMill:"around since 1644. still going in circles.|yes, the town is named after me.",isleTowels:"forgot the towels.|forgot the sunscreen.",isleArt:"untitled (duck).|please don't touch the duck.",isleFull:"See the full page",isleShutIt:"Close"},
es:{isleLocked:"Mirar más adelante es gratis con una cuenta.",isleOn:"Ahora",isleBack:"Volver a ahora",isleToday:"Hoy",isleTonight:"Esta noche",isleTomorrow:"Mañana",isleFromTo:"de {a} a {b}",isleTill:"hasta las {b}",isleFrom:"desde las {a}",isleNextOne:"Siguiente",isleStepOut:"Alejar",isleOutOne:"Volver a todo el South Fork",isleWhole:"South Fork",isleMany:"{n} ofertas ahora",isleOne:"1 oferta ahora",isleNone:"Nada por ahora",isleNow:"Ahora",isleNext:"Lo próximo a las {t}",isleNeigh:"hiii.|hiiiiii.|así saluda a todos.",isleSwords:"todavía sin ganador.|touché.|en guardia.",isleBeacon:"otra noche sin dormir.|sí, vi a qué hora llegaste.|siempre parpadeo primero.",isleRider:"más rápido que la 27 en agosto.|arre.|y sin multa.",isleSong:"una canción más.|bueno, otra más.|la última. lo prometo.",isleSteel:"solo bailan cuando nadie mira.|shh. te oyeron.",isleQuack:"cuac.|cuac cuac.|de 1931. y sigue con el cuac.",isleMill:"acá desde 1644. y sigue dando vueltas.|sí, el pueblo se llama así por mí.",isleTowels:"nos olvidamos las toallas.|nos olvidamos el protector solar.",isleArt:"sin título (pato).|por favor, no tocar el pato.",isleFull:"Ver la página completa",isleShutIt:"Cerrar"},
fr:{isleLocked:"Voir la suite est gratuit avec un compte.",isleOn:"En ce moment",isleBack:"Revenir à maintenant",isleToday:"Aujourd’hui",isleTonight:"Ce soir",isleTomorrow:"Demain",isleFromTo:"de {a} à {b}",isleTill:"jusqu’à {b}",isleFrom:"à partir de {a}",isleNextOne:"Suivante",isleStepOut:"Dézoomer",isleOutOne:"Retour à tout le South Fork",isleWhole:"South Fork",isleMany:"{n} offres en cours",isleOne:"1 offre en cours",isleNone:"Rien en cours",isleNow:"Maintenant",isleNext:"Prochaine offre à {t}",isleNeigh:"hiii.|hiiiiii.|il fait ça pour tout le monde.",isleSwords:"toujours pas de vainqueur.|touché.|en garde.",isleBeacon:"encore une nuit blanche.|oui, j’ai vu à quelle heure vous rentriez.|je cligne toujours en premier.",isleRider:"toujours plus rapide que la 27 en août.|hue !|et pas de PV.",isleSong:"encore une chanson.|bon, encore une.|la dernière. promis.",isleSteel:"ils ne dansent que quand personne ne regarde.|chut. ils vous ont entendu.",isleQuack:"coin.|coin coin.|là depuis 1931. toujours coin.",isleMill:"là depuis 1644. tourne toujours en rond.|oui, la ville porte mon nom.",isleTowels:"on a oublié les serviettes.|on a oublié la crème solaire.",isleArt:"sans titre (canard).|merci de ne pas toucher le canard.",isleFull:"Voir la page complète",isleShutIt:"Fermer"},
zh:{isleLocked:"注册账户即可免费查看稍后的优惠。",isleOn:"正在进行",isleBack:"回到现在",isleToday:"今天",isleTonight:"今晚",isleTomorrow:"明天",isleFromTo:"{a}至{b}",isleTill:"至{b}",isleFrom:"{a}起",isleNextOne:"下一个",isleStepOut:"缩小",isleOutOne:"回到整个南叉",isleWhole:"南叉",isleMany:"{n} 个优惠进行中",isleOne:"1 个优惠进行中",isleNone:"没有优惠",isleNow:"现在",isleNext:"下一个 {t}",isleNeigh:"咴。|咴咴咴。|它对谁都这样。",isleSwords:"还没分出胜负。|击中！|准备！",isleBeacon:"又是一夜没睡。|对，你几点到家我看见了。|每次都是我先眨眼。",isleRider:"比八月的27号公路快多了。|驾！|还没吃过罚单。",isleSong:"再来一首。|好吧，再来一首。|最后一首，保证。",isleSteel:"没人看的时候它们才跳舞。|嘘，它们听见你了。",isleQuack:"嘎。|嘎嘎。|1931年建成，还是只会嘎。",isleMill:"1644年就在这儿，还在原地打转。|对，小镇就是因我得名。",isleTowels:"忘带毛巾了。|忘带防晒霜了。",isleArt:"无题（鸭子）。|请勿触摸鸭子。",isleFull:"查看完整页面",isleShutIt:"关闭"},
de:{isleLocked:"Der Blick voraus ist mit Konto kostenlos.",isleOn:"Läuft gerade",isleBack:"Zurück zu jetzt",isleToday:"Heute",isleTonight:"Heute Abend",isleTomorrow:"Morgen",isleFromTo:"{a} bis {b}",isleTill:"bis {b}",isleFrom:"ab {a}",isleNextOne:"Weiter",isleStepOut:"Rauszoomen",isleOutOne:"Zurück zum ganzen South Fork",isleWhole:"South Fork",isleMany:"{n} Angebote laufen",isleOne:"1 Angebot läuft",isleNone:"Nichts los",isleNow:"Jetzt",isleNext:"Das nächste um {t}",isleNeigh:"wieher.|wiiieher.|das macht er bei jedem.",isleSwords:"noch immer kein sieger.|touché.|en garde.",isleBeacon:"wieder die ganze nacht wach.|ja, ich hab gesehen, wann du heimkamst.|ich blinzle immer zuerst.",isleRider:"immer noch schneller als die 27 im august.|hüa.|und noch kein strafzettel.",isleSong:"ein lied noch.|na gut, noch eins.|das letzte. versprochen.",isleSteel:"die tanzen nur, wenn keiner hinsieht.|pst. sie haben dich gehört.",isleQuack:"quak.|quak quak.|von 1931. kann immer noch nur quak.",isleMill:"seit 1644 hier. dreht sich immer noch im kreis.|ja, der ort heißt nach mir.",isleTowels:"handtücher vergessen.|sonnencreme vergessen.",isleArt:"ohne titel (ente).|bitte die ente nicht anfassen.",isleFull:"Ganze Seite ansehen",isleShutIt:"Schließen"}};
for(const l in ISLE_WORDS) Object.assign(I18N[l],ISLE_WORDS[l]);
// ---- the coming hours, and the sun over Long Island
let tmAt=null; // the moment being looked at (null: now)
const tmEase=(a,b,x)=>{ const k=Math.max(0,Math.min(1,(x-a)/(b-a))); return k*k*(3-2*k); };
function liSun(ms){
  const day=new LIDate(ms), y=day.getFullYear(), at0=Date.UTC(y,day.getMonth(),day.getDate()), n=(at0-Date.UTC(y,0,0))/864e5, R=Math.PI/180, lat=40.88*R;
  const tilt=-23.44*R*Math.cos(2*Math.PI/365*(n+10)), b=2*Math.PI*(n-81)/364, noon=at0+(720+290-(9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b)))*60000;
  const p=Math.sin(lat)*Math.sin(tilt), q=Math.cos(lat)*Math.cos(tilt);
  return {noon,set:noon+Math.acos((Math.sin(-.833*R)-p)/q)/R*240000, top:Math.asin(p+q)/R, high:t=>Math.asin(p+q*Math.cos((t-noon)/240000*R))/R};
}
function sdSeen(){ try{ localStorage.setItem('dt_tm_seen','1'); }catch(e){} }
function tmClock(ms){ return formatTime12(hhmmOf(new LIDate(ms))); }
function tmEvening(){
  const now=Math.floor(Date.now()/60000)*60000, end=now+TM_REACH_HOURS*3600000, turns=new Set([now]);
  const day0=new LIDate(now); day0.setHours(0,0,0,0);
  const mark=hhmm=>{ const m=dtMin(hhmm); if(m!==null) [0,1].forEach(k=>{ const d=new LIDate(day0); d.setDate(d.getDate()+k); d.setHours(0,m,0,0); if(d>now&&d<=end) turns.add(d.getTime()); }); };
  (tmSrc.sp||[]).forEach(s=>{ mark(s.start_time); mark(s.until_time); });
  (tmSrc.rd||[]).forEach(rd=>{ for(let d=0;d<7;d++){ const x=rdTimesForDay(rd,d); if(x){ mark(x.start); mark(x.end); } } });
  const on={}, out=[]; // only at these turns can anything change, so nothing in between is looked at
  [...turns].sort((a,b)=>a-b).forEach(ms=>{
    const live=new Set();
    tmDealsAt(new LIDate(ms)).forEach(d=>{ live.add(d.id); if(!on[d.id]) out.push(on[d.id]=Object.assign(d,{from:ms,to:end+864e5})); }); // still on where the handle ends: its end lies beyond, or the last hour would be dark
    Object.keys(on).forEach(id=>{ if(!live.has(on[id].id)){ on[id].to=ms; delete on[id]; } });
  });
  return out;
}
/* ══════════ THE SOUTH FORK FROM ABOVE ("isle") ══════════
   The top of the Tonight page. First the whole fork as a map, with a lamp for every place that has a deal on. A tap on
   a town closes in on it, and from there one finger rides along the South Fork from west to east, town by town, as one
   drives out. It shares its filters with the list: selSlots and
   showFavoritesOnly, so whatever is picked here is picked there too. Pull the red grip and the evening
   moves: the sky, the lamps, the numbers and the cards show that hour.

   Good to know before changing something:
   · Places are in kilometres, [east, north], counted from the Shinnecock Canal.
   · ISLE_TOWNS: where a town lies. islePlace() finds the spot for its name on the map, right beside it.
   · ISLE_SKY: the colours, from noon to midnight. It follows the real sun over Long Island.
   · Nothing is painted while a finger moves. isleRoad() lays out the ride, isleStretch() paints one town of it, isleLook()
     the map; the phone moves the finished pictures. islePull() moves the hour. isleMoment() says what is on then. */
const ISLE_TOWNS={ // where the streets with the restaurants are
  'Riverhead':    {at:[-13.62,3.56]},
  'Westhampton':  {at:[-11.95,-8.25]},
  'East Quogue':  {at:[-6.86,-4.92]},
  'Hampton Bays': {at:[-1.85,-.73]},
  'Southampton':  {at:[9.2,-.1]},
  'Water Mill':   {at:[11.51,2.31]},
  'Bridgehampton':{at:[16.75,5.86]},
  'Sag Harbor':   {at:[17.2,12.85]},
  'East Hampton': {at:[26.35,8.75]},
  'Amagansett':   {at:[29.96,9.85]},
  'Montauk':      {at:[46.72,16.6]}};
// Where a place really stands, by its address, kilometres east and north of the same point. A place that isn't in here stands in the middle of its town.
const ISLE_SPOTS={
  'Funchos|Riverhead':[-15.81,3.39], // 1156 West Main Street
  'Six Corners Fine Wines & Spirits|Westhampton':[-12.25,-7.9], // 166 Mill Road
  'Funchos|Westhampton':[-11.98,-8.33], // 127 Main Street
  "Uncle Joe's|Hampton Bays":[-1.84,-.72], // 42 East Montauk Highway
  'Hampton Bays Wine & Spirits|Hampton Bays':[-1.82,-.71], // 46 East Montauk Highway
  'Southampton Publick House|Southampton':[9.12,-.19], // 62 Jobs Lane
  'K Pasa|Sag Harbor':[17.16,12.95], // 2 Main Street
  'Cruust|Sag Harbor':[17.17,12.95], // 2 Main Street
  'sen|Sag Harbor':[17.19,12.94], // 23 Main Street
  'Sag Pizza|Sag Harbor':[17.21,12.76], // 103 Main Street
  'Smokey Buns|East Hampton':[26.3,8.7], // 68 Park Place
  'KUMISO|East Hampton':[26.35,8.78]}; // 37 Newtown Lane
// Shore, bays, inlets and roads are the real ones, from OpenStreetMap (© OpenStreetMap contributors, openstreetmap.org/copyright),
// all in one projection: hundredths of a kilometre east and north of 40.885, -72.5, each point as the step from the one before.
const ISLE_LAND=[[[-58,1106,-184,-55,-80,-92,-79,-171,-196,-183,11,49,-3,5,5,11,-2,4,-19,-66,17,-12,-52,-58,-45,18,-34,-14,-42,-55,-83,60,-52,-22,-24,27,5,41,-26,-90,-26,-15,-31,113,15,-102,-25,38,-14,-36,-31,19,-57,1,100,-31,8,-36,15,28,22,-4,-46,-60,-28,-10,-40,26,-36,3,-13,-8,73,-23,-52,-34,-117,-1,-43,-21,69,11,-17,-9,-2,-13,27,15,68,-15,50,36,82,7,36,-7,-40,0,-19,-27,14,-16,-69,-44,38,10,6,-20,31,2,-18,-64,24,-6,-2,20,15,-20,-2,22,30,17,2,-25,6,77,29,-1,7,18,9,-44,-6,54,41,9,-12,-17,24,3,-21,-13,28,-32,-13,-64,23,112,40,-67,-19,-14,29,13,1,-36,27,-20,-4,-13,2,-10,3,-4,-6,-3,8,-3,-2,82,-16,17,27,-19,7,25,26,-15,-22,1,16,-17,23,0,-5,-91,10,29,4,-23,5,-5,-5,27,32,-19,7,13,-49,24,30,49,27,-3,40,-23,19,3,-3,-27,12,-2,-10,-2,21,-54,14,-10,-6,12,23,11,-49,59,27,49,-23,-26,-34,-3,64,101,-45,32,226,-73,167,-106,111,-49,45,-5,10,7,4,-21,10,-4,87,-1,101,32,60,-10,20,-21,3,14,-10,5,4,13,16,-5,9,5,24,-13,18,13,-4,-11,3,-6,6,6,26,-2,20,12,28,51,-72,-10,-44,31,-31,-63,-19,-11,-46,2,215,217,22,-23,18,6,-3,-66,33,-28,35,78,64,12,-62,12,-54,61,41,1,30,32,35,-35,-3,68,-16,-26,-17,19,59,31,8,-11,21,3,-1,-19,15,34,-5,36,-21,-22,18,-29,-31,8,22,37,-18,-11,-10,21,16,75,-25,34,-31,1,0,-88,35,-18,9,-36,-19,5,5,-15,-48,-26,-30,-36,-18,20,-43,-36,48,244,40,20,174,4,4,-25,-21,7,-22,-22,26,12,2,-81,20,15,-27,-71,5,-16,5,-8,6,-2,-13,26,14,32,48,2,-10,13,29,4,20,33,-4,20,-16,-11,-57,35,39,-9,24,47,45,31,18,-18,-3,38,-49,-37,-24,-26,-3,6,-19,-1,21,-8,-11,-19,-37,-1,-4,26,119,76,8,41,81,97,149,259,25,132,-52,224,75,-204,14,-85,-17,7,-13,86,-5,-108,33,-48,24,12,8,-15,-2,45,29,-8,-4,31,11,-17,8,-5,-11,25,-25,-5,-15,-21,-31,17,148,28,-11,-16,18,-31,29,21,-7,51,-10,-42,-14,8,4,32,26,13,104,-67,30,3,69,52,45,110,-115,169,-20,92,164,82,55,-62,23,-114,50,-74,1,-43,-20,-55,1,31,-42,-4,38,-23,11,-77,-45,40,-75,5,-17,25,-10,-28,54,-18,-18,-11,17,-28,-48,-20,-12,35,-40,-64,-59,-31,23,-49,-2,43,43,23,23,-32,8,13,71,-51,17,-6,23,3,-36,7,-24,31,26,-19,20,18,-21,7,2,13,27,-2,3,-22,38,8,-10,28,-42,29,-57,-49,-7,69,64,-18,26,36,38,-9,29,44,28,-36,33,12,55,-24,57,3,62,44,31,86,32,7,64,-13,-42,-93,30,-67,-17,0,-7,-34,15,-11,-3,25,24,21,16,-24,-26,67,19,19,13,-12,-8,45,32,50,-45,10,46,28,41,67,-4,96,30,73,-14,68,-22,18,-163,-30,182,47,140,-19,162,-110,143,8,30,-33,4,-29,-53,28,-106,4,-13,-29,27,-94,-18,-25,-39,22,28,-26,-9,-36,28,40,57,-29,42,-109,32,-2,-3,13,9,14,10,-50,-24,-7,24,0,0,-23,-16,12,-19,-22,38,-4,1,-31,4,52,27,-10,2,17,-2,15,-19,-9,11,40,-30,26,30,43,8,98,26,4,-33,12,4,122,32,-8,-20,27,-31,-27,-36,25,69,45,38,94,57,35,-5,-29,13,-19,0,-22,20,-52,3,-1,-17,100,29,31,-25,-16,-17,14,63,33,58,-22,130,-121,18,-40,9,-61,-24,-89,-10,101,21,42,-54,59,-6,-58,30,-35,-27,-32,1,-33,-44,-15,48,-16,-19,-28,-36,12,-32,-9,-17,-14,3,-10,50,15,28,-15,-2,-23,35,24,-3,-23,55,-11,-15,-24,10,-25,30,56,-37,14,-10,28,21,-3,70,-71,73,-147,62,-76,126,-45,112,56,41,132,162,51,21,0,-15,-89,-48,-68,50,-9,137,41,49,58,-26,64,-108,98,-34,-32,0,41,51,10,118,-35,118,20,203,218,39,70,85,7,25,-46,66,-35,78,27,46,70,-40,154,13,74,181,71,-3,27,15,-46,-30,-33,23,-23,-9,-26,38,2,-11,46,18,16,22,-71,-29,4,-9,-20,43,-87,26,-5,0,-55,33,-6,-2,35,10,-30,78,-46,47,43,7,92,-60,37,-32,75,-154,55,-10,49,22,-13,148,23,117,56,80,-108,247,-1,68,-50,-90,-137,-50,-39,-9,-42,-241,-125,-135,-18,-345,-139,-649,-324,-622,-270,-1001,-475,-492,-262,-14,10,43,32,-29,22,-1,33,-4,-35,-42,12,76,120,-1,65,22,-4,-42,11,10,-76,-88,-109,16,-48,50,-35,-341,-173,21,31,-2,17,122,54,-10,31,-23,-27,-12,12,11,3,17,80,-37,-73,-22,26,-6,-4,-19,17,-2,4,18,14,5,30,-28,-38,-57,27,-10,-11,44,69,14,11,12,16,6,4,4,5,0,1,-73,-68,-21,124,-21,-36,-24,14,32,-50,14,-100,-41,-28,-24,28,11,-24,-22,-12,-100,44,60,-68,-25,-23,38,6,-9,14,7,24,22,-50,-12,-19,-3,23,-26,-10,3,-25,-40,-12,41,-1,18,19,67,-76,53,15,2,24,19,3,4,-37,-546,-265,-308,-132,-305,-142,-57,-34,0,-7,-1,0,-1,46,8,11,56,42,47,16,5,17,52,1,63,40,104,33,2,12,25,-8,8,22,14,11,21,-12,12,16,20,-4,50,29,34,9,1,58,-7,10,6,27,-16,-32,4,-11,-7,-10,-5,-29,-9,6,5,14,-13,-19,-11,7,-7,28,-6,31,10,20,16,9,-15,9,4,7,-18,35,16,29,-21,-19,-7,32,-4,-3,-1,-33,14,-31,-3,-42,-9,-18,-16,-8,9,-40,-13,-20,-7,-36,-41,27,-19,-13,-18,8,-10,16,4,37,-13,-14,9,-19,-18,14,-9,24,-14,89,4,7,3,-18,7,16,5,-5,-5,-13,9,5,3,12,-5,7,-9,-5,-3,8,11,20,11,2,3,15,-10,8,4,15,5,14,8,3,6,7,-36,-21,-11,26,-11,-34,8,-19,-8,-3,9,1,1,-13,-14,-25,-15,-11,-10,14,17,11,-3,14,6,8,-16,-5,10,35,-15,-21,-12,16,2,-9,-17,-20,11,-8,-8,-15,16,-8,-6,-3,-42,16,15,28,-7,4,-18,-16,-7,8,-13,-1,4,-19,15,-7,-81,31,-192,28,-54,-2,-32,-13,-36,-30,6,-31,15,-17,45,-22,8,4,0,11,7,4,6,-37,-10,-42,-63,-94,-9,-45,-17,-21,2,-30,-7,-6,14,-42,-32,37,-24,12,9,1,2,12,-9,-9,9,16,0,19,-16,-43,-29,15,18,55,-26,-54,-18,0,-8,7,4,14,-4,11,5,37,-3,1,-18,-53,12,-4,-33,-10,-8,11,9,8,2,19,-4,-17,-24,8,20,18,-20,-15,-10,15,14,24,-10,-13,-10,6,-11,50,-1,-37,11,-47,6,-1,-11,-27,14,7,9,-49,18,-7,14,-18,-20,14,-82,23,-29,22,-15,3,26,8,28,27,12,18,1,17,-31,45,6,16,-9,-9,-11,5,-30,34,-21,5,-9,-6,1,-57,7,3,-6,-30,-80,-103,7,-4,-6,-117,-23,18,-31,-6,-41,5,-50,23,-7,13,5,10,-20,29,11,12,-16,-15,-8,5,-3,18,-1,-18,-41,11,44,-26,6,-49,8,-3,-32,-54,-4,10,-19,3,-24,15,21,-19,18,-5,4,-8,20,0,-12,-58,-48,15,-6,13,-45,23,29,-28,-1,-6,-7,-12,-17,4,-18,-5,62,-15,0,-29,-22,-23,-2,15,-24,-7,33,-15,8,4,12,-16,-11,-25,-5,-4,-26,8,-4,-7,-62,8,-10,9,-14,5,22,-17,17,-2,2,-10,23,-6,2,-14,25,-12,-13,-32,-15,-6,-16,6,-14,-11,4,-6,-22,-11,-16,19,13,-20,-27,-24,-27,-2,-49,-22,-1,26,0,-28,-10,-4,-9,0,0,34,-3,-34,-13,9,6,7,1,20,-6,-18,-4,9,-12,1,-11,17,-9,0,-10,-27,-9,5,3,39,-8,3,-12,-11,-7,6,-1,23,-15,26,29,48,0,20,-14,5,-22,-28,-11,6,-1,21,-5,-16,6,-26,-19,-55,9,-23,-4,-14,-27,-6,-15,0,-26,21,-32,98,0,-28,10,-30,-2,-13,-6,-2,12,-3,9,-33,16,-24,26,-7,15,-19,17,-1,-2,-22,-13,-7,10,-16,-8,-9,-10,16,-7,1,12,-22,-17,-6,-4,12,4,-13,-13,-2,-3,7,1,-6,-9,-1,7,-4,-21,-9,-10,9,7,2,-8,-1,8,8,-11,0,10,2,-10,-1,14,8,-14,-4,13,7,-11,-2,8,8,-7,-1,1,9,-11,-5,0,11,-7,-6,4,10,-9,-10,-12,1,-8,21,9,8,-17,3,8,-28,-13,-54,-25,-18,-15,5,0,34,-5,-30,-38,-3,-20,6,-64,56,8,20,-27,4,3,17,-6,12,10,22,-5,2,-6,-22,-15,-1,-20,-60,-36,11,-13,-24,-14,-6,-50,15,-24,17,-10,0,-4,-9,-24,3,-13,11,-13,-14,-11,-36,-1,-16,12,-9,-3,-6,-45,5,-16,-9,-13,13,-68,14,-73,55,-46,63,-1,24,12,18,-6,29,6,-3,31,60,-40,-53,-6,4,-3,-9,9,-4,-9,0,2,-8,-23,-3,-9,8,9,97,-7,4,-15,-56,2,-29,-15,-22,-64,58,40,-58,19,-11,13,-21,8,0,1,29,9,-1,-7,-29,-24,-34,5,-46,-8,-52,-33,-6,-47,7,-20,35,0,-9,-23,7,-52,-10,-6,22,1,-14,-9,2,5,-6,-9,6,2,-16,12,10,5,-9,-8,-6,7,0,-5,-9,5,-56,16,-7,10,-15,28,13,24,-64,-4,-12,-48,-7,-13,42,-10,-8,-10,3,-23,32,-18,-8,2,8,-29,18,4,16,-9,5,1,-16,-5,4,7,-25,-19,-17,3,-14,38,-14,28,-44,19,-3,8,-11,-45,3,-36,-24,-28,6,-5,-5,-32,12,-8,11,1,34,-17,43,5,51,-8,17,1,-15,-11,-24,7,-59,-7,-11,2,-50,25,13,-3,-3,-23,-16,-38,11,-32,-7,-111,35,-63,-25,-26,-74,-58,1,-1,-55,-14,12,-50,-18,47,0,25,-23,2,23,12,-9,2,-71,-12,-26,-5,1,-2,15,-4,6,4,-16,-18,-1,-1,-32,-37,8,0,-27,-34,16,-72,-23,-64,-59,-47,22,-26,45,35,-92,-49,0,0,2417,178,32,472,-58,294,56,377,111,180,-15,286,28,444,181,151,112,55,85,27,-35,34,20,33,-15,-3,-16,36,-113,-38,-40,-65,0,30,-17,85,18,-12,-37,32,11,28,-34,22,48,-20,-13,-32,18,-58,178,-37,18,-30,-15,-7,9,69,63,262,225,93,19,143,79,96,27,56,45,223,337,239,23,61,53,122,47,73,93,39,105,259,0,8,-43,17,9,-8,-68,-60,21,38,1,-53,30,-6,41,-23,-9,17,-34,-17,-5,47,-31,3,-42,-20,-26,-10,13,-19,-14,-19,-84,-78,20,-83,-70,63,-75,15,-36,-3,-18,-9,-4,-22,11,22,-7,3,28,-16,-15,-9,18,-6,-21,-50,31,-3,-16,-84,-21,-8,14,5,-20,-12,-8,1,27,-14,-25,11,74,-122,69,-59,-113,52,39,-7,32,14,3,114,-77,-73,-54,24,1,-4,-36,-79,-120,-59,51,-33,-19,35,-12,12,-33,-49,10,11,-30,-91,-12,63,-9,56,29,35,-33,0,20,13,-68,-33,18,-22,-29,-40,5,-2,-23,-79,-13,78,8,12,-10,-6,-15,-15,0,6,1,8,14,-32,-24,17,8,10,-24,53,61,28,-4,25,28,1,25,202,-51,52,20,-42,-78,-8,-42,23,-50,-28,-45,-104,-6,-173,36,-22,15,55,-9,30,25,-19,-1,-17,38,-37,-42,17,29,-23,3,-11,30,0,-27,-18,17,-29,-7,49,-46,-31,-3,30,-4,-23,-12,-75,21,-22,-27,-35,14,-47,99,23,-104,-41,-2,-24,40,40,-68,91,-3,8,40,13,-7,-12,-29,-69,-73,-18,-70,-50,24,31,-39,-6,16,29,-4,141,-430,-35,94,-146,117,-31,44,11,12,17,-35,-4,53,-53,31,39,-3,18,52,44,-3,-2,23,-18,16,-28,-2,21,-20,-52,-30,-32,63,8,-50,-41,-8,-45,89,15,23,-19,-24,-7,27,-22,4,40,-72,-32,-12,35,-13,5,-41,43,7,29,-28,-69,-49,-52,23,12,9,-16,39,-26,-2,-5,-28,85,-48,-29,-79,14,-65,-80,-15,-37,25,-94,1],[-1492,114,17,-5,-6,-8,19,-40,25,7,-3,18,-20,25,3,14,-10,17,-19,4,-12,-12,1,-16,-15,-3],[-1923,297,58,18,-29,-11,41,-21,12,29,48,0,-34,27,-104,-21,-21,-52,1,-10,-28,-21,-3,6,-16,8,7,-18,23,-1],[724,379,-5,38,-41,10,-36,-19,-2,-51,30,-9,-10,20,21,33],[889,-172,21,2,7,10,0,81,-9,42,-7,-3,1,-55,-9,-29,5,-10,-15,-28,7,-1],[1206,275,27,74,-80,-2,-10,-16,6,-5,-7,-12,0,-18,7,-13,-2,24,27,18,3,-21,28,-2],[2267,509,81,46,34,105,-64,-109,-44,109,44,61,-49,-40,4,71,-23,-18,9,-26,-18,-24,-51,37,59,-81,-13,-29,-53,-1,57,-17,-15,-31,32,-3],[2573,676,36,-5,29,78,61,15,-27,9,-52,-20,-21,-42,-18,12,16,-40],[1760,1072,-23,0,10,-55,-32,-46,38,-13,22,36],[4611,1633,22,6,-4,25,31,26,-20,61,-33,29,-76,-52,45,-4,11,-22,41,7],[5153,2090,-74,37,-6,-102,13,-7,23,45,43,-49]],
[[1276,2332,70,35,50,101,106,-76,9,-84,32,-50,72,-20,75,-59,174,-20,14,-42,-35,-71,3,58,-71,-19,-68,86,-56,6,-16,-83,-42,140,-110,24,28,-120,84,-98,-43,27,-32,-11,34,-25,-12,-2,-36,15,-4,-2,16,-23,53,-3,-3,-34,22,31,58,1,41,37,-2,-45,43,-29,81,50,12,17,4,1,81,-194,-56,-29,-8,-53,89,-165,-1,-39,-40,15,-19,-12,-37,30,31,81,-10,31,-38,15,-13,-22,-106,69,-102,106,-69,-30,9,-75,-35,-14,-57,2,-26,47,-61,42,-52,10,-50,-49,2,56,-21,-13,-15,25,21,41,-20,-16,-17,14,31,60,-29,29,-70,9,-22,-59,14,13,21,-28,38,10,24,39,9,-28,-43,-61,26,-8,58,-147,38,-5,50,56,-38,-55,-32,-8,-62,11,-155,107,2,89,-96,101,4,29,67,-18,84,43,64,149,58,0,-23,-5,6,-85,16,20,-8,33,85,6]],
[[3260,2494,292,-112,-5,-48,-59,-43,-13,-43,43,-179,-43,-34,-2,-102,-88,-70,-18,-103,25,173,-4,178,-79,165,-14,-12,-101,45,-152,-6,-39,44,26,59,74,49,30,95,50,0],[3459,1926,8,28,-22,14,-47,-27,-1,-30],[3463,2251,48,72,-9,6,-53,-18,-33,-58,41,-75]],
[[-1475,-1084,1,11,-9,0,23,18,8,1,2,-12,20,-3,-3,19,-18,-1,6,7,20,-1,15,-16,18,6,12,16,-4,20,19,-22,23,21,39,-3,31,12,15,14,26,1,37,18,73,18,41,19,30,23,10,-12,13,10,28,4,56,44,13,-2,-2,-7,5,6,19,-3,94,31,20,19,33,17,7,-4,24,16,9,-3,13,19,13,4,23,44,18,-4,19,11,33,-7,9,9,10,-17,-11,-13,34,6,-12,4,-20,28,-4,-10,-14,0,-1,14,14,9,32,0,15,11,16,-25,-11,-4,-3,14,-6,3,7,-18,-17,-7,-18,19,16,-25,35,11,7,12,8,-4,1,-13,22,16,-12,-3,-11,15,-9,16,6,14,17,-3,15,-14,8,-23,-10,-2,13,0,4,5,7,-6,-9,16,11,13,-19,14,4,11,11,-1,1,-9,24,3,10,13,14,-40,-15,-4,13,2,4,2,-7,29,8,0,4,-10,4,18,13,-3,6,-14,29,-1,5,18,36,14,6,-8,26,4,17,18,39,11,9,12,-2,23,14,13,11,1,14,-10,4,-9,-12,-16,6,-1,8,3,4,14,38,21,15,5,26,-9,22,34,48,1,42,15,-16,57,20,-24,21,7,40,-12,50,11,15,5,1,7,16,-4,15,16,7,-16,1,-28,-7,13,-24,-2,-104,-59,-51,-10,-252,-90,-144,-63,-434,-161,-289,-116,-944,-325,-66,-36,4,28,94,41,39,59,19,-5,-8,-2,29,-13,-3,8,9,7,-10,3,-2,13,6,20,18,16,22,-27,4,-32,-1,32,15,-8,2,-16,0,16,24,-5,21,8,18,18,48,11,8,9,26,-2,10,8,18,40,11,-18,-9,0,-9,-13,9,-14,119,44,27,22,4,19,14,11,8,-12,3,14,22,-26]],
[[-2576,-1480,-13,8,64,39,8,44,24,-8,27,26,31,-15,-20,17,-23,1,8,14,102,17,-4,-7,6,-7,21,3,9,-19,-6,-7,-44,-22,-18,5,12,-16,43,20,28,24,4,13,16,-6,16,10,12,-4,20,18,8,20,11,-13,13,0,29,14,27,25,26,-4,-13,-56,-15,-1,-65,-44,-337,-109,-71,0]],
[[298,877,-60,145,4,89,7,-92,80,7,20,-17,63,-220]],
[[-192,-568,8,7,-9,-7,-15,4,6,21,23,6,15,-14,-11,16,24,6,9,-1,-10,-9,13,10,9,-4,-14,-25,-8,-6,0,8,-8,1,-2,-10,8,0,-19,-14]],
[[442,426,38,-61,-37,17,-9,-3,8,6,-7,15,-10,-26,33,-9,-46,-6]],
[[1275,2516,-19,34,94,0]],
[[-2117,-1233,-36,12,-7,16,18,-3,-4,-10,14,8,33,0,20,-11,-5,-14]],
[[1621,2505,111,45,-37,-25]],
[[3689,1470,50,9,-40,-26,-11,-39]]];
const ISLE_ROADS={montauk:[-2257,-928,85,59,18,95,91,106,41,21,193,-24,45,-52,227,-16,103,-26,115,81,184,-27,138,25,43,-9,43,8,120,-3,20,20,28,54,19,67,41,28,40,60,9,48,42,26,77,122,120,55,48,57,37,14,43,39,84,20,182,77,26,2,37,-15,46,-2,42,5,20,18,59,-5,72,10,31,-19,31,-6,105,23,41,1,78,-5,88,-18,164,14,89,-19,21,10,-1,32,-14,-8,10,-22,-5,13,-5,9,12,7,2,1,47,14,183,191,44,18,18,26,45,31,46,69,80,77,71,40,218,98,124,31,72,6,82,33,170,40,127,59,27,-1,77,-24,100,41,40,-1,73,-15,9,31,82,108,86,22,88,5,100,49,60,16,94,64,22,-1,57,-24,69,10,457,177,136,43,159,66,69,48,35,35,77,32,195,162,61,19,108,12,54,-9,26,4,29,15,94,84,59,13,79,42,82,19,86,64,48,86,114,88,87,28,66,-13,24,8],
  sunrise:[-2945,-794,137,80,414,41,149,36,237,106,211,124,496,198,111,25,172,15,142,44,51,10,440,26,52,18,112,70,65,26,157,35,111,13,83,24,90,16,-185,-46,-260,-46,-62,-27,-95,-60,-17,-9,-49,-17,-207,-18,-196,-5,-36,-3,-45,-8,-20,-6,-90,-30,-7,-2,-45,-10,-24,-3,-94,-6,-37,-4,-87,-18,242,31,39,8,6,2,97,32,8,3,12,3,25,5,20,3,232,8,181,13,26,5,23,6,26,11,105,65,7,4,8,4,12,6,33,14,9,3,12,3,17,5,133,29,98,9],
  bypass:[100,67,227,51,100,-10,58,-37,108,4,158,74,106,-22,134,53,84,-36,47,45],
  '114':[2595,806,-86,24,-26,33,-140,95,-118,-13,-78,27,-53,102,-90,56,-44,51,-214,74,-22,46,-45,22,-52,74,-55,26,31,93,-24,51,10,41,-25,66],
  '79':[1675,585,18,163,-30,299,14,149,44,84],
  '24':[-1365,326,76,-3,134,-50,75,5,39,-17,37,-56,76,10,48,-8,45,-36,67,-6,73,-51,122,-28,77,-43,154,-44,23,-23,21,-75],
  '25':[-1870,380,135,-37,120,12,45,-26,81,37,127,-10],
  '31':[-1197,-816,-32,27,-4,42,10,293,-9,208,72,173,-138,296],
  '3mile':[2650,881,25,77,-17,204,29,136],
  jessup:[-1180,-832,-20,-1,-35,-23,13,-32,-10,-3,13,-109],
  bridgeway:[-195,-77,79,-170,-1,-56,74,-14,-5,-58,73,-150],
  meadow:[245,-456,57,34,538,220,18,9,1,10],
  dune:[-1924,-1252,796,282,42,20,92,28,79,37,106,34,34,22,72,30,168,54,102,44,64,15,27,19,62,15,30,18,82,24,59,26,48,29,86,30,22,0,29,7,106,43]}; // montauk: Montauk Highway, the line towns and places hang on; it isn't drawn
const ISLE_CANAL=[[-.05,-.3],[-.11,.35],[-.27,1.37]]; // the Shinnecock Canal
const ISLE_RIVER=[[-9.6,3.9],[-10.6,3.7],[-11.6,3.4],[-12.4,3.2],[-13.2,2.9],[-14.1,2.9],[-15,2.6],[-16.4,2.8],[-18,2.5]];
const ISLE_SKY=[ // height of the sun in degrees, then: sky above, sky middle, sky at the horizon, land, shore
  [14,'9fc0d6','c6dbe4','eef0e6','93a593','e9dfc6'],[5,'a3bccd','dfd3c6','f8cf9a','8b9786','ecd9b6'],[-1,'7f97b1','d39c8c','f59a5c','55666a','e6c39c'],
  [-3,'435a7c','a8708a','ee7a49','33454c','d3a287'],[-8,'1d3260','5a5a8e','d0705f','18272d','a58d8a'],[-15,'0f2042','274069','55628a','101c22','74849a'],[-40,'0a1730','19305a','36507a','0d171d','61738c']];

const isle={dots:[],leaf:{},card:null,t:{from:0,to:1,cur:0,goal:0,x0:0,w:1,shown:null},live:[],houses:[],secs:[],looks:[],labels:{},at:'',close:'',seen:true,W:0,H:0,full:0};
const isleCalm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const isleClamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), isleMix=(a,b,k)=>a+(b-a)*k;
const isleHex=s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)), isleRgb=(c,a=1)=>`rgba(${c.map(v=>v|0).join(',')},${a})`, isleBlend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const isleRand=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(4711);

/* ---- the light of the day ----
   One light lies over everything, as at night: the sky's colour reaches the ground, what is far away fades into the horizon,
   and signs, flowers and closed houses step back, so that the open places are the brightest. A set holds every colour of the
   hour; from the horizon to the road the land is far, mid, near. All of it is gone once the sun is down (day: 0). */
const ISLE_DAYS={
  salt:{sky:['b9c6d2','d9e0e6','f0f1f1'],far:'dde2de',mid:'b6c4b9',near:'93a99c',wood:'5d7c73',hedge:'3f5a55',lawn:'8ca498',w0:'cbd7df',w1:'84a3b8',sand:'e6e5de',map:'a3b6aa',wall:'cfd4d6',roof:'87939b',road:'656c74',sun:'fffef8',light:'dbe4ea',tint:.17,calm:.36},
  late:{sky:['8eabc7','e9d5cb','fbcba6'],far:'f4d2ba',mid:'d6c3a4',near:'a3b086',wood:'6f8a66',hedge:'4b6a53',lawn:'87a578',w0:'d8cfcb',w1:'6b9ab8',sand:'f6e0ca',map:'b7ba98',wall:'dccfc4',roof:'94898a',road:'6b6468',sun:'fff0c4',light:'ffcfa6',tint:.17,calm:.16},
  noon:{sky:['5b9bd0','a5cbe6','e6f2f6'],far:'eee7d3',mid:'d9d4ae',near:'a6c088',wood:'548a63',hedge:'2f5f48',lawn:'7bab71',w0:'8fc0dc',w1:'3f8abb',sand:'f3e9cf',map:'a9c08d',wall:'e0ddd4',roof:'8b949b',road:'646a70',sun:'ffffff',light:'fff8ea',tint:.1,calm:.14}};
/* ---- the time of year ----
   The South Fork as it stands outside: from the middle of November to the end of April the trees, the hedges and the hydrangeas are
   bare, the grass is dull, the beach has no umbrellas, the boats are out of the water, the farm stand is shut. Pitch pines
   and cedars stay green. Month and day as one number, 1110 for November 10. */
const isleDate=()=>{ const d=new LIDate(); return (d.getMonth()+1)*100+d.getDate(); };
const isleLeafless=()=>{ const d=isleDate(); return d>=1110||d<=430; };
const isleFall=()=>{ const d=isleDate(); return d>=1012&&d<1110; }; // the leaves turn late out here
const isleIn=(a,b)=>{ const d=isleDate(); return d>=a&&d<=b; };
const ISLE_WINTER={far:['ded8cc',.35],mid:['cbbf9f',.6],near:['b0a883',.7],wood:['85796a',.85],hedge:['6d6052',.8],lawn:['85895f',.65],map:['b1a884',.6]}; // what each colour of a set turns into, and how far
const isleDays={}; // each set in numbers, and what lies between two
function isleDaySet(){
  const bare=isleLeafless(); if(isle.bare!==bare){ isle.bare=bare; Object.keys(isleDays).forEach(k=>delete isleDays[k]); } // a page left open while the leaves come or go
  const one=n=>isleDays[n]||(isleDays[n]=Object.fromEntries(Object.entries(ISLE_DAYS[n]).map(([k,v])=>[k,typeof v==='string'?isleHex(v):Array.isArray(v)?v.map(isleHex):v]).map(([k,v])=>[k,isleLeafless()&&ISLE_WINTER[k]?isleBlend(v,isleHex(ISLE_WINTER[k][0]),ISLE_WINTER[k][1]):v]).concat([['key',n]]))), look=isle.look||'noon'; if(ISLE_DAYS[look]) return one(look);
  // haze in the morning, noon, and gold before the sun goes down
  const T=isle.t, H=36e5, mid=T.sun.noon, len=T.sun.set-mid, h=(T.cur-mid)/len, w=Math.round((h<0?isleClamp((-h-.35)/.4):isleClamp((h-.42)/.36))*10)/10, to=h<0?'salt':'late'; if(!w) return one('noon'); if(w===1) return one(to);
  const key=to+w, a=one('noon'), b=one(to), mix=(x,y)=>typeof x==='number'?isleMix(x,y,w):typeof x[0]==='number'?isleBlend(x,y,w):x.map((q,i)=>isleBlend(q,y[i],w)); return isleDays[key]||(isleDays[key]=Object.fromEntries(Object.keys(a).filter(k=>k!=='key').map(k=>[k,mix(a[k],b[k])]).concat([['key',key]])));
}
const isleSunlit=(c,C,what)=>isleSnowed(C.day?isleBlend(c,C.D[what],C.day):c,C,ISLE_LIES[what]||0); // from the colour of the night to that of the day, and white where snow lies
/* ---- the snow that stays ----
   How much lies is worked out hour by hour from the same answer of the Weather Service: it grows while snow falls and the
   air is cold enough, and goes with warmth, rain and sun. Without snow or without a temperature nothing lies. (C.snow: 0 to 1) */
const ISLE_LIES={map:.8,mid:.76,near:.84,far:.54,lawn:.8,hedge:.44,wood:.18,roof:.7,sand:.55}; // how white each thing gets
const isleSnowy=C=>isleBlend(isleBlend([215,222,232],[98,115,150],C.n),C.sky[2],.12*(1-C.n)); // a gray winter's day, never the white of paper: one looks at it for a while. By night in the moon's blue
const isleSnowed=(c,C,k)=>C.snow&&k?isleBlend(isleBlend(c,isleBlend([122,136,154],[40,50,70],C.n),.8*k*C.snow),isleSnowy(C),k*C.snow):c; // what shows through is winter ground
const isleDull=(c,C,k=.16)=>C.snow?isleBlend(c,isleBlend([128,140,154],c,C.n),k*C.snow):c; // and no wall shines under such a sky
function isleSnowPlan(S){ // the days before, then from now on one point an hour
  const H=S.hours, N=S.now, P=(S.past||[]).filter(h=>!H.length||h.at<H[0].at); let d=N&&N.snow&&N.temp<=34.5&&!P.length?.3:0; if(!H.length) return S.lies=[];
  S.lies=[]; [...P,...H].forEach(h=>{ if(h===H[0]) S.lies.push([h.at-18e5,d]); const T=h.temp; if(!Number.isFinite(T)&&!S.lies.length) return; if(!Number.isFinite(T)) d=0; else { if(h.snow&&T<=34.5) d+=h.snow*(h.slush?.1:.32); if(T>33) d-=(T-33)*.011; if(h.rain&&T>32) d-=h.rain*.2; if(h.cloud<.5&&T>28&&T<=33) d-=.008; d=isleClamp(d,0,1.4); } if(S.lies.length) S.lies.push([h.at+18e5,d]); });
}
function isleSnowAt(ms){ const L=isle.weather&&isle.weather.lies; if(!L||!L.length) return 0; const i=L.findIndex(q=>q[0]>ms), d=i<0?L[L.length-1][1]:!i?L[0][1]:isleMix(L[i-1][1],L[i][1],(ms-L[i-1][0])/(L[i][0]-L[i-1][0])); return Math.round(Math.pow(isleClamp(d),.8)*16)/16; }
function isleRim(g,C,P,t){ if(!C.snow) return; g.strokeStyle=isleRgb(isleSnowy(C)); g.lineWidth=t*(.35+.65*C.snow); g.lineJoin=g.lineCap='round'; g.beginPath(); P.forEach(([x,y],i)=>i?g.lineTo(x,y-g.lineWidth*.3):g.moveTo(x,y-g.lineWidth*.3)); g.stroke(); g.lineCap='butt'; g.lineJoin='miter'; } // snow along an edge, a little above it
const isleRoadOf=C=>isleBlend(isleSunlit(isleBlend([98,104,110],[25,31,41],C.n),C,'road'),isleSnowy(C),C.snow?isleMix(.8,.42,C.n)*tmEase(.06,.62,C.snow):0);
function isleDrifts(g,s,C,part){ // along the houses, and on the near side of the road; and somebody has been building
  const q=C.snow, k=isle.k, F=isle.f, S=isle.street, [l,r]=isle.only, up=x=>(.55+.45*Math.sin((s.x+x)*.047/k)*Math.sin((s.x+x)*.019/k+2))*k; if(!q) return; const white=isleRgb(isleSnowy(C)), bank=(y,h,d)=>{ g.fillStyle=white; g.beginPath(); g.moveTo(l-4,y+d); for(let x=l-4;x<=r+4;x+=4) g.lineTo(x,y-h*q*up(x)); g.lineTo(r+4,y+d); g.fill(); };
  if(part==='road'){ if(q>.3){ g.fillStyle=isleRgb(isleBlend(isleRoadOf(C),[70,82,98],.16*isleClamp((q-.3)*2))); [.3,.36,.66,.72].forEach(u=>g.fillRect(l-2,F+S*u,r-l+4,1.7*k)); } bank(F+S,3.4,2); return; }
  bank(F+.5,6,1.5*k);
}
function isleSnowman(g,x,y,z,C){ // it grows ball by ball, and goes the same way
  const q=C.snow, c=isleSnowy(C), n=C.n, up=(a,b)=>tmEase(a,b,q), ball=(Y,R,a)=>{ if(a<.05) return; R*=.4+.6*a; g.fillStyle=isleRgb(isleBlend(c,[96,112,140],.3)); g.beginPath(); g.arc(x,y-Y*z,R*z,0,7); g.fill(); g.fillStyle=isleRgb(isleBlend(c,[255,255,255],.4*(1-n))); g.beginPath(); g.arc(x-R*z*.1,y-Y*z-R*z*.1,R*z*.86,0,7); g.fill(); }; if(q<.45) return;
  ball(.27,.31,up(.45,.6)); ball(.68,.23,up(.6,.75)); const a=up(.75,.9); ball(.99,.165,a); if(a<.9) return; const dark=isleRgb(isleBlend([44,48,56],[20,26,36],n));
  g.strokeStyle=isleRgb(isleNight([104,80,58],C,.6)); g.lineWidth=z*.03; g.lineCap='round'; g.beginPath(); g.moveTo(x-z*.18,y-z*.74); g.lineTo(x-z*.44,y-z*.94); g.lineTo(x-z*.5,y-z*.9); g.moveTo(x-z*.44,y-z*.94); g.lineTo(x-z*.45,y-z*1.02); g.moveTo(x+z*.18,y-z*.74); g.lineTo(x+z*.42,y-z*.6); g.stroke(); g.lineCap='butt';
  g.fillStyle=isleRgb(isleNight([62,124,150],C,.5)); g.beginPath(); g.roundRect(x-z*.17,y-z*.89,z*.34,z*.075,z*.03); g.fill(); g.fillRect(x+z*.05,y-z*.87,z*.075,z*.23); // a scarf in the blue of the bay
  g.fillStyle=dark; [[-.055,1.03],[.055,1.03],[0,.72],[0,.6]].forEach(([a,b])=>{ g.beginPath(); g.arc(x+a*z,y-b*z,z*.018,0,7); g.fill(); }); g.fillRect(x-z*.17,y-z*1.13,z*.34,z*.035); g.fillRect(x-z*.105,y-z*1.31,z*.21,z*.19); g.fillStyle=isleRgb(isleNight([226,140,58],C,.4)); g.beginPath(); g.moveTo(x,y-z*1.005); g.lineTo(x+z*.15,y-z*.965); g.lineTo(x,y-z*.955); g.fill();
}
function isleTint(c,C,k=1){ if(!C.day||!k) return c; const D=C.D, l=c[0]*.3+c[1]*.59+c[2]*.11; return isleBlend(isleBlend(c,[l,l,l],D.calm*C.day*k),D.light,D.tint*C.day*k); } // a thing with a colour of its own, in this light
const isleFades=(C,u,at)=>isleMix(isleClamp(at-u*.7),isleClamp(.8-u*1.02),C.day||0); // how much of the horizon lies on something at this distance

/* ---- what is on, and where ---- */
let isleAllDay=[]; // every deal of the coming hours, with the moment it begins (from) and ends (to), whatever the town
let isleEvery=[]; // the same before any filter: what a house's card tells, since a filter only asks for some of it
const isleActive=()=>!!isle.open;
// Called every time the feed is drawn.
function isleSync(){
  if(!isleActive()) return; isleAskSky();
  const all=tmEvening();
  const T=isle.t, now=Math.floor(Date.now()/60000)*60000; if(tmAt!==null&&tmAt<=now) tmAt=null;
  isleAllDay=isleMayRead(all,now); T.shut=all.length>isleAllDay.length; T.from=now; T.to=now+TM_REACH_HOURS*3600000; T.sun=liSun(now); T.open=true; if(tmAt===null&&!T.busy) T.cur=T.goal=now;
  isleEvery=isleAllDay; T.more=T.shut; if(selSlots.size||showFavoritesOnly){ const kept=[selSlots,showFavoritesOnly]; selSlots=new Set(); showFavoritesOnly=false; try{ const w=tmEvening(); isleEvery=isleMayRead(w,now); T.more=w.length>isleEvery.length; } finally { [selSlots,showFavoritesOnly]=kept; } }
  isleAskWho(); const by=new Map(isle.who&&isle.who.region===region?isle.who.list:[]); (feedRows?[...feedRows.rd,...feedRows.sp]:[]).forEach(x=>{ if(x.restaurants&&!x.restaurants.off_season) by.set(String(x.restaurant_id),x.restaurants); });
  const key=[...by.values()].map(r=>r.id+r.town).join(); if(key!==isle.key){ isle.key=key; isleBuild(by); isle.laidRoad=''; }
  T.shown=null; isleLabels(); isleRoad(); isleHours(); isleMoment(); isle.t.said=isle.close?isle.count[isle.close]||0:isle.live.length; isleRun();
}
// Without an account: what is on now and the very next deal of the whole region, as in the list below. Everything later is
// left out before anything is drawn, so no lamp, number or word on the map tells of it.
function isleMayRead(all,now){
  return tmUnlocked()?all:all.filter(d=>d.from<=now||laterOpen(d.id));
}
const isleVeiled=()=>!!isle.t.shut&&!isle.t.nudge&&isle.t.shown>isle.t.from; // the hour is pulled, and there is more than one may read
const isleSays=n=>isleVeiled()?t('isleLocked'):isleCount(n); // one may not read them all
// Every restaurant has its house, also on an evening without a deal of its own. The list is asked for once an hour at most.
async function isleAskWho(){
  const now=Date.now(), of=region, W=isle.who; if(isle.whoAsked&&isle.whoAsked.region===of&&now-isle.whoAsked.at<36e5) return; isle.whoAsked={region:of,at:now};
  const {data,error}=await sb.from('restaurants').select('id,name,town,off_season').eq('status','approved').eq('region',of).order('name').then(r=>r,error=>({error})); if(error||!data){ isle.whoAsked.at=now-354e4; return; } // asked again in a minute
  const list=data.filter(r=>!r.off_season).map(r=>[String(r.id),r]); if(W&&W.region===of&&JSON.stringify(W.list)===JSON.stringify(list)) return; isle.who={region:of,list}; isleSync();
}
// What is on at the hour one looks at: lamps, numbers, words and cards.
function isleMoment(){
  const T=isle.t, five=T.cur<=T.from?T.from:Math.round(T.cur/300000)*300000; if(five===T.shown) return; T.shown=five;
  const live=isle.live=isleAllDay.filter(d=>d.from<=five&&d.to>five), shut=isleVeiled(), on=new Set((shut?isleAllDay.filter(d=>d.from<=T.from&&d.to>T.from):live).map(d=>String(d.rid))), calm=isleCalm(), n=performance.now(); let i=0;
  isle.houses.forEach(h=>{ const was=h.want; h.want=on.has(h.rid)?1:0; if(calm&&h.lit!==h.want){ h.lit=h.want; isleStale(h.town); } else if(was!==h.want) h.go=n+(isle.began?0:500)+(i++)*(isle.began?70:120);
    if(h.door){ h.door.classList.toggle('on',!!h.want); const d=h.want&&live.find(d=>String(d.rid)===h.rid); h.door.setAttribute('aria-label',h.label+(d?', '+dealHeadline(d):'')); } });
  { const e=document.getElementById('isleLock'); if(e&&(e.hidden===shut||shut&&e.lang!==lang)){ e.hidden=!shut; isle.el.classList.toggle('locked',shut); if(shut){ e.lang=lang; if(isle.card) isleShut(true); e.innerHTML=`<p>${esc(t('isleLocked'))}</p><button type="button" class="a" onclick="isleJoin(true)">${esc(t('tmCta'))}</button><button type="button" onclick="isleJoin(false)">${esc(t('navLogIn'))}</button>`; } } }
  isle.count={}; if(!shut) live.forEach(d=>{ const x=roadTown(d.town); isle.count[x]=(isle.count[x]||0)+1; });
  Object.entries(isle.labels).forEach(([x,l])=>{ const k=isle.count[x]||0; if(l.n===k) return; l.n=k; if(k) l.num.textContent=k; l.but.classList.toggle('none',!k&&!shut); l.num.hidden=!k; }); Object.entries(isle.labels).forEach(([x,l])=>{ const a=x+(l.n||!isleVeiled()?', '+isleCount(l.n):''); if(l.says!==a) l.but.setAttribute('aria-label',l.says=a); });
  isle.secs.forEach(s=>{ const b=s.el&&s.el.querySelector('.isle-mt b'), k=String(isle.count[s.name]||''); if(b&&b.textContent!==k) b.textContent=k; });
  { const g=isle.grip&&isle.grip.firstChild, w=five>T.from?isleClock(five):t('isleNow'); if(g&&g.textContent!==w){ g.textContent=w; g.classList.toggle('long',w.length>8); } }
  isleWords(); isleTell(); if(isle.card) isleCardFill(isle.card); T.said=isle.close?isle.count[isle.close]||0:live.length;
}

// The restaurants of a town, in the order the database has them.
function isleJoin(anew){ try{ trackEvent('tm_cta',{meta:{a:anew?'signup':'login'}}); }catch(e){} tmCame(1); goScreen('screenGate'); showStep(anew?'stepDinerSignup':'stepDiner'); }
function isleBuild(by){
  const was=new Map(isle.houses.map(h=>[h.rid,h])); isle.houses=[]; isle.row={}; const town={};
  [...by].sort((a,b)=>a[0]<b[0]?-1:1).forEach(([rid,r])=>{ const x=roadTown(r.town); if(Object.hasOwn(ISLE_TOWNS,x)) (town[x]=town[x]||[]).push([rid,r.name]); });
  for(const [name,list] of Object.entries(town)){ const n=isle.row[name]=list.length, east=q=>(isleSpotOf(q[1],name)||ISLE_TOWNS[name].at)[0]; list.sort((a,b)=>east(a)-east(b)); // along the street as they lie, west to east
    list.forEach(([rid,label],i)=>{ let h=0; for(const c of rid+label) h=(h*31+c.charCodeAt(0))>>>0; const old=was.get(rid)||{};
      isle.houses.push({n:i-(n-1)/2,rid,label,town:name,at:isleSpotOf(label,name)||ISLE_TOWNS[name].at,m:0,of:1,banner:by.get(rid)?.banner,big:.94+h%3*.06,kind:h%4,want:old.want||0,lit:old.lit||0}); }); }
  // on the map every house stands where it is; the ones that share a village street are too close to tell apart there, so they stand together, on the land side of it
  Object.keys(town).forEach(name=>{ const near=isle.houses.filter(h=>h.town===name&&Math.hypot(h.at[0]-ISLE_TOWNS[name].at[0],h.at[1]-ISLE_TOWNS[name].at[1])<1); near.forEach((h,i)=>{ h.of=near.length; h.m=i; h.at=ISLE_TOWNS[name].at; }); });
}

const isleSpotOf=(label,town)=>ISLE_SPOTS[label.replace(/\u2019/g,"'")+'|'+town];

const isleCols=n=>n<3?n:Math.min(3,Math.ceil(n/2));
function isleLamp(h,p){ // where on the screen a house stands on the map: a village's houses in a small cluster, never out towards the beach
  const k=isleCols(h.of), col=h.m%k, tall=isle.W<isle.full*1.25; return [p[0]+(tall?-col*13-6:(col-(k-1)/2)*13),p[1]-Math.floor(h.m/k)*9-(tall?0:7)]; // its foot on the village, on the side away from the ocean
}

/* ---- the camera: where on the map, how close, which way ----
   x,y the place looked at · s pixels for a kilometre there · yaw which way · p how steep down · f the lens · ax,ay where on the screen the place is · far how far one sees */
function isleSee(c,x,y,z=0){ const dx=x-c.x, dy=y-c.y, a=(dx*c.cy-dy*c.sy)*c.fat, b=dx*c.sy+dy*c.cy, d=c.D+b*c.cp-z*c.sp; if(d<c.D*.06) return null; const k=c.f/d; return [c.ax+a*k,c.ay-(b*c.sp+z*c.cp)*k,k,d]; }
function isleReady(c){ c.cy=Math.cos(c.yaw); c.sy=Math.sin(c.yaw); c.cp=Math.cos(c.p); c.sp=Math.sin(c.p); c.D=c.f/c.s; c.hy=c.ay-c.far*c.sp*c.f/(c.D+c.far*c.cp); return c; }
// The camera that fits these places into a box on the screen.
function isleFit(pts,yaw,f,box,steep,most){
  const c={fat:isle.W<isle.full*1.25?1.3:1,x:0,y:0,s:10,yaw,p:steep||.5,f,ax:isle.W/2,ay:0,far:70}; pts.forEach(q=>{ c.x+=q[0]/pts.length; c.y+=q[1]/pts.length; });
  for(let i=0;i<70;i++){ isleReady(c); const P=pts.map(q=>isleSee(c,q[0],q[1])||[0,0]), X=P.map(q=>q[0]), Y=P.map(q=>q[1]), x0=Math.min(...X), x1=Math.max(...X), y0=Math.min(...Y), y1=Math.max(...Y);
    const kx=box.w/Math.max(1,x1-x0), ky=box.h/Math.max(1,y1-y0);
    if(steep) c.s=Math.min(most||99,c.s*Math.sqrt(Math.min(kx,ky))); else { c.s=Math.min(most||99,c.s*Math.sqrt(kx)); c.p=Math.asin(isleClamp(Math.sin(c.p)*Math.sqrt(ky/kx),.17,.94)); }
    c.ax+=box.x+box.w/2-(x0+x1)/2; c.ay+=box.y+box.h/2-(y0+y1)/2; }
  return isleHorizon(c);
}
// The sea ends where the sky should begin, about a fifth of the way down.
function isleHorizon(c){ isleReady(c); const K=c.ay-isleSkyline(), u=c.sp*c.f-K*c.cp; c.far=u>0?isleClamp(K*c.D/u,7,900):900; return isleReady(c); }
function isleSkyline(){ return Math.min(isle.full*.42,Math.max(isle.W>700?178:134,isle.full*.21)+(isle.inset||0)); } // where sea and sky meet
const ISLE_END=[54.1,20.7]; // the lighthouse at Montauk Point
function isleWholeCam(){
  const W=isle.W, H=isle.full, pts=[...Object.values(ISLE_TOWNS).map(T=>T.at),ISLE_END], tall=W<H*1.25;
  return tall?isleFit(pts,64*Math.PI/180,W*2.3,{x:W*.17,w:W*.6,y:isleSkyline()+8,h:H-94-isleSkyline()-8}):isleFit([...pts,[2,21]],-4*Math.PI/180,W*1.1,{x:W*.12,w:W*.76,y:H*.36,h:H*.38});
}
function isleHome(){ const key=isle.W+'/'+isle.full+'/'+isle.inset; if(isle.homeKey!==key){ isle.homeKey=key; isle.home=isleWholeCam(); } return isle.home; }

/* ---- from the map to a town and back ----
   The map stands still: it is there to choose from. A tap on a town closes in on it, and from there one finger rides
   along the South Fork, west to east. isle.at is the town one is passing, isle.close the one one has stopped at; '' is the whole map. */
// Villages the road passes on the way from one town to the next, also while no restaurant of ours is there: behind which town, and how far, on the measure of that way.
const ISLE_ON_THE_WAY={'East Quogue':['Westhampton',226],'Water Mill':['Southampton',385],Bridgehampton:['Southampton',722],Amagansett:['East Hampton',110],Montauk:['East Hampton',310]};
const isleOn=(of,x)=>{ const q=isle.secs.find(q=>q.way&&(q.way.of||q.name)===of&&x>=(q.way.cut||0)&&x<=(q.way.cut||0)+q.way.w); return q?q.x+q.tw+(x-(q.way.cut||0))*isle.k:0; }; // where on the road that is
const isleFurther=x=>{ const v=ISLE_ON_THE_WAY[x]; return !!v&&!isle.row[x]&&!!isle.row[v[0]]&&(v[0]!=='Southampton'||!!isle.row['Sag Harbor'])&&(v[0]!=='Westhampton'||!!isle.row.Riverhead); };
const isleTail=()=>{ const q=isle.secs[isle.secs.length-1]; return q&&q.way&&q.way.end?q:null; };
// A restaurant opens in one of them: the way before it ends there, and the rest of it begins behind the new houses.
const ISLE_CUTS=[['East Quogue',150,{homes:['shingle','white','grey','white'],shops:['white','shingle','cream'],low:true},190],['Water Mill',288,{homes:['white','shingle','grey','white'],shops:['shingle','white','cream']},206],['Bridgehampton',512,{homes:['white','shingle','white','grey'],shops:['white','brick','cream','shingle']}],['Amagansett',30,{homes:['shingle','white','shingle','grey'],shops:['shingle','white','cream']}],['Montauk',200,{homes:['shingle','white','grey','shingle'],shops:['white','shingle','cream']}]];
function isleScenes(names){
  const S={...ISLE_SCENES}; ISLE_CUTS.forEach(([b,x,looks,sign])=>{ const j=names.indexOf(b), a=names[j-1], v=ISLE_ON_THE_WAY[b][0]; if(j<1||!S[a]||S[b]) return; const w=S[a].last||S[a].way; if(!w||(w.of||a)!==v) return; const c=x-(w.cut||0), in1=q=>q<c, of=(A,f)=>(A||[]).filter(f), by=A=>(A||[]).map(([q,...o])=>[q-c,...o]), span=(A,l)=>(A||[]).map(([p,q])=>l?[p,Math.min(q,c)]:[Math.max(0,p-c),q-c]).filter(([p,q])=>q>p), {end,...open}=w;
    const west={...open,of:v,to:b,w:c,paint:w.paint.filter(([f])=>(b!=='East Quogue'||f!==isleRails&&f!==islePineland)&&(b!=='Water Mill'||f!==isleWaterMill)&&f!==isleFields&&f!==isleBridgehampton&&f!==isleMontauk),clear:span(w.clear,1),deep:span(w.deep,1),bare:span(w.bare,1),marks:of(w.marks,q=>q[1]<c),life:of(w.life,q=>q[1]<c),stops:of(w.stops,in1),lamps:of(w.lamps,in1),names:of(w.names,q=>q[0]<c&&q[1]!==b)};
    const east={...w,of:v,cut:x,sign:isle.W>700?sign:0,w:w.w-c,paint:w.paint.filter(([f])=>f!==isleVines&&f!==isleSteeple&&(f!==isleWaterMill||b!=='Bridgehampton')).map(([f,q])=>[f,q-c]),clear:span(w.clear),deep:span(w.deep),bare:span(w.bare),marks:of(w.marks,q=>q[1]>=c).map(([n,q])=>[n,q-c]),life:of(w.life,q=>q[1]>=c).map(([n,q])=>[n,q-c]),stops:of(w.stops,q=>q>=c).map(q=>q-c),lamps:of(w.lamps,q=>q>=c).map(q=>q-c),names:by(of(w.names,q=>q[0]>=c&&q[1]!==b))};
    S[a]={...S[a],way:west,last:undefined}; S[b]={...looks,[w.end?'last':'way']:east}; }); return S;
}
function isleSpot(name){ // how far along the road a town is
  const s=isle.secs.find(s=>s.name===name), v=!s&&ISLE_ON_THE_WAY[name], x=v?isleOn(...v):0, q=isleTail(); if(x) return name==='Montauk'&&q?q.x+q.w-isle.W:x-isle.W/2; return s?Math.max(isle.W,s.x+s.tw/2-isle.W/2):0; }
function isleJump(name){ isle.ride.scrollTo({left:isleSpot(name),behavior:'instant'}); isle.at=name; isle.road=false; isle.beyond=''; isle.stay=isle.ride.scrollLeft; isleRode(true); isleWords(); isleHere(); isleRun(); }
// The phone's Back leads from a street, or from halfway up, to the whole South Fork: the street lies over it like a layer, below an open card.
function isleTrail(on=!!isle.at.trim()||!!isle.mid){
  const i=layers.indexOf(isleOut); if(!on){ if(i>=0) layers.splice(i,1); return; } if(i>=0||!document.getElementById('screenDiner').classList.contains('active')) return;
  layers.unshift(isleOut); if(!listSkip) isleStep(); // the list's own entry goes first (listSkip): the street's comes after it, in isleOut
}
function isleStep(){ if(layerAt()<layers.length) window.history.pushState({...window.history.state,layer:layerAt()+1},'',location.href); }
function isleOut(){ const late=listSkip; if(listBack()){ if(late) isleStep(); return; } isleTrail(false); isleZoomGo(1); setTimeout(isleSaying,60); } // the list, if it stands, goes down first
function isleHere(){ if(isle.v===undefined) isleTrail(); if(isle.at!==isle.stood){ isle.stood=isle.at; clearTimeout(isle.whaling); if(isle.at==='Sag Harbor') isleWhaling(1800); isleVisits(1500); } isle.el.classList.toggle('town',!!isle.at); if(!isle.mid&&isle.v===undefined) isleSky(isle.at?isle.down:0); isleReach(); isle.secs.forEach((s,i)=>{ s.el.classList.toggle('here',s.name===isle.at); s.el.classList.toggle('west',i+1<isle.secs.length&&isle.secs[i+1].name===isle.at); }); } // the signs: on the right what comes next, on the left where one came from
// The map and the street lie side by side in one long ride: only the one in sight can be reached by VoiceOver or the keyboard, or a step to the other would carry the page over there.
function isleReach(){
  const on=!!isle.at.trim(), street=isle.map.nextElementSibling, had=document.activeElement, id=x=>document.getElementById(x); if(isle.map.inert===on&&street.inert===!on) return; isle.map.inert=on; street.inert=!on;
  if(had&&had!==document.body&&(isle.map.contains(had)&&on||street.contains(had)&&!on||had.id==='isleWholeOne'&&!on)) setTimeout(()=>{ const to=on?id('isleWholeOne'):isle.map.querySelector('.isle-town:not(:disabled)'); if(to&&document.activeElement===document.body) to.focus({preventScroll:true}); },60);
}
function isleRideTo(name){ const from=isle.ride.scrollLeft, to=isleSpot(name); if(isleCalm()||Math.abs(to-from)>isle.W*6) return isleSwap(()=>isleJump(name)); isle.ride.scrollTo({left:to,behavior:'smooth'}); }
function isleSwap(go){ const e=isle.ride, a=e.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-in',fill:'forwards'}); a.onfinish=()=>{ go(); e.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'}); a.cancel(); }; }
/* ---- between the street and the whole South Fork ----
   isle.v says how far out one is: 0 the street, .5 a longer stretch of the road with the beach in front of it, 1 the whole fork.
   A tap on a town flies over its stretch down to its street, and a finger put down on the way stops it at the stretch; "South Fork" flies back out the same way; two fingers go from one to the
   next, and a quick spread or pinch goes through the middle without a stop. The stretch is the street itself, seen from further away: the ride
   becomes as wide as what one sees then (isleWiden) and is made smaller by the phone alone, so nothing is painted while a
   finger moves. From there on the still map comes up over it. Let go, it settles on the nearest of the three. */
const ISLE_OUT=.42; // the size of the street in the middle
// On the street the picture stands lower than on the whole map, down where the thumb is: isle.down. The street itself always lies that much lower; sky and sea go along.
function isleSky(y,still){ isle.skyY=y; if(y&&isle.sky0) isle.el.style.backgroundColor=isle.sky0; [isle.air,isle.far,isle.el.querySelector('.isle-heaven')].forEach(e=>{ e.style.transition=still||isleStill()?'none':''; e.style.transform=y?`translate3d(0,${y.toFixed(2)}px,0)`:''; }); if(isle.orbs) isleOrbs(); }
// How far the ride has gone. Asked in the middle of a frame the phone would lay the whole page out again, so each frame asks once; on the way between two distances it stands still.
const isleGone=()=>isle.mid&&isle.v!==undefined&&isle.wideX!==undefined?isle.wideX:isle.sx!==undefined?isle.sx:isle.ride.scrollLeft;
const isleSeen=()=>isle.mid?{x:isleGone()+isle.W,w:isle.W/ISLE_OUT}:{x:isleGone(),w:isle.W}; // what part of the road is in sight, counted as on the street
const isleFoot=()=>isle.hy+isle.down+(isle.f+isle.street+15*isle.k-isle.hy)*ISLE_OUT; // where the land before the road begins, in the middle view
const isleDrop=()=>isle.tall<480?0:Math.round(isleClamp(isle.rail-100-isleFoot(),-26,isleClamp((isle.full-isle.hy)*.13,10,70))); // the sky grows a little, too; but Dune Road and its bridges stay above the line with the hours
function isleWiden(on,c,whole){ // c: the point of the road in the middle; whole: the way leads out to the whole island
  const r=isle.ride, W=isle.W, w=W/ISLE_OUT; if(c===undefined){ const v=isleSeen(); c=v.x+v.w/2; } if(on===!!isle.mid) return c; isle.mid=on; isle.map.style.display=on?'none':''; r.style.scrollSnapType=on?'none':'';
  if(on){ isleBeach(); r.style.left=(W-w)/2+'px'; r.style.right='auto'; r.style.width=w+'px'; r.style.height=((isle.H-isle.hy-isle.down-isleDrop())/ISLE_OUT+isle.hy+isle.down)+'px'; r.style.transformOrigin=`50% ${isle.hy+isle.down}px`; r.scrollLeft=c-W-w/2; isle.wideX=r.scrollLeft; }
  else { ['left','right','width','height','transformOrigin','transform'].forEach(k=>r.style[k]=''); r.scrollLeft=Math.max(W,c-W/2); isle.stay=r.scrollLeft; isleSky(whole?0:isle.down,true); }
  return c;
}
function isleZoomAt(v){ // the picture at this distance
  if(isle.told0!==undefined) isleTaleOff(); v=isleClamp(v); const Z=isle.zoom||(isle.zoom={c:0}), W=isle.W, m=ISLE_OUT, r=isle.ride; if(isle.v===undefined&&isle.mid) isle.wideX=r.scrollLeft; isle.v=v;
  if(!isle.mid){ if(isle.closing) isle.closing(); isleHush(); isleShut(true); const whole=!isle.at.trim(); if(whole){ isle.at=isle.last||tonightMost(isle.live); isle.close=isle.at; } Z.c=isleWiden(true,whole?isleSpot(isle.at)+W/2:undefined); }
  const z=v<.5?Math.pow(m,v*2):m, k=(1-z)/(1-m), out=v>.5?(v-.5)*2:0, seen=isleSeen(), at=seen.x+seen.w/2, off=-(Z.c-at)*z*(1-k), down=isleDrop()*k;
  if(out&&!Z.map) isleZoomMap(); if(!out&&Z.map){ Z.map.remove(); Z.map=null; }
  r.style.transform=`translate3d(${off.toFixed(2)}px,${(down-(isle.down+down)*out).toFixed(2)}px,0) scale(${z.toFixed(4)})`; /* its horizon stays on the sky's */ r.style.opacity=out?Math.max(0,1-out*1.6):''; isleSky((isle.down+down)*(1-out),true);
  if(Z.map){ const p=Z.p, e=tmEase(0,1,out); Z.map.style.opacity=isleClamp((out-.12)*1.5); Z.map.style.transform=`translate(${((W/2-p[0])*(1-e)).toFixed(1)}px,${((Z.y-p[1])*(1-e)).toFixed(1)}px) scale(${isleMix(1.8,1,e).toFixed(4)})`; Z.map.lastElementChild.style.opacity=tmEase(.5,1,out); }
  if(isle.beach) isle.beach.style.opacity=isleClamp((k-.3)*1.7); const far=v>.28; if(far!==isle.el.classList.contains('mid')){ isle.el.classList.toggle('mid',far); isleAloud(far); isleWords(); } isleRode(); isleRun(); isleKnob();
}
function isleZoomMap(){ // a finished picture of the whole fork, over the road
  const Z=isle.zoom, T=ISLE_TOWNS[isle.at]||ISLE_TOWNS[isle.last]; isle.drawn=null; isleMapNow(isleColours()); isle.map.style.display=''; const g=isle.map.cloneNode(true); isle.map.style.display='none'; g.querySelector('canvas').getContext('2d').drawImage(isle.cv,0,0); g.querySelector('canvas').style.display=''; g.append(g.querySelector('ul')); g.id=''; g.className='isle-map isle-ghost'; g.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id')); g.inert=true; g.setAttribute('aria-hidden','true');
  Z.p=T&&isleSee(isleHome(),...T.at)||[isle.W/2,isle.full/2]; Z.y=isle.hy+isle.down+isleDrop()+(isle.f-isle.hy)*ISLE_OUT; g.style.transformOrigin=`${Z.p[0]}px ${Z.p[1]}px`; isle.over.append(g); Z.map=g;
}
function isleZoomGo(v,x,then){ // on its way to one of the three; x: the place on the road that comes to the middle
  const Z=isle.zoom||(isle.zoom={c:0}); cancelAnimationFrame(Z.run); const from=isle.v===undefined?isle.at.trim()?isle.mid?.5:0:1:isle.v, still=isleStill(), end=()=>{ Z.busy=Z.through=false; isle.v=undefined; if(Z.map&&v!==1){ Z.map.remove(); Z.map=null; }
      if(v===.5){ isleHere(); isleArrived(); } else { const c=Z.c; isleWiden(false,c,v===1); isle.el.classList.remove('mid'); isleAloud(false); isle.ride.style.opacity=''; if(v===1){ isle.last=isle.at||isle.last; isle.close=''; isleJump(''); isleSaying(); if(Z.map){ Z.map.remove(); Z.map=null; } } else { isleRode(); isleWords(); isleHere(); isleRest(); } } isleRun(); if(then) then(); };
  if(v===from&&isle.v===undefined) return then&&then(); isleHush(); isle.t.touched=true; if(v<1) isleTrail(true); isleZoomAt(from); const c0=Z.c, c1=x!==undefined?x:v===0?isleZoomSpot():Z.c;
  Z.busy=true;
  if(still){ Z.c=c1; isleZoomAt(v); return end(); } const through=Math.abs(v-from)===1, t0=performance.now(), long=through?(Z.flown=(Z.flown||0)+1)>2?1050:1450:280+Math.abs(v-from)*900; Z.through=through; if(through&&v===0) isleScout(c1,long);
  const go=n=>{ const k=isleClamp((n-t0)/long), e=through?isleFlight(k):tmEase(0,1,k); Z.c=isleMix(c0,c1,e); isleZoomAt(isleMix(from,v,e)); if(k<1) Z.run=requestAnimationFrame(go); else end(); }; Z.run=requestAnimationFrame(go);
}
// From the whole fork to a street in one go, a little slower over the town, and quicker once one knows the way: a finger put down stops it there.
const isleFlight=k=>{ const h=u=>u*u*(3-2*u)+.35*(u*u*u-u*u); return k<.5?h(2*k)/2:1-h(2-2*k)/2; };
function isleHold(){ const Z=isle.zoom; if(!Z||!Z.through||!Z.busy||isle.v===undefined) return; if(isle.v<.1||isle.v>.93) return; Z.stopped=performance.now(); document.querySelector('.isle-scout')?.remove(); isleZoomGo(.5); }
const isleHeld=()=>!!isle.zoom&&performance.now()-(isle.zoom.stopped||-1e4)<700; // the tap that stopped it asks for nothing else
// One of the bees flies ahead and already sits on the roof when one lands. After a while it has things to do.
function isleScout(X,long){
  document.querySelector('.isle-scout')?.remove(); const bee=document.querySelector('.isle-street .isle-bee'); if(!bee||isleStill()) return; const q=isleLit().sort((a,b)=>Math.abs(a.X-X)-Math.abs(b.X-X))[0]; if(!q||Math.abs(q.X-X)>isle.W*.42||!q.h.high) return; const s=isle.secs.find(s=>s.name===q.h.town), e=bee.cloneNode(true); e.className='isle-bee isle-scout'; e.style.cssText=`left:${Math.round(q.h.x+16)}px;top:${Math.round(isle.f-q.h.high-4)}px`; s.el.append(e);
  const path=[[-190,-250,3.2,18],[-60,-150,3,-14],[70,-190,2.7,10],[96,-84,2.2,-16],[-34,-58,1.7,12],[-22,-14,1.25,-6],[0,0,1.15,0]].map(([x,y,k,r])=>({transform:`translate(${x}px,${y}px) scale(${k}) rotate(${r}deg)`}));
  const come=e.animate(path,{duration:long-80,easing:'cubic-bezier(.3,.1,.3,1)',fill:'both'}); come.onfinish=()=>{ e.classList.add('sits'); setTimeout(()=>{ if(!e.isConnected) return; e.classList.remove('sits'); e.animate([{transform:'scale(1.15)'},{transform:'translate(26px,-34px) scale(1.15) rotate(-14deg)'},{transform:'translate(150px,-210px) scale(1.1) rotate(8deg)',opacity:1},{transform:'translate(230px,-330px)',opacity:0}],{duration:1700,easing:'cubic-bezier(.5,0,.8,.6)',fill:'both'}).onfinish=()=>e.remove(); },4200); };
}
function isleZoomSpot(){ // where one comes down: at the nearest house with a deal on, else in the middle of the nearest town
  const s=isleSeen(), m=s.x+s.w/2, L=isleLit().sort((a,b)=>Math.abs(a.X-m)-Math.abs(b.X-m))[0]; if(L&&Math.abs(L.X-m)<s.w*.4) return L.X; const q=isle.secs.map(q=>q.x+isleMid(q)).sort((a,b)=>Math.abs(a-m)-Math.abs(b-m))[0]; return q===undefined?m:q;
}
// On a computer, where no two fingers are at hand, a quiet line in the sky does the same.
const ISLE_ZOOM={en:['How far away','The street','A longer stretch','The whole South Fork'],es:['Distancia','La calle','Un tramo más largo','Todo el South Fork'],fr:['Distance','La rue','Un plus long tronçon','Tout le South Fork'],de:['Entfernung','Die Straße','Ein längeres Stück','Der ganze South Fork'],zh:['远近','街道','更长的一段路','整个南叉']};
function isleKnob(){ const e=isle.knob; if(!e) return; const v=isle.v!==undefined?isle.v:!isle.at.trim()?1:isle.mid?.5:0, n=isleStops3(v)*2, W=ISLE_ZOOM[lang]||ISLE_ZOOM.en; e.style.setProperty('--at',v.toFixed(4)); e.dataset.at=n; if(e.says!==lang+n){ e.says=lang+n; e.firstElementChild.textContent={en:'All',es:'Todo',fr:'Tout',de:'Alles',zh:'全部'}[lang]||'All'; e.setAttribute('aria-valuenow',n); e.setAttribute('aria-valuetext',W[n+1]); e.setAttribute('aria-label',W[0]); } }
function isleZoomer(){
  const e=isle.knob=document.getElementById('isleZoom'); let on=false, moved=false, y0=0; const at=y=>{ const b=e.getBoundingClientRect(); return isleClamp((b.bottom-35-y)/(b.height-70)); }, now=()=>isle.v!==undefined?isle.v:!isle.at.trim()?1:isle.mid?.5:0;
  e.addEventListener('pointerdown',x=>{ x.stopPropagation(); if(x.button) return; on=true; moved=false; y0=x.clientY; e.off=at(x.clientY)-now(); try{ e.setPointerCapture(x.pointerId); }catch(q){} isle.t.touched=true; });
  e.addEventListener('pointermove',x=>{ if(!on||!moved&&Math.abs(x.clientY-y0)<5) return; if(!moved){ moved=true; if(isle.zoom) cancelAnimationFrame(isle.zoom.run); if(Math.abs(e.off)>.3) e.off=0; if(isle.zoom) isle.zoom.busy=true; else isle.zoom={c:0,busy:true}; } isleZoomAt(at(x.clientY)-e.off); });
  const up=x=>{ if(!on) return; on=false; if(moved) isleZoomGo(isleStops3(isle.v)); else if(x.type==='pointerup'){ const v=isleStops3(at(x.clientY)); if(v!==now()) isleZoomGo(v); } }; e.addEventListener('pointerup',up); e.addEventListener('pointercancel',up); e.addEventListener('click',x=>x.stopPropagation());
  e.addEventListener('keydown',x=>{ const by={ArrowUp:.5,ArrowRight:.5,PageUp:.5,ArrowDown:-.5,ArrowLeft:-.5,PageDown:-.5}[x.key], v=x.key==='Home'?0:x.key==='End'?1:by&&isleClamp(isleStops3(now())+by); if(v===undefined||by===undefined&&x.key!=='Home'&&x.key!=='End') return; x.preventDefault(); if(v!==now()) isleZoomGo(v); });
}
const isleStops3=v=>v<.25?0:v<.75?.5:1;
function isleFingers(){ // two of them
  isle.el.addEventListener('pointerdown',isleHold,true); document.addEventListener('pointerdown',isleHush,true); /* whatever the finger does next, a joke's bubble doesn't travel along */ isle.el.addEventListener('click',e=>{ if(isleHeld()){ e.preventDefault(); e.stopPropagation(); } },true);
  let d0=0, v0=0, way=[]; const now=()=>isle.v!==undefined?isle.v:!isle.at.trim()?1:isle.mid?.5:0, gap=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  isle.el.addEventListener('touchstart',x=>{ if(x.touches.length!==2||isleRoot.classList.contains('isle-zoomed')) return; d0=gap(x.touches); v0=now(); way=[]; if(isle.zoom) cancelAnimationFrame(isle.zoom.run); },{passive:true});
  isle.el.addEventListener('touchmove',x=>{ if(!d0||x.touches.length!==2) return; if(x.cancelable) x.preventDefault(); const by=Math.log(d0/gap(x.touches))/Math.log(1/ISLE_OUT)*.5; if(isle.v===undefined&&Math.abs(by)<.03) return; way.push([performance.now(),v0+by]); isleZoomAt(v0+by); },{passive:false});
  ['touchend','touchcancel'].forEach(n=>isle.el.addEventListener(n,()=>{ if(!d0) return; d0=0; if(isle.v===undefined) return; const t=performance.now(), l=way.filter(q=>t-q[0]<120), pace=l.length>1?(l[l.length-1][1]-l[0][1])/Math.max(20,l[l.length-1][0]-l[0][0])*1e3:0; isleZoomGo(Math.abs(pace)>2?pace>0?1:0:isle.v>v0?isleStops3(isle.v+.12):isleStops3(isle.v-.12)); },{passive:true}));
}
// The shore before the road, from west to east as it really lies (OpenStreetMap): the bays, the strip of dunes with Dune Road, its
// bridges, the inlet, then the open beach with the ponds behind it. The order is true, the distances are shortened like the
// street's. In km east, like the towns. Painted once for each light, small as it is seen.
const ISLE_SHORE={
  bay:[[-20,.95],[-13.6,.95],[-12.3,.62],[-10.9,.42],[-10.2,.72],[-9,.6],[-8.05,.46],[-6.4,.86],[-3,1],[2.4,1],[4.6,.82],[6.2,.4],[7.1,0],[99,0]], // how wide the water is between the land and the strip
  ponds:[[8.9,9,.42],[14.3,34,.6],[18.1,12,.52],[22.75,22,.62],[26.4,11,.36]], // Agawam, Mecox Bay, Sagaponack, Georgica, Hook Pond: where, how wide, how far inland
  bridges:[['jessup',-12.33],['beachlane',-10.87],['postlane',-8.05],['ponquogue',-.75]], inlet:1.92, road:[-16.6,-.1]}; // Dune Road goes to the Ponquogue Bridge; the lanes after it have other names
const isleAlong=km=>{ // where on the road a place lies that is this far east
  const L=isle.secs, A=L.map(q=>[isleEast(q.name),q.x-isle.W+isleMid(q)]); [[-9,'Westhampton',226],[-.22,'Hampton Bays',95],[11.3,'Southampton',161],[11.51,'Southampton',385],[16.7,'Southampton',755],[29.9,'East Hampton',110],[37,'East Hampton',170],[53.9,'East Hampton',310]].forEach(([km,of,x])=>{ const p=isleOn(of,x); if(p) A.push([km,p-isle.W]); }); if(A.length<2) return (km+12)*60; A.sort((a,b)=>a[0]-b[0]); for(let j=1;j<A.length;j++) A[j][1]=Math.max(A[j][1],A[j-1][1]+20);
  let i=1; while(i<A.length-1&&A[i][0]<km) i++; const [p,q]=[A[i-1],A[i]]; return p[1]+(q[1]-p[1])*(km-p[0])/(q[0]-p[0]); };
const isleTable=(T,v)=>{ let i=1; while(i<T.length-1&&T[i][0]<v) i++; const [p,q]=[T[i-1],T[i]], k=isleClamp((v-p[0])/(q[0]-p[0])); return p[1]+(q[1]-p[1])*k*k*(3-2*k); };
function isleBeach(){
  if(!isle.end) return; const C=isleFresh(isleSkyOf(isleColours())), m=ISLE_OUT, d=Math.min(1.5,isle.dpr,4000/(isle.end*m)), top=isle.f+isle.street+15*isle.k, w=isle.end, h=(isle.H-isle.hy-isleDrop())/m+isle.hy-top, key=[isle.lit0,w,h|0,isle.f,isle.key].join(); isle.shoreTop=top; let cv=isle.beach; if(!cv||!cv.isConnected){ cv=isle.beach=document.createElement('canvas'); cv.className='isle-beach'; cv.setAttribute('aria-hidden','true'); isle.map.nextElementSibling.append(cv); } if(cv.key===key) return isleBigOnes(); cv.key=key;
  const X=w*m, Y=h*m; cv.width=Math.round(X*d); cv.height=Math.round(Y*d); cv.style.cssText=`left:0;top:${top}px;width:${w}px;height:${h}px;opacity:${cv.style.opacity||0}`; const g=cv.getContext('2d'); g.scale(d,d);
  const n=C.n, R=isleOdd, at=km=>isleAlong(km)*m, night=(c,k=.8)=>isleNight(c,C,k), over=y=>{ const o=[]; for(let x=-6;x<=X+6;x+=6) o.push([x,y(x)]); return o; }, wave=(x,a,b,s)=>Math.sin(x/61+s)*a+Math.sin(x/23+s*3)*b, line=(y,a,b,s)=>over(x=>y+wave(x,a,b,s)), fill=(P,c)=>{ g.fillStyle=isleRgb(c); g.beginPath(); g.moveTo(-6,Y+4); P.forEach(p=>g.lineTo(...p)); g.lineTo(X+6,Y+4); g.fill(); }, along=(P,c,w)=>{ g.strokeStyle=isleRgb(c); g.lineWidth=w; g.beginPath(); P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p)); g.stroke(); };
  const land=isleSunlit(isleBlend(C.land,[8,14,20],.12*n),C,'near'), green=isleSnowed(night([124,146,92],.84),C,.85), dune=isleSnowed(night([218,200,150],.7),C,.7), sand=isleSnowed(night([240,222,178],.62),C,.45), wet=night([198,180,142],.72), foam=night([250,250,246],.6), near=night([96,164,178],.84), calm=isleBlend(night([88,158,190],.86),C.w1,.35), deep=isleBlend(night([48,112,150],.86),C.w1,.4), grey=night([122,124,126],.8), wood=night([232,226,212],.7);
  const {a:U,b:S,c}=isleSands(), T=ISLE_SHORE.bay.map(([km,q])=>[at(km),q]), wide=x=>isleTable(T,x), shore=x=>S-(S-U)*wide(x)+wave(x,3,1.6,1)*(wide(x)>.05?1:.4), strip=x=>S+wave(x,1.6,1,2.2); // the land's edge, the strip's edge towards the bay; c: the surf
  g.fillStyle=isleRgb(land); g.fillRect(0,0,X,Y);
  // the bay, a little lighter along its edges, and the ponds behind the open beach
  { const wet=x=>wide(x)>.03, w=over(shore).filter(p=>wet(p[0])), e=over(strip).filter(p=>wet(p[0])); g.fillStyle=isleRgb(calm); g.beginPath(); w.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p)); e.reverse().forEach(p=>g.lineTo(p[0],Math.max(p[1],shore(p[0]))+1)); g.fill(); along(over(shore).filter(p=>wide(p[0])>.04),isleBlend(green,dune,.45),2); }
  ISLE_SHORE.ponds.forEach(([km,r,up],i)=>{ const x=at(km), t=S-(S-14)*up, y=(S+t)/2, P=[]; for(let j=0;j<=40;j++){ const a=j/40*6.2832, f=1+Math.sin(a*3+i*2)*.13+Math.sin(a*5+i)*.08+Math.max(0,-Math.sin(a))*Math.max(0,Math.cos(a*3+i))*.3; P.push([x+Math.cos(a)*r*f,Math.min(S+1,y+Math.sin(a)*(S-t)*.52*f)]); } g.fillStyle=isleRgb(calm); g.beginPath(); P.forEach(p=>g.lineTo(...p)); g.fill(); g.strokeStyle=isleRgb(isleBlend(green,dune,.35)); g.lineWidth=1.4; g.stroke(); });
  { const q=isle.secs.find(q=>q.name==='Hampton Bays'&&q.way); if(q){ const x=(q.x-isle.W+q.tw+95*isle.k)*m, a=27*isle.k*m*1.6; g.fillStyle=isleRgb(calm); g.beginPath(); g.moveTo(x-a,-2); g.lineTo(x+a,-2); g.quadraticCurveTo(x+a*.95,U*.6,x+a*1.5,U+6); g.lineTo(x-a*1.5,U+6); g.quadraticCurveTo(x-a*.95,U*.6,x-a,-2); g.fill(); g.strokeStyle=isleRgb(night([150,140,124],.8)); g.lineWidth=2; [-1,1].forEach(o=>{ g.beginPath(); g.moveTo(x+o*a,-2); g.quadraticCurveTo(x+o*a*.95,U*.6,x+o*a*1.35,U); g.stroke(); }); } } // the canal runs on into the bay
  for(let x=8,i=0;x<X;i++){ const y=20+R(i,3)*(S-30), z=6+R(i,4)*6+y*.05, dry=x=>y<shore(x)-6&&!ISLE_SHORE.ponds.some(([km,r])=>Math.abs(x-at(km))<r*1.4+z)&&Math.abs(x-at(-.22))>30; if(dry(x)&&dry(x+z)){ if(R(i,6)<.2&&y>30) isleCottage(g,x,y+4,z*2,['shingle','white','grey'][i%3],C,R(i,8)>.35,0,land); else isleLeaves(g,x,y,z*1.2,isleBlend(green,land,.25+R(i,5)*.4)); } x+=10+R(i,7)*20; }
  { g.strokeStyle=isleRgb(foam,.26); g.lineWidth=1; g.beginPath(); for(let i=0;i<X/11;i++){ const x=R(i,61)*X, y=shore(x)+5+R(i,62)*(S-shore(x)-9); if(S-shore(x)<14) continue; g.moveTo(x,y); g.lineTo(x+4+R(i,63)*7,y); } g.stroke(); for(let i=0;i<X/120;i++){ if(isleLeafless()) break; const x=(i+.2+R(i,64)*.6)*120, y=(shore(x)+S)/2+R(i,65)*5; if(wide(x)<.6||ISLE_SHORE.bridges.some(q=>Math.abs(at(q[1])-x)<34)) continue; g.fillStyle=isleRgb(foam); g.beginPath(); g.moveTo(x,y); g.lineTo(x,y-11); g.lineTo(x+7,y-1.5); g.fill(); g.fillStyle=isleRgb(night([[200,64,50],[40,70,110]][i%2])); g.beginPath(); g.moveTo(x-5,y); g.lineTo(x+8,y); g.lineTo(x+5,y+3); g.lineTo(x-3,y+3); g.fill(); } }
  // the strip: dunes, the road, houses on both sides, the sand
  fill(over(strip),green); fill(over(x=>strip(x)+4.5),dune); fill(over(x=>strip(x)+16+wave(x,1.4,.8,2)),sand); along(over(x=>strip(x)+10.5),grey,2.6); along(over(x=>strip(x)+10.5),isleBlend(grey,wood,.7),.5);
  g.strokeStyle=isleRgb(green); g.lineWidth=1; for(let x=2,i=0;x<X;x+=4+R(i,11)*8,i++){ const y=strip(x)+(i%2?8:17)+R(i,12)*2; g.beginPath(); [-1.6,0,1.7].forEach(q=>{ g.moveTo(x,y); g.quadraticCurveTo(x+q*.3,y-3,x+q,y-4-R(i,13)*2); }); g.stroke(); }
  const words=[]; { const A=at(ISLE_SHORE.road[0]), B=at(ISLE_SHORE.road[1])-30, step=isleClamp(isle.W-160,150,230), n=Math.max(1,Math.round((B-A)/step)); for(let i=0;i<n;i++) words.push(A+(B-A)*(i+.5)/n); }
  for(let x=26,i=0;x<X;i++){ if(!ISLE_SHORE.bridges.some(q=>Math.abs(at(q[1])-x)<16)&&Math.abs(at(ISLE_SHORE.inlet)-x)>24) isleCottage(g,x,strip(x)+(i%3||words.some(q=>Math.abs(q-x)<50)?7.5:20),13+R(i,72)*4,['shingle','grey','white'][i%3],C,R(i,73)>.35,0,dune); x+=(x<at(7)?62:96)+R(i,71)*70; }
  for(let x=30,i=0;x<X;i++){ const y=S+25+R(i,21)*(c-S-34); if(words.some(q=>Math.abs(q-x)<44)){ x+=30; continue; } if(C.n<.5){ if(!isleIn(515,930)){ x+=84+R(i,22)*110; continue; } const col=[[222,74,58],[250,250,246],[70,130,190],[246,196,72],[92,160,120]][i%5]; g.fillStyle=isleRgb(isleNight([120,96,70],C)); g.fillRect(x-.5,y-7,1,8); g.fillStyle=isleRgb(night(col)); g.beginPath(); g.moveTo(x-6.5,y-6); g.quadraticCurveTo(x,y-14,x+6.5,y-6); g.fill(); g.fillStyle=isleRgb(night([[250,250,246],[222,74,58]][i%2])); g.fillRect(x+5,y,7,2); }
    else if(i%3===0){ const q=g.createRadialGradient(x,y,0,x,y,26); q.addColorStop(0,'rgba(255,170,80,.55)'); q.addColorStop(1,'rgba(255,150,60,0)'); g.fillStyle=q; g.fillRect(x-26,y-26,52,52); g.fillStyle='#FFB45A'; g.beginPath(); g.moveTo(x-2.6,y+1); g.quadraticCurveTo(x-2.4,y-3,x,y-7); g.quadraticCurveTo(x+2.6,y-3,x+2.6,y+1); g.fill(); g.fillStyle=isleRgb([24,28,38]); [-9,-6,7,10].forEach((o,j)=>{ if(R(i,30+j)<.25) return; g.beginPath(); g.arc(x+o,y-3.4,1.5,0,7); g.fill(); g.fillRect(x+o-1.6,y-2,3.2,4); }); }
    x+=(C.n<.5?84:120)+R(i,22)*110; }
  fill(line(c-5,2.6,1.2,4),wet); fill(line(c,2.8,1.3,4.3),foam); fill(line(c+2.6,2.8,1.3,4.3),near);
  // the inlet: the bay runs out into the ocean between two piers of stone
  { const x=at(ISLE_SHORE.inlet), q=g.createLinearGradient(0,S,0,c+8); q.addColorStop(0,isleRgb(calm)); q.addColorStop(1,isleRgb(near)); g.fillStyle=q; g.beginPath(); g.moveTo(x-15,S-3); g.quadraticCurveTo(x-10,S+16,x-13,c+8); g.lineTo(x+13,c+8); g.quadraticCurveTo(x+10,S+16,x+15,S-3); g.fill(); g.strokeStyle=isleRgb(night([120,116,110],.8)); g.lineWidth=3; g.lineCap='round'; g.setLineDash([.1,4.2]); [-1,1].forEach(o=>{ g.beginPath(); g.moveTo(x+o*12,S+18); g.lineTo(x+o*13,c+16); g.stroke(); }); g.setLineDash([]); g.lineCap='butt'; }
  { const q=g.createLinearGradient(0,c+6,0,Y); q.addColorStop(0,isleRgb(near,0)); q.addColorStop(.55,isleRgb(deep)); q.addColorStop(1,isleRgb(deep)); g.fillStyle=q; g.fillRect(0,c+6,X,Y-c); }
  { g.font="italic 600 11px 'Libre Franklin',sans-serif"; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle=isleRgb(night([96,76,44],.3)); words.forEach(q=>g.fillText('Dune Road',q,strip(q)+19.5)); /* right under its road: further down lies the line with the hours */ }
  [9,21].forEach((y,j)=>{ g.strokeStyle=isleRgb(foam,.75-j*.3); g.lineWidth=1.8-j*.5; g.beginPath(); let up=false; line(c+y,3.2,1.4,5+j*2).forEach(([x,q],i)=>{ if(R(i>>3,41+j)<.34||Math.abs(x-at(ISLE_SHORE.inlet))<16){ up=false; return; } up?g.lineTo(x,q):g.moveTo(x,q); up=true; }); g.stroke(); });
  g.strokeStyle=isleRgb(foam,.2); g.lineWidth=1; g.beginPath(); for(let i=0;i<X/9;i++){ const x=R(i,51)*X, y=c+30+R(i,52)*(Y-c-30), l=4+R(i,53)*9; g.moveTo(x,y); g.lineTo(x+l,y); } g.stroke();
  // the bridges, seen from the ocean: they come towards one over the water; Ponquogue is the long, high one
  ISLE_SHORE.bridges.forEach(([id,km])=>{ const x=at(km), a=shore(x)-5, b=strip(x)+10; if(id==='beachlane'){ isle.flap={x:x/m,y:top+a/m,h:(b-a)/m}; return; } const big=id==='ponquogue', up=big?15:4, lean=big?26:7, P=[]; for(let i=0;i<=14;i++){ const t=i/14; P.push([x-lean/2+lean*t,a+(b-a)*t-Math.sin(Math.PI*t)*up]); }
    g.strokeStyle=isleRgb(night([176,172,164],.8)); g.lineWidth=big?2:1.6; P.forEach((p,i)=>{ if(i%2||i<2||i>12) return; g.beginPath(); g.moveTo(p[0],p[1]); g.lineTo(p[0],a+(b-a)*i/14+2); g.stroke(); }); along(P,wood,big?6.4:5.6); along(P,grey,big?4.2:3.6); if(!big){ const p=P[7]; g.fillStyle=isleRgb(night([196,72,58],.7)); g.fillRect(p[0]+3.4,p[1]-6,4,6); g.fillStyle=isleRgb(wood); g.fillRect(p[0]+2.8,p[1]-7.4,5.2,1.8); } });
  { const q=isleTail(); if(q){ const x0=isleOn('East Hampton',310)-isle.W, Ys=top+c/m, l=(x0-164*isle.k)*m, f=g.createLinearGradient(l-70,0,l+50,0); f.addColorStop(0,isleRgb(deep,0)); f.addColorStop(1,isleRgb(deep)); g.fillStyle=f; g.fillRect(l-70,c+3,X-l+80,Y-c); g.fillRect(l+50,c-8,X-l,12); isleSurf(g,x0,top-2,Ys,(x,y)=>[x*m,(y-top)*m],w+8,C,.8*isle.k,m,true); } } // the point, where all of it ends
  isleBigOnes();
}

/* ---- the sights of the middle view ----
   Few and big, each with its name. They come up like a pop-up book when one flies out to the stretch, and go flat again on the
   street. A tap: one thing moves, a joke, and under it one short sentence that is true. Its source stands beside it.
   at: behind which town, and how far. w: how wide on the street's measure. own: a scene of the street, only made bigger. */
const ISLE_SIGHTS=[
  {id:'swords',  at:['Westhampton',82],  own:'.isle-life.swords', big:1.95, dx:18}, // two musketeers of 12 feet by Theophilus Brouwer, before the castle he built: danspapers.com 2019-02, behindthehedges.com
  {id:'duck',    at:['Riverhead',66],    own:'.isle-mark.duck', big:1.45}, // 1931, Martin Maurer: cbsnews.com/newyork/news/big-duck-the-dig, away.mta.info (Long Island's Big Duck)
  {id:'canal',   at:['Hampton Bays',95], w:150, h:190}, // opened in 1892: eriecanal.org (Whitford 1906), the state's marker (hmdb.org 152483); the carrying place: Canoe Place
  {id:'museum',  at:['Southampton',161], own:'.isle-mark.museum', big:1.12},
  {id:'windmill',at:['Southampton',445], w:150, h:200, art:'mill'}, // built about 1800 on North Haven, moved by oxen: theclio.com 135694, the marker (hmdb.org 111157)
  {id:'gardiner',at:['Sag Harbor',335],  w:150, h:200, art:'mill'}, // 1804, on James Lane, across from Town Pond: aaqeastend.com (Gardiner Mill); Hook Mill stands at the other end of the village
  {id:'dunes',   at:['East Hampton',156],w:158, h:72, art:'dunes', off:-24}, // the Walking Dunes of Napeague: easthamptonstar.com, montauklibrary.org
  {id:'light',   at:['East Hampton',288],w:150, h:290, art:'light', off:42}, // finished 1796, first lit 1797: history.uscg.mil, montauklighthouse.com
  {id:'bridge2', draw:true}]; // Beach Lane, a bridge that opens: OpenStreetMap, 27east.com
const ISLE_TALES={ // name, joke, and one sentence that is true
en:{swords:['Casa Basso Musketeers','still no winner.','Two 12-foot musketeers an artist made for his own castle.'],duck:['The Big Duck','quack.','A farmer built it in 1931 to sell his ducks.'],canal:['Shinnecock Canal','no more carrying.','Before it opened in 1892, people carried their canoes across.'],museum:['Parrish Art Museum','please don’t touch.','One long barn, full of art from out here.'],windmill:['The Windmill','yes, in Water Mill. i know.','Built near Sag Harbor, then pulled here by oxen.'],gardiner:['Gardiner Windmill','no, the other one is Hook Mill.','Built in 1804, across from Town Pond.'],dunes:['Walking Dunes','just out for a walk.','The wind really does move them, year after year.'],light:['Montauk Light','still up all night.','New York’s first lighthouse, lit since 1797.'],bridge2:['','hold on. boat.','This bridge opens, and Dune Road waits.']},
es:{swords:['Mosqueteros de Casa Basso','todavía sin ganador.','Dos mosqueteros de 3,6 metros que un artista hizo para su castillo.'],duck:['The Big Duck','cuac.','Un granjero lo construyó en 1931 para vender sus patos.'],canal:['Shinnecock Canal','se acabó cargar.','Antes de 1892 la gente cruzaba con la canoa a cuestas.'],museum:['Parrish Art Museum','no tocar, por favor.','Un granero larguísimo, lleno de arte de por aquí.'],windmill:['El Molino','sí, en Water Mill. ya lo sé.','Lo hicieron cerca de Sag Harbor y lo trajeron con bueyes.'],gardiner:['Gardiner Windmill','no, el otro es Hook Mill.','Construido en 1804, frente a Town Pond.'],dunes:['Walking Dunes','salimos a dar una vuelta.','El viento las mueve de verdad, año tras año.'],light:['Montauk Light','otra noche sin dormir.','El primer faro de Nueva York, encendido desde 1797.'],bridge2:['','un momento. barco.','Este puente se abre, y Dune Road espera.']},
fr:{swords:['Mousquetaires de Casa Basso','toujours pas de vainqueur.','Deux mousquetaires de 3,6 mètres, faits par un artiste pour son château.'],duck:['The Big Duck','coin coin.','Un éleveur l’a construit en 1931 pour vendre ses canards.'],canal:['Shinnecock Canal','fini de porter.','Avant 1892, on traversait ici le canoë sur le dos.'],museum:['Parrish Art Museum','ne pas toucher, merci.','Une très longue grange, pleine d’art d’ici.'],windmill:['Le Moulin','oui, à Water Mill. je sais.','Construit près de Sag Harbor, puis tiré jusqu’ici par des bœufs.'],gardiner:['Gardiner Windmill','non, l’autre, c’est Hook Mill.','Construit en 1804, en face de Town Pond.'],dunes:['Walking Dunes','on fait juste un tour.','Le vent les déplace vraiment, année après année.'],light:['Montauk Light','encore une nuit blanche.','Le premier phare de New York, allumé depuis 1797.'],bridge2:['','un instant. bateau.','Ce pont s’ouvre, et Dune Road attend.']},
de:{swords:['Casa-Basso-Musketiere','noch immer kein Sieger.','Zwei Musketiere, 3,6 Meter hoch, von einem Künstler für sein eigenes Schloss.'],duck:['The Big Duck','quak.','Ein Bauer baute sie 1931, um seine Enten zu verkaufen.'],canal:['Shinnecock Canal','nie mehr tragen.','Vor 1892 trug man hier sein Kanu hinüber.'],museum:['Parrish Art Museum','bitte nicht anfassen.','Eine einzige lange Scheune voller Kunst von hier draußen.'],windmill:['Die Windmühle','ja, in Water Mill. ich weiß.','Gebaut bei Sag Harbor, dann von Ochsen hergezogen.'],gardiner:['Gardiner Windmill','nein, die andere ist Hook Mill.','Gebaut 1804, gegenüber von Town Pond.'],dunes:['Walking Dunes','nur kurz spazieren.','Der Wind bewegt sie wirklich, Jahr für Jahr.'],light:['Montauk Light','wieder die ganze Nacht wach.','New Yorks erster Leuchtturm, er leuchtet seit 1797.'],bridge2:['','moment. boot.','Diese Brücke geht auf, und Dune Road wartet.']},
zh:{swords:['Casa Basso 火枪手','还没分出胜负。','两位 3.6 米高的火枪手，是一位艺术家为自己的城堡做的。'],duck:['The Big Duck','嘎。','1931 年，一位农夫为了卖鸭子盖了它。'],canal:['Shinnecock Canal','不用再扛了。','1892 年开通以前，人们扛着独木舟走过去。'],museum:['Parrish Art Museum','请勿触摸。','一座长长的谷仓，里面都是这一带的艺术。'],windmill:['风车','对，就在 Water Mill。我知道。','建在 Sag Harbor 附近，后来由牛拉到这里。'],gardiner:['Gardiner Windmill','不，另一座才是 Hook Mill。','建于 1804 年，就在 Town Pond 对面。'],dunes:['Walking Dunes','出来散散步。','风真的在推着它们走，年复一年。'],light:['Montauk Light','又是一夜没睡。','纽约州第一座灯塔，1797 年点亮至今。'],bridge2:['','等一下，有船。','这座桥会打开，Dune Road 就等着。']}};
const ISLE_BIG={
  mill:()=>`<path fill="#A59C8C" d="M-27 0L-16-88H16L27 0Z"/><path fill="#B8AF9F" d="M-27 0L-16-88H-8L-14 0Z"/><path fill="#8B8273" d="M14 0L8-88H16L27 0Z"/><path stroke="#000" stroke-opacity=".12" stroke-width="1" d="${[1,2,3,4,5,6,7,8,9].map(i=>{ const a=27-11*i/10; return `M${-a} ${-88*i/10}H${a}`; }).join('')}"/><path fill="#7F766A" d="M-19-87C-17-108-6-114 0-114S17-108 19-87Z"/><path fill="#F4F2EA" d="M-6.500 0V-21H6.500V0ZM-5.500-48h11v13h-11zM-4.500-72h9v11h-9z"/><path fill="#5C6874" d="M-4-46.500h8v10h-8zM-3-70.500h6v8h-6zM-4.500 0V-19H4.500V0Z"/>`,
  sails:()=>[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path stroke="#7A6A58" stroke-width="3" d="M0 0V-68"/><path fill="#F4F2EA" fill-opacity=".5" d="M-8-66H8V-16H-8Z"/><path fill="none" stroke="#F4F2EA" stroke-width="1.700" d="M-8-66H8V-16H-8ZM0-66V-16M-8-58H8M-8-50H8M-8-42H8M-8-34H8M-8-26H8"/></g>`).join('')+'<circle r="4" fill="#7A6A58"/>',
  dunes:()=>`<g class="legs" stroke="#C98A5A" stroke-width="7" stroke-linecap="round"><path d="M-22-14V2h9"/><path d="M20-14V2h9"/></g><g class="body"><path fill="#E8D3A0" d="M-104 0C-84-10-70-46-34-62C-14-71 2-60 12-50C34-68 60-40 74-22C84-10 94-4 104 0Z"/><path fill="#D6BC83" d="M12-50C34-68 60-40 74-22C84-10 94-4 104 0H30C22-20 6-30 12-50Z"/><path fill="none" stroke="#C9AD72" stroke-width="1.600" stroke-linecap="round" d="M-74-14Q-56-20-42-34M-58-6Q-34-14-20-32M-26-6Q-10-14-4-30M46-8Q56-14 58-26"/><g fill="none" stroke="#7F9A58" stroke-width="2.200" stroke-linecap="round"><path d="M-36-61q-4-8-10-11M-35-62q0-9-2-14M-34-61q4-8 9-10M10-51q-3-7-8-9M11-51q1-8 0-12M12-50q4-6 8-7"/></g></g>`,
  light:()=>`<path fill="#7F9F62" d="M-75 4C-60-14-30-20 0-20S56-14 75 4Z"/><path fill="#8D8374" d="M20-16V-40H62V-16Z"/><path fill="#6E6559" d="M16-39L26-56H56L66-39Z"/><path fill="#F4F2EA" d="M27-34h7v9h-7zM41-34h7v9h-7zM54-34h5v9h-5zM36-60h5v8h-5z"/><path fill="#F7F5EF" d="M-19-16L-11.500-190H11.500L19-16Z"/><path fill="#E2DED3" d="M9-16L5-190H11.500L19-16Z"/><path fill="#7C2F27" d="M-16-84L-13.800-134H13.800L16-84Z"/><path fill="#66251F" d="M7.500-84L6-134H13.800L16-84Z"/><path fill="#3A4048" d="M-3.500-16V-34H3.500V-16ZM-2.500-68h5v8h-5zM-2.500-116h5v8h-5zM-2.500-168h5v8h-5z"/><path fill="#2A2F36" d="M-17-190H17V-195H-17ZM-13-225Q0-240 13-225ZM-1-233h2v-9h-2z"/><path fill="#FFE39A" d="M-10-195H10V-224H-10Z"/><path stroke="#2A2F36" stroke-width="1.600" d="M-10-195V-224M-3.500-195V-224M3.500-195V-224M10-195V-224"/>`,
  boat:()=>'<path fill="#fff" d="M-1-4V-34L-17-6ZM2-6V-28L15-6Z"/><path fill="#C4483A" d="M-19-3H19L13 6H-13Z"/>'};
function isleBigOnes(){ // laid once with the shore; nothing of it is painted while a finger moves
  const box=isle.map.nextElementSibling, k=isle.k, key=isle.beach.key+lang; let L=box.querySelector('.isle-sights'); if(L&&L.key===key) return; if(!L){ L=document.createElement('div'); L.className='isle-sights'; box.append(L); L.addEventListener('click',e=>{ const b=e.target.closest('.isle-sight'); if(b) isleSight(b); }); } L.key=key;
  const X=ISLE_TALES[lang]||ISLE_TALES.en, ground=isle.f; box.querySelectorAll('.isle-bigger').forEach(e=>e.classList.remove('isle-bigger'));
  const now=ISLE_SIGHTS.map(q=>{ if(q.draw){ const d=isle.flap; if(!d) return ''; const h=d.h+26, w=60; return `<button type="button" class="isle-sight bridge2" data-id="${q.id}" aria-label="Dune Road" style="left:${(d.x-w/2).toFixed(0)}px;top:${(d.y-13).toFixed(0)}px;width:${w}px;height:${h.toFixed(0)}px"><svg viewBox="-30 -13 60 ${h.toFixed(0)}"><path stroke="#E8E2D4" stroke-width="13" d="M0-4V${(d.h*.3).toFixed(0)}M0 ${(d.h*.7).toFixed(0)}V${(d.h+6).toFixed(0)}"/><path stroke="#84878A" stroke-width="9" d="M0-4V${(d.h*.3).toFixed(0)}M0 ${(d.h*.7).toFixed(0)}V${(d.h+6).toFixed(0)}"/><g class="boat" transform="translate(0 ${(d.h*.5+4).toFixed(0)})"><g>${ISLE_BIG.boat()}</g></g><g class="leaf a" style="transform-origin:0 ${(d.h*.3).toFixed(0)}px"><path stroke="#E8E2D4" stroke-width="13" d="M0 ${(d.h*.3).toFixed(0)}V${(d.h*.5).toFixed(0)}"/><path stroke="#84878A" stroke-width="9" d="M0 ${(d.h*.3).toFixed(0)}V${(d.h*.5).toFixed(0)}"/></g><g class="leaf b" style="transform-origin:0 ${(d.h*.7).toFixed(0)}px"><path stroke="#E8E2D4" stroke-width="13" d="M0 ${(d.h*.7).toFixed(0)}V${(d.h*.5).toFixed(0)}"/><path stroke="#84878A" stroke-width="9" d="M0 ${(d.h*.7).toFixed(0)}V${(d.h*.5).toFixed(0)}"/></g><path fill="#C4483A" d="M8 ${(d.h*.24).toFixed(0)}h9v13h-9z"/><path fill="#F4F2EA" d="M7 ${(d.h*.24-3).toFixed(0)}h11v3.500h-11z"/></svg></button>`; }
    const p=isleOn(...q.at); if(!p) return ''; const x=p-isle.W; let w=(q.w||0)*k, h=(q.h||0)*k; if(q.own){ const e=box.querySelector(q.own); if(!e) return ''; e.classList.add('isle-bigger'); e.style.setProperty('--big',q.big); e.style.setProperty('--dx',(q.dx||0)*k+'px'); w=e.offsetWidth*q.big; h=e.offsetHeight*q.big; }
    const v=q.art==='mill'?'-75 -194 150 198':q.art==='light'?'-75 -284 150 288':'-105 -92 210 96', art=q.art?`<svg viewBox="${v}">${ISLE_BIG[q.art]()}</svg>${q.art==='mill'?`<svg class="sails" viewBox="-75 -75 150 150">${ISLE_BIG.sails()}</svg>`:''}`:q.id==='canal'?`<svg viewBox="-75 -186 150 190"><g class="boat">${ISLE_BIG.boat()}</g></svg>`:'';
    return `<button type="button" class="isle-sight ${q.art||q.id}" data-id="${q.id}" style="left:${(x-w/2).toFixed(0)}px;top:${(ground-h+4).toFixed(0)}px;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px">${art}<b${q.off?` style="margin-left:${Math.round(q.off*k)}px"`:''}>${esc(X[q.id][0])}</b></button>`; }).join(''); if(now!==L.now) L.innerHTML=L.now=now; // another light alone leaves the buttons as they are: a finger may be on one
}
const isleAloud=mid=>isle.el.querySelectorAll('.isle-sec .isle-mark').forEach(e=>{ e.inert=mid&&e.classList.contains('isle-bigger'); }); // each sight is read aloud once
function isleSight(b){
  const id=b.dataset.id, X=(ISLE_TALES[lang]||ISLE_TALES.en)[id], calm=isleCalm(), run=(q,k,ms,o)=>{ const e=b.querySelector(q); if(!e||calm) return; e.getAnimations().forEach(a=>{ if(!a.animationName) a.cancel(); }); e.animate(k,{duration:ms,easing:'ease-in-out',...o}); }; let wait=0;
  if(id==='duck'||id==='museum'){ const e=isle.map.nextElementSibling.querySelector('.isle-mark.'+id); if(e) isleMarkTap(id,e); clearTimeout(isle.quip); }
  if(id==='swords'){ const e=isle.ride.querySelector('.isle-life.swords'); if(e){ const c=e.getBoundingClientRect(); isleAnswers(c.left+c.width/2,c.top+c.height/2); } }
  if(id==='windmill'||id==='gardiner') run('.sails',[{transform:'none'},{transform:'rotate(1080deg)'}],4200,{easing:'cubic-bezier(.3,0,.2,1)'});
  if(id==='dunes'){ const step=n=>[0,1,2,3,4,5,6,7,8].map(i=>({transform:`translateX(${n(i)}px)`})); run('.body',[{transform:'none'},{transform:'translateY(-13px)',offset:.14},...[1,2,3,4,5,6].map(i=>({transform:`translateY(-13px) rotate(${i%2?-2.5:2.5}deg)`,offset:.14+i*.12})),{transform:'none'}],3200); run('.legs',[{transform:'none'},{transform:'none',offset:.14},...[1,2,3,4,5,6].map(i=>({transform:`translateX(${i%2?5:-5}px)`,offset:.14+i*.12})),{transform:'none'}],3200); }
  if(id==='light'){ run('svg',[{filter:'none'},{filter:'brightness(1.35)'},{filter:'none'}],700,{iterations:3}); }
  if(id==='canal'){ run('.boat',[{transform:'translate(0,-166px) scale(.22)',opacity:0},{transform:'translate(0,-150px) scale(.3)',opacity:1,offset:.1},{transform:'translate(0,-8px) scale(1.15)',opacity:1,offset:.92},{transform:'translate(0,2px) scale(1.25)',opacity:0}],4200,{easing:'linear'}); wait=200; }
  if(id==='bridge2'){ run('.leaf.a',[{transform:'none'},{transform:'rotate(64deg)',offset:.2},{transform:'rotate(64deg)',offset:.8},{transform:'none'}],4600); run('.leaf.b',[{transform:'none'},{transform:'rotate(-64deg)',offset:.2},{transform:'rotate(-64deg)',offset:.8},{transform:'none'}],4600); run('.boat g',[{transform:'translateX(-70px)',opacity:0},{transform:'translateX(-60px)',opacity:1,offset:.18},{transform:'translateX(60px)',opacity:1,offset:.8},{transform:'translateX(70px)',opacity:0}],4600,{easing:'linear'}); wait=300; }
  isleHush(); clearTimeout(isle.tale); isle.tale=setTimeout(()=>isleTale(b.isConnected?b:isle.el.querySelector(`.isle-sight[data-id="${id}"]`)||b,X),wait);
}
function isleTale(b,X){ // the joke and the true sentence, over its thing, always whole and in sight
  const old=isle.el.querySelector('.isle-tale'); if(old) old.remove(); const e=document.createElement('p'), a=isle.el.getBoundingClientRect(), q=b.getBoundingClientRect(); if(!q.width||q.right<a.left+10||q.left>a.right-10) return; e.className='isle-tale'; e.setAttribute('role','status'); e.innerHTML=`<b>${esc(X[1])}</b><small>${esc(X[2])}</small>`; isle.el.append(e);
  const w=e.offsetWidth, h=e.offsetHeight, box=x=>document.getElementById(x).getBoundingClientRect(), T=box('isleTitle'), x=q.left+q.width/2-a.left, over=q.top-a.top-h-12, top=box('isleSub').bottom-a.top+8, low=isle.tall<480; let X0=isleClamp(x-w/2,10,a.width-w-10), y=Math.max(low?(isle.inset||0)+12:top,over), tip=isleClamp(x-X0,18,w-18);
  if(low&&y<top&&X0<T.right-a.left+10){ X0=q.right-a.left+12; y=Math.max(X0<T.right-a.left+10?top:(isle.inset||0)+12,q.top-a.top+q.height*.35-h/2); tip=isleClamp(q.top-a.top+q.height*.35-y,18,h-18); e.classList.add('beside'); } // on a phone on its side the town's name stands there: then beside it
  e.style.left=X0.toFixed(1)+'px'; e.style.top=y.toFixed(1)+'px'; e.style.setProperty('--tip',tip.toFixed(1)+'px'); // the tail always on its own thing, also where the bubble has to lie over the top of it
  if(!isleCalm()) e.animate([{opacity:0,transform:'translateY(8px) scale(.9)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.2,.9,.3,1.3)'}); isle.told0=isle.ride.scrollLeft; isle.taleOff=setTimeout(()=>isleTaleOff(),6500);
}
function isleTaleOff(){ isle.told0=undefined; clearTimeout(isle.tale); clearTimeout(isle.taleOff); const e=isle.el&&isle.el.querySelector('.isle-tale'); if(!e) return; if(isleCalm()) return e.remove(); e.className='isle-tale off'; e.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards'}).onfinish=()=>e.remove(); setTimeout(()=>e.remove(),300); }

/* ---- picking ---- */
function isleGo(name){ // a town: from the map in one flight, from a sign on the road or from the list
  if(!name) return; isleWake(true); listTo(false); isle.t.touched=true;
  isle.close=isle.asked=name; isle.way=0; if(isle.mid) isleZoomGo(0,isleSpot(name)+isle.W/2); else if(!isle.at){ isle.last=name; isleZoomGo(0,isleSpot(name)+isle.W/2); } else isleRideTo(name); isleKeep();
}
/* ---- near me ----
   Asked for only when somebody taps it, on the whole island or in the list. Where they are stays on the phone: it is used once, for the
   distances, and then it's gone. Never stored, never sent, never in the visit counter. */
const ISLE_REACH=10; // miles; whoever is further out gets the joke
function isleMiles(a,b){ const R=Math.PI/180, q=Math.sin((b[0]-a[0])*R/2)**2+Math.cos(a[0]*R)*Math.cos(b[0]*R)*Math.sin((b[1]-a[1])*R/2)**2; return 7918*Math.asin(Math.sqrt(q)); }
function isleNearMe(inList){ // to every town with a restaurant, as far as its nearest house
  const by={}, busy=on=>document.querySelectorAll('#isleNearOne,.tn-near-me').forEach(e=>e.classList.toggle('busy',on)), say=(x,joke)=>{ nearTell(inList?x:''); if(!inList) isleWord(x,joke); };
  if(isle.asking) return; const mine=isle.asking=(isle.asked=(isle.asked||0)+1); busy(true); say(''); const own=window.Capacitor?.Plugins?.Geolocation, how={enableHighAccuracy:false,timeout:10000,maximumAge:300000}; // in the app the phone's own location service answers
  const fly=f=>isle.asking===mine&&!inList&&isle.v!==undefined&&isleActive()&&!listUp?setTimeout(f,120):0, still=()=>{ if(isle.asking!==mine) return false; isle.asking=0; busy(false); return inList||isleActive()&&!listUp&&!isle.at.trim(); }; // the answer waits while the map is on its way; whoever has gone on meanwhile, to a town, the list or another page, isn't fetched back
  const ok=p=>{ if(fly(()=>ok(p))||!still()) return; const me=[p.coords.latitude,p.coords.longitude], at=x=>[40.885+x[1]/111.05,-72.5+x[0]/84.07]; isle.houses.forEach(h=>{ const m=isleMiles(me,at(h.at)); if(!(by[h.town]<=m)) by[h.town]=m; });
    const [town,far]=Object.entries(by).sort((a,b)=>a[1]-b[1])[0]||[]; if(!town) return say(t('nearLost'));
    const miles=Math.round(far).toLocaleString(osLocale());
    if(Math.round(far)>ISLE_REACH&&Object.values(ISLE_TOWNS).some(T=>isleMiles(me,at(T.at))<=ISLE_REACH)){ // in Montauk, say: on the map, only nobody is that close yet. A happy hour is named only where a house is lit; else the nearest restaurant
      const lit={}; isle.houses.forEach(h=>{ const m=isleMiles(me,at(h.at)); if(h.want&&!(lit[h.town]<=m)) lit[h.town]=m; }); const [on,mi]=Object.entries(lit).sort((a,b)=>a[1]-b[1])[0]||[];
      return say(t(on?'nearHere':'nearDark').replace('{n}',on?Math.round(mi).toLocaleString(osLocale()):miles).replace('{t}',on||town),true); }
    if(Math.round(far)>ISLE_REACH) return say(t(far>500?'nearFarther':'nearFar').replace('{n}',miles),true);
    nearSet(by); if(p.coords.accuracy>12000) say(t('nearRough').replace('{t}',town)); if(!inList) isleGo(town); };
  const no=e=>{ if(!fly(()=>no(e))&&still()) say(t(e&&(e.code===1||/denied/i.test(e.message||''))?'nearOff':'nearLost')); };
  if(own) own.getCurrentPosition(how).then(ok,no); else if(navigator.geolocation) navigator.geolocation.getCurrentPosition(ok,no,how); else no({code:2});
}
function isleNearOff(){ if(!isle.asking) return; isle.asking=0; document.querySelectorAll('#isleNearOne,.tn-near-me').forEach(e=>e.classList.remove('busy')); } // "All" was tapped while the phone still looked
function isleWord(x,joke){ const e=document.getElementById('isleWord'); clearTimeout(isle.worded); e.hidden=!x; if(!x) return; e.classList.toggle('joke',!!joke); e.firstElementChild.textContent=x; isle.worded=setTimeout(()=>isleWord(''),14000); }
function isleOnward(){ if(isle.road) isleGo(isle.at); }
function isleWhole(all){ // out: from a street to the middle view, from there (or tapped twice) to the whole South Fork; from there back to the road
  if(isle.mid) return isleZoomGo(1); if(isle.at&&!all) return isleZoomGo(.5); if(isle.at){ isle.last=(isle.beyond||'')[0]==='='?isle.beyond.slice(1):isle.at; isle.close=''; isleZoomGo(1); } else isleGo(isle.last||tonightMost(isle.live)); setTimeout(isleSaying,60); }
function isleKeep(){ if(isle.close) try{ localStorage.setItem('dt_town',isle.close); }catch(e){} } // this phone begins where somebody was last
function isleRedo(){ buildFilters(); drawFeed(); }
/* ---- words on the drawing ---- */
function isleCount(n){ return n===1?t('isleOne'):n?t('isleMany').replace('{n}',n):t('isleNone'); }
const ISLE_THE_END={en:'The End.',es:'El final.',fr:'La fin.',de:'Das Ende.',zh:'尽头。'}; // what people out there call it
const ISLE_AHEAD={en:['To {n}',' there'],es:['A {n}',' allí'],fr:['Vers {n}',' là-bas'],de:['Nach {n}',' dort'],zh:['前往 {n}','']}; // out in the country: the town ahead
/* ---- a town's own name ----
   The big name at the top is drawn in the spirit of the town: one thing happens to the word, once, when one arrives.
   Same letters, same size, same place as every other name. All drawn for this map: no school's badge or lettering.
   100 units are the height of the letters' line; 0 is where they stand, up is minus. */
const isleMark=(s,c='')=>`<svg class="${c}" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`, isleGlyph=(l,s,c='')=>`<b class="${c}"><i>${l}</i>${s}</b>`;
const isleTeeth=[5,13,21,29].map(x=>`<path d="M${x}-15C${x}-4 ${x+2} 3 ${x+9} 3"/>`).join(''), isleSpokes=[0,45,90,135].map(a=>`<path transform="rotate(${a})" d="M0-28V28"/>`).join('');
const ISLE_NAMES={
  'Westhampton':()=>'West'+[...'hampt'].map((l,i)=>`<b class="lean" style="--i:${i+1}">${l}</b>`).join('')+`<b class="lean storm" style="--i:6"><i>o</i>${isleMark('<g transform="translate(27-23)"><g class="spin"><path fill-rule="evenodd" d="M0-21A21 21 0 1 1 0 21A21 21 0 1 1 0-21ZM0-8.500A8.500 8.500 0 1 0 0 8.500A8.500 8.500 0 1 0 0-8.500Z"/><path d="M-20 0C-21-17-8-28 14-29C6-25 1-21 1-17Z"/><g transform="rotate(180)"><path d="M-20 0C-21-17-8-28 14-29C6-25 1-21 1-17Z"/></g></g></g>')}</b><b class="lean" style="--i:7">n</b>`,
  'Riverhead':()=>'<b class="sea" data-t="Riverhead">Riverhead</b>',
  'Hampton Bays':()=>'Hamp'+isleGlyph('t',isleMark(`<g class="rake" fill="none" stroke="currentColor" stroke-linecap="round"><path stroke-width="8" d="M18-62V-17"/><path stroke-width="6.500" d="M4-43H33"/><path stroke-width="6" d="M4-16H31"/><g stroke-width="4">${isleTeeth}</g></g>`),'own')+'on<b class="gap"><i> </i>'+isleMark('<g class="clam"><path class="shell" d="M2-2C2-15 11-23 20-23S38-15 38-2Q20 5 2-2Z"/><path class="rib" d="M8-6Q20-1 32-6M12-12Q20-8 28-12"/></g>')+'</b>Bays',
  'Southampton':()=>'S'+isleGlyph('o',isleMark(`<g transform="translate(26-22)"><g class="spin helm" fill="none" stroke="currentColor" stroke-linecap="round"><g stroke-width="4.600">${isleSpokes}</g><circle r="17" stroke-width="7"/><circle r="4.500" fill="currentColor" stroke="none"/></g></g>`),'own helm-o')+'uthampton',
  'Bridgehampton':()=>`<b class="bees" data-t="Brid">Brid</b>${isleGlyph('g',isleMark('<g class="bee"><g class="wings"><ellipse cx="-3" cy="-11" rx="6" ry="9.500" transform="rotate(-24-3-11)"/><ellipse cx="7" cy="-10" rx="5.500" ry="8.500" transform="rotate(22 7-10)"/></g><ellipse rx="14" ry="9.500" fill="#F6BE2F"/><path fill="#2A2118" d="M-8-7.800Q-4 0-8 7.800L-2.800 9.300Q1 0-2.800-9.300ZM3.300-9.200Q7 0 3.300 9.200L8 7.800Q11.300 0 8-7.800Z"/><circle cx="12.500" cy="-2" r="6" fill="#2A2118"/><circle cx="14.300" cy="-3.400" r="1.700" fill="#fff"/></g>'),'bees gee')}<b class="bees" data-t="ehampton">ehampton</b>`,
  'Sag Harbor':()=>'Sag<b class="gap wide"><i> </i>'+isleMark('<g class="fluke"><path d="M17 8C26-6 30-20 30-34C19-32 5-36-5-49C8-56 28-60 35-48C42-60 62-56 75-49C65-36 51-32 40-34C40-20 44-6 53 8Z"/></g>','sink')+isleMark('<path class="ripple" d="M7 1q7-6 14 0t14 0t14 0t14 0"/>')+'</b>Harbor',
  'East Hampton':()=>'East '+isleGlyph('H',isleMark('<g class="net"><path d="M27-33L52-9M27-21L48 0M27-9L36 0M39-33L52-21M52-33L27-9M52-21L31 0M52-9L43 0M39-33L27-21"/></g><g class="gull"><path class="wing" d="M4-74C8-83 17-86 25-83C28-88 35-89 37-85L43-83L37-81C35-74 27-71 19-72L4-70Z"/><path class="back" d="M4-74C8-82 17-85 25-82C24-77 17-74 4-72Z"/><path class="leg" d="M20-72V-68M25-72V-68"/></g>'),'pound')+'ampton',
  'Montauk':()=>'Montau'+isleGlyph('k',isleMark('<defs><linearGradient id="isleRay"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".95"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></linearGradient></defs><path class="beam" d="M14-79L190-116V-52L14-75Z"/><path class="tower" d="M4 0L8-66H20L24 0Z"/><path class="band" d="M5.800-29L7-47H21L22.200-29Z"/><path class="tower" d="M6-70H22V-66H6ZM9-84Q14-91 19-84V-82H9Z"/><rect class="lamp" x="10" y="-82" width="8" height="12"/>'),'light-k')};
// Each in its school's own colours, read from the schools' own sites: green, blue, purple, crimson, black and gold, scarlet and black,
// maroon and grey; Montauk's is red, as is its lighthouse. A light rim keeps them readable by day and by night.
const ISLE_TEAMS={Westhampton:'#167B51',Riverhead:'#233E99','Hampton Bays':'#5F4591',Southampton:'#A80532',Bridgehampton:'#F3CA10,#141414','Sag Harbor':'#C4161C','East Hampton':'#7A0A0A,#EDEDED',Montauk:'#CC0017'};
function isleName(T,name){
  const N=ISLE_NAMES[name]; if(!N) return void(T.textContent=name); const [a,rim='#fff']=ISLE_TEAMS[name].split(','); T.innerHTML=`<span class="tn" role="img" aria-label="${name}" style="--team:${a};--rim:${rim}">${N()}</span>`;
  const e=T.firstChild; [...e.childNodes].forEach(n=>{ if(n.nodeType===3){ const b=document.createElement('b'); b.textContent=n.nodeValue; n.replaceWith(b); } }); [...e.children].forEach((b,i,l)=>{ b.style.zIndex=l.length-i; const c=['sea','bees'].find(c=>b.classList.contains(c)); if(!c) return; const x=b.querySelector('i')?.textContent||b.textContent, v=b.querySelector('svg'); b.classList.remove(c); b.innerHTML=`<i class="rim">${x}</i><i class="${c}">${x}</i>`; if(v) b.append(v); }); // each letter's rim lies under the one before it
}
// The same name on the whole map, in small slim letters: there the lit windows and the red dots speak, and the names only say where one is.
// Each keeps the color it has on the road, softened, dark over the land by day and pale once the land goes dark; under the mouse it shows in full. [by day, at night, in full by day, in full at night]
const ISLE_SOFT={Westhampton:['#1A433B','#85DBB5','#0E5236','#45D48C'],Riverhead:['#24396C','#B0CAF8','#233E99','#90B7FF'],'Hampton Bays':['#3C385E','#D0C1F7','#513B7B','#C6A7FE'],Southampton:['#5A1C35','#F0BCD3','#8F042A','#FD9EBF'],'Sag Harbor':['#5C222A','#F0BEBE','#931015','#FEA19B'],'East Hampton':['#501F25','#E5C4C8','#7A0A0A','#EBACAC'],Montauk:['#5E1A28','#F0C4AF','#970011','#FEAC81'],Bridgehampton:['#484320','#EAD56D','#6B5200','#F3CA10']};
const isleNamed=x=>{ const [day,night,full,lit]=ISLE_SOFT[x]||['#2C3A46','#D3DBE4','#141414','#fff']; return `<span class="tn" style="--day:${day};--night:${night};--full:${full};--lit:${lit}">${esc(x)}</span>`; };
const isleSoon=town=>isleAllDay.reduce((a,d)=>d.from>isle.t.from&&(!town||roadTown(d.town)===town)&&(!a||d.from<a)?d.from:a,0); // nothing is on yet, but something comes: when. Only what this visitor may read
function isleWords(){ // the hour, and how many deals are on
  isleKnob();   const c=isle.at.trim(), now=!!isle.t.nudge||isle.t.shown<=isle.t.from, clock=tmClock(now?isle.t.from:isle.t.shown), day=now?t('isleNow'):isleDay(isle.t.shown);
  const T=document.getElementById('isleTitle'), S=document.getElementById('isleSub'), back=document.getElementById('isleNowOne'), ahead=c&&isle.road?ISLE_AHEAD[lang]||ISLE_AHEAD.en:null, thru=isle.thru&&c&&!isle.mid?isle.thru:'', on=(ISLE_AHEAD[lang]||ISLE_AHEAD.en)[0].replace('{n}',c), title=thru?thru:ahead?ahead[0].replace('{n}',c):c&&isle.beyond?isle.beyond[0]==='='?isle.beyond.slice(1):(ISLE_AHEAD[lang]||ISLE_AHEAD.en)[0].replace('{n}',isle.beyond):c||t('isleWhole'), n=c?isle.count[c&&!ahead&&(isle.beyond||'')[0]==='='?isle.beyond.slice(1):c]||0:isle.live.length, veil=isleVeiled(), soon=now&&!n&&!thru?isleSoon(c):0, none=!ahead&&TOWNS.includes(title)&&!isle.row[title]||thru&&TOWNS.includes(thru)?t('noneYet'):'', sub=thru?none||on:isle.beyond==='=Montauk'&&c&&!ahead?ISLE_THE_END[lang]||ISLE_THE_END.en:none?none:soon?t('isleNext').replace('{t}',tnShort(tmClock(soon))):now||!c&&!veil&&isle.W<900&&(isle.big||isle.tall<480)?isleCount(n):day+', '+clock+(veil?'':' · '+isleCount(n)); /* low over the whole island: the hour is on the red handle, and the words leave the moon its sky */ T.closest('.isle-say').classList.toggle('ahead',!!ahead&&!thru);
  if(T.dataset.name!==title){ T.dataset.name=title; isleName(T,title); } if(S.says!==sub){ S.says=sub; S.innerHTML=now&&!soon?esc(sub).replace(/\d+/,'<b>$&</b>'):esc(sub); } if(back.hidden!==now) back.hidden=now;
  if(isle.spoke!==lang){ isle.spoke=lang; if(isle.mid&&isle.beach) isleBigOnes(); const say=(e,key)=>e.setAttribute('aria-label',t(key)), id=x=>document.getElementById(x); say(isle.ride,'isleWhole'); } // read aloud in the language of the page
}
function isleLabels(){
  const ul=document.getElementById('isleTowns'), sub=document.getElementById('isleProbe'); isle.big=sub.offsetHeight>21; isle.el.classList.toggle('big',isle.big); document.documentElement.classList.toggle('isle-letters',isle.big); document.documentElement.classList.toggle('letters-twice',sub.offsetHeight>25); // somebody reads with large letters
  const wrote=()=>[isle.W,isle.big,sub.offsetHeight,...TOWNS.map(x=>x+(isle.row[x]?1:isleFurther(x)?2:0)),...[...ul.children].map(li=>li.firstChild.lastChild.textContent)].join(); isle.laid=''; if(isle.wrote&&wrote()===isle.wrote) return; // the same names with the same numbers as a moment ago are as wide as they were
  patchHTML(ul,TOWNS.filter(x=>ISLE_TOWNS[x]).map(x=>`<li data-key="${esc(x)}"><button type="button" class="isle-town" ${isle.row[x]||isleFurther(x)?`onclick="isleGo('${esc(x)}')"`:'disabled'}>${isleNamed(x)}<b aria-hidden="true">0</b></button></li>`).join(''));
  [...ul.children].forEach(li=>{ const but=li.firstChild, some=!!isle.row[li.dataset.key]; but.classList.toggle('none',!some); but.lastChild.hidden=!some; }); // room for a number only where one can come
  isle.labels={}; [...ul.children].forEach(li=>{ const but=li.firstChild, was=li.style.display; li.style.display=''; isle.labels[li.dataset.key]={li,but,num:but.lastChild,w:li.offsetWidth,h:li.offsetHeight,n:-1}; li.style.display=was; }); isle.wrote=ul.offsetWidth?wrote():''; // a name that gave way is measured too, or it comes back as wide as nothing; and it stays away until the names are placed anew
}
// A name lies right beside its own town, so that somebody from there reads the map as they know it: under it, over it or next to it, whichever
// is closest and free of the houses, the landmarks and the other names. On this map ten pixels up can be the next village.
const isleShy=()=>{ isle.dots=isle.dots.filter(q=>!isle.shy.includes(q.m.id)||void(q.el.style.display='none')); isle.dots.forEach(q=>{ const k=isle.smaller[q.m.id]; if(!k) return; const [x,y,w,h]=q.box; q.box=[x+w*(1-k)/2,y+h*(1-k),w*k,h*k]; q.y+=h*(1-k)/2; [q.el.style.left,q.el.style.top,q.el.style.width,q.el.style.height]=q.box.map(v=>v.toFixed(1)+'px'); }); }; // sights that give the names their room: smaller on the same spot, or off this size. Never aside: ten pixels are the next village
function islePlace(c=isleHome()){
  const key=isle.W+'/'+isle.full+Object.values(isle.labels).map(l=>l.w).join(); if(isle.laid===key) return isleShy(); isle.laid=key;
  let L=Object.entries(isle.labels).map(([x,l])=>({x,l,p:isleSee(c,...ISLE_TOWNS[x].at),own:[]})).filter(o=>o.p&&(isle.full>300&&isle.W>=350||isle.row[o.x]||isle.full>300&&o.x==='Montauk')); // where it's low or very narrow, only towns with a place have their name, and Montauk at the end
  const tall=isle.W<isle.full*1.25, big=!tall&&isle.W>=900, high=isle.big?Math.round(document.getElementById('isleProbe').offsetHeight*.64):isle.W>=700?16:14, over=(a,b)=>a[2]<=b[0]||b[2]<=a[0]||a[3]<=b[1]||b[3]<=a[1]?0:(Math.min(a[2],b[2])-Math.max(a[0],b[0]))*(Math.min(a[3],b[3])-Math.max(a[1],b[1])); // boxes: left, top, right, bottom
  const z=document.getElementById('isleZoom'), towns=Object.values(ISLE_TOWNS).map(q=>isleSee(c,...q.at)).filter(Boolean), bar=z&&z.offsetWidth?[[z.offsetLeft-4,z.offsetTop,z.offsetLeft+z.offsetWidth+4,z.offsetTop+z.offsetHeight]]:[]; // the handle that zooms
  const away=(x,y)=>Math.sqrt(x*x+y*y), gap=(X,Y,w,p)=>away(Math.max(0,Math.abs(X-p[0])-w/2+14),Y-p[1]), far=(q,p)=>{ const x=q.X-p[0], y=q.Y-p[1]; return Math.abs(y)*(tall?1:y<0?1.5:1.2)+x*x/(tall?150:200); }; // gap: from a town to the nearest letters of a name
  L.forEach(o=>{ const [x,y]=o.p; o.own.push([x-9,y-6,x+9,y+4]); isle.houses.forEach(h=>{ const q=h.town===o.x&&isleSee(c,...h.at); if(q){ const [a,b]=isleLamp(h,q); o.own.push([a-8,b-14,a+8,b+1]); } }); o.w=o.l.w-20; });
  const all=JSON.stringify([isle.W,isle.full,isle.big,L.map(o=>[o.x,!!isle.row[o.x],o.own]),isle.dots.map(q=>q.box)]), was=isle.seats, known=was&&was.all===all&&L.every((o,i)=>Math.abs(o.w-was.wide[i])<5)&&was.now, wide=known?was.wide:L.map(o=>o.w); // the same picture as a moment ago, or only its letters have come: every name keeps its spot
  if(!known) L.forEach(o=>{ const [x,y]=o.p, near=o.own.filter(q=>Math.abs((q[0]+q[2])/2-x)<40), l=Math.min(...near.map(q=>q[0])), t=Math.min(...near.map(q=>q[1])), r=Math.max(...near.map(q=>q[2])), b=Math.max(...near.map(q=>q[3])), w=o.w, m=(l+r)/2, u=high/2+1;
    o.at=[]; [0,-1,1,-2,2,-3,3,-4,4,-5,5,-6,6].forEach(k=>[0,7,15,24].forEach(e=>o.at.push([m+k*.1*w,b+u+e],[m+k*.1*w,t-u-e]))); [0,-6,6,-12,12].forEach(k=>[0,14].forEach(e=>o.at.push([r+4+e+w/2,(t+b)/2+k],[l-4-e-w/2,(t+b)/2+k])));
    o.at=o.at.map(([X,Y])=>{ X=isleClamp(X,w/2+8,Math.max(w/2+8,isle.W-w/2-8)); const q={X,Y,box:[X-w/2,Y-high/2,X+w/2,Y+high/2],wide:[X-w/2-5,Y-high/2,X+w/2+5,Y+high/2]}, g=gap(X,Y,w,o.p), m=away(X-x,Y-y); let near=0, mid=0; towns.forEach(p=>{ if(p[0]===x&&p[1]===y) return; near=Math.max(near,g-gap(X,Y,w,p)); mid=Math.max(mid,m-away(X-p[0],Y-p[1])); });
      const out=tall&&x>isle.W*.42&&X<x?Math.max(0,x-X-w/2+(x>isle.W*.72?3:14)):0; q.ill=near*(tall?2:3)+mid*(tall?4:1)+out*2+(!tall&&Y<y-30&&(!big||Y<t-u-1)?30:0)+Math.max(0,g-(big&&Y<y-20&&Y>t-u-2?34:20))+Math.max(0,Math.abs(X-x)-w*.4)*.4+(tall?Math.max(0,isle.hy+3-Y+high/2)*2:0); q.cost=far(q,o.p)+q.ill*1.2+(near?25:0); return q; }).sort((a,b)=>a.cost-b.cost).slice(0,60); o.hit={}; o.kept={}; }); // how badly a name would stand there: its letters or its middle nearer to another town than to its own, out on the bay or up in the sky on a phone, or simply far
  const lay=(L,shy,move={},quick,from)=>{ // each name in its best spot, with these sights out of the way. ill: how badly it stands altogether
    const seen=isle.dots.filter(q=>!shy.includes(q.m.id)).map(({m,box:[x,y,w,h]})=>{ const k=move[m.id]||1; return {id:m.id,of:m.of,by:m.id+k,at:[x+w*(1-k)/2,y+h*(1-k),x+w*(1+k)/2,y+h]}; }), turned=(i,q,j,z)=>{ const d=L[i].p[1]-L[j].p[1]; return tall&&Math.abs(d)>4&&d*(q.Y-z.Y)<0&&Math.abs(q.X-z.X)<(L[i].w+L[j].w)/2?45:0; }, /* on a phone the farther town also has the higher name */ pull=(i,q,j,z)=>over(q.box,z.wide)+over(z.box,q.wide)+turned(i,q,j,z);
    const who=L.map(o=>o.x).join(); L.forEach(o=>{ const hit=(by,F)=>{ if(o.hit[by]===undefined){ const A=o.at.map(q=>F.reduce((n,f)=>n+over(q.box,f),0)); o.hit[by]=A.some(n=>n)?A:null; } return o.hit[by]; }, on=[hit('bar',bar),...L.map(t=>hit(t.x,t.own)),...seen.map(f=>hit(f.by,[f.of&&f.of!==o.x?[f.at[0]-14,f.at[1]-14,f.at[2]+14,f.at[3]+8]:f.at]))].filter(Boolean), key=who+seen.filter(f=>o.hit[f.by]).map(f=>f.by); // what lies under each spot is worked out once, and the spots only anew where something under them has changed
      o.spots=o.kept[key]??=o.at.map((q,i)=>{ let under=0; for(const A of on) under+=A[i]; return {X:q.X,Y:q.Y,box:q.box,wide:q.wide,ill:q.ill,under,cost:q.cost+under}; }).sort((a,b)=>a.cost-b.cost); });
    let best=null, least=1e9; [(a,b)=>L[b].w-L[a].w,(a,b)=>L[b].p[0]-L[a].p[0],...(from?[from]:[])].slice(quick?1:0).forEach(by=>{ // each name takes its best spot in turn, the widest first or the farthest east, and the calmer picture stays
      const on=by===from?L.map((o,i)=>o.spots.find(q=>q.X===from[i].X&&q.Y===from[i].Y)||o.spots[0]):[], turn=L.map((o,i)=>i).sort(by===from?undefined:by); for(let r=0,same;r<7&&!same;r++){ same=true; for(const i of turn){ let k=1e9; const was=on[i]; for(const q of L[i].spots){ if(q.cost>=k) break; let n=q.cost; for(let j=0;j<on.length&&n<k;j++) if(j!==i&&on[j]) n+=pull(i,q,j,on[j]); if(n<k-.01){ k=n; on[i]=q; } } if(on[i]!==was) same=false; } }
      const all=on.reduce((n,q,i)=>n+q.cost+on.reduce((m,z,j)=>j>i?m+pull(i,q,j,z):m,0),0); if(all<least-.01){ least=all; best=on; } });
    const few=L.map(o=>o.spots.slice(0,14)); // then two neighbors at a time, where one alone finds nothing better
    for(let r=0,moved=!quick;r<2&&moved;r++){ moved=false; L.forEach((A,i)=>L.forEach((B,j)=>{ if(j<=i||Math.abs(A.p[0]-B.p[0])>160||Math.abs(A.p[1]-B.p[1])>70) return; const rest=(k,q,top=1e9)=>{ let n=0; for(let m=0;m<best.length&&q.cost+n<top;m++) if(m!==i&&m!==j) n+=pull(k,q,m,best[m]); return q.cost+n; }; let k=rest(i,best[i])+rest(j,best[j])+pull(i,best[i],j,best[j])-.01; const a=few[i].map(q=>[q,rest(i,q,k)]), b=few[j].map(q=>[q,rest(j,q,k)]); a.forEach(([q,m])=>m<k&&b.forEach(([z,n])=>{ if(m+n<k){ const d=m+n+pull(i,q,j,z); if(d<k){ k=d; best[i]=q; best[j]=z; moved=true; } } })); })); }
    const bad=L.map((o,i)=>{ const q=best[i]; return {o,ill:q.ill+q.under/4+best.reduce((n,z,j)=>j===i?n:n+over(q.box,z.box),0)/2}; }).sort((a,b)=>b.ill-a.ill); return {L,shy,move,on:[...best],bad,ill:bad.reduce((n,q)=>n+q.ill,0)+shy.length*(big?24:8)+seen.reduce((n,q)=>move[q.id]?n+2+seen.reduce((m,z)=>z===q?m:m+over(q.at,[z.at[0]-6,z.at[1]-4,z.at[2]+6,z.at[3]+4]),0):n,0)};
  };
  let now=known||lay(L,[]); for(let r=0;!known&&r<6&&now.bad[0]&&now.bad[0].ill>9;r++){ // names before sights: first a sight close by gets smaller, then the giants go (the swordfighters stay, Matthew's wish), then the name of a town where nobody has joined, the one nearest to the trouble; on a phone only when it is a very low one
    const p=now.bad[0].o.p, from=q=>Math.hypot(q.x-p[0],q.y-p[1]), free=now.L.filter(o=>!isle.row[o.x]&&o.x!=='Montauk').sort((a,b)=>Math.hypot(a.p[0]-p[0],a.p[1]-p[1])-Math.hypot(b.p[0]-p[0],b.p[1]-p[1]))[0], full=q=>()=>lay(q.L,q.shy,q.move), best=(a,b)=>b.ill<a.ill?b:a;
    const smaller=isle.dots.filter(q=>q.m.step&&!now.shy.includes(q.m.id)&&!now.move[q.m.id]&&from(q)<130).sort((a,b)=>from(a)-from(b)).slice(0,3).flatMap(q=>q.m.step.map(k=>lay(now.L,now.shy,{...now.move,[q.m.id]:k},1))), tries=[...(smaller.length?[full(smaller.reduce(best))]:[]),...['steel'].filter(id=>!now.shy.includes(id)&&isle.dots.some(q=>q.m.id===id)).map(id=>()=>lay(now.L,[...now.shy,id],now.move))]; let next=null;
    for(const go of tries){ let q=go(); if(q.shy.length>now.shy.length){ const back=lay(now.L,now.shy,now.move,0,q.on); if(back.ill<=q.ill) q=back; } if(q.ill<now.ill-1){ next=q; break; } } /* what helps without a sight is tried with it, too */ if(!next&&free){ const q=lay(now.L.filter(o=>o!==free),now.shy,now.move); if(q.ill<now.ill-(isle.full>500?120:22)) next=q; } if(!next) break; now=next; }
  if(!known&&now.L.length<L.length) ['steel'].filter(id=>!now.shy.includes(id)&&isle.dots.some(q=>q.m.id===id)).forEach(id=>{ const q=lay(L,[...now.shy,id],now.move); if(q.ill<now.ill+22) now=q; }); // a sight never costs a town its name
  isle.seats={all,wide,now}; L=now.L; L.forEach(o=>{ o.l=isle.labels[o.x]; o.w=o.l.w-20; }); isle.shy=now.shy; isle.smaller=now.move; isleShy();
  { const on=new Set(L.map(o=>o.l)); Object.values(isle.labels).forEach(l=>l.li.style.display=on.has(l)?'':'none'); }
  isle.named=L.map((o,i)=>{ const {l,w}=o, on=now.on[i]; l.li.style.transform=`translate(${(on.X-w/2-10).toFixed(1)}px,${(on.Y-l.h/2).toFixed(1)}px)`; return {x:on.X-w/2-10,y:on.Y,w:l.w,name:o.x}; }); isle.drawn=null;
}
/* ---- the ride along the South Fork ----
   One long street from west to east, as one drives out: every town with its restaurants, the ocean's beach in front,
   the bay and the far shore behind. The phone's own scrolling moves it, so it glides on any phone; the script only
   paints each stretch once (isleStretch) and again when the light changes. Its far shore moves slower (isleRode). */
const isleEast=x=>x==='Riverhead'?-7:x==='East Quogue'?-9:ISLE_TOWNS[x].at[0]; // the way east begins in Westhampton and goes on to East Quogue; from there Route 104 runs up to Riverhead, and the road back down passes the Big Duck
const isleOnePost=s=>!!s.way&&(s.way.sign||0)>s.way.w-90; // the next town begins right behind: both names on one post, as between two streets
function isleMid(s){ return s.way?s.mid:s.tw/2; } // where a town's restaurants stand; the first town has half a screen of open road before it
function isleRoad(){
  const k=isle.k, W=isle.W, key=[W,isle.full,isle.big,k,isle.key].join(); if(key===isle.laidRoad) return; isle.laidRoad=key; const box=isle.map.nextElementSibling; box.querySelectorAll('.isle-slip').forEach(e=>e.remove()); // the road is laid anew: a boat on its way would stand in the wrong place
 
  const names=Object.keys(ISLE_TOWNS).filter(x=>isle.row[x]&&TOWNS.includes(x)).sort((a,b)=>isleEast(a)-isleEast(b)), pitch=Math.round((isle.big?128:112)*Math.min(k,1.2)); let x=W;
  isle.scenes=isleScenes(names); isle.secs=names.map((name,i)=>{ const n=isle.row[name], S=isle.scenes[name], near=S&&(S.way?S.way.to===names[i+1]:S.last&&i===names.length-1), w=near?Math.max(n*pitch+Math.round(18*k),i?0:Math.round((W+n*pitch)/2+9*k)):Math.round(Math.max(Math.max(Math.min(W*.72,560),n*pitch+(W>700?150:40)*k)+(i&&i<names.length-1?0:60),i||!S&&names.length>1?0:W+16)), s={name,n,x,w,tw:w,i,dirty:true}; isleVerge(s,names); x+=s.w; return s; }); isle.end=x-W;
  const post=(a,go,left)=>`<button type="button" class="${left?'back':'on'}" onclick="isleGo('${esc(go)}')">${left?'<i aria-hidden="true">‹</i>':''}${esc(a)}${left?'':'<i aria-hidden="true">›</i>'}</button>`, sign=(x,c,b)=>`<div class="isle-post${c}" style="left:${x}px">${b}</div>`;
  patchHTML(box,isle.secs.map((s,i)=>{ const list=isle.houses.filter(h=>h.town===s.name), mid=s.way&&!i?s.tw-(s.n*pitch+18*k)/2:s.tw/2+(s.scene?0:i?i<names.length-1?0:-30:30); s.mid=mid; list.forEach(h=>h.x=mid+h.n*pitch);
    return `<section class="isle-sec" data-key="${esc(s.name)}" style="width:${s.w}px" aria-label="${esc(s.name)}">${s.scene&&isle.mead[1]>13?`<i class="isle-mead" aria-hidden="true" style="background-image:${isleMeadow(i,isle.mead[1]).replace(/"/g,"'")};background-size:${(s.w/Math.max(1,Math.round(s.w/300))).toFixed(3)}px ${isle.mead[1]}px"></i>`:""}${'<canvas aria-hidden="true"></canvas>'.repeat(Math.max(1,Math.round(s.w/Math.min(W*.75,520))))}${list.map(h=>`<button type="button" class="isle-door" data-key="${esc(h.rid)}" style="left:${Math.round(h.x-pitch/2)}px;width:${pitch}px" onclick="isleOpen('${esc(h.rid)}')"><i></i><span${isleShort(h).length>28?' class="long"':''}>${esc(isleShort(h))}</span></button><i class="isle-stop mid" style="left:${Math.round(i?h.x:Math.max(h.x,W/2))}px"></i>`).join('')}${s.scene?isleBees(s)+isleLively(s)+(s.way&&s.way.end?isleBallThere(s):''):""}<div class="isle-pops" style="left:${mid}px"></div><i class="isle-stop mid" style="left:${i?isleMid(s):Math.max(isleMid(s),W/2)}px"></i>${s.tw>W+16?`<i class="isle-stop"></i><i class="isle-stop end" style="left:${s.tw-1}px"></i>`:''}${s.way?isleStops(s).map(x=>`<i class="isle-stop mid" style="left:${Math.round(x)}px"></i>`).join('')+s.way.names.filter(([x,a],i,A)=>!isle.big||!i||(x-A[i-1][0])*k>(a.length+A[i-1][1].length)*5.4).map(([x,a])=>`<span class="isle-by" style="left:${Math.round(Math.min(s.tw+x*k,s.w-6-Math.max(...a.split('\n').map(q=>q.length))*(isle.big?5.4:3.4)))}px">${esc(a)}</span>`).join(''):''}${s.marks.length&&!s.way?`<i class="isle-stop mid" style="left:${(s.marks[0].x+s.marks[s.marks.length-1].x)/2}px"></i>`:''}${s.marks.map(o=>`<button type="button" class="isle-mark ${o.m.id}" data-key="${o.m.id}" aria-label="${esc(o.m.name)}" style="left:${Math.round(o.x-o.w/2)}px;width:${Math.round(o.w)}px;height:${Math.round(o.h)}px;top:calc(var(--f) - ${Math.round((o.up||o.m.up)*k-(o.m.box[1]+o.m.box[3])*o.w/o.m.box[2]+o.h)}px)" onclick="isleMarkTap('${o.m.id}',this)">${isleMarkSVG(o.m)}</button>`).join('')}${i<names.length-1?(isleOnePost(s)?sign(Math.round(s.w-12*k),'',post(names[i+1],names[i+1])+post(s.name,s.name,true)):s.marks.length||s.way?sign(Math.round(s.tw+(s.way?(s.way.sign||10)*k:0)),' split',post(names[i+1],names[i+1]))+(s.way&&s.way.back===0?'':sign(Math.round(s.w-(s.way?12*k:0)),' split back',post(s.name,s.name,true))):sign(s.w,'',post(names[i+1],names[i+1])+post(s.name,s.name,true))):''}<div class="isle-mt" style="left:${mid}px" aria-hidden="true">${esc(s.name)}<b></b></div>${s.way?Object.entries(ISLE_ON_THE_WAY).filter(([n,v])=>!isle.row[n]&&v[0]===(s.way.of||s.name)).map(([n,v])=>[n,(n==='Montauk'?306:n==='Amagansett'?92:n==='Bridgehampton'?692:v[1])-(s.way.cut||0)]).filter(([n,x])=>x>0&&x<s.way.w).map(([n,x])=>`<div class="isle-mt${n==='Amagansett'?' low':''}" style="left:${Math.round(s.tw+x*k)}px" aria-hidden="true">${esc(n)}</div>`).join(''):''}</section>`; }).join(''));
  isle.secs.forEach((s,i)=>{ s.el=box.children[i]; { const c=[...s.el.querySelectorAll(':scope>canvas')], w=Math.ceil(s.w/c.length); s.tiles=c.map((cv,j)=>({cv,x:j*w,w:Math.min(w,s.w-j*w),dirty:true})); } s.near=s.el.isNear; s.el.classList.toggle('near',!!s.near); isle.eye.unobserve(s.el); isle.eye.observe(s.el); }); isle.houses.forEach(h=>{ h.door=box.querySelector(`.isle-door[data-key="${CSS.escape(h.rid)}"]`); });
  isleNames(); isleApart(); isleTrees(); isleMarksOnMap(); islePlace(); isleShore(); isle.t.shown=null; isleJump(isle.close);
}
// While the whole map is in sight, the street beside it has its width and nothing more: its names, signs and flowers are worked out town by town a moment later, or at once when somebody touches the map. So the map stands sooner.
function isleWake(all){
  if(!isle.asleep) return; clearTimeout(isle.asleep); const box=isle.map.nextElementSibling, next=all!==true&&box.querySelector('.isle-sec:not(.up)'); if(next){ next.classList.add('up'); isle.asleep=setTimeout(isleWake,60); return; }
  isle.asleep=0; box.classList.remove('asleep'); [...box.children].forEach(e=>e.classList.remove('up')); isleNames(); const nums=[...box.querySelectorAll('.isle-mt b')].map(b=>[b,b.textContent]); nums.forEach(([b])=>b.textContent=''); isleApart(); nums.forEach(([b,n])=>b.textContent=n); // the signs of the middle view are measured without their number, as always
}
function isleNames(){ // a name that needs three lines on a narrow street is set smaller, so that it stays on the road
  if(isle.asleep) return;
  isle.houses.map(h=>h.door&&h.door.querySelector('span')).filter(e=>e&&e.scrollHeight>e.clientHeight+1).forEach(e=>e.classList.add('three'));
}
function isleApart(){ // the towns' names under the middle view: two that would touch move apart, each half the way
  if(isle.asleep) return;
  const L=isle.secs.flatMap(s=>[...s.el.querySelectorAll('.isle-mt:not(.low)')].map(e=>({e,s,x:s.x+parseFloat(e.style.left),w:(e.offsetWidth+(e.querySelector('b')?14:0)+9)/ISLE_OUT}))).sort((a,b)=>a.x-b.x);
  for(let n=0;n<12;n++) for(let i=1;i<L.length;i++){ const d=(L[i-1].w+L[i].w)/2-L[i].x+L[i-1].x; if(d>.5){ L[i-1].x-=d/2; L[i].x+=d/2; } } L.forEach(o=>o.e.style.left=Math.round(o.x-o.s.x)+'px');
}
const isleShort=h=>{ const n=h.label.split(' @ ')[0]; return n.length>28&&n.replace(new RegExp(' '+h.town+'( Beach| Village)?$'),'')||n; }; // on the road without the town it stands in, if it is long
function isleVerge(s,names){ // the open road behind a town, with its landmarks
  const k=isle.k, list=isleMarksAfter(names,s.i); let x=s.tw+58*k; s.marks=list.map((m,i)=>{ const w=m.w*k, o={m,w,h:w*m.box[3]/m.box[2],x:x+w/2}; x+=w+(i<list.length-1?22*k:46*k); return o; }); s.w=list.length?Math.round(x):s.tw; isleFront(s); isleScene(s,names);
}
// What stands between the restaurants: homes and trees behind them, and in every town the thing people know it by.
function isleTrees(){
  const R=isleRand, k=isle.k; isle.secs.forEach(s=>{ const T=[], last=s.i===isle.secs.length-1; let x=-20;
    while(x<s.w+20){ const far=R(); if(x>(s.i?24*k:0)&&(!s.scene||x>s.tw+20*k)&&x<s.w-(last?0:24*k)&&!s.marks.some(o=>Math.abs(x-o.x)<o.w/2+4*k)&&!(s.way&&s.way.clear.some(q=>x>s.tw+q[0]*k&&x<s.tw+q[1]*k))) T.push({t:R()<.34&&x<s.tw&&!s.scene?'home':'tree',x,y:-(18+far*34)*k,w:(R()*18+26-far*8)*k,kind:R()*4|0,glow:R()>.45}); x+=(16+R()*30)*k; }
    T.sort((a,b)=>a.y-b.y); const L=s.mid-(s.n/2+.12)*112*k, M=s.mid+(s.n/2+.12)*112*k, put=(t,at,y,w)=>T.push({t,x:at,y:y*k,w:w*k,dir:1,i:3});
    ({'Southampton':()=>s.way||put('church',L-8*k,-24,46),'Montauk':()=>put('light',s.w-58,-6,42)}[s.name]||(()=>{}))(); s.things=T; if(last) s.tower=s.w-58; });
  isle.beam.style.display=isle.secs.length&&isle.secs[isle.secs.length-1].name==='Montauk'?'':'none';
}
function isleBank(x){ return isle.f-74*isle.k+Math.sin(x/93)*5*isle.k+Math.sin(x/37)*2.4*isle.k; } // where the land ends at the bay
function isleStretch(s,C,p,pull,ahead){ // one piece of a stretch, about as wide as the screen: only what is near is painted and kept
  const k=isle.k, y0=Math.floor(s.way?Math.max(0,isle.hy-104*k):s.scene||s.front==='harbor'?isle.hy-12*k:isle.f-128*k), low=Math.ceil(isle.f+isle.street+30*k+2), h=(s.way&&s.way.deep&&s.way.deep.some(([a,b])=>p.x<s.tw+b*k&&p.x+p.w>s.tw+a*k)?Math.ceil(isle.H):Math.min(Math.ceil(isle.H),low))-y0, d=isle.dpr, cv=p.cv, F=isle.f, w=s.w, over=p.x+p.w>=w&&s.i<isle.secs.length-1, pw=p.w+(p.x+p.w<w?1:over?3:2), n=C.n, S=isle.street; if(!ahead) p.dirty=false; isle.only=[p.x,p.x+pw];
  const W=Math.round(pw*d), H=Math.round(h*d), fit=c=>{ if(c.width===W&&c.height===H) return false; c.width=W; c.height=H; return true; }, open=c=>{ const g=c.getContext('2d'); g.setTransform(d,0,0,d,-p.x*d,-y0*d); g.clearRect(p.x,y0,pw,h); return g; };
  if(fit(cv)||!cv.style.top) cv.style.cssText=`left:${p.x}px;width:${pw}px;height:${h}px;top:${y0}px`;
  // where a lamp fades or the hour is pulled, the land is kept beside it and follows a few times a second; else all is painted in one go
  if(ahead){ const b=p.land||(p.land=document.createElement('canvas')); fit(b); isleGrounds(open(b),s,C); p.own=true; p.tone=isle.lit0; p.next=0; return; }
  const now=performance.now(); let g; if(pull||isle.houses.some(h=>h.town===s.name&&h.want!==h.lit)){ const b=p.land||(p.land=document.createElement('canvas')); if(fit(b)||p.tone!==isle.lit0&&!(pull&&now<p.next)||!p.own){ isleGrounds(open(b),s,C); p.own=true; p.tone=isle.lit0; p.next=performance.now()+Math.max(240,(performance.now()-now)*12); } g=open(cv); g.setTransform(1,0,0,1,0,0); g.drawImage(b,0,0); g.setTransform(d,0,0,d,-p.x*d,-y0*d); }
  else { p.land=null; p.own=false; p.tone=isle.lit0; g=open(cv); isleGrounds(g,s,C); }
  // the street, with the restaurants' names on it
  g.fillStyle=isleRgb(isleRoadOf(C)); g.fillRect(0,F,w,S); isleDrifts(g,s,C,'road'); g.fillStyle=isleRgb(isleSnowed(isleBlend([232,230,220],[74,82,94],n),C,.9)); g.fillRect(0,F-1.5,w,3); if(s.way) isleSights(g,s,C,'road');
  isleBunting(g,s,C,y0); isle.houses.filter(h=>h.town===s.name).forEach(o=>{ const W=78*k*o.big, real=isleRealName(o.label,s.name);
    o.high=real?isleReal(g,real,o.x,F,W,C,o.lit,d,isleShade(C)):isleHouse(g,o.x,F,W,o.kind,o.lit,C,true,o); if(!real) o.high=isleSign(g,o,F,W,C)||o.high;
    if(real&&o.banner) isleBanner(g,ISLE_REAL[real],o.x,F,W,o.banner,C,0,1,0,d);
    if(o.door) o.door.style.setProperty('--up',Math.round(o.high+9)+'px'); }); isleDrifts(g,s,C); if(C.snow&&s.scene) isleSnowman(g,s.mid+(s.n/2*112+7)*k,F+2*k,35*k,C);
  if(over){ const X=Math.round(p.w*d); g.setTransform(1,0,0,1,0,0); g.drawImage(cv,X-2,0,1,H,X-1,0,W-X+1,H); }
}
const isleShade=C=>C.day?[C.D.key+Math.round(C.day*5),C.D.light,Math.round(C.day*5)/5]:null; // the day's light on a house drawn after its real front
function isleGrounds(g,s,C){ C=isleFresh(C); isle.frost=C.snow?C:null;
  const k=isle.k, F=isle.f, S=isle.street, w=s.w, n=C.n, top=x=>isleBank(s.x+x), land=isleSunlit(isleBlend(C.land,[8,14,20],.12*n),C,'near'), leaf=isleSunlit(isleBlend(isleBlend(C.land,[58,86,56],.55),[10,20,22],.62*n),C,'hedge'), [l,q]=isle.only;
  if(s.front==='harbor'&&!s.scene) isleHarbor(g,s,C); if(s.scene) isleSceneBack(g,s,C);
  g.fillStyle=isleRgb(land); g.beginPath(); g.moveTo(l-6,isle.H); for(let x=l-6;x<=q+6;x+=6) g.lineTo(x,top(x)); g.lineTo(q+6,isle.H); g.closePath(); g.fill();
  // this side of the road: a strip of grass and a clipped hedge, as along half the roads out here
  { const a=F+S, H=a+30*k, foot=Math.ceil(H+2), lawn=isleRgb(isleSunlit(isleBlend(land,[0,0,0],.08),C,'lawn')); g.fillStyle=lawn; g.fillRect(0,H,w,isle.H-H); if(isle.lawn!==lawn){ isle.lawn=lawn; const on=isle.secs.filter(s=>s.el); if(isle.t.busy){ isle.lawnNear=true; on.forEach(s=>{ if(s.el.isNear) s.el.style.setProperty('--lawn',lawn); }); } else { isle.ride.style.setProperty('--lawn',lawn); on.forEach(s=>s.el.style.removeProperty('--lawn')); } } g.fillStyle=isleRgb(leaf); g.beginPath(); g.moveTo(l-3,foot); for(let x=Math.floor(l/3)*3-3;x<=q+3;x+=3) g.lineTo(x,a+(13+Math.sin((s.x+x)*.9)*.5+Math.sin((s.x+x)*.23)*.6)*k); g.lineTo(q+3,foot); g.closePath(); g.fill(); g.fillStyle=isleRgb(isleBlend(leaf,[255,255,255],.1*(1-n)+.03)); g.fillRect(0,a+13.5*k,w,2*k); }
  if(s.scene&&isle.bushes){ const y=isle.bushes, step=128*k, whole=(x,z)=>x-z*.56>0&&x+z*.56<w; /* the next town's drawing would show the other half, or none */ for(let i=Math.floor(s.x/step);i*step<s.x+w+60*k;i++){ const v=isleOdd(i,5), x=i*step+v*70*k-s.x, z=(38+v*15)*k; if(v<.24||x+z<l||x-z>q||s.way&&(s.way.bare||[]).some(([a,b])=>x+z*1.1>s.tw+a*k&&x-z*.5<s.tw+b*k)) continue; if(whole(x,z)) isleHydrangea(g,x,y,z,C,Math.floor(v*97)); const v2=isleOdd(i+1,5), room=(i+1)*step+v2*70*k-s.x-(v2<.24?-99*k:(19+v2*13)*k); if(v>.7&&x+z*1.24+5*k<room&&whole(x+z*.87+2*k,z*.7)) isleHydrangea(g,x+z*.87+2*k,y,z*.7,C,Math.floor(v*97)+1); } }
  if(s.way) ['water','under'].forEach(p=>isleSights(g,s,C,p));
  if(s.scene) isleShops(g,s.mid-(s.n/2+.06)*112*k,s.mid+(s.n/2-.1)*112*k,C,s.scene,s.name.length,s.tw-4*k);
  if(s.scene) isleBeds(s).forEach(([x,z,h])=>isleHydrangea(g,x,F,z,C,h));
  s.things.forEach(o=>{ if(o.x+o.w*1.5<l||o.x-o.w*1.5>q) return; s.scene&&o.t==='tree'?(o.kind?isleLeaves:isleCedar)(g,o.x,F+o.y,o.w*1.15,isleLie(C).wood):o.t==='home'?isleHouse(g,o.x,F+o.y,o.w,o.kind,o.glow?.34:0,C):ISLE_DRAW[o.t](g,o.x,F+o.y,o.w,C,0,o,true); });
  [s.i-1,s.i,s.i+1].forEach(j=>{ const p=isle.secs[j]; if(p&&p.way&&p.way.lamps) p.way.lamps.forEach(x=>{ const X=p.x-s.x+p.tw+x*k; if(X>-50*k&&X<w+50*k) isleLantern(g,X,C); }); });
}
// The far shore, and two boats on the bay.
function isleShore(){ const c=isle.fcv, d=isle.dpr, w=Math.ceil(isle.W+Math.max(0,isle.end-isle.W)*.22)+4, only=isle.secs.every(s=>s.scene), h=isle.farH=only?38:Math.max(60,Math.round(34+isle.f-48*isle.k-isle.hy)); isle.woods=only; // with a picture behind every town only the woods on the horizon are left to paint
  c.width=w*d; c.height=h*d; c.style.cssText=`width:${w}px;height:${h}px;top:${isle.hy-34}px`; isle.farStale=true; }
// What one sees behind the houses: flat farm country as far as the woods on the horizon. No water; the sea lies on neither side of this road.
function isleFar(C){ C=isleFresh(C); isle.frost=C.snow?C:null;
  const c=isle.fcv, d=isle.dpr, k=isle.k, n=C.n, g=c.getContext('2d'), w=c.width/d, y=34, D=isle.farH-y, R=(i,j)=>{ const v=Math.sin(i*127.1+j*311.7)*43758.5453; return v-Math.floor(v); }, land=isleBlend(C.land,[8,14,20],.12*n), haze=isleBlend(land,C.sky[2],.34-.1*n), winter=[10,11,0,1,2,3].includes(new LIDate().getMonth()), at=t=>y+D*Math.pow(t,1.5);
  isle.farStale=false; g.setTransform(d,0,0,d,0,0); g.clearRect(0,0,w,isle.farH);
  const wood=(Y,size,col,gap,seed)=>{ g.fillStyle=isleRgb(col); g.beginPath(); for(let x=-size,i=0;x<w+size;x+=size*(.62+R(i,seed)*.5),i++){ if(R(Math.floor(i/7),seed+9)<gap) continue; const h=size*(.62+R(i,seed+1)*.5); g.moveTo(x+size,Y); g.ellipse(x,Y-h*.42,size*.62,h*.62,0,0,7); g.rect(x-size*.44,Y-h*.42,size*.88,h*.42+1); } g.fill(); };
  if(isle.woods){ const dark=isleSunlit(isleBlend(land,[14,30,26],.34+.16*n),C,'wood'), D=C.day; wood(y+2,7*k,isleBlend(dark,C.sky[2],isleMix(.4-.12*n,.74,D)),0,3); wood(y+1.5,10*k,isleBlend(dark,C.sky[2],isleMix(.28-.1*n,.6,D)),.45,5); return; }
  // the fields, larger the nearer they are
  let q=g.createLinearGradient(0,y,0,isle.farH); q.addColorStop(0,isleRgb(haze)); q.addColorStop(.5,isleRgb(land)); g.fillStyle=q; g.fillRect(0,y,w,D);
  const crop=winter?[[176,160,118],[128,108,84],[132,146,104],[150,138,106]]:[[150,170,104],[196,184,126],[120,148,98],[166,176,122]], rows=[.03,.2,.42,.68,1];
  for(let i=0;i<4;i++){ const a=at(rows[i]), b=at(rows[i+1]), wide=(46+i*46)*k; for(let x=-wide,j=0;x<w+wide;j++){ const u=wide*(.7+R(j,i)*.9), v=R(j,i+20); if(v>.34){ const s0=(x-w/2)*.05*(i+1), s1=(x+u-w/2)*.05*(i+1), tone=isleSnowed(isleBlend(isleBlend(crop[Math.floor(v*97)%4],[14,22,28],.86*n),i<2?haze:land,.5-.06*i),C,.8); g.fillStyle=isleRgb(tone); g.beginPath(); g.moveTo(x,a); g.lineTo(x+u-3,a); g.lineTo(x+u-3+s1,b); g.lineTo(x+s0,b); g.fill(); } x+=u; } }
  const dark=isleBlend(land,[14,30,26],.34+.16*n);
  wood(y+2,7*k,isleBlend(dark,C.sky[2],.4-.12*n),0,3); wood(y+1.5,10*k,isleBlend(dark,C.sky[2],.28-.1*n),.45,5);
  // farmhouses far off, and the hedgerows between the fields
  [[.2,8,.55,11],[.42,12,.5,13],[.68,17,.42,17]].forEach(([t,size,gap,seed],i)=>{ if(D<120*k&&i>1) return; const Y=at(t); for(let x=(40+R(seed,2)*90)*k,j=0;x<w;j++,x+=(150+R(j,seed)*170)*k){ const W=(9+i*5)*k; isleHouse(g,x,Y,W,Math.floor(R(j,seed+4)*4),n>.35&&R(j,seed+6)>.35?.7:0,C); } wood(Y+1,size*k,isleBlend(dark,haze,.42-.18*i),gap,seed); });
}
// The road moves by itself. This only says what is passing: the far shore, the name on top, and what to paint next.
function isleRode(quiet){
  if(isle.mid){ isle.thru=''; if(isle.v===undefined&&isle.over.querySelector('.isle-quip')) isleHush(); if(isle.told0!==undefined&&Math.abs(isle.ride.scrollLeft-isle.told0)>30) isleTaleOff(); const v=isleSeen(), m=v.x+v.w/2, q=isle.secs.map(q=>[Math.abs(q.x+isleMid(q)-m),q.name]).sort((a,b)=>a[0]-b[0])[0]; isle.shift=-(m-isle.W*1.5)*.22; isle.fcv.style.transform=`translate3d(${isle.shift.toFixed(1)}px,0,0)`; isle.cv.style.display='none'; isle.mapOff=true; isle.road=false; isle.beyond=''; if(isle.v===undefined&&isle.zoom) isle.zoom.c=m;
    if(q&&q[1]!==isle.at){ isle.at=isle.last=q[1]; isleWords(); isleHere(); } clearTimeout(isle.rest); if(isle.v===undefined) isle.rest=setTimeout(isleArrived,160); return isleRun(); }
  const s=isle.ride.scrollLeft, W=isle.W, m=s+W/2, off=s>W*1.15; { const near=(of,x,w)=>{ const p=isleOn(of,x); return p&&Math.abs(m-p)<w*isle.k; }, thru=!isle.row.Bridgehampton&&near('Southampton',755,105)?'Bridgehampton':!isle.row['East Quogue']&&near('Westhampton',226,84)?'East Quogue':!isle.row['Water Mill']&&near('Southampton',270,180)?'Water Mill':isle.row.Montauk&&!isle.row.Amagansett&&near('East Hampton',110,60)?'Amagansett':''; if(thru!==(isle.thru||'')){ isle.thru=thru; isleWords(); } } if(off!==isle.mapOff){ isle.mapOff=off; isle.cv.style.display=off?'none':''; } isle.shift=s<W?W-s:-(s-W)*.22; isle.fcv.style.transform=`translate3d(${isle.shift.toFixed(1)}px,0,0)`; { const sea=isle.far.querySelector('.isle-sea'); if(sea) sea.style.transform=isle.fcv.style.transform; }
  let at='', d=Math.abs(m-W/2)-W*.1; isle.secs.forEach(q=>{ const e=q.w>q.tw&&m>q.x+isleMid(q)&&m<q.x+q.w?-1:Math.max(0,Math.abs(m-q.x-isleMid(q))-Math.max(0,q.tw-W)/2); if(e<d){ d=e; at=q.name; } }); isle.el.classList.toggle('sight',isle.secs.some(q=>q.w>q.tw&&m>q.x+q.tw+20&&m<q.x+q.w-10)); if(quiet) return;
  // between two towns, with no restaurant in view, the name on top is the town ahead, whichever way one last went
  if(Math.abs(s-(isle.stay||0))>Math.min(W*.3,150)) isle.way=s>(isle.stay||0)?1:-1; const i=isle.secs.findIndex((q,j,A)=>q.way&&m>q.x+isleMid(q)&&m<(A[j+1]?A[j+1].x+isleMid(A[j+1])-4:q.x+q.w+W/2)), q=isle.secs[i], next=q&&isle.secs[i+1], X=(q,f)=>q.x+f(...isle.houses.filter(h=>h.town===q.name).map(h=>h.x)), gone=!!next&&s>X(q,Math.max)+34*isle.k, past=!!q&&!next&&(s>X(q,Math.max)+34*isle.k||m>q.x+q.tw+60*isle.k), road=gone&&s+W<X(next,Math.min)-34*isle.k||past&&isle.way<0, end=past&&!road?(isle.asked==='Amagansett'&&!isle.row.Amagansett&&Math.abs(s-Math.min(isle.end,isleSpot('Amagansett')))<14?'=Amagansett':m>q.x+q.tw+q.way.stops[q.way.stops.length-1]*isle.k-W*.52?'='+q.way.end:!isle.row.Amagansett&&Math.abs(m-isleOn('East Hampton',110))<W*.2?'=Amagansett':q.way.end):''; if(gone) at=(road&&isle.way<0?q:next).name; else if(past) at=q.name;
  if(at!==isle.at||road!==!!isle.road||end!==(isle.beyond||'')){ isle.road=road; isle.beyond=end; isle.at=at; if(at) isle.last=at; isleWords(); isleHere(); if(!isle.closing) isleTell(); } clearTimeout(isle.rest); isle.rest=setTimeout(isleArrived,160); isleRun();
}
// Come to rest: this is the town one has stopped at.
function isleArrived(){
  if(!document.getElementById('screenDiner').classList.contains('active')) return; // another page is open by now
  if(isle.v!==undefined) return; isleRode(); clearTimeout(isle.rest); // a browser may keep the last bit of a slide to itself
  { const x=isle.ride.scrollLeft, first=isle.secs[0]; if(!isle.held&&!isle.closing&&!isle.mid&&first&&x>2&&x<isle.W-2) return isle.ride.scrollTo({left:performance.now()<(isle.keyed?.[1]||0)?isle.keyed[0]:x>isle.W*.4?isleSpot(first.name):0,behavior:isleCalm()?'auto':'smooth'}); } // a swipe that ran out between the island and the first street goes on to one of them
  if(!isle.held&&!isle.mid) isle.stay=isle.ride.scrollLeft;
  if(!isle.ahead) isle.ahead=setTimeout(isleAhead,120);
  if(isle.held||isle.closing){ isle.rest=setTimeout(isleArrived,200); return; } isle.close=isle.at; if(isle.at) isle.last=isle.at; isleKeep(); isleTell();
  const k=isle.card, x=k&&k.s?k.s.x+k.h.x-isle.ride.scrollLeft:0; if(!k||!(k.s?x<0||x>isle.W:isle.at)) return;
  if(performance.now()-k.comes<1500) isle.rest=setTimeout(isleArrived,300); else isleShut(); // the road is still bringing this house to the middle: a halt on the way doesn't take its card
}
function isleTouch(){
  const r=isle.ride; r.addEventListener('scroll',()=>isleRode(),{passive:true}); ['touchstart','touchend','touchcancel'].forEach(e=>r.addEventListener(e,x=>{ isle.held=x.touches.length>0; if(e==='touchstart'&&x.touches.length===1){ clearTimeout(back); way=[]; from=isle.at?r.scrollLeft:null; } else if(!isle.held) onward(); },{passive:true}));
  // A slow, short push goes on to the next resting place instead of springing back; a quick one is the phone's own.
  let way=[], from=null, back=0; r.addEventListener('scroll',()=>{ if(isle.held) way.push([performance.now(),r.scrollLeft]); },{passive:true});
  const onward=()=>{ if(isle.mid) return; const now=performance.now(), at=r.scrollLeft, by=from===null?0:at-from, last=way.filter(q=>now-q[0]<100), pace=last.length>1?Math.abs(last[last.length-1][1]-last[0][1])/Math.max(16,now-last[0][0]):0, free=r.style.scrollSnapType==='none'; if(!free&&(Math.abs(by)<16||pace>.4)) return; // free: the push before is still on its way
    const W=isle.W, P=[0]; isle.secs.forEach(s=>s.el.querySelectorAll('.isle-stop').forEach(e=>{ const x=s.x+(parseFloat(e.style.left)||0); P.push(e.classList.contains('mid')?x+.5-W/2:e.classList.contains('end')?x+1-W:x); })); P.sort((a,b)=>Math.abs(a-at)-Math.abs(b-at));
    const to=Math.abs(P[0]-at)<W*.08||Math.abs(by)<16?P[0]:P.find(x=>(x-at)*by>0); if(to===undefined&&!free) return; r.style.scrollSnapType='none'; if(to!==undefined) requestAnimationFrame(()=>r.scrollTo({left:to,behavior:isleCalm()?'auto':'smooth'})); clearTimeout(back); back=setTimeout(()=>{ if(!isle.held) r.style.scrollSnapType=''; },700); };
  let x0=null, far=0; r.addEventListener('pointerdown',e=>{ if(e.pointerType==='mouse'&&!e.button){ x0=e.clientX; far=0; } }); // a mouse pulls the road along, too
  addEventListener('pointermove',e=>{ if(x0===null) return; const by=e.clientX-x0; if(!isle.held&&Math.abs(by)<6) return; isle.held=true; r.style.scrollSnapType='none'; far+=Math.abs(by); r.scrollLeft-=isle.mid?by/ISLE_OUT:by; x0=e.clientX; });
  addEventListener('pointerup',()=>{ if(x0===null) return; x0=null; if(!isle.held) return; isle.held=false; if(isle.mid) return isleRode(); const at=isleSpot(isle.at); if(Math.abs(at-r.scrollLeft)<isle.W*.3) r.scrollTo({left:at,behavior:isleCalm()?'auto':'smooth'}); setTimeout(()=>r.style.scrollSnapType='',700); });
  r.addEventListener('keydown',e=>{ // an arrow goes the whole way between the island and the first street, since nothing rests between the two
    const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0, first=isle.secs[0], x=r.scrollLeft; if(!d||!first||isle.mid||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return; if(d>0?x>=isle.W-2:x<3||x-42>=isle.W) return; e.preventDefault(); const to=d>0?isleSpot(first.name):0; isle.keyed=[to,performance.now()+1500]; r.scrollTo({left:to,behavior:isleCalm()?'auto':'smooth'}); });
  r.addEventListener('click',e=>{ if(far>6){ far=0; e.preventDefault(); e.stopPropagation(); return; } const on=!isle.at&&!(!isle.mid&&(b=>{ const x=e.clientX-b.left, y=e.clientY-b.top; return isleOnHouse(x,y)||(isle.named||[]).some(q=>x>q.x+8&&x<q.x+q.w-8&&Math.abs(q.y-y)<9&&(isle.row[q.name]||isleFurther(q.name))); })(isle.el.getBoundingClientRect()))&&isle.dots.map(o=>{ const q=o.el.getBoundingClientRect(), m=Math.max(1,15-q.width/2), l=Math.max(1,15-q.height/2); return [o,e.clientX>q.left-m&&e.clientX<q.right+m&&e.clientY>q.top-l&&e.clientY<q.bottom+l,Math.hypot(e.clientX-q.left-q.width/2,e.clientY-q.top-q.height/2)]; }).filter(q=>q[1]).sort((a,b)=>a[2]-b[2])[0]?.[0]; if(on){ e.preventDefault(); e.stopPropagation(); return isleMarkTap(on.m.id,on.el); } // right on a landmark; a restaurant and a town's name on top of it come first
    if(isle.mid&&!e.target.closest('button')) return isleZoomGo(0,isleSeen().x+isleSeen().w/2+(e.clientX-isle.el.getBoundingClientRect().left-isle.W/2)/ISLE_OUT);
    if(isle.at&&!isle.card&&!e.target.closest('button,.isle-pop')) return isleAnswers(e.clientX,e.clientY);
    { const n=!isle.at&&e.detail&&e.target.closest('.isle-town'); if(n){ const b=isle.el.getBoundingClientRect(), x=e.clientX-b.left, y=e.clientY-b.top, to=(isle.named||[]).filter(q=>x>q.x&&x<q.x+q.w&&(isle.row[q.name]||isleFurther(q.name))).sort((a,b)=>Math.abs(a.y-y)-Math.abs(b.y-y))[0]; const off=!(to&&Math.abs(to.y-y)<12&&x>to.x+10&&x<to.x+to.w-10), h=off&&isleHouseAt(x,y), dark=off&&isleOnHouse(x,y), l=h&&isleLamp(h,isleSee(isleHome(),...h.at)); if(l&&Math.hypot(l[0]-x,l[1]-5-y)<16){ e.preventDefault(); e.stopPropagation(); return isleOpen(h.rid); } if(dark&&isle.row[dark.town]){ e.preventDefault(); e.stopPropagation(); return isleGo(dark.town); } if(to&&to.name!==n.closest('li').dataset.key){ e.preventDefault(); e.stopPropagation(); return isleGo(to.name); } } } // the names lie close: the one under the finger, not the one on top; and a little house beside a name is still that house
    if(e.target.closest('button,.isle-pop')||isle.at) return; const b=isle.el.getBoundingClientRect(), at=[e.clientX-b.left,e.clientY-b.top], mark=isleMarkAt(...at), near=!mark&&isleNear(...at); if(mark) return isleMarkTap(mark.m.id,mark.el); const h=near&&isleHouseAt(...at); if(h) isleOpen(h.rid); else if(near) isleGo(near); },true);
  isle.el.addEventListener('click',isleBeside,true); addEventListener('keydown',e=>{ if(e.key==='Escape') isleShut(); });
}
const isleOnHouse=(x,y)=>isle.houses.map(h=>{ const p=isleSee(isleHome(),...h.at), q=p&&isleLamp(h,p); return q&&Math.abs(q[0]-x)<10&&y>q[1]-17&&y<q[1]+4?[h,Math.hypot(q[0]-x,q[1]-6-y)]:0; }).filter(Boolean).sort((a,b)=>a[1]-b[1])[0]?.[0]; // right on a restaurant, lit or dark: it comes before the landmark or the town beside it
function isleNear(x,y){ const on=isleOnHouse(x,y); if(on) return on.town; let best='',d=44; Object.entries(ISLE_TOWNS).forEach(([n,T])=>{ const p=isleSee(isleHome(),...T.at); if(!p||!isle.row[n]&&!isleFurther(n)) return; const k=Math.hypot(p[0]-x,p[1]-y); if(k<d){ d=k; best=n; } }); return best; }
const isleRoot=document.documentElement, isleStill=()=>isleCalm()||isleRoot.classList.contains('at-once'); // after Safari's own swipe back nothing of ours moves
function isleStart(){ // map.js is here and the deals stand: the road takes the place of the small picture
  if(isle.open||!feedRows||!document.getElementById('screenDiner').classList.contains('active')) return; isle.open=true; if(!isle.cv){ isleSetUp(); } const sketch=isle.el.querySelector('.map-fork'), under=getComputedStyle(isle.el), ground=[under.backgroundColor,under.backgroundImage]; isleRoot.classList.add('isle-on');
  isleSize(); isle.laidRoad=''; isle.t.key=''; isle.t.shown=null; isle.quiet=true; if(!(mapGoal||tonightTown())){ isle.asleep=setTimeout(isleWake,900); isle.map.nextElementSibling.classList.add('asleep'); ['pointermove','pointerdown','wheel','keydown','focusin'].forEach(e=>isle.el.addEventListener(e,()=>isleWake(true),{capture:true,once:true,passive:true})); } isleSync(); isle.began=true; isleWild();
  isle.last=tonightMost(isle.live); const town=mapGoal||tonightTown(), mine=isleLit().filter(q=>q.h.town===town); if(mapGoal) listTo(false); mapGoal=''; isle.close=isle.secs.some(s=>s.name===town)?town:''; isleJump(isle.close);
  if(mine.length){ const a=mine[0].X, b=mine[mine.length-1].X; isle.ride.scrollTo({left:b-a<isle.W-60?(a+b-isle.W)/2:a-isle.W*.32,behavior:'instant'}); } isle.stay=isle.ride.scrollLeft; isle.quiet=false; isleTell(); isleDraw(); setTimeout(isleAhead,500); isleRun();
  if(isle.el.dataset.was){ if(!isleCalm()) [...isle.el.children].forEach(e=>e.animate([{opacity:0},{}],{duration:500,easing:'ease-out'})); setTimeout(()=>{ ['Image','Size','Repeat'].forEach(k=>isle.el.style['background'+k]=''); delete isle.el.dataset.was; },900); } // the same view lies there already
  else if(!isleCalm()&&sketch){ [isle.el.style.backgroundColor,isle.el.style.backgroundImage]=ground; [...isle.el.children].forEach(e=>e!==sketch&&e.animate([{opacity:0},{}],{duration:500,easing:'ease-out'})); setTimeout(()=>{ sketch.remove(); isle.el.style.backgroundColor=isle.el.style.backgroundImage=''; },520); } // the map comes up over the little picture, so nothing turns pale in between
  else sketch?.remove();
  setTimeout(isleView,3500,5); if(!isleHintSeen()) isleHints(); setTimeout(isleNudge,2600);
}
// The next start shows the whole South Fork at once, before this file and the deals are there: the land and the sea as they stand now, without a name or a deal.
function isleView(n){
  if(isle.at||isle.mid||isle.v!==undefined||isle.t.busy||tmAt!==null||isle.sky===''||!isleActive()){ if(n) setTimeout(isleView,3000,n-1); return; }
  try{ const c=document.createElement('canvas'), W=c.width=isle.W, H=c.height=isle.tall, g=c.getContext('2d'); g.drawImage(isle.air,0,-isle.down,W,isle.air.height); isleLays(isleSkyOf(isleColours()),(look,a)=>{ g.globalAlpha=a; g.drawImage(look,-80,0,W+80,isle.H); }); localStorage.setItem('isle_'+(mapLate()?'late':'day'),JSON.stringify([isleScreenKey(),W,H,c.toDataURL('image/jpeg',.72)])); }catch(e){}
}
const isleLit=()=>isle.houses.filter(h=>h.want&&h.x!==undefined).map(h=>({h,X:isle.secs.find(s=>s.name===h.town).x+h.x})).sort((a,b)=>a.X-b.X); // every house with something on, from west to east
// The list follows the hour and the town. While the hour is pulled, four times a second is enough. The moon's little start by itself is only a hint: the list stays at now.
let isleTold=0;
function isleTell(now){
  if(isle.quiet||!isle.open) return; if(isle.t.busy&&!now){ if(!isleTold) isleTold=setTimeout(()=>{ isleTold=0; isleTell(true); },240); return; }
  const T=isle.t, at=!T.nudge&&T.shown>T.from?T.shown:0, town=isle.at||'', key=[at,town,lang,isle.live.map(d=>d.id).join()].join('|'), moved=isle.toldTown!==undefined&&isle.toldTown!==town; isleSaying();
  if(key!==isle.toldKey||!at&&tonight.at||isle.toldRows!==feedCache){ isle.toldKey=key; isle.toldRows=feedCache; isle.toldTown=town; tonightFrom(at,at?isle.live:null,town); if(moved&&!isleCalm()&&(listUp||listBeside())) document.getElementById('feed').animate([{opacity:.2},{opacity:1}],{duration:260,easing:'ease-out'}); }
}
function isleSaying(){ // the words on the buttons
  const put=(e,x)=>{ if(e.textContent!==x) e.textContent=x; }, id=x=>document.getElementById(x);
  put(document.getElementById('isleNowOne'),t('isleBack')); put(document.querySelector('.isle-later'),(ISLE_HOURS[lang]||ISLE_HOURS.en).replace('{n}',TM_REACH_HOURS)); document.getElementById('isleRange').setAttribute('aria-label',isleHint(2));
  put(id('isleNextOne').firstElementChild,t('isleNextOne')); id('isleNextOne').setAttribute('aria-label',t('isleNextOne')); id('isleNextOne').hidden=!isle.at&&nearMay()||!isle.live.length||isleVeiled(); put(id('isleNearOne').firstElementChild,t('nearMe')); id('isleNearOne').setAttribute('aria-label',t('nearMe')); id('isleNearOne').hidden=!!isle.at||!nearMay(); if(isle.at&&!id('isleWord').hidden) isleWord(''); id('isleWholeOne').hidden=!isle.at; { const step=!!isle.at&&!isle.mid; put(id('isleWholeOne').lastElementChild,t(step?'isleStepOut':'isleWhole')); id('isleWholeOne').setAttribute('aria-label',t(step?'isleStepOut':'isleOutOne')); } /* from a street it goes to the view in between, from there to the whole */
}
const isleMidAt=X=>Math.max(isle.W,X-isle.W/2); // a place in the middle of the street; the first ones stay beside it, or half of the whole map would show
function isleRideAt(X){ const to=isleMidAt(X); if(isleCalm()||Math.abs(to-isle.ride.scrollLeft)>isle.W*5) return isleSwap(()=>{ isle.ride.scrollTo({left:to,behavior:'instant'}); isleRode(); }); isle.ride.scrollTo({left:to,behavior:'smooth'}); }
function isleNextDeal(){ // from one lit house to the next, eastward, each with its card; first the ones already in sight, and from the last back to the first
  const L=isleLit(); if(!L.length) return; isle.t.touched=true; if(isle.mid) return isleZoomGo(0,undefined,isleNextDeal); if(!isle.at.trim()){ isle.close=isle.last=L[0].h.town; return isleZoomGo(0,L[0].X,isleNextDeal); } /* from the whole South Fork down to the first */ const was=isle.card?isle.card.h.rid:isle.next&&Math.abs(isle.ride.scrollLeft+isle.W/2-isle.next.X)<isle.W*.5?isle.next.rid:'', i=L.findIndex(q=>q.h.rid===was), left=isle.ride.scrollLeft+34, q=i>=0?L[(i+1)%L.length]:L.find(q=>q.X>left)||L[0], way=()=>Math.abs(isleMidAt(q.X)-isle.ride.scrollLeft);
  isle.next={X:q.X,rid:q.h.rid}; isleShut(); const far=way(); if(far>6) isleRideAt(q.X); clearTimeout(isle.nextOff); const open=n=>{ if(isle.next.rid!==q.h.rid||listUp) return; if(way()>8&&n<40) return void(isle.nextOff=setTimeout(()=>open(n+1),60)); if(!isle.card) isleOpen(q.h.rid); }; isle.nextOff=setTimeout(()=>open(0),far>6?260:0);
}
// What a place has on at the hour on the map; with nothing on, what comes next.
function isleHas(rid){ const at=isle.t.shown, on=isleEvery.filter(d=>String(d.rid)===rid&&d.from<=at&&d.to>at).sort((a,b)=>a.to-b.to); return {on,next:on.length?null:isleEvery.filter(d=>String(d.rid)===rid&&d.from>at).sort((a,b)=>a.from-b.from)[0]}; }
function isleRead(rid,id){ // the same sheet as in the list, with the deal somebody tapped; the others of the place beside it
  const k=isle.card; if(k&&k.pulled&&performance.now()-k.pulled<400) return; const {on,next}=isleHas(rid), all=on.length?on:next?[next]:[], i=Math.max(0,all.findIndex(d=>String(d.id)===id)); if(!all.length) return;
  const deals=all.map(dealToRead); openPreview(deals[i],{deals,idx:i});
}

/* ---- the page around it ---- */
function isleSetUp(){
  if(window.visualViewport) visualViewport.addEventListener('resize',()=>document.documentElement.classList.toggle('isle-zoomed',visualViewport.scale>1.02));
  const id=x=>document.getElementById(x); isle.el=id('isle'); isle.cv=id('isleCv'); isle.air=id('isleAir'); isle.ride=id('isleRide'); isle.map=id('isleMap'); isle.far=id('isleFar'); isle.fcv=isle.far.firstElementChild; isle.beam=id('isleBeam'); isle.sunEl=id('isleSun'); isle.moonEl=id('isleMoon'); isle.over=id('isleOver'); isle.starsEl=id('isleStars');
  isle.land=ISLE_LAND.map(o=>o.map(d=>{ const r=[d[0],d[1]]; for(let i=2;i<d.length;i++) r.push(r[i-2]+d[i]); return r.map(v=>v/100); }));
  isle.roads=Object.entries(ISLE_ROADS).map(([k,r])=>{ const o=[]; let x=0,y=0; for(let i=0;i<r.length;i+=2) o.push([(x+=r[i])/100,(y+=r[i+1])/100]); o.k=k; return o; }).reverse();
  const inside=(x,y)=>isle.land.some(o=>{ let on=false; o.forEach(r=>{ for(let i=0,j=r.length-2;i<r.length;j=i,i+=2) if((r[i+1]>y)!==(r[j+1]>y)&&x<(r[j]-r[i])*(y-r[i+1])/(r[j+1]-r[i+1])+r[i]) on=!on; }); return on; });
  const R=isleRand; isle.homes=[]; // the lights of homes along the roads
  isle.roads.forEach(r=>{ for(let i=1;i<r.length;i++){ const n=Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1])*1.5; for(let j=0;j<n;j++){ const k=R(), q=[isleMix(r[i-1][0],r[i][0],k)+(R()-.5)*3.4,isleMix(r[i-1][1],r[i][1],k)+(R()-.5)*3.4]; if(inside(...q)) isle.homes.push([...q,R()]); } } });
  for(let i=0;i<260;i++){ const q=[-30+R()*60,2+R()*32]; if(inside(...q)) isle.homes.push([...q,R()*.6]); }
  isle.eye=new IntersectionObserver(es=>es.forEach(e=>{ const s=isle.secs.find(s=>s.el===e.target); if(!s) return; s.near=e.target.isNear=e.isIntersecting; s.el.classList.toggle('near',s.near); }),{root:isle.ride,rootMargin:'0px 60% 0px 60%'});
  new ResizeObserver(()=>{ if(isleActive()&&isle.el.offsetWidth&&isle.el.offsetWidth!==isle.W) isleResize(); }).observe(isle.el);
  { const say=isle.el.querySelector('.isle-say'), sub=document.getElementById('isleSub'), line=document.createRange(); const look=new ResizeObserver(()=>{ const o=isle.el.getBoundingClientRect(), end=say.getBoundingClientRect().bottom-o.top, key=lang+isle.W+isle.big; if(!say.offsetHeight) return; const far=Math.max(0,...[sub,document.getElementById('isleTitle')].flatMap(e=>{ line.selectNodeContents(e); return [...line.getClientRects()]; }).filter(q=>q.width&&q.bottom-o.top>isle.hy-(isle.W>700?46:34)).map(q=>q.right-o.left)); if(key===isle.sayKey&&end<=isle.sayEnd&&far===isle.sayFar) return; isle.sayEnd=key===isle.sayKey?Math.max(end,isle.sayEnd):end; isle.sayKey=key; isle.sayFar=far; if(isle.orbs){ isleOrbs(); isleThread(); } }); look.observe(say); look.observe(sub); }
  let letters=0; new ResizeObserver(()=>{ const h=id('isleProbe').offsetHeight; if(!h||h===letters) return; const had=letters; letters=h; if(had&&isleActive()) isleResize(); }).observe(id('isleProbe')); // the size of the letters changes while the page is open
  addEventListener('resize',()=>{ if(isleActive()&&Math.abs(isle.el.offsetHeight-isle.tall)>20) isleResize(); });
  { const look=()=>{ const seen=isle.el.offsetHeight>0&&(listBeside()||scrollY<listTop()+40); if(seen===isle.seen) return; isle.seen=seen; isle.el.classList.toggle('away',!seen); isleRun(); }; addEventListener('scroll',look,{passive:true}); new ResizeObserver(look).observe(isle.el); } // under the open list it rests
  document.addEventListener('visibilitychange',()=>isleRun()); addEventListener('pagehide',()=>{ if(isle.open) try{ sessionStorage.setItem('dt_at',JSON.stringify([isle.at.trim(),Date.now()])); }catch(e){} });
  document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',()=>{ isle.wrote=''; if(isle.began) isleNames(); });
  document.fonts&&document.fonts.ready.then(()=>{ isle.wrote=''; if(isle.began&&isleActive()){ isle.t.shown=null; isleLabels(); isleNames(); isleMarksOnMap(); islePlace(); isleMoment(); isleRun(); } });
  isleTouch(); islePuller(); isleFingers(); isleZoomer(); isleSize();
}
function isleSize(){
  isle.W=isle.el.offsetWidth||innerWidth; isle.tall=isle.el.offsetHeight||innerHeight; const W=isle.W;
  isle.inset=document.querySelector('.isle-top').offsetTop-(W>700?20:11);
  barSize(); isle.full=isle.low=isle.el.nextElementSibling.offsetTop-isle.el.offsetTop+22|0; // down to the red handle's band; below it stand the tab and the bar
   const sheet=isle.el.nextElementSibling; isle.t.x0=sheet.offsetLeft; isle.t.w=sheet.offsetWidth;
  isle.dpr=Math.min(W>900?1.5:2,devicePixelRatio||1); isle.H=Math.max(isle.full+30,isle.tall); isle.hy=Math.round(isleHome().hy); isle.big=document.getElementById('isleProbe').offsetHeight>21;
  // where the street runs, and how big a house is: f its feet, k its size, street how broad the road is
  const rail=isle.low-78, low=isle.full; isle.k=isleClamp(isle.full/620,1,1.25); isle.street=isle.big?66:50; isle.f=Math.round(Math.min(rail-(low<480?104:low<600?132:150)-(isle.big?16:0),isle.full*.7));
  const X=80, d=isle.dpr; isle.cv.width=Math.round((W+X)*d); isle.cv.height=Math.round(isle.H*d); isle.cv.style.cssText=`left:${-X}px;width:${W+X}px;height:${isle.H}px`;  isle.looks=[]; isle.sky=''; isle.laid=''; isle.drawn=null;
  const st=isle.starsEl; st.width=W*d; st.height=isle.hy*d; const g=st.getContext('2d'); g.scale(d,d); isle.starsAt=isle.starsAt||Array.from({length:26},()=>[isleRand(),isleRand(),isleRand()]); isle.starsAt.forEach(s=>{ g.fillStyle='rgba(255,255,255,.62)'; g.beginPath(); g.arc(s[0]*W,s[1]*isle.hy*.8,.8,0,7); g.fill(); });
  { const rail=document.getElementById('isleRail').getBoundingClientRect().top-isle.el.getBoundingClientRect().top; isle.rail=rail; isle.down=Math.round(isleClamp(rail-isle.f-isle.street+6,0,isle.tall*.2)); isle.el.style.setProperty('--down',isle.down+'px'); const a=isle.air; a.width=4; a.height=isle.H+isle.down; a.style.width=W+'px'; a.style.height=a.height+'px'; a.style.top=-isle.down+'px';
    // the words that stand still in front of the street: "16 hours" under the line and, on a phone, "Next deal" over the bar. No bush and no flower passes behind them.
    const top=isle.el.getBoundingClientRect().top+isle.down, says=document.getElementById('isleRail').getBoundingClientRect().bottom-top-24, bar=document.getElementById('tabbar').getBoundingClientRect().top, next=innerWidth>=900&&innerHeight>=560||!bar?isle.H:bar-top-41, foot=Math.min(isle.f+isle.street+30*isle.k,says-2);
    isle.bushes=foot<isle.f+isle.street+18*isle.k||foot>next&&foot-30*isle.k<next+22?0:foot; isle.mead=[Math.round(says+19),Math.round(Math.min(132,next-says-19))]; const st=isle.el.style; st.setProperty('--mead',isle.mead[0]+'px'); st.setProperty('--meadow',Math.max(0,isle.mead[1])+'px');
    isle.el.classList.toggle('low',W<600&&isle.f-100*isle.k-41<isle.inset+101-isle.down); } // so low a phone has no room for road signs between the name and the roofs
  { const st=isle.el.style, k=isle.k; [['--f',isle.f],['--low',Math.floor(isle.f+isle.street+30*k)],['--roof',Math.round(100*k)],['--street',Math.round(isle.street)],['--hy',isle.hy],['--deep',isle.H]].forEach(([n,x])=>st.setProperty(n,x+'px')); } // before the names are written: set afterwards, everything on the map would be worked out twice
  isle.map.style.width=W+'px'; isle.el.style.setProperty('--isle-h',(isle.close?isle.low:isle.full)+'px');
}
function isleResize(){ if(isle.mid){ cancelAnimationFrame(isle.zoom.run); if(isle.zoom.map){ isle.zoom.map.remove(); isle.zoom.map=null; } isle.zoom.busy=false; isle.v=undefined; isle.ride.style.opacity=''; isleWiden(false); isle.el.classList.remove('mid'); isleAloud(false); } isleShut(true); isle.el.querySelectorAll('.isle-beast').forEach(e=>e.remove()); isleSize(); isle.laidRoad=''; isleLabels(); isleRoad(); isleHours(); isle.t.key=''; isle.t.shown=null; isleMoment(); isleRun(); if(isle.began) isle.ahead=setTimeout(isleAhead,900); }
function isleAhead(){ clearTimeout(isle.ahead); isle.ahead=0; const later=ms=>{ isle.ahead=setTimeout(isleAhead,ms); }; // paint the other lights and the towns further on while nothing else happens
  if(!isleActive()||document.hidden||isle.t.busy||isle.held||isle.closing) return later(400); const [i]=isleMixes(), want=[i,i+1,i+2,i-1,i+3,i+4,i+5,i+6].find(j=>j>=0&&j<ISLE_SKY.length&&!isle.looks[j]), V=isleSeen(), x=V.x, all=isle.secs.flatMap(s=>{ if(s.dirty){ s.dirty=false; s.tiles.forEach(p=>p.dirty=true); } return s.tiles.map(p=>[s,p,Math.max(0,s.x+p.x-x-V.w,x-s.x-p.x-p.w)]); }), s=all.filter(q=>q[1].dirty&&q[2]<isle.W*1.5).sort((a,b)=>a[2]-b[2])[0];
  all.forEach(([,p,off])=>{ if(off>isle.W*2.1&&p.cv.width>1){ p.cv.width=p.cv.height=1; p.land=null; p.own=false; p.cv.style.top=''; p.dirty=true; } });
  if(s) isleStretch(s[0],isleSkyOf(isleColours()),s[1]); else if(want!==undefined) isleLook(want); else { const q=isle.at&&!isle.mid&&all.find(([,p,off])=>off===0&&!p.dirty&&!p.own&&p.cv.width>1); if(q) isleStretch(q[0],isleSkyOf(isleColours()),q[1],false,true); else { if(!isle.mid) isleBeach(); return; } } later(60);
}
// The list rises when a town is near and sinks again with the whole fork. It takes its new place at once and only its picture slides.
/* ---- pulling the sun ---- */
const ISLE_EDGE=55; // how far the grip stays from the sides
const ISLE_WINDOW=6*3600000; // so many hours lie between the two ends of a pull. The others wait beyond the edge: held there, the line slides on under the finger
function isleX(ms){ // where an hour is. The one that shows is always in sight, and pushes the line along at either end
  const T=isle.t; if(ms===undefined){ ms=T.cur; T.slide=isleClamp(isleClamp(T.slide||0,ms-T.from-ISLE_WINDOW,ms-T.from),0,Math.max(0,T.to-T.from-ISLE_WINDOW)); } return T.x0+ISLE_EDGE+(ms-T.from-T.slide)/ISLE_WINDOW*(T.w-2*ISLE_EDGE);
}
function isleHours(){ // the line under the handle, from now to its end sixteen hours on, longer than the screen; painted once, then only moved
  const T=isle.t, H=3600000, wide=(T.w-2*ISLE_EDGE)/ISLE_WINDOW*H, long=(T.to-T.from)/H*wide, each=wide<(isle.big?64:42)?wide<(isle.big?40:22)?3:2:1; let out='', half='';
  for(let ms=Math.ceil((T.from+H*.4)/H)*H;ms<=T.to;ms+=H){ const h=new LIDate(ms).getHours(), am=h<12?'AM':'PM'; if(h%each) continue; out+=`<span style="left:${(ISLE_EDGE+(ms-T.from)/H*wide).toFixed(1)}px">${half!==am&&each<3?esc(isleClock(ms)):h%12||12}</span>`; half=am; }
  document.getElementById('isleHours').innerHTML=out; const line=document.getElementById('isleLine'); line.style.left=ISLE_EDGE-37+'px'; line.style.width=(long+37+45).toFixed(1)+'px'; isle.range.max=Math.round((T.to-T.from)/60000);
}
const isleClock=ms=>tnShort(tmClock(ms)); // 9 PM
function islePuller(){
  const T=isle.t, rail=document.getElementById('isleRail'), orb=isle.orb=document.getElementById('isleOrb'); isle.string=document.getElementById('isleString'); isle.range=document.getElementById('isleRange'); isle.grip=document.getElementById('isleGrip'); isle.slideEl=document.getElementById('isleSlide'); isle.goneEl=document.getElementById('isleGone');
  const at=x=>T.from+T.slide+isleClamp((x-T.x0-ISLE_EDGE)/(T.w-2*ISLE_EDGE))*ISLE_WINDOW;
  const pull=x=>{ const l=T.x0+ISLE_EDGE+2, e=T.x0+T.w-ISLE_EDGE-2; T.push=x>e?Math.min(1,(x-e)/44):x<l?-Math.min(1,(l-x)/44):0; if(!T.push||!T.pushed) islePull(at(x)); }; // beyond an end: how hard it pushes
  [rail,orb].forEach(el=>{ // the red grip and the sun or the moon over it: the same hour, held at two ends
  // A finger pulls the hour once it goes sideways, or with a tap. One that goes up or down scrolls the page, and the hour stays.
    let wait=null; const take=(id,x)=>{ wait=null; { const t=performance.now(); let i=0; isle.secs.forEach(s=>s.tiles.forEach(p=>{ if(p.own&&!p.next) p.next=t+90+70*(i++%4); })); } T.down=true; T.was=T.goal; T.touched=true; sdSeen(); T.off=el===orb||Math.abs(x-isleX())<34||(g=>x>=g.left-14&&x<=g.right+14)(isle.grip.getBoundingClientRect())?x-isleX():0; try{ el.setPointerCapture(id); }catch(e){} if(Math.abs(x-T.off-isleX())>12) T.trip=performance.now(); T.far=ISLE_WINDOW; pull(x-T.off); };
    el.addEventListener('pointerdown',e=>{ e.stopPropagation(); if(e.button||!T.open||e.pointerType==='touch'&&e.clientX<20) return; /* from the very edge it's the way back */ if(e.pointerType==='touch') wait=[e.clientX,e.clientY]; else take(e.pointerId,e.clientX); });
    el.addEventListener('pointermove',e=>{ if(wait){ const dx=Math.abs(e.clientX-wait[0]); if(dx>5&&dx>Math.abs(e.clientY-wait[1])) take(e.pointerId,wait[0]); } if(T.down){ e.stopPropagation(); if(e.clientX<T.x0+ISLE_EDGE||e.clientX>T.x0+T.w-ISLE_EDGE) T.off=0; /* the finger is at an end: from here on the grip is right under it */ pull(e.clientX-T.off); } });
    el.addEventListener('pointerup',e=>{ if(wait&&Math.hypot(e.clientX-wait[0],e.clientY-wait[1])<10){ const b=document.getElementById('isleNextOne'), q=b.getBoundingClientRect(); if(el===rail&&!b.hidden&&q.width&&e.clientX>q.left-8&&e.clientY>q.top-16) isleNextDeal(); /* just beside the button: the button is what was meant */ else take(e.pointerId,wait[0]); } wait=null; });
    el.addEventListener('pointercancel',()=>{ wait=null; });
    const end=()=>{ if(!T.down) return; T.down=false; T.push=0; islePull(T.goal); try{ const m=Math.round((T.goal-T.from)/1800000); trackEvent('tm_slide',{meta:{a:m,b:m}}); }catch(e){} }; el.addEventListener('pointerup',end); el.addEventListener('pointercancel',()=>{ if(T.down){ T.push=0; islePull(T.was); } T.down=false; }); // taken over by the browser: the clock is where it was
    el.addEventListener('click',e=>e.stopPropagation());
  });
  isle.range.addEventListener('input',()=>{ T.touched=true; islePull(T.from+isle.range.value*60000); });
}
function islePull(ms){ if(isle.told0!==undefined) isleTaleOff(); const T=isle.t; isleHintPull(); T.goal=isleClamp(ms,T.from,T.to); if(!T.down&&Math.abs(T.goal-T.cur)>36e5){ T.trip=T.trip||performance.now(); T.far=Math.max(ISLE_WINDOW,Math.abs(T.goal-T.cur)); } tmAt=T.goal<=T.from+60000?null:T.goal; if(tmAt===null) T.goal=T.from; T.busy=true; isleRun(); }
// The evening follows the finger softly. A tap far away sends the sun there at a walking pace: the whole evening takes about two seconds.
function islePullStep(n){
  const T=isle.t, dt=Math.min(50,n-(T.last||n)); T.last=n; if(T.nudge){ const k=isleClamp((n-T.nudge)/2600); if(k<1&&!T.touched){ T.cur=T.from+15e5*Math.sin(Math.PI*tmEase(0,1,k)); return true; } T.nudge=0; if(!T.down){ T.busy=false; T.cur=T.goal; isleMoment(); isleRest(); } }
  if(!T.busy){ if(T.cur!==T.goal){ T.cur=T.goal; isleMoment(); } return false; }
  { const to=T.push||0, was=T.pushed||0; T.pushed=T.down||was?was+(to-was)*(1-Math.exp(-dt/130)):0; if(Math.abs(T.pushed)<.01&&!to) T.pushed=0; // the line slides on: softly off, up to six hours a second, softly to its end
    if(T.down&&T.pushed&&to){ T.goal=isleClamp(T.cur+T.pushed*Math.abs(T.pushed)**.5*6*3600*52,T.from,T.to); if(T.goal<=T.from+60000) T.goal=T.from; tmAt=T.goal===T.from?null:T.goal; } else if(!T.down) T.pushed=0; }
  let by=(T.goal-T.cur)*(isleCalm()?1:1-Math.exp(-dt/45)); const all=T.far||ISLE_WINDOW; if(T.trip&&!isleCalm()){ const most=all*dt/1900*Math.min(1,(n-T.trip)/300); if(Math.abs(by)>most) by=Math.sign(by)*most; if(Math.abs(T.goal-T.cur)<all*.015) T.trip=0; }
  T.pace=.7*(T.pace||0)+.3*Math.abs(by)/Math.max(1,dt)/3600; T.cur+=by; if(Math.abs(T.goal-T.cur)<20000){ T.cur=T.goal; T.trip=0; } if(!T.down&&T.cur===T.goal){ T.busy=false; T.pace=0; } isleMoment(); if(!T.busy){ isle.sky=''; isleRest(); } return true;
}
// Once the finger rests: the words for VoiceOver and the keyboard.
function isleRest(){ const T=isle.t; if(isle.lawnNear){ isle.lawnNear=false; isle.ride.style.setProperty('--lawn',isle.lawn); isle.secs.forEach(s=>s.el&&s.el.style.removeProperty('--lawn')); } /* the hour stands: the ground gets its colour along the whole street */ isleTell(); clearTimeout(isle.ahead); isle.ahead=setTimeout(isleAhead,300); isle.range.value=Math.round((T.cur-T.from)/60000); isle.range.setAttribute('aria-valuetext',tmClock(T.shown)+', '+isleSays(T.said)); }
// Once, the sun moves twenty minutes on and back, so one sees that it can be pulled.
function isleNudge(){ const T=isle.t; if(T.touched||T.busy||!T.open||isleCalm()||tmAt!==null||isle.card||scrollY>40||!document.getElementById('screenDiner').classList.contains('active')) return; T.nudge=performance.now(); T.busy=true; isleRun(); }
// The grip and the sun's own handle go where the hour is; a thin thread ties them together while one pulls.
function isleRoofs(){ // how high on the screen the houses' buttons begin on a street, measured once per size
  const key=[isle.W,isle.full,isle.big].join(); if(isle.roofKey!==key){ const d=document.querySelector('.isle-sec .isle-door'); if(!d) return 1e4; isle.roofKey=key; isle.roofY=Math.round(d.getBoundingClientRect().top-isle.el.getBoundingClientRect().top); } return isle.roofY;
}
function isleThread(){
  const T=isle.t, x=isleX(), y=isle.orbAt[1]+(isle.skyY||0), roof=isle.at&&!isle.mid&&isle.v===undefined?isleRoofs():1e4, key=[x.toFixed(1),y.toFixed(1),T.slide||0,roof].join('/'); if(!T.open) return;
  if(key!==T.key){ T.key=key; { const cut=Math.max(0,Math.min(64,y+32-roof)); isle.orb.style.clipPath=cut?`inset(0 0 ${cut.toFixed(1)}px 0)`:''; } /* its reach ends where the houses begin */ isle.grip.style.transform=`translateX(${(x-T.x0).toFixed(1)}px)`; isle.orb.style.transform=`translate(${isle.orbAt[0].toFixed(1)}px,${y.toFixed(1)}px)`; isle.string.style.transform=`translate3d(${x.toFixed(1)}px,${(y+17).toFixed(1)}px,0)`; { const on=(T.slide||0)/ISLE_WINDOW*(T.w-2*ISLE_EDGE), l=Math.max(0,ISLE_EDGE-37-on); isle.slideEl.style.transform=`translate3d(${-on.toFixed(1)}px,0,0)`; isle.goneEl.style.transform=`translate3d(${l.toFixed(1)}px,0,0) scaleX(${Math.max(0,x-T.x0-l).toFixed(1)})`; } }
  { const o=T.busy&&!T.nudge?.42:0; if(T.tied!==o) isle.string.style.opacity=T.tied=o; }
  if(T.touchedShown!==!!(!T.nudge&&(T.busy||T.cur!==T.from))){ T.touchedShown=!!(!T.nudge&&(T.busy||T.cur!==T.from)); document.getElementById('isleRail').classList.toggle('on',T.touchedShown); }
}

/* ---- the pictures ----
   Painted once, then only moved. The sky and the sea (isleAir) are repainted when the hour moves; the fork itself
   (isleLook) once for each light of ISLE_SKY, and an hour in between is two of them laid over each other. */
function isleRun(){ if(isle.on||!isle.secs.length||!isleActive()) return; isle.on=true; requestAnimationFrame(isleTick); }
function isleStale(town){ const s=isle.secs.find(s=>s.name===town); if(s) s.dirty=true; isle.drawn=null; }
function isleTick(n){
  isle.on=false; if(document.hidden||!isle.seen||!isleActive()||!document.getElementById('screenDiner').classList.contains('active')) return;
  isle.sx=isle.ride.scrollLeft; const step=isle.step=Math.min(50,n-(isle.last0||n)); isle.last0=n; let again=islePullStep(n);
  isle.houses.forEach(h=>{ if(h.want===h.lit) return; again=true; if(n<(h.go||0)) return; h.lit=h.want>h.lit?Math.min(1,h.lit+step/650):Math.max(0,h.lit-step/500); isleStale(h.town); });
  isleDraw(); isle.sx=undefined; if(again) isleRun(); else isle.last0=0;
}
function isleColours(a=isle.t.sun.high(isle.t.cur),snow=isleSnowAt(isle.t.cur)){
  const S=ISLE_SKY; let i=0; while(i<S.length-2&&a<S[i+1][0]) i++; const k=isleClamp((S[i][0]-a)/(S[i][0]-S[i+1][0])), c=[1,2,3,4,5].map(j=>isleBlend(isleHex(S[i][j]),isleHex(S[i+1][j]),k)), n=isleClamp((2-a)/11);
  const w0=isleBlend(c[2],[72,104,150],.5+.12*n), w1=isleBlend([96,138,156],[17,34,64],n), day=isleClamp((a+1)/7), C={a,n,i,k,day,snow,sky:c,land:c[3],shore:c[4],w0,w1,wall:isleBlend([214,210,200],[24,34,46],isleClamp(n*1.15)),roof:isleBlend([120,124,126],[15,23,33],isleClamp(n*1.15))}; if(!day){ C.land=isleSnowed(C.land,C,ISLE_LIES.map); C.shore=isleSnowed(C.shore,C,ISLE_LIES.sand); C.roof=isleSnowed(C.roof,C,ISLE_LIES.roof); return C; }
  const D=C.D=isleDaySet(); C.sky=c.map((q,j)=>j<3?isleBlend(isleBlend(q,D.sky[j],day),[[146,164,182],[168,182,194],[190,199,206]][j],.62*snow*day):q); C.land=isleSunlit(C.land,C,'map'); C.shore=isleSunlit(C.shore,C,'sand'); ['w0','w1','wall','roof'].forEach(q=>C[q]=isleSunlit(C[q],C,q)); if(snow){ C.w0=isleBlend(C.w0,[144,165,182],.5*snow*day); C.w1=isleBlend(C.w1,[112,141,164],.5*snow*day); } return C;
}
function isleMixes(){ const C=isleColours(); return [C.i,C.k]; }
function isleLook(i,white=0){ const at=i+white*20, C=isleColours(ISLE_SKY[i][0],white), key=C.D?C.D.key:'', old=isle.looks[at]; if(old&&old.key===key) return old; const s=isle.looks[at]=old||document.createElement('canvas'), d=isle.dpr; s.key=key; s.width=isle.cv.width; s.height=isle.cv.height; const g=s.getContext('2d'); g.setTransform(d,0,0,d,80*d,0); isleLand(g,isleHome(),C,isle.H); return s; }
const n0=()=>performance.now();
function isleDraw(){
  if(isle.asleep&&(isle.at||isle.mid||isleGone()>1)) isleWake(true);
  isleParty(); const T=isle.t, C=isleSkyOf(isleColours()), light=C.n<.12, now=T.cur+'/'+isle.W+isle.full+(isle.at?1:0); { const white=isleLight(isleRoadOf(C))>.2, bare=C.snow<.3; if(white!==!!isle.white){ isle.white=white; isle.el.classList.toggle('snowed',white); } if(bare===!!isle.wintry){ isle.wintry=!bare; isle.el.classList.toggle('wintry',!bare); } } if(light!==isle.wasLight){ isle.wasLight=light; isle.el.classList.toggle('light',light); isleRoot.classList.toggle('isle-dark',!light); }
  { const l=isleLight(C.land), dusk=l<(isle.dusk?.215:.2), half=l>.055&&l<.28; if(dusk!==!!isle.dusk||half!==!!isle.half){ isle.dusk=dusk; isle.half=half; const e=document.getElementById('isleTowns').classList; e.toggle('dusk',dusk); e.toggle('half',half); } } // the names turn with the land; between day and night, where neither dark nor light letters stand out by themselves, their edge is stronger
  if(isle.sky!==now){ isle.sky=now; isleAir(C); isle.farStale=true; const tone=[C.a,...C.sky,C.land,isle.dress].join(); if(isle.lit0!==tone){ isle.lit0=tone; isle.secs.forEach(s=>s.dirty=true); isle.drawn=null; isle.tintLate=true; } }
  if(isle.tintLate&&(!T.busy||n0()>(isle.tintAt||0))){ isle.tintLate=false; isle.tintAt=n0()+300; isleMarksTint(C,T.busy||!!(isle.lent&&isle.lent.size)); }
  if(!isle.mid&&isleGone()<isle.W&&isle.drawn!==now){ isle.drawn=now; isleMapNow(C); }
  // while the hour is pulled, only what is on the screen is repainted, and the street and the sky take turns: nobody sees a frame between them
  const x=isleGone(), pull=T.busy, turn=!pull||(isle.turn=!isle.turn); if(turn&&isle.farStale&&(x>0||isle.mid)&&!(pull&&n0()<isle.farAt)){ isleFar(C); isle.farAt=n0()+ISLE_PACE; } if(isle.mid&&turn&&!(pull&&n0()<isle.beached)){ isleBeach(); isle.beached=n0()+260; } if(turn) isleNext(C,pull); isleThread();
}
// What is on the screen is painted at once, what comes next in the frames after it. Pulled, the scenery follows as fast as the phone can paint it.
const ISLE_PACE=90; // the hour is pulled: the sky, the moon and the grip move in every picture, the light on the street follows eleven times a second, so that the hand never waits for it
function isleNext(C,pull){ const {x,w:W}=isleSeen(), t0=performance.now(), rest=t0<(isle.wait||0); let next=null, far=isle.W*1.1, did=false, left=false; if(!isle.mid&&x<W*.3&&!isle.at&&!isle.close) return;
  isle.secs.forEach(s=>{ if(s.dirty){ s.dirty=false; s.tiles.forEach(p=>p.dirty=true); } s.tiles.forEach(p=>{ if(!p.dirty&&(pull||p.tone===isle.lit0||!p.cv.style.top)) return; const a=s.x+p.x-x, off=Math.max(0,a-W,-a-p.w); if(off>0){ if(off<far){ far=off; next=[s,p]; } return; } if(rest&&p.cv.style.top){ left=true; return; } isleStretch(s,C,p,pull); did=true; }); });
  if(did) isle.wait=performance.now()+Math.max(pull?ISLE_PACE:0,(performance.now()-t0)*2); else if(next&&!pull&&!left) isleStretch(next[0],C,next[1]); if(left) isleRun(); else if(next&&!isle.ahead) isle.ahead=setTimeout(isleAhead,200);
}
// The island of the hour before and the one after, and under snow the same two in white, laid over each other.
function isleLays(C,put){ const q=C.snow, k=C.k<.005?0:C.k>.995?1:C.k, lay=(i,a,white)=>{ if(a>0) put(isleLook(i,white),a); }; if(q<1){ if(k<1) lay(C.i,1,0); lay(C.i+1,k,0); } if(q){ if(k<1) lay(C.i,q*(1-k)/(1-q*k),1); lay(C.i+1,q*k,1); } }
function isleMapNow(C){ const g=isle.cv.getContext('2d'), c=isleHome(), d=isle.dpr; g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; g.clearRect(0,0,isle.cv.width,isle.cv.height); isleLays(C,(look,a)=>{ g.globalAlpha=a; g.drawImage(look,0,0); }); g.globalAlpha=1; g.setTransform(d,0,0,d,80*d,0); isleLamps(g,c,C);
    const p=isleSee(c,...ISLE_END,.95); if(p) isle.beam.style.transform=`translate(${p[0]}px,${p[1]}px)`; if(p&&isle.dress==='newyear'){ let b=isle.map.querySelector('.isle-ball'); if(!b){ b=document.createElement('i'); b.className='isle-ball isle-dress newyear'; b.innerHTML=isleBall(); isle.map.insertBefore(b,document.getElementById('isleTowns')); } b.style.transform=`translate(${p[0]}px,${(isleSee(c,...ISLE_END)[1]-30).toFixed(1)}px)`; } isle.beam.style.opacity=isleClamp((C.n-.15)*1.2);
}
function isleLamps(g,c,C){ // the places on the map: a lamp where a deal is on
  const T=C.n, dots={}; isle.houses.map(o=>[o,isleSee(c,...o.at)]).filter(q=>q[1]).sort((a,b)=>b[1][3]-a[1][3]||b[0].m-a[0].m).forEach(([o,p])=>{ const w=isleMix(8,14+3*T,o.lit), [x,y]=isleLamp(o,p); const h=isleHouse(g,x,y,w,o.kind,o.lit,C,true); if(o.lit>.02) (dots[o.town]=dots[o.town]||[]).push([x,y-h,w,y,o.lit]); });
  Object.values(dots).forEach(L=>{ // one red dot for a town's lit houses, which stand too close here for one each; where a name lies it goes beside them
    const top=Math.min(...L.map(q=>q[1])), up=L.filter(q=>q[1]<top+3), x=up.reduce((a,q)=>a+q[0],0)/up.length, y=L.reduce((a,q)=>a+q[3],0)/L.length-6, l=Math.min(...L.map(q=>q[0]-q[2]/2)), e=Math.max(...L.map(q=>q[0]+q[2]/2)), free=([a,b])=>!(isle.named||[]).some(q=>a+5>q.x&&a-5<q.x+q.w&&Math.abs(b-q.y)<14)&&!(isle.dots||[]).some(({box:q})=>q&&a+5>q[0]&&a-5<q[0]+q[2]&&b+5>q[1]&&b-5<q[1]+q[3]), at=[[x,top-3.4],[e+6.5,y],[l-6.5,y]].find(free)||[x,top-3.4];
    g.globalAlpha=Math.max(...L.map(q=>q[4])); [[C.n>.5?'rgba(255,255,255,.55)':'#fff',3.6],['#e8402f',2.7]].forEach(([c,R])=>{ g.fillStyle=c; g.beginPath(); g.arc(at[0],at[1],R,0,7); g.fill(); }); g.globalAlpha=1; });
  const q=isleSee(c,...ISLE_END); if(q) ISLE_DRAW.light(g,q[0],q[1],26,C,false);
}
// They rise from the horizon, wherever that lies now, to the same place on the screen: over the street as over the whole island
// close under the words and never in them (sayEnd: how far down these have reached so far, with this language and these letters).
function isleOrbs(){
  const {a,dawn,mr,dim,up}=isle.orbs, W=isle.W, T=isle.t, top=isle.inset||0, gx=isleX(), y=isle.skyY||0, hy=isle.hy+y, wide=W>700, side=isle.tall<480&&W>=600, town=isleClamp(y/(isle.down||1)), free=W<900?(isle.sayEnd||0)+mr+5+6*town:0, high=Math.min(hy-mr-3,Math.max(free,side?74+24*town:top+(wide?isleMix(150,70,tmEase(330,390,gx)*(1-tmEase(W-165,W-115,gx))):(W<350?128:114)+6*town)));
  const mx=isleMix(gx,Math.max(gx,Math.min(W-mr-8,(isle.sayFar||0)+mr+8)),isleClamp((free-hy+mr+3)/8)*(1-town)); // over the whole island, with no sky left between the words and the horizon, it stands beside them; on a street a house would be there
  const sun=a>-.8?hy-Math.pow(isleClamp((a+.8)/(T.sun.top+.8)),.42)*Math.max(20,hy-high):hy-(a+.8)*22, moon=hy+mr+6-up*(hy+mr+6-high), put=(e,at,on)=>{ e.style.opacity=on?dim:0; if(on) e.style.transform=`translate3d(${(mx-mr).toFixed(1)}px,${(at-y-mr).toFixed(1)}px,0)`; };
  put(isle.sunEl,sun,a>-3); put(isle.moonEl,moon,up>0&&!dawn); isle.orbAt=[mx,Math.min(a>-1.2||dawn?sun:moon,hy)-y];
}
function isleAir(C){ // sky and sea; soft all over, so it needs no more than one point a dot
  const g=isle.air.getContext('2d'), W=isle.W, hy=isle.hy, H=isle.H, T=isle.t; g.setTransform(1,0,0,1,0,isle.down); let q=g.createLinearGradient(0,Math.min(0,hy-160),0,hy); q.addColorStop(0,isleRgb(C.sky[0])); q.addColorStop(.55,isleRgb(C.sky[1])); q.addColorStop(1,isleRgb(C.sky[2])); g.fillStyle=q; g.fillRect(0,-isle.down,4,isle.down+hy+1); isle.sky0=isleRgb(C.sky[0]); if(!T.busy||T.nudge||isle.skyY) isle.el.style.backgroundColor=isle.sky0; isle.starsEl.style.opacity=isleClamp((C.n-.3)*1.4)*(C.stars===undefined?1:C.stars);
  // the sun, and the moon that comes up as it goes down: both stand over the red grip below, so there is always one to pull
  const set=T.sun.set, k=isleClamp((T.cur-set-300000)/144e5), a=C.a, dawn=a>-3&&(T.cur<set-432e5||T.cur>set+216e5), mr=W>700?19:13; // the moon goes before the sun comes
  if(a>-3){ const s=isleSunlit(isleBlend([222,66,48],[244,132,66],isleClamp(a/22)),C,'sun'); isle.sunEl.style.background=isleRgb(s); isle.sunEl.style.boxShadow=C.day?`0 0 ${mr*1.6}px ${mr*.5}px ${isleRgb(s,.5*C.day)}`:'none'; }
  isle.orbs={a,dawn,mr,dim:C.dim||1,up:T.cur<set-432e5?1:1-Math.pow(1-Math.min(1,k/.24),2)}; isleOrbs();
  
  g.fillStyle=isleRgb(isleBlend(C.w0,C.w1,.5)); g.fillRect(0,hy,4,H-hy);
}
function islePoly(g,c,r,lift){ // one outline, cut off behind the viewer
  const near=c.D*.07, n=r.length; let px=0,py=0,pd=0,first=true; const at=i=>{ const dx=r[i]-c.x, dy=r[i+1]-c.y; return [(dx*c.cy-dy*c.sy)*c.fat,dx*c.sy+dy*c.cy]; }, put=(a,b,d)=>{ const k=c.f/d, X=c.ax+a*k, Y=c.ay-b*c.sp*k+lift; first?g.moveTo(X,Y):g.lineTo(X,Y); first=false; };
  [px,py]=at(n-2); pd=c.D+py*c.cp;
  for(let i=0;i<n;i+=2){ const [a,b]=at(i), d=c.D+b*c.cp; if((d>near)!==(pd>near)){ const k=(near-pd)/(d-pd); put(px+(a-px)*k,py+(b-py)*k,near); } if(d>near) put(a,b,d); px=a; py=b; pd=d; }
  if(!first) g.closePath();
}
function isleLand(g,c,C,H){ // the fork itself: coast, land and roads, the way the still camera sees them
  const W=isle.W, hy=Math.round(c.hy), far=isleClamp((c.s-20)/60); let q;
  g.save(); g.beginPath(); g.rect(-80,hy,W+80,H-hy); g.clip();
  const path=lift=>{ g.beginPath(); isle.land.forEach(o=>o.forEach(r=>islePoly(g,c,r,lift))); };
  g.lineJoin='round';
  const lift=isleClamp(c.s*.05,1.6,4.5); path(lift); g.fillStyle=isleRgb(isleBlend(C.shore,C.w1,isleMix(.72,.45,far))); g.fill('evenodd');
  path(0); g.fillStyle=isleRgb(isleBlend(C.land,[8,14,20],.12*C.n)); g.fill('evenodd'); g.strokeStyle=isleRgb(C.shore,isleMix(.42,.85,far)); g.lineWidth=isleClamp(c.s*.028,1,2.4); g.stroke();
  // the Peconic River, up to Riverhead
  g.lineCap='round'; g.globalAlpha=far; g.beginPath(); let pen=false; ISLE_RIVER.forEach(q=>{ const v=isleSee(c,...q); if(!v){ pen=false; return; } pen?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]); pen=true; }); const rw=isleClamp(c.s*.11,1.4,16); g.strokeStyle=isleRgb(C.shore,isleMix(.3,.8,far)); g.lineWidth=rw+isleClamp(c.s*.03,.8,3); g.stroke(); g.strokeStyle=isleRgb(isleBlend(C.w0,C.w1,.6)); g.lineWidth=rw; g.stroke(); g.globalAlpha=1;
  // roads, and the lights of homes
  const line=(r,col,w)=>{ g.beginPath(); let on=false; r.forEach(p=>{ const v=isleSee(c,...p); if(!v){ on=false; return; } on?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]); on=true; }); g.strokeStyle=col; g.lineWidth=w; g.stroke(); };
  g.lineCap='round'; line(ISLE_CANAL,isleRgb(isleBlend(C.w0,C.w1,.6)),isleClamp(c.s*.05,1.1,5));
  // no road is drawn: the roads give the towns, the places and the lights of homes their spots
  if(C.n>.25){ isle.homes.forEach(h=>{ const v=isleSee(c,h[0],h[1]); if(!v||v[0]<-80||v[0]>W||v[1]>H||v[1]<hy) return; const r=isleClamp(v[2]*.05,1.1,2.6); g.fillStyle=`rgba(255,214,150,${Math.min(.8,(C.n-.2)*(.16+.4*h[2])*isleMix(.9,1,far))})`; g.fillRect(v[0],v[1]-r,r,r); });
    // from far away a town at night is a soft shine on the land; the bright lamp stays the sign for a deal
    if(far<1) Object.values(ISLE_TOWNS).forEach(t=>{ const v=isleSee(c,...t.at); if(!v||v[1]<hy) return; const r=isleClamp(c.s*3.2,16,34), q=g.createRadialGradient(0,0,0,0,0,r), k=(C.n-.25)*.42*(1-far); q.addColorStop(0,isleRgb([255,200,128],k)); q.addColorStop(.45,isleRgb([255,186,110],k*.4)); q.addColorStop(1,isleRgb([255,180,100],0));
      g.save(); g.translate(v[0],v[1]); g.scale(1,.5); g.fillStyle=q; g.fillRect(-r,-r,2*r,2*r); g.restore(); }); }
  g.restore();
}
function isleHouse(g,x,y,w,kind,lit,C,big,o){ // returns its height
  const h=w*(kind%2?.62:.72), l=x-w/2, r=x+w/2, top=y-h, n=C.n; const wall=lit&&big?isleBlend(isleBlend(C.wall,[92,66,48],.45*lit*n),[255,251,242],.9*lit*C.day):C.wall;
  g.fillStyle=isleRgb(wall); g.fillRect(l,top,w,h+1); g.fillStyle=isleRgb(C.roof); g.beginPath(); let roof;
  if(kind===0){ roof=w*.36; g.moveTo(l-w*.06,top); g.lineTo(x,top-roof); g.lineTo(r+w*.06,top); } else if(kind===1){ roof=w*.26; g.moveTo(l-w*.05,top); g.lineTo(l+w*.16,top-roof); g.lineTo(r-w*.16,top-roof); g.lineTo(r+w*.05,top); } else if(kind===2){ roof=w*.34; g.moveTo(l-w*.05,top); g.lineTo(l+w*.3,top-roof); g.lineTo(l+w*.62,top); g.lineTo(l+w*.74,top-roof*.6); g.lineTo(r+w*.05,top); } else { roof=w*.3; g.moveTo(l-w*.05,top); g.lineTo(l+w*.08,top-roof*.55); g.lineTo(x+w*.06,top-roof); g.lineTo(r+w*.05,top); }
  g.fill(); if(w>16){ g.fillRect(r-w*.26,top-roof*.95,w*.09,roof*.7); } isleRim(g,C,[[[l-w*.06,top],[x,top-roof],[r+w*.06,top]],[[l-w*.05,top],[l+w*.16,top-roof],[r-w*.16,top-roof],[r+w*.05,top]],[[l-w*.05,top],[l+w*.3,top-roof],[l+w*.62,top],[l+w*.74,top-roof*.6],[r+w*.05,top]],[[l-w*.05,top],[l+w*.08,top-roof*.55],[x+w*.06,top-roof],[r+w*.05,top]]][Math.min(kind,3)],w*.07);
  const shut=isleBlend(C.wall,n>.5?[70,84,104]:[70,84,96],isleMix(.72,.4,n)), glass=isleRgb(isleBlend(shut,[255,isleMix(204,196+kind*6,n),isleMix(74,112,n)],lit)); // by day a yellower light and darker panes next door, or nobody sees which one is lit
  g.fillStyle=glass;
  if(w<13) g.fillRect(l+w*.18,top+h*.3,w*.64,h*.42);
  else { const k=big?3:2, u=w*.8/k; for(let i=0;i<k;i++) g.fillRect(l+w*.1+i*u+u*.12,top+h*.2,u*.76,h*.38); if(big){ g.fillRect(l+w*.12,top+h*.68,w*.2,h*.2); g.fillStyle=lit>0?`rgba(255,226,170,${.5+.5*lit})`:isleRgb(C.roof); g.fillRect(x-w*.08,top+h*.64,w*.18,h*.36); g.fillStyle=lit>0?'#C8372D':isleRgb(C.roof); g.beginPath(); g.moveTo(l+w*.06,top+h*.62); g.lineTo(r-w*.06,top+h*.62); g.lineTo(r-w*.02,top+h*.7); g.lineTo(l+w*.02,top+h*.7); g.fill(); } }
  if(o) o.box=[l,top-roof,w,h+roof]; return h+roof;
}
const ISLE_DRAW={
  tree(g,x,y,w,C,t,o){ g.fillStyle=isleRgb(isleBlend(C.land,[8,16,18],.25+.4*C.n+o.kind*.06)); g.beginPath(); if(o.kind){ g.ellipse(x,y-w*.55,w*.5,w*.56,0,0,7); g.ellipse(x+w*.34,y-w*.34,w*.32,w*.36,0,0,7); } else { g.moveTo(x-w*.32,y); g.lineTo(x,y-w*1.35); g.lineTo(x+w*.32,y); } g.fill(); },
  boat(g,x,y,w,C,t,o,calm){ g.save(); g.translate(x,y+(calm?0:Math.sin(t/900+o.i)*w*.03)); g.rotate(calm?0:Math.sin(t/1100+o.i)*.035); g.scale(o.dir*w/48,w/48); g.fillStyle=isleRgb(isleBlend([255,255,255],[158,174,204],C.n)); g.beginPath(); g.moveTo(1,-46); g.quadraticCurveTo(21,-22,23,-6); g.lineTo(1,-6); g.fill(); g.fillStyle=isleRgb(isleBlend([200,55,45],[158,52,50],C.n)); g.beginPath(); g.moveTo(-2,-40); g.lineTo(-17,-6); g.lineTo(-2,-6); g.fill(); g.fillStyle=isleRgb(isleBlend([34,42,50],[7,12,20],C.n)); g.beginPath(); g.moveTo(-23,-4); g.lineTo(27,-4); g.quadraticCurveTo(20,7,12,7); g.lineTo(-13,7); g.quadraticCurveTo(-21,5,-23,-4); g.fill(); isleRim(g,C,[[-21,-4],[25,-4]],4); if(C.n>.3){ g.fillStyle='#ffd58a'; g.beginPath(); g.arc(-1,-49,2.4,0,7); g.fill(); } g.restore(); },
  ferry(g,x,y,w,C){ g.fillStyle=isleRgb(isleBlend([246,246,244],[70,84,106],C.n)); g.fillRect(x-w*.5,y-w*.2,w,w*.2); g.fillRect(x-w*.16,y-w*.46,w*.32,w*.27); g.fillStyle=isleRgb(isleBlend([200,55,45],[140,48,46],C.n)); g.fillRect(x-w*.5,y-w*.07,w,w*.07); g.fillStyle=C.n>.3?'#ffd58a':'#3a4754'; for(let i=0;i<4;i++) g.fillRect(x-w*.4+i*w*.22,y-w*.16,w*.1,w*.06); g.fillRect(x-w*.12,y-w*.4,w*.24,w*.1); },
  duck(g,x,y,w,C){ g.save(); g.translate(x,y); g.scale(w/40,w/40); g.fillStyle=isleRgb(isleBlend([255,255,252],[150,164,186],C.n)); g.beginPath(); g.moveTo(-20,-16); g.quadraticCurveTo(-17,2,2,1); g.quadraticCurveTo(19,1,17,-13); g.quadraticCurveTo(15,-22,8,-22); g.quadraticCurveTo(-4,-9,-20,-16); g.fill(); g.beginPath(); g.arc(10,-28,8,0,7); g.fill(); g.fillStyle='#e0862f'; g.beginPath(); g.moveTo(16,-31); g.lineTo(26,-27); g.lineTo(16,-25); g.fill(); g.fillStyle=C.n>.3?'#ffcf7a':'#5a3b2a'; g.fillRect(-3,-9,6,10); g.fillStyle='#20262c'; g.beginPath(); g.arc(12,-30,1.4,0,7); g.fill(); g.restore(); },
  mill(g,x,y,w,C,t,o,calm){ g.save(); g.translate(x,y); g.scale(w/40,w/40); g.fillStyle=isleRgb(isleBlend([150,132,112],[30,40,52],C.n)); g.beginPath(); g.moveTo(-11,0); g.lineTo(-7,-36); g.lineTo(7,-36); g.lineTo(11,0); g.fill(); g.fillStyle=isleRgb(C.roof); g.beginPath(); g.moveTo(-9,-35); g.quadraticCurveTo(0,-49,9,-35); g.fill(); g.fillStyle=C.n>.3?'#ffcf7a':'#4a4038'; g.fillRect(-2.5,-22,5,6); g.translate(0,-38); g.rotate(calm?.4:t/5200); g.strokeStyle=isleRgb(isleBlend([92,80,68],[112,126,148],C.n)); g.lineWidth=1.8; g.beginPath(); for(let i=0;i<4;i++){ g.rotate(Math.PI/2); g.moveTo(0,0); g.lineTo(0,-27); g.moveTo(5,-9); g.lineTo(5,-26); g.lineTo(0,-26); g.moveTo(0,-17); g.lineTo(5,-17); g.moveTo(0,-9); g.lineTo(5,-9); } g.stroke(); g.restore(); },
  church(g,x,y,w,C){ g.save(); g.translate(x,y); g.scale(w/36,w/36); g.fillStyle=isleRgb(isleBlend([248,246,240],[58,72,94],C.n)); g.fillRect(-4,-22,24,22); g.fillRect(-14,-34,12,34); g.fillStyle=isleRgb(C.roof); g.beginPath(); g.moveTo(-6,-22); g.lineTo(8,-32); g.lineTo(22,-22); g.fill(); g.beginPath(); g.moveTo(-15,-34); g.lineTo(-8,-62); g.lineTo(-1,-34); g.fill(); g.fillStyle=C.n>.3?'rgba(255,207,122,.8)':'#5d6b78'; [2,9,16].forEach(i=>g.fillRect(i-1.5,-16,3,9)); g.beginPath(); g.arc(-8,-27,2.6,0,7); g.fill(); g.restore(); },
  chair(g,x,y,w,C){ g.save(); g.translate(x,y); g.scale(w/24,w/24); g.strokeStyle=isleRgb(isleBlend([250,248,240],[140,154,176],C.n)); g.lineWidth=2; g.beginPath(); g.moveTo(-9,0); g.lineTo(-5,-26); g.moveTo(9,0); g.lineTo(5,-26); g.moveTo(-8,-10); g.lineTo(8,-10); g.moveTo(-7,-19); g.lineTo(7,-19); g.moveTo(-7,-26); g.lineTo(7,-26); g.moveTo(-6,-26); g.lineTo(-6,-36); g.lineTo(6,-36); g.lineTo(6,-26); g.stroke(); g.fillStyle='#C8372D'; g.fillRect(-6,-36,12,6); g.restore(); },
  light(g,x,y,w,C,small){ w=small===true?12:Math.max(w,17); g.save(); g.translate(x,y); g.scale(w/40,w/40); g.fillStyle=isleRgb(isleBlend([248,245,238],[176,186,204],C.n)); g.beginPath(); g.moveTo(-9,0); g.lineTo(-6,-52); g.lineTo(6,-52); g.lineTo(9,0); g.fill(); g.fillStyle=isleRgb(isleBlend([150,48,38],[128,42,42],C.n)); g.beginPath(); g.moveTo(-7.9,-19); g.lineTo(-7,-35); g.lineTo(7,-35); g.lineTo(7.9,-19); g.fill(); g.fillStyle=isleRgb(C.roof); g.fillRect(-8.5,-55,17,3.4); g.beginPath(); g.moveTo(-6.5,-64); g.lineTo(0,-71); g.lineTo(6.5,-64); g.fill(); g.fillStyle=C.n>.15?'#ffeebc':'#48586a'; g.fillRect(-4.6,-64,9.2,9); g.restore(); }
};
/* ---- one place, on the map ----
   A tap on a house lets a small card grow out of its roof: what is on there, until when, and the way to the full page.
   The map stays where it is. A tap beside the card or a pull down puts it away. Only one card at a time. */
function isleHouseAt(x,y){ // the lit house a finger means on the still map
  const c=isleHome(); let best=null, d=1e9; isle.houses.forEach(h=>{ if(!h.want) return; const q=isleLamp(h,isleSee(c,...h.at)), k=Math.hypot(q[0]-x,q[1]-5-y); if(k<11&&k<d){ d=k; best=h; } }); if(best) return best; // right on it: that one, whichever town's middle is nearest
  const town=isleNear(x,y); if(town) isle.houses.forEach(h=>{ if(h.town!==town||!h.want) return; const p=isleSee(c,...h.at), q=isleLamp(h,p), k=Math.hypot(q[0]-x,(q[1]-5-y)*.6); if(k<d){ d=k; best=h; } }); return best;
}
function isleOpen(rid){ const h=isle.houses.find(q=>q.rid===rid); if(!h) return; if(isle.mid) return isleZoomGo(0,isle.secs.find(s=>s.name===h.town).x+h.x,()=>isleOpen(rid)); const again=isle.card&&isle.card.h.rid===rid; isleShut(); if(!again) isleGrow(h); }
// the picture beside a deal: its own photo, else the restaurant's, as on the cards of the list
const islePic=d=>`<i ${picSmall('',d,true)}></i>`;
const isleDay=ms=>{ const d=new LIDate(ms), n=new LIDate(isle.t.from), h=d.getHours(), same=d.getDate()===n.getDate(); return t(same?h<17?'isleToday':'isleTonight':h<5?'isleTonight':'isleTomorrow'); };
function isleSpan(a,b){ // "8 to 9:30 PM", "until 7 PM", "from 9 PM"; a: the moment it begins, or 0 if it's on already
  b=tnShort(b); if(!a) return b?t('isleTill').replace('{b}',b):t('isleOn'); let x=isleClock(a); if(!b) return t('isleFrom').replace('{a}',x); if(x.slice(-3)===b.slice(-3)) x=x.slice(0,-3); return t('isleFromTo').replace('{a}',x).replace('{b}',b);
}
// closed on that day: the card says so, in place of "Nothing on"
function isleClosed(rid){ const at=new LIDate(isle.t.shown), x=feedRows&&[...feedRows.rd,...feedRows.sp].find(x=>String(x.restaurant_id)===rid), h=x&&x.restaurants&&x.restaurants.hours_json; return !hOff(h,at)?'':hYmd(at)===hYmd(new LIDate())?t('hClosedDay'):t('odOn').replace('{d}',odName(hYmd(at),true)); }
function isleCardFill(k){ // what stands on it; the hour may have moved on
  const h=k.h, {on:all,next}=isleHas(h.rid), show=all[0]||next||isleEvery.find(d=>String(d.rid)===h.rid), rid=esc(h.rid);
  const now=isle.t.shown<=isle.t.from, on=all.slice(0,isle.full<600?1:2), more=all.length-on.length, until=d=>now?d.endLabel?t('tmUntil').replace('{t}',d.endLabel):'':isleDay(on.length?isle.t.shown:d.from)+', '+isleSpan(d.from>isle.t.from?d.from:0,d.endLabel); // at another hour it says so first
  const line=(d,small)=>`<button type="button" class="isle-deal" data-deal="${esc(d.id)}"><span>${esc(dealHeadline(d).replace(/\s*:$/,''))}${dealFrom(d)&&!dealHeadline(d).includes('$')?` · ${esc(dealFrom(d))}`:''}</span>${small?`<small>${esc(small)}</small>`:''}</button>`;
  patchHTML(k.el,`<div class="isle-grown-in${on.length||next?' opens':''}"${on.length||next?` onclick="isleRead('${rid}',event.target.closest('[data-deal]')?.dataset.deal)"`:''}>${show?islePic(show):''}<div><b>${esc(isleShort(h))}</b>${on.length?on.map((d,i)=>line(d,until(d)+(more&&i===on.length-1?' · '+t('tmMore').replace('{n}',more):''))).join(''):`<small>${esc(isle.t.more&&!now?t('tmLockH'):isleClosed(h.rid)||isleCount(0))}</small>${next?line(next,now?t('isleNext').replace('{t}',tmClock(next.from)):until(next)):''}`}</div></div><button type="button" class="isle-full" onclick="openDetail('${rid}',false,this.closest('.isle-grown'))">${esc(t('isleFull'))}<i aria-hidden="true">›</i></button><button type="button" class="isle-x" aria-label="${esc(t('isleShutIt'))}" onclick="isleShut()"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>`);
}
function isleGrow(h){
  if(isleEvery.some(d=>String(d.rid)===h.rid)) trackEvent('preview_open',{restaurant_id:h.rid});
  isleHush(); isle.t.touched=true; const s=isle.at?isle.secs.find(q=>q.name===h.town):null, el=document.createElement('div'), k=isle.card={h,s,el}; el.className='isle-grown'; el.setAttribute('role','group'); el.setAttribute('aria-label',h.label); isleCardFill(k); (s?s.el:isle.map).append(el); isle.el.classList.add('reading'); layerOn(isleShut); detailAsk(h.rid); if(s&&h.door) h.door.classList.add('told');
  const W=isle.W, w=el.offsetWidth, H=el.offsetHeight; let x,y,left0;
  if(s){ x=h.x; y=isle.f-(h.high||70)-7; left0=isle.ride.scrollLeft-s.x; } else { const p=isleSee(isleHome(),...h.at); q=isleLamp(h,p); x=q[0]; y=q[1]-17; left0=0; }
  const top=66+(isle.inset||0)-(s?isle.down:0); let down=false, over=false, y0=y-H-9; if(y0<top){ if(s){ y0=Math.max(Math.max(0,isle.inset||0)+8-isle.down,y0); isle.el.classList.add('tight'); } else {
    // The whole island: under the house where it fits above the hour's handle and the bar at the bottom, else above it in the place of the clock, else wherever all of it is in sight.
    const box=isle.map.getBoundingClientRect(), grip=document.getElementById('isleGrip').getBoundingClientRect(), end=Math.min(isle.map.clientHeight,grip.height?grip.top-box.top:1e4)-8, high=8+(isle.inset||0);
    if(y+32+H<=end){ down=true; y0=y+32; } else if(y0>=high) isle.el.classList.add('tight'); else { over=true; y0=Math.min(top,end-H); if(y0<top){ y0=Math.max(high,y0); isle.el.classList.add('tight'); } } } }
  const b=isle.brings, riding=b&&performance.now()-b[0]<1500&&Math.abs(b[1]-isle.ride.scrollLeft)>4, far=s&&(riding||x<left0+30||x>left0+W-30), /* or the road is still on its way to the house before */ L0=far?isleClamp(x-W/2,W-s.x,isle.ride.scrollWidth-W-s.x):left0, /* a house at the edge comes to the middle first, and the card stands where it will be */ left=isleClamp(x-w/2,L0+10,L0+W-10-w), tip=isleClamp(x-left,20,w-20); el.style.left=left.toFixed(1)+'px'; el.style.top=y0.toFixed(1)+'px'; el.style.setProperty('--tip',tip.toFixed(1)+'px'); el.classList.toggle('down',down); el.classList.toggle('over',over); if(s){ const q=document.getElementById('isleSub').getBoundingClientRect(), t=isle.el.getBoundingClientRect().top+isle.down+y0, a=isle.el.getBoundingClientRect().left+left-L0; isle.el.classList.toggle('over-count',q.bottom>t-2&&q.right>a&&q.left<a+w); } el.style.transformOrigin=`${tip}px ${down?'-9px':'calc(100% + 9px)'}`;
  if(far){ k.comes=performance.now(); const to=isleMidAt(isle.ride.scrollLeft+x-left0); isle.brings=[k.comes,to]; isle.ride.scrollTo({left:to,behavior:isleCalm()?'auto':'smooth'}); }
  if(isleCalm()) el.animate([{opacity:0},{opacity:1}],{duration:200});
  else { const o={duration:720,easing:'cubic-bezier(.45,.05,.2,1)'}; el.animate([{transform:'scale(.08)'},{transform:'none'}],o); el.animate([{opacity:0},{opacity:1}],{duration:160}); [...el.children].forEach(c=>c.animate([{opacity:0},{opacity:0,offset:.4},{opacity:1}],{duration:720,easing:'ease-out'})); }
  let y1=null, dy=0; el.addEventListener('pointerdown',e=>{ y1=e.clientY; dy=0; }); el.addEventListener('pointermove',e=>{ if(y1===null) return; dy=Math.max(0,e.clientY-y1); if(dy>4) el.style.translate=`0 ${dy}px`; });
  const up=()=>{ if(y1===null) return; y1=null; if(dy>10) k.pulled=performance.now(); if(dy>34) isleShut(); else if(el.style.translate){ el.style.translate=''; if(dy>4&&!isleCalm()) el.animate([{translate:`0 ${dy}px`},{translate:'0 0'}],{duration:220,easing:'ease-out'}); } }; el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
}
function isleShut(now){
  const l=layers.indexOf(isleShut), k=isle.card; if(l>=0) layers.splice(l,1); if(!k) return; isle.card=null; if(k.h.door) k.h.door.classList.remove('told'); isle.el.classList.remove('reading','tight','over-count'); const e=k.el; e.style.pointerEvents='none'; if(now||isleCalm()||!e.isConnected||isleRoot.classList.contains('at-once')) return e.remove();
  const go=e.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.35)'}],{duration:260,easing:'cubic-bezier(.5,0,.8,.5)',fill:'forwards'}); go.onfinish=()=>e.remove(); setTimeout(()=>e.remove(),500);
}
function isleBeside(e){ if(e.target.closest('#isleNextOne')) return; if(!e.target.closest('.isle-tell,#isleNearOne')&&!document.getElementById('isleWord').hidden) isleWord(''); // a tap anywhere on the map while a card is open
  if(!isle.card||e.target.closest('.isle-grown')) return; const door=e.target.closest('.isle-door'); if(door&&(!e.detail||door!==isle.card.h.door)) return; /* another house: its card comes at once. By VoiceOver or a key also the same one */ if(!door&&e.target.closest('button,.isle-pop')) return isleShut(); const b=isle.el.getBoundingClientRect(), at=[e.clientX-b.left,e.clientY-b.top], h=!isle.at&&isleHouseAt(...at); if(h&&h!==isle.card.h) return; isleShut(); e.stopPropagation(); e.preventDefault();
}

/* ---- the sea and the sky, now and then ----
   One at a time and seldom: an animal that really lives here comes up, takes its time and is gone again, and on a clear
   night a star falls. Only while nobody is busy with the map, and never for somebody who asked their phone for less motion.
   ISLE_SEA: which months an animal is seen here, and where: the open ocean, or the bays as well. */
/* ---- the street dresses up ----
   One line for each holiday: id, and from when to when by Long Island's clock, as month, day, hour in one number. The hour one looks at decides, so
   whoever pulls the moon ahead sees tomorrow's street dressed already. What a dress is made of carries its id: everything with the class isle-dress and
   that id shows only then, and ISLE_BUNTING has its colours. Nothing in a dress is red or lamplight yellow: those two mean that a deal is on. */
const ISLE_DRESSES=[{id:'newyear',from:123106,to:10204}];
const ISLE_BUNTING={newyear:[[226,233,246],[112,142,212],[246,248,253],[150,136,214]]};
const ISLE_WISHES={newyear:{en:'Happy New Year',es:'Feliz Año Nuevo',fr:'Bonne année',zh:'新年快乐',de:'Frohes neues Jahr'}};
function isleDressAt(ms){ const b=Math.floor(ms/3e5); if(isle.dressed&&isle.dressed[0]===b) return isle.dressed[1]; const w=new LIDate(ms), n=((w.getMonth()+1)*100+w.getDate())*100+w.getHours(), d=ISLE_DRESSES.find(d=>d.from>d.to?n>=d.from||n<d.to:n>=d.from&&n<d.to), id=d?d.id:''; isle.dressed=[b,id]; return id; }
// a hat somebody put on: 0 0 is the middle of its opening; the edge goes round the head, a little shade under it. chin: the elastic, drawn where the head is
const ISLE_HATS={newyear:`<path fill="var(--h1)" d="M-6.4.3C-4.7-4.6-2-10.8-.7-14.8Q0-16 .7-14.8C2-10.8 4.7-4.6 6.4.3Q3.5 3 0 3Q-3.5 3-6.4.3Z"/><path fill="var(--h2)" d="M-5.3-2.8Q-1.2-1.9 4.3-5.6L3.3-8.2Q-.7-5.4-4.2-5.7ZM-3.1-8.5Q-.5-8.3 2.3-10.7L1.4-13Q-.2-11.5-2-11.5Z"/><path fill="#16223c" fill-opacity=".15" d="M-6.4.3C-4.7-4.6-2-10.8-.7-14.8Q-.4-15.4 0-15.5C-1.4-9-2.8-3.4-2.9 2.6Q-4.9 2-6.4.3Z"/><path fill="none" stroke="var(--h2)" stroke-width="2.1" stroke-linecap="round" d="M-6.2.4Q-3.5 3 0 3Q3.5 3 6.2.4"/><path fill="var(--h2)" d="M0-19.2Q1.2-19.6 1.7-18.3Q3-18.2 2.9-16.9Q3.7-15.9 2.6-15Q2.5-13.7 1.2-13.9Q0-13.1-1.2-13.9Q-2.5-13.7-2.6-15Q-3.7-15.9-2.9-16.9Q-3-18.2-1.7-18.3Q-1.2-19.6 0-19.2Z"/>`};
const isleHat=(id,x,y,z=1,r=0,chin='')=>`<g class="isle-dress ${id}">${chin?`<path fill="none" stroke="var(--h1)" stroke-width=".7" stroke-linecap="round" d="${chin}"/>`:''}<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})"><path fill="#16223c" fill-opacity=".2" d="M-6.2 1Q-4.2 4.7 0 4.7Q4.2 4.7 6.2 1Z"/>${ISLE_HATS[id]}</g></g>`;
function isleParty(){ // each picture: which dress, how far the ball at Montauk is down, and whether midnight has just gone by
  const T=isle.t, id=isleDressAt(T.cur), was=isle.partied, says=T.nudge?T.from:T.cur<=T.from?T.cur:Math.round(T.cur/3e5)*3e5; isle.partied=says; /* the hour as the handle says it; while it nudges by itself, the hour it is */ if(id!==isle.dress){ isle.dress=id; isle.el.dataset.dress=id; isle.sky=''; if(!id){ isle.el.querySelector('.isle-plane')?.remove(); isle.garland=''; isle.el.classList.remove('flagged'); } }
  if(id) isleGarland(); if(id!=='newyear') return; const w=new LIDate(T.cur), year=w.getFullYear()+(w.getMonth()===11?1:0), twelve=+new LIDate(year,0,1), k=isleClamp((says-twelve+36e5)/36e5), fall=Math.round(k*250)/250;
  const left=Math.ceil((twelve-says)/6e4), words=left<=0?String(year):left<=60?String(left):'';
  if(T.cur===T.from&&left>0&&left<=2&&!isle.strikes) isle.strikes=setTimeout(()=>{ isle.strikes=0; isleSync(); isleRun(); },Math.max(0,twelve-Date.now())+50); // the page's own minute may begin up to a minute late: twelve strikes on time
  isle.el.querySelectorAll('.isle-ball').forEach(e=>{ const y=e.querySelector('text'); if(y&&y.textContent!==words) y.textContent=words; if(e.fall===fall) return; e.fall=fall; e.style.setProperty('--fall',fall); e.classList.toggle('falls',fall>0&&fall<1); });
  if(says<twelve||says>twelve+9e6) isleShowOff(); // pulled on into the morning, or back: it is over
  if(says>=twelve&&says<twelve+9e6&&(was===undefined?says<twelve+18e5:was<twelve)&&performance.now()>(isle.midnightAt||0)){ isle.midnightAt=performance.now()+9000; isleMidnight(year); }
}
function isleGarland(){ // over the whole island, a string of flags under the page's own head
  const W=isle.W<900?isle.W:isle.W-170, t=document.getElementById('isleTitle'), key=[isle.dress,W,isle.full,isle.big,lang].join(); if(isle.at||isle.mid||isle.garland===key||!t.offsetWidth) return; isle.garland=key; isle.el.querySelector('.isle-garland')?.remove(); isle.el.classList.remove('flagged'); const top=t.getBoundingClientRect().top-isle.el.getBoundingClientRect().top, y0=(isle.inset||0)+4; if(top-y0<32||isle.tall<480) return;
  const say=((ISLE_WISHES[isle.dress]||{})[lang]||(ISLE_WISHES[isle.dress]||{}).en||'').toLocaleUpperCase(lang), L=[...say], pitch=Math.min(30,(W-10)/(L.length+(L.length<8?6:0))), n=Math.max(L.length,Math.floor(W/pitch)), at0=Math.floor((n-L.length)/2), w=pitch*.44, h=Math.min(26,pitch*1.12), F=ISLE_BUNTING[isle.dress], dip=Math.min(9,(top-y0-h)*.4), y=x=>2+dip*4*(x/W)*(1-x/W); let a='', b='';
  for(let i=0;i<n;i++){ const x=(i+.5)*W/n, Y=y(x), c=L[i-at0], q=c&&c.trim(), f=q?(i%2?[70,96,176]:[246,248,253]):F[i%F.length]; a+=q?`<path fill="${isleRgb(f)}" d="M${(x-w).toFixed(1)} ${Y.toFixed(1)}h${(2*w).toFixed(1)}v${(h*.8).toFixed(1)}l${(-w).toFixed(1)} ${(h*.24).toFixed(1)}l${(-w).toFixed(1)} ${(-h*.24).toFixed(1)}Z"/><text x="${x.toFixed(1)}" y="${(Y+h*.62).toFixed(1)}" fill="${i%2?'#fff':'#2B3E86'}" font-size="${(pitch*.6).toFixed(1)}">${esc(c)}</text>`:c?'':`<path fill="${isleRgb(f)}" d="M${(x-w*.8).toFixed(1)} ${Y.toFixed(1)}h${(1.6*w).toFixed(1)}l${(-.8*w).toFixed(1)} ${(h*.7).toFixed(1)}Z"/>`; if(i) b+=`<circle cx="${(i*W/n).toFixed(1)}" cy="${(y(i*W/n)+.6).toFixed(1)}" r="1.4"/>`; } const d=`M0 2Q${W/2} ${2+dip*2} ${W} 2`;
  const e=document.createElement('u'); e.className='isle-garland isle-dress '+isle.dress; e.style.top=Math.round(y0+Math.max(0,top-y0-dip-h)*.2)+'px'; e.innerHTML=`<svg width="${W}" height="${(dip+h+4).toFixed()}" aria-hidden="true"><path fill="none" stroke="var(--h2)" stroke-width="1" d="${d}"/><g class="flags">${a}</g><g class="bulbs">${b}</g></svg>`; isle.el.querySelector('.isle-heaven').append(e); isle.el.classList.add('flagged');
  const g=document.createRange(); g.selectNodeContents(t); const q=g.getBoundingClientRect(), o=isle.el.querySelector('.isle-say').getBoundingClientRect(), left=q.right-o.left+10, room=isle.W-(q.right-isle.el.getBoundingClientRect().left)-18, need=[...self.t('isleBack')].reduce((a,c)=>a+(c>'\u2e80'?13.5:7.3),24); // "Back to now" goes beside the name
  isle.el.style.setProperty('--nowx',left.toFixed()+'px'); isle.el.style.setProperty('--nowy',(q.top+q.height/2-o.top).toFixed()+'px'); isle.el.style.setProperty('--nowf',Math.min(13.5,13.5*room/need).toFixed(1)+'px');
}
const isleBall=()=>`<svg viewBox="-24 -62 48 64" aria-hidden="true"><path stroke="var(--h2)" stroke-width="1.6" d="M0 0V-44"/><g class="ball"><circle class="glow" cy="-41" r="13"/><circle cy="-41" r="8" fill="#7A5BE0"/>${[['#36D6CB','M-6.9-45H-2.6V-41.6H-7.9Z M2.6-41.2H7.9L7-37.4H2.6Z'],['#F2F5FF','M-2.2-48.6H2.2V-45.4H-2.2Z M-2.2-41.2H2.2V-37.4H-2.2Z M-7.2-37.4H-2.6V-34Z'],['#FF8BD0','M2.6-45H6.9L7.9-41.6H2.6Z M-2.2-37H2.2V-33.2H-2.2Z']].map(([c,d])=>`<path fill="${c}" d="${d}"/>`).join('')}<circle cx="-2.6" cy="-44" r="1.5" fill="#fff"/><path class="star" fill="#fff" d="M5-52L6.3-48.3L10-47L6.3-45.7L5-42L3.7-45.7L0-47L3.7-48.3Z"/></g><text y="-52" text-anchor="middle"></text></svg>`;
const isleBallThere=s=>{ const k=isle.k, D=isle.f-isle.hy, z=Math.min(150*k,D*.6)/100; return `<i class="isle-ball isle-dress newyear" data-key="ball" aria-hidden="true" style="left:${(s.tw+288*k).toFixed(1)}px;top:${(isle.hy+D*.56+3*k-98*z).toFixed(1)}px;--z:${(z*1.15).toFixed(2)}">${isleBall()}</i>`; };
const ISLE_SPARKS=['#FFD45E','#FF8BD0','#5FE6DA','#9DB8FF','#CFA8FF','#FFFFFF'], ISLE_CALM=['#DCE8FF','#A9C0FF','#CDBBFF','#96E6E2','#F4F7FF'], ISLE_DUSK=['#FFFFFF','#6B4FD0','#3557BC','#B8408F','#0B8A84']; // the last: over a street while the sky is still light, so that one sees them; the whole island is dark enough by then
function isleBurst(host,x,y,r,wait=0,loud){ // one firework: rays of small lights that open, hang and go out. loud: midnight's own, with trails and a flash
  const P=loud?ISLE_SPARKS:isleColours().n<.6&&isle.at.trim()?ISLE_DUSK:ISLE_CALM, e=document.createElement('u'), i0=Math.random()*P.length|0, c=P[i0], d=P[(i0+1+(Math.random()*(P.length-1)|0))%P.length], N=loud?26:14, R=Math.random, f=v=>v.toFixed(1); let a='', b=['','']; for(let i=0;i<N;i++){ const t=(i+(R()-.5)*.7)/N*2*Math.PI, m=(loud?30+R()*18:46), X=Math.cos(t), Y=Math.sin(t), drop=m*m*.0042; // the rays are never of one length, and they sink at their ends
    if(loud){ b[i%3?0:1]+=`M${f(X*m*.3)} ${f(Y*m*.3)}Q${f(X*m*.72)} ${f(Y*m*.72)} ${f(X*m)} ${f(Y*m+drop)}`; a+=`<circle cx="${f(X*m)}" cy="${f(Y*m+drop)}" r="${f(1+R()*.9)}" fill="#fff"/>`; if(i%2) a+=`<circle cx="${f(X*m*(.5+R()*.4))}" cy="${f(Y*m*(.5+R()*.4)+drop*.5)}" r="${f(.7+R()*.7)}" fill="${d}"/>`; }
    else a+=`<circle cx="${f(X*46)}" cy="${f(Y*46)}" r="3.3" fill="${c}"/><circle cx="${f(X*37)}" cy="${f(Y*37)}" r="2.3" fill="${c}" opacity=".75"/><circle cx="${f(X*26)}" cy="${f(Y*26)}" r="2.7" fill="${d}"/>`; }
  e.className='isle-burst'; e.style.cssText=`left:${(x-r).toFixed(1)}px;top:${(y-r).toFixed(1)}px;width:${(2*r).toFixed(1)}px;height:${(2*r).toFixed(1)}px`; e.innerHTML=`<svg viewBox="-50 -50 100 100">${loud?`<circle class="flash" style="animation-delay:${wait}ms" r="6" fill="#fff"/><g fill="none" stroke-linecap="round"><path d="${b[0]}" stroke="${c}" stroke-width="1.15"/><path d="${b[1]}" stroke="${d}" stroke-width="1.15"/><path d="${b[0]}" stroke="#fff" stroke-width=".4" opacity=".7"/></g>`:''}${a}</svg>`; host.append(e);
  e.animate([{opacity:0,transform:'scale(.05)'},{opacity:1,transform:'scale(.5)',offset:.14},{opacity:1,transform:'scale(.93)',offset:.45},...(loud?[{opacity:1,transform:'scale(1)',offset:.7}]:[]),{opacity:0,transform:`translateY(${r*.16}px) scale(1.04)`}],{duration:loud?2100:1500,delay:wait,easing:'cubic-bezier(.1,.7,.4,1)',fill:'both'}).onfinish=()=>e.remove();
}
function isleShoots(n,every=0){ // over a street in the sky above the horizon, over the whole island above its towns
  const whole=!isle.at.trim(), W=isle.W, big=W>700?1.5:1, fly=isle.el.querySelector('.isle-plane'); let lo=W*.3, hi=W*.94; if(fly&&!whole){ const q=fly.getBoundingClientRect(), x0=isle.el.getBoundingClientRect().left, a=q.left-x0-50, b=q.right-x0+50; if(a-lo>hi-b) hi=Math.min(hi,a); else lo=Math.max(lo,b); if(hi<lo) return; } /* beside the plane, never over its words */ for(let i=0;i<n;i++){ const wait=i*every+Math.random()*every*.6;
    if(whole){ const T=Object.values(ISLE_TOWNS), p=isleSee(isleHome(),...T[Math.random()*T.length|0].at); if(p) isleBurst(isleSeaHost(false),isleClamp(p[0]+(Math.random()-.5)*90,20,W-20),Math.max(isle.hy+8,p[1]-14-Math.random()*26),(20+Math.random()*18)*big,wait); }
    else { const y=isle.skyY||0, a=(isle.sayEnd||120)+26, b=isle.hy+y-16, r=Math.min((34+Math.random()*28)*big,Math.max(14,(b-a)*.52)); if(b-a>24) isleBurst(isle.el.querySelector('.isle-heaven'),isleMix(lo,hi,Math.random()),isleMix(a+r*.6,b-r*.5,Math.random())-y,r,wait); } }
}
function isleShowOff(){ const e=isle.show; if(!e) return; isle.show=null; clearTimeout(isle.showEnds); isle.el.classList.remove('midnight'); if(isleCalm()) return e.remove(); e.animate([{opacity:getComputedStyle(e).opacity},{opacity:0}],{duration:500,fill:'both'}).onfinish=()=>e.remove(); }
function isleMidnight(year){ // twelve o'clock, by itself or because somebody pulled the moon there: for eight seconds the whole picture is sky
  isleShowOff(); const W=isle.W, H=Math.max(200,document.getElementById('isleRail').getBoundingClientRect().top-isle.el.getBoundingClientRect().top), top=isle.inset||0, e=isle.show=document.createElement('div'), calm=isleCalm(), z=Math.min(W*.335,H*.34,210), Y=top+(H-top)*.46, say=ISLE_WISHES.newyear[lang]||ISLE_WISHES.newyear.en;
  e.className='isle-show'; e.setAttribute('role','status'); e.style.setProperty('--sky',H.toFixed()+'px'); e.innerHTML=`<p style="top:${Y.toFixed()}px"><b style="font-size:${z.toFixed(1)}px">${year}</b><span style="font-size:${Math.max(17,Math.min(z*.22,W*.075)).toFixed(1)}px">${esc(say)}</span></p>`; isle.el.append(e); isle.el.classList.add('midnight');
  if(!calm){ e.animate([{opacity:0},{opacity:1}],{duration:350,fill:'both'}); e.firstChild.animate([{transform:'translateY(-50%) scale(.6)'},{transform:'translateY(-50%) scale(1.06)',offset:.6},{transform:'translateY(-50%)'}],{duration:620,easing:'ease-out'});
    const big=Math.min(W*.3,H*.24,190), shot=(wait,x,y,r)=>isleBurst(e,x*W,top+20+y*(H-top-40),big*r,wait,true); [[0,.26,.2,.9],[150,.76,.27,1],[420,.5,.08,.8],[700,.14,.72,.95],[900,.86,.76,.9],[1150,.5,.92,.85],[1450,.26,.1,1],[1700,.76,.1,.95],[1950,.08,.44,.8],[2200,.94,.5,.85],[2450,.32,.84,1],[2700,.7,.88,1],[2950,.5,.2,.9],[3200,.16,.22,.95],[3450,.86,.18,1],[3700,.2,.66,.9],[3950,.82,.64,.95],[4200,.5,.08,1],[4450,.3,.9,.9],[4700,.72,.92,.9],[4950,.1,.34,.85],[5150,.92,.36,.85],[5450,.5,.1,1.1],[5520,.14,.18,1.1],[5590,.88,.2,1.1],[5660,.16,.7,1.1],[5730,.86,.72,1.1],[5800,.5,.9,1.15],[5950,.3,.4,1.2],[6000,.72,.44,1.2]].forEach(q=>shot(...q)); }
  isle.showEnds=setTimeout(isleShowOff,8000);
}
function islePlane(){ // out here a small plane pulls words along the beach
  const say=(ISLE_WISHES[isle.dress]||{})[lang]||(ISLE_WISHES[isle.dress]||{}).en, y=isle.skyY||0, a=(isle.sayEnd||120)+8, b=isle.hy+y-10; if(!say||b-a<30||isle.el.querySelector('.isle-plane')) return false; const e=document.createElement('u'), big=isle.W>700?1.35:1;
  e.className='isle-plane'; e.innerHTML=`<b>${esc(say)}</b><svg viewBox="-30 -15 60 26" aria-hidden="true"><path stroke="var(--h2)" stroke-width=".8" d="M-30 0H-18"/><path fill="var(--h1)" d="M-19-2L-23-10H-18L-12-3.4L8-5Q16-5 19-1Q16 4 8 4.4L-10 2.4Z"/><path fill="var(--h2)" d="M-8 1H9L6 4H-6ZM-4-11H11L8-8.4H-2Z"/><path fill="var(--h1)" d="M0-9L-1-4H1L2-9ZM6-9L5-4H7L8-9Z"/><path fill="#26334d" d="M7-5L9-2H13L11-4.6Z"/><path class="prop" stroke="var(--h2)" stroke-width="1.3" stroke-linecap="round" d="M20-6.5V5"/><circle cx="4" cy="7" r="2" fill="#26334d"/></svg>`;
  isle.el.querySelector('.isle-heaven').append(e); e.style.fontSize=13*big+'px'; const w=e.offsetWidth, h=e.offsetHeight; e.style.top=(isleClamp(isleMix(a,b,isle.tall<480?.15:.62),a,b-h)-y).toFixed(1)+'px'; e.animate([{transform:`translate(${-w-6}px,4px)`},{transform:`translate(${(isle.W*.3-w*.5).toFixed()}px,-3px)`,offset:.4},{transform:`translate(${isle.W+6}px,2px)`}],{duration:(isle.W+w)*19,easing:'linear',fill:'both'}).onfinish=()=>e.remove(); return true;
}
function isleBalloons(g,x,y,k,C,foot){ // the year in silver balloons, on strings
  const w=new LIDate(isle.t.cur), year=String(w.getFullYear()+(w.getMonth()===11?1:0)), z=36*k, night=c=>isleRgb(isleBlend(c,[60,76,130],.34*C.n)); g.save(); g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round'; g.font=`800 ${z}px 'Libre Franklin',sans-serif`;
  [...year].forEach((c,i)=>{ const X=x+(i-1.5)*z*.74, Y=y+[2,-3,1.5,-2][i]*k, t=[-.1,.05,-.04,.1][i]; g.strokeStyle=night([190,198,216]); g.lineWidth=.9*k; g.beginPath(); g.moveTo(X,Y+z*.42); g.quadraticCurveTo(X+(1.5-i)*3*k,Y+(foot-Y)*.6,x,foot); g.stroke(); g.save(); g.translate(X,Y); g.rotate(t); g.strokeStyle=night([112,126,170]); g.lineWidth=7*k; g.strokeText(c,0,0); g.strokeStyle=g.fillStyle=night([222,229,243]); g.lineWidth=4.4*k; g.strokeText(c,0,0); g.fillText(c,0,0); g.strokeStyle='rgba(255,255,255,.95)'; g.lineWidth=1.3*k; g.beginPath(); g.moveTo(-z*.2,-z*.32); g.quadraticCurveTo(-z*.04,-z*.4,z*.1,-z*.35); g.stroke(); g.restore(); }); g.restore();
}
function isleBunting(g,s,C,y0){ // flags from post to post, just over the roofs and behind the houses. The posts are about as tall as the lamppost by the duck; the balloons float over one of them, on their own strings. y0: where the picture begins; on a low screen the balloons stay away
  const F0=ISLE_BUNTING[isle.dress]; if(!F0||!s.n) return; const k=isle.k, F=isle.f, X=isle.houses.filter(h=>h.town===s.name).map(h=>h.x).sort((a,b)=>a-b), P=X.length>1?X[1]-X[0]:112*k, at=[X[0]-P/2,...X.map(x=>x+P/2)], up=Math.max(F-71*k,y0+13*k), on=isle.houses.filter(h=>h.town===s.name&&h.lit>.3).map(h=>h.x), free=x=>!on.some(q=>Math.abs(q-x)<9.5*k) /* a red dot hangs there, and nothing beside it */, night=c=>isleRgb(isleBlend(c,[40,52,92],.42*C.n));
  g.lineCap='round'; at.forEach(x=>{ g.strokeStyle=night([236,239,245]); g.lineWidth=1.8*k; g.beginPath(); g.moveTo(x,F); g.lineTo(x,up-3*k); g.stroke(); g.fillStyle=night(F0[1]); g.beginPath(); for(let i=0;i<10;i++){ const r=(i%2?2.2:5.4)*k, t=-Math.PI/2+i*Math.PI/5; g.lineTo(x+Math.cos(t)*r,up-7*k+Math.sin(t)*r); } g.fill(); });
  if(isle.dress==='newyear'){ const y=up-(at.length>2?59:92)*k; /* beside a single house higher than the green sign there */ if(y-24*k>=y0) isleBalloons(g,at[1],y,k,C,up-8*k); }
  for(let i=0;i<at.length-1;i++){ const a=at[i], b=at[i+1], y=t=>up+4*k*4*t*(1-t), n=Math.max(5,Math.round((b-a)/(13*k))); g.strokeStyle=night([150,162,190]); g.lineWidth=k; g.beginPath(); g.moveTo(a,up); for(let j=1;j<=12;j++) g.lineTo(isleMix(a,b,j/12),y(j/12)); g.stroke();
    for(let j=0;j<n;j++){ const t=(j+.5)/n, x=isleMix(a,b,t), w=4.3*k; if(!free(x)) continue; g.fillStyle=night(F0[(i+j)%F0.length]); g.beginPath(); g.moveTo(x-w,y(t-.3/n)); g.lineTo(x+w,y(t+.3/n)); g.lineTo(x,y(t)+10.5*k); g.fill(); }
    if(C.n>.1) for(let j=1;j<n;j++){ const t=j/n, x=isleMix(a,b,t), Y=y(t)+1.2*k; if(!free(x)) continue; g.fillStyle=`rgba(190,212,255,${.3*C.n})`; g.beginPath(); g.arc(x,Y,4.4*k,0,7); g.fill(); g.fillStyle=`rgba(240,246,255,${C.n})`; g.beginPath(); g.arc(x,Y,1.5*k,0,7); g.fill(); } }
}
const ISLE_SEA={
  whale:  {on:[1,2,3,4,5,6,7,8,9,10,11,12], ocean:true, w:46, h:34},  // humpback
  seal:   {on:[11,12,1,2,3,4],             w:26, h:22},              // harbor seal, here from fall to spring
  dolphin:{on:[6,7,8,9],                   w:52, h:32},              // bottlenose dolphins
  turtle: {on:[6,7,8,9,10],                w:46, h:14}};             // loggerhead
const ISLE_SEA_REST=[38000,75000], ISLE_STAR_REST=[50000,110000]; // milliseconds between two of them
const ISLE_BEAST={
  whale:`<g class="back"><path fill="var(--b1)" d="M-25 3C-20-4-8-9.5 4-9L8.6-13.4 12-8.2C19-6.6 25-2 28 3Z"/><path fill="none" stroke="var(--b2)" stroke-width=".9" stroke-linecap="round" d="M-15-3.4C-9-6.4-2-7.4 4-7"/>${isleHat('newyear',1,-9.4,.56,-8)}</g><g class="spout" fill="none" stroke="var(--b3)" stroke-width="1.5" stroke-linecap="round"><path d="M-14-6C-14.6-12-17-16-20.6-17.4M-14-6C-13.6-13-12-17.4-8.4-19.4M-14-7V-20.6"/></g><g class="tail"><path fill="var(--b1)" d="M-5.4 3C-3.6-5-2.8-11-2.4-16.6C-9-15.4-17-17.6-23-25.6C-15-28-5-26.4 0-20.6C5-26.4 15-28 23-25.6C17-17.6 9-15.4 2.4-16.6C2.8-11 3.6-5 5.4 3Z"/><path fill="none" stroke="var(--b2)" stroke-width=".9" stroke-linecap="round" d="M-19-23.4C-12-23.6-6-21.4-1.6-17.4M19-23.4C12-23.6 6-21.4 1.6-17.4"/></g>`,
  seal:`<g class="head"><path fill="var(--b1)" d="M-9 4C-10.4-5-8.6-15 .6-16.6C6.6-17.4 10.4-14 12.2-10.4C14.6-9.4 14.4-6 10.6-5.4C9.4-2 9.8 1 10 4Z"/><path fill="var(--b2)" d="M4-6.4C7-4.6 9.6-4.8 10.6-5.4C9.4-2 9.8 1 10 4H3C4.4 0 4.6-3.4 4-6.4Z"/><circle cx="5.4" cy="-11.4" r="1.5" fill="#10151b"/><circle cx="5.9" cy="-11.9" r=".45" fill="#fff"/><circle cx="12.4" cy="-9" r="1" fill="#10151b"/><path stroke="var(--b3)" stroke-width=".5" d="M11-7.4L16-7M11-7L15.4-5.2"/></g>`,
  dolphin:`<g class="one"><path fill="var(--b1)" d="M-15 3C-9.6-5.6 0-9.4 8.6-6.8C12-5.8 14.6-3.6 18.6-2.4C15.4-1.2 13-1 10.8.4C4 .2-4 1.4-9.6 6.4C-10.4 9.4-13 11.4-16.6 11.8C-15.4 9.4-15.6 7.4-17.6 4.8Z"/><path fill="var(--b1)" d="M-1.6-7.6C-1.4-11-3.4-13.4-5.6-14.4C-.4-14.8 4-12 5.2-7.2ZM2 .4C1.4 3.4-.8 5.6-3.6 6.4C-3.4 4-3.4 2.4-3.2 1Z"/><path fill="var(--b3)" opacity=".55" d="M10.8.4C4 .2-3 1.2-8.6 5.2C-3 .4 4-2.4 12.4-1.8Z"/><circle cx="11.2" cy="-4" r=".7" fill="#10151b"/></g><g class="two"><g transform="translate(-14 3) scale(.8)"><path fill="var(--b1)" d="M-15 3C-9.6-5.6 0-9.4 8.6-6.8C12-5.8 14.6-3.6 18.6-2.4C15.4-1.2 13-1 10.8.4C4 .2-4 1.4-9.6 6.4C-10.4 9.4-13 11.4-16.6 11.8C-15.4 9.4-15.6 7.4-17.6 4.8Z"/><path fill="var(--b1)" d="M-1.6-7.6C-1.4-11-3.4-13.4-5.6-14.4C-.4-14.8 4-12 5.2-7.2ZM2 .4C1.4 3.4-.8 5.6-3.6 6.4C-3.4 4-3.4 2.4-3.2 1Z"/><path fill="var(--b3)" opacity=".55" d="M10.8.4C4 .2-3 1.2-8.6 5.2C-3 .4 4-2.4 12.4-1.8Z"/><circle cx="11.2" cy="-4" r=".7" fill="#10151b"/></g></g>`,
  turtle:`<g class="swim"><path fill="var(--b4)" d="M11 3C12-3 18-6.4 21.4-4.6C24-3.2 23-.4 20.4 .4L18 3Z"/><circle cx="19.6" cy="-2.6" r=".8" fill="#10151b"/><path fill="var(--b5)" d="M-16 3C-14-5-5-9.4 3-8.4C10-7.4 13.6-2 14 3Z"/><path fill="none" stroke="var(--b4)" stroke-width=".9" d="M-8-5.4L-6 3M1-8.4L1.6 3M9-5.6L7.6 3M-13.4-1.6C-4-3.6 6-3.6 13-1.4"/></g>`};
const isleWait=([a,b])=>a+Math.random()*(b-a);
function isleQuiet(){ const T=isle.t; return isleActive()&&!document.hidden&&isle.seen&&!isleCalm()&&!T.busy&&!isle.held&&!isle.closing&&!isle.mid&&!isle.card&&document.getElementById('screenDiner').classList.contains('active'); }
function isleEve(){ // small fireworks: on the last evening from sunset on, more of them toward midnight (0 to 1), on the first night as well; below 0 there are none. The big ones are midnight's own
  if(isle.dress!=='newyear') return -1; const T=isle.t, w=new LIDate(T.cur); if(w.getMonth()!==11) return isleColours().n>.75?.3:-1; const set=liSun(T.cur).set; return isleClamp((T.cur-set)/(new LIDate(w.getFullYear()+1,0,1)-set),-1,1);
}
function isleWild(){ // begins once, when the map stands
  const sea=ms=>setTimeout(()=>{ sea(isleQuiet()&&isleComesUp()?isleWait(ISLE_SEA_REST):6000); },ms), star=ms=>setTimeout(()=>{ star(isleQuiet()&&isleFalls()?isleWait(ISLE_STAR_REST):9000); },ms); sea(9000); star(16000); const plane=ms=>setTimeout(()=>{ plane(isle.dress&&isleQuiet()&&!isle.el.querySelector('.isle-burst')&&islePlane()?isleWait([42000,70000]):5000); },ms), sky=ms=>setTimeout(()=>{ const u=isleEve(); if(u>=0&&performance.now()>next&&!isle.show&&isleQuiet()){ isleShoots(1+(Math.random()*2|0)+(u>.8?1:0),420); next=performance.now()+isleWait([isleMix(5500,2600,u),isleMix(10500,5000,u)]); } sky(700); },ms); let next=0; plane(4200); sky(3500);
}
function isleSeaHost(ride){ const home=ride?isle.far:isle.map; let e=home.querySelector('.isle-sea'); if(!e){ e=document.createElement('div'); e.className='isle-sea'; e.setAttribute('aria-hidden','true'); ride?home.append(e):home.insertBefore(e,document.getElementById('isleTowns')); } return e; }
// A free piece of water: nothing drawn there, no name, no button. Returns where, seen from the picture's corner.
function isleWater(b,ride){
  const W=isle.W, d=isle.dpr, cv=ride?isle.fcv:isle.cv, g=cv.getContext('2d'), off=ride?isle.shift||0:-80, top=ride?isle.hy-34:0, y0=isle.hy+b.h+(ride?14:8), y1=ride?isle.f-120*isle.k:isle.full-96, box=isle.el.getBoundingClientRect(); if(y1<y0) return null;
  const taken=[...isle.el.querySelectorAll('.isle-town,.isle-marks .isle-mark')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.bottom>box.top), clear=(x,y,w,h)=>{ const X=Math.max(0,Math.round((x-off)*d)), Y=Math.max(0,Math.round((y-top)*d)); if(X+w*d>cv.width||Y+h*d>cv.height) return false; const p=g.getImageData(X,Y,Math.max(1,w*d|0),Math.max(1,h*d|0)).data; for(let i=3;i<p.length;i+=8) if(p[i]) return false; return true; };
  for(let i=0;i<120;i++){ const x=b.w/2+12+Math.random()*(W-b.w-24), y=y0+Math.random()*(y1-y0), l=x-b.w/2-4; if(!ride&&taken.some(r=>l<r.right-box.left+4&&l+b.w+8>r.left-box.left-4&&y-b.h-4<r.bottom-box.top&&y+8>r.top-box.top)) continue; if(!clear(l,y-b.h,b.w+8,b.h+6)) continue;
    if(b.ocean&&!ride&&!(W<isle.full*1.25?clear(x,y,W-x-1,2):clear(x,y,2,isle.full-y-2))) continue; return [x-(ride?off:0),y,isleMix(.95,1.25,isleClamp((y-isle.hy)/(isle.full-isle.hy)))]; } // the ocean lies south of all land
  return null;
}
function isleComesUp(which,spot){
  const ride=isle.ride.scrollLeft>=isle.W, month=new LIDate().getMonth()+1, can=Object.keys(ISLE_SEA).filter(k=>ISLE_SEA[k].on.includes(month)&&(!ride||!ISLE_SEA[k].ocean||isle.at==='Montauk')), rest=can.filter(k=>k!==isle.beast), id=which||rest[Math.random()*rest.length|0]||can[0]; if(!id||isle.ride.scrollLeft>0&&!ride||isle.el.querySelector('.isle-beast')||ride&&!spot) return false;
  const b=ISLE_SEA[id], at=spot?spot.at:isleWater(b,ride); if(!at) return false; isle.beast=id; const z=at[2]*(isle.W>700?1.35:1)*(ride?1.15:1), C=isleColours(), n=C.n, e=document.createElement('div'), way=Math.random()<.5?-1:1, col={b1:isleBlend([62,72,84],[17,26,44],n),b2:isleBlend([112,124,136],[70,84,108],n),b3:isleBlend([236,241,243],[150,166,192],n),b4:isleBlend([120,128,92],[74,88,84],n),b5:isleBlend([128,88,56],[70,58,56],n)};
  if(spot) Object.assign(col,{b1:isleBlend([58,72,88],[30,40,66],n),b2:isleBlend([150,166,180],[156,178,214],n),b3:isleBlend([255,255,255],[232,240,252],n)}); e.className='isle-beast '+id+(spot?' big':''); e.style.cssText=`left:${at[0].toFixed(1)}px;top:${at[1].toFixed(1)}px;${Object.entries(col).map(([k,c])=>`--${k}:${isleRgb(c)}`).join(';')}`; e.innerHTML=`<i></i><i></i><svg viewBox="-36 -36 72 36" style="width:${72*z}px;height:${36*z}px;margin:${-36*z}px 0 0 ${-36*z}px;transform:scaleX(${way})">${ISLE_BEAST[id]}</svg>`; if(spot) spot.host.insertBefore(e,spot.host.querySelector('button')); else isleSeaHost(ride).append(e);
  const q=s=>e.querySelector(s), move=(s,k,o)=>q(s).animate(k,{fill:'both',easing:'cubic-bezier(.4,0,.5,1)',...o}), t=(x,y,r=0)=>`translate(${x}px,${y}px) rotate(${r}deg)`, rings=(ms,wait)=>e.querySelectorAll('i').forEach((r,i)=>r.animate([{opacity:0,transform:'scale(.35)'},{opacity:.55,offset:.2},{opacity:.4,offset:.8},{opacity:0,transform:'scale(1.25)'}],{duration:ms,delay:wait+i*700,fill:'both',easing:'ease-out'})); let all=8000;
  if(id==='whale'){ move('.back',[{transform:t(-9,17,-7)},{transform:t(-3,1,-3),offset:.3},{transform:t(4,0,2),offset:.62},{transform:t(12,18,12)}],{duration:5200}); move('.spout',[{opacity:0,transform:'translateY(6px)'},{opacity:0,transform:'translateY(6px)',offset:.2},{opacity:.95,transform:'none',offset:.4},{opacity:.7,offset:.7},{opacity:0,transform:'translateY(-3px)'}],{duration:3000,delay:900}); move('.tail',[{transform:t(8,32,16)},{transform:t(9,3,4),offset:.36},{transform:t(9,0,-1),offset:.58},{transform:t(9,33,-4)}],{duration:4600,delay:4300}); rings(8600,300); all=9300; }
  if(id==='seal'){ move('.head',[{transform:'translateY(23px)'},{transform:'translateY(1px)',offset:.14},{transform:'translateY(0)',offset:.38,easing:'ease-in'},{transform:'translateY(23px)',offset:.45,easing:'steps(1)'},{transform:'translateY(23px) scaleX(-1)',offset:.5},{transform:'translateY(1px) scaleX(-1)',offset:.6},{transform:'translateY(0) scaleX(-1)',offset:.88},{transform:'translateY(24px) scaleX(-1)'}],{duration:9400}); rings(9000,200); all=9800; }
  if(id==='dolphin'){ ['.one','.two'].forEach((c,i)=>move(c,[{transform:t(-17,26,-46)},{transform:t(-9,-1,-30),offset:.27},{transform:t(1,-9,2),offset:.5},{transform:t(11,0,32),offset:.73},{transform:t(18,27,52)}],{duration:2300,delay:300+i*650,easing:'cubic-bezier(.3,.3,.7,.7)'})); rings(3900,300); all=4600; }
  if(id==='turtle'){ move('.swim',[{transform:t(-13,13,-5)},{transform:t(-7,1,0),offset:.2},{transform:t(7,1,0),offset:.78},{transform:t(12,14,7)}],{duration:8600,easing:'linear'}); rings(8000,300); all=8900; }
  setTimeout(()=>e.remove(),all); return true;
}
function isleFalls(){ // a falling star, on a clear night
  const C=isleColours(); if(C.n<.8||isle.now&&isle.now.cloud>.5) return false; const W=isle.W, L=W>700?120:78, way=Math.random()<.5?-1:1, x=W*((way>0?.36:.58)+Math.random()*.16), y=(isle.inset||0)+10+Math.random()*Math.max(8,isle.hy*.3), e=document.createElement('b'), turn=way>0?24:156;
  e.className='isle-wish'; e.style.cssText=`left:${x}px;top:${y}px;width:${L}px;transform:rotate(${turn}deg)`; e.innerHTML='<s></s>'; document.querySelector('.isle-heaven').append(e); const far=Math.min(W*.34,(isle.hy-y)*1.7);
  e.firstChild.animate([{opacity:0,transform:'translateX(0) scaleX(.15)'},{opacity:1,transform:`translateX(${far*.3}px) scaleX(1)`,offset:.35},{opacity:.9,transform:`translateX(${far*.75}px) scaleX(.9)`,offset:.75},{opacity:0,transform:`translateX(${far}px) scaleX(.3)`}],{duration:1150,easing:'cubic-bezier(.3,.1,.6,1)',fill:'both'}).onfinish=()=>e.remove(); return true;
}
/* ---- the weather out here ----
   Clouds, rain, snow, fog and wind come from the National Weather Service: what the airfield in Westhampton sees now, and
   the forecast for Hampton Bays for the hours one pulls the sun to. Our own site asks there and keeps the answer ten minutes
   for everyone (netlify/functions/weather.mjs), so no visitor's phone talks to anybody else. Without an answer the sky is clear. */
const ISLE_WEATHER={ask:'/weather', every:600000};
const ISLE_CLEAR={cloud:0,rain:0,snow:0,fog:0,wind:6};
function isleReads(text,wind){ // the Weather Service's own few words, as five numbers
  const s=(text||'').toLowerCase(), has=r=>r.test(s), maybe=has(/chance/), hard=has(/heavy|thunder|storm/)?1:has(/light|drizzle|likely|showers/)?.55:.8, wet=!maybe&&has(/rain|drizzle|shower|thunder/), white=!maybe&&has(/snow|flurr|sleet|wintry|blizzard/);
  const cloud=has(/rain|drizzle|shower|thunder|snow|flurr|sleet|wintry|storm/)?(maybe?.8:1):has(/partly|few/)?.4:has(/mostly (sunny|clear)/)?.2:has(/mostly cloudy|broken/)?.75:has(/cloudy|overcast/)?1:has(/fog|mist|haze/)?.6:0;
  return {cloud, rain:wet&&!has(/snow (?!.*rain)/)?hard:0, snow:white?hard:0, fog:has(/fog/)?1:has(/mist|haze/)?.45:0, slush:white&&has(/rain|sleet|wintry|drizzle/), wind:Number.isFinite(wind)?wind:6};
}
async function isleAskSky(){
  const S=isle.weather=isle.weather||{hours:[]}, now=Date.now(); if(S.asked&&now-S.asked<ISLE_WEATHER.every) return; S.asked=now; let W=null; try{ const r=await fetch(ISLE_WEATHER.ask); if(r.ok) W=await r.json(); }catch(e){} if(!W) return;
  S.now=W.now&&now-Date.parse(W.now.at)<2*36e5?{...isleReads(W.now.text,W.now.wind),temp:W.now.temp}:null; if(W.hours&&W.hours.length) S.hours=W.hours.map(h=>({at:Date.parse(h.at)+18e5,...isleReads(h.text,h.wind),temp:h.temp})); S.past=(W.past||[]).map(h=>({at:Date.parse(h.at)+18e5,...isleReads(h.text,6),temp:h.temp})); isleSnowPlan(S);
  isle.sky=''; isle.lit0=null; isleRun();
}
function isleWeatherAt(ms){ // between two hours it changes softly
  const S=isle.weather; if(!S||!S.now&&!S.hours.length) return ISLE_CLEAR; const H=S.hours, mix=(a,b,k)=>{ const o={}; for(const x in ISLE_CLEAR) o[x]=isleMix(a[x],b[x],k); return o; }; let i=H.findIndex(h=>h.at>ms), w=!H.length?S.now:i<0?ISLE_CLEAR:i?mix(H[i-1],H[i],isleClamp((ms-H[i-1].at)/(H[i].at-H[i-1].at))):H[0];
  return S.now?mix(S.now,w,isleClamp((ms-isle.t.from)/36e5)):w;
}
// The colours of the hour under this sky, and the layers of weather over the picture.
function isleSkyOf(C){
  const w=isle.now=isleWeatherAt(isle.t.cur), n=C.n, g=isleBlend(isleBlend([172,181,188],[163,174,185],C.snow||0),[33,41,56],n), k=.82*w.cloud*w.cloud, L=isle.wx||isleWeatherSetUp(), dim=isleMix(1,.42,isleClamp((w.cloud-.5)*2)), show=(e,v)=>{ v=v<.02?0:+v.toFixed(2); if(e.v===v) return; e.v=v; e.style.opacity=v; e.style.display=v?'block':'none'; };
  if(w.cloud>.01) C={...C,sky:C.sky.map((c,i)=>i<3?isleBlend(c,isleBlend(g,[255,255,255],i*.05*(1-n)),k):c),w0:isleBlend(C.w0,isleBlend(g,[70,90,108],.55),k*.6),w1:isleBlend(C.w1,isleBlend(g,[40,60,80],.55),k*.5)};
  const tone=isleRgb(isleBlend(isleBlend(C.sky[1],[255,255,255],isleMix(.55,.13,n)),g,w.cloud*.35)), white=isleRgb(isleBlend([255,255,255],[178,192,214],n)); if(L.tone!==tone){ L.tone=tone; L.clouds.style.color=tone; L.box.style.color=white; }
  show(L.clouds,isleClamp(w.cloud*1.6)); show(L.fog,w.fog*.8); show(L.caps,isleClamp((w.wind-11)/16)*.55); show(L.rain,w.rain*isleMix(.6,.42,n)); show(L.snow,w.snow*.85); isleDrops(L,n,Math.round(isleClamp(w.wind/34)*3)*8); C.dim=dim; C.stars=1-isleClamp(w.cloud*1.15); return C;
}
// Rain, snow and the caps of the waves: each is painted once, slant and all, into a still picture a little larger than the screen, which the phone then only shifts. (Turned or masked sheets are worked out anew in every frame.)
function isleDrops(L,n,lean){
  const W=isle.W, H=isle.H, d=isle.dpr, dark=n<.3?0:1, a=lean*Math.PI/180, R=(i,j)=>{ const v=Math.sin(i*12.9+j*78.2)*43758.5; return v-Math.floor(v); };
  const sheet=(e,cv,key,tw,th,a,dx,dy,side,many,mark)=>{ // it moves by dx,dy and then begins again unseen
    key+=`|${W}|${H}|${d}`; if(!e.v||cv.key===key) return; cv.key=key; const x0=Math.max(0,dx)+side, y0=Math.max(0,dy), w=W+Math.abs(dx)+side*2, h=H+Math.abs(dy), g=cv.getContext('2d'), c=Math.cos(a), s=Math.sin(a);
    cv.width=Math.ceil(w*d); cv.height=Math.ceil(h*d); cv.style.cssText=`left:${-x0}px;top:${-y0}px;width:${w}px;height:${h}px;--fx:${dx}px;--fy:${dy}px`; g.scale(d,d); g.rotate(a); g.lineCap='round'; g.lineJoin='round';
    const at=[[0,0],[w,0],[0,h],[w,h]].map(([x,y])=>[x*c+y*s,y*c-x*s]), lo=q=>Math.floor(Math.min(...at.map(p=>p[q]))/[tw,th][q])-1, hi=q=>Math.ceil(Math.max(...at.map(p=>p[q]))/[tw,th][q]);
    for(let i=lo(0);i<=hi(0);i++) for(let j=lo(1);j<=hi(1);j++){ const X=(i+.5)*tw, Y=(j+.5)*th, x=X*c-Y*s, y=X*s+Y*c, r=(tw+th)*.6; if(x>-r&&x<w+r&&y>-r&&y<h+r) for(let m=0;m<many;m++) mark(g,m,i*tw,j*th); } };
  sheet(L.rain,L.rain.firstChild,'r'+lean+dark,180,240,a,240*Math.sin(a),-240*Math.cos(a),0,15,(g,i,x,y)=>{ x+=R(i,1)*180; y+=R(i,2)*200; g.strokeStyle=`rgba(${dark?'196,210,232':'70,88,104'},${.45+R(i,4)*.5})`; g.lineWidth=1.1; g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+17+R(i,3)*16); g.stroke(); });
  [...L.snow.children].forEach((cv,q)=>sheet(L.snow,cv,'s'+dark,q?230:160,q?288:200,0,0,q?-288:-200,20,q?12:9,(g,i,x,y)=>{ const z=q?1.44:1; g.fillStyle=dark?'rgb(214,224,240)':'#fff'; g.beginPath(); g.arc(x+(4+R(i,11+q)*152)*z,y+(4+R(i,14+q)*192)*z,(1+R(i,17+q)*1.3)*z,0,7); g.fill(); }));
  if(L.fog.v&&L.fog.dark!==dark){ L.fog.dark=dark; [...L.fog.children].forEach(cv=>{ const g=cv.getContext('2d'), c=dark?[178,192,214]:[255,255,255], q=g.createRadialGradient(60,12,0,60,12,12); q.addColorStop(.2,isleRgb(c)); q.addColorStop(1,isleRgb(c,0)); g.clearRect(0,0,120,24); g.setTransform(8.5,0,0,1,60-60*8.5,0); g.fillStyle=q; g.fillRect(0,0,120,24); g.setTransform(1,0,0,1,0,0); }); }
  sheet(L.caps,L.caps.firstChild,'c'+dark,260,120,0,260,0,0,9,(g,i,x,y)=>{ x+=10+R(i,21)*220; y+=8+i*12.4; const l=(9+R(i,23)*9)/4; g.strokeStyle=isleRgb(isleBlend([255,255,255],[178,192,214],dark)); g.lineWidth=1.5; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+l,y-3,x+l*2,y); g.quadraticCurveTo(x+l*3,y+3,x+l*4,y); g.stroke(); });
}
function isleWeatherSetUp(){ // everything is drawn once and only moved by the phone itself
  const make=(cls,html,at)=>{ const e=document.createElement('div'); e.className=cls; e.setAttribute('aria-hidden','true'); e.innerHTML=html||''; at(e); return e; };
  const puff=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-46 8C-54 8-56-2-46-4C-46-14-30-18-23-11C-17-24 6-24 12-10C22-16 36-10 35-1C46-2 48 8 38 8Z"/>`;
  const box=make('isle-wx','',e=>isle.far.before(e)), clouds=make('isle-clouds',`<svg viewBox="0 0 780 118" preserveAspectRatio="xMidYMid slice"><g fill="currentColor">${[0,780].map(o=>puff(60+o,84,1.15)+puff(214+o,40,.8)+puff(330+o,92,.9)+puff(470+o,58,1.25)+puff(640+o,88,1)+puff(716+o,34,.7)).join('')}</g></svg>`,e=>isle.sunEl.before(e)), fog=make('isle-fog','<canvas width="120" height="24"></canvas><canvas width="120" height="24"></canvas>',e=>box.append(e)), caps=make('isle-caps','<canvas></canvas>',e=>box.append(e)), rain=make('isle-rain','<canvas></canvas>',e=>isle.over.before(e)), snow=make('isle-snow','<canvas></canvas><canvas></canvas>',e=>isle.over.before(e));
  return isle.wx={box,clouds,fog,caps,rain,snow};
}

/* ---- the landmarks ----
   Four things everybody out here knows. On the map they are small and stand where they really are; on the ride each has
   a stretch of its own between two towns. A tap makes it do one silly thing, without a sound. They are no places with a
   deal: no lamp, no red dot, no name on the street. at: kilometres east and north, like the towns. w: how wide on the
   ride. small: how wide on the map (0: only on the ride). map: only on the map. tall: size and place on a phone. low: the same on a phone held sideways. room: only on a wide screen, and from this height on. An empty list takes them all away. */
const ISLE_MARKS=[
  {id:'duck',   name:'The Big Duck, Flanders',         say:'isleQuack', at:[-10.3,2.46], w:96, up:3, small:44, step:[.85,.7], box:[-52,-70,106,72]},
  {id:'bridge', name:'Ponquogue Bridge, Hampton Bays', say:'isleTowels',at:[.11,-4.96], from:[-.27,-4.16], w:264, small:36, box:[-122,-52,244,56], bay:true},
  {id:'museum', name:'Parrish Art Museum, Water Mill', say:'isleArt',   at:[11.3,2.19], w:176, up:6, small:0, box:[-92,-38,186,40]},
  {id:'mill',   name:'The water mill, Water Mill',     say:'isleMill',  at:[12.06,2.69], w:122, up:13, small:0, box:[-66,-64,122,76], tiny:[-34,-46,66,54]},
  {id:'rider',  name:'The man on the lobster', say:'isleRider', at:[3.05,.18],   map:true, w:104, up:2, small:36, tall:[26,-9,3], step:[.85,.7], box:[-56,-70,116,74]}, // our own joke, after nobody
  {id:'talkhouse', of:'Amagansett', name:'Stephen Talkhouse, Amagansett', say:'isleSong', at:[29.96,9.85], map:true, w:82, up:1, small:22, nudge:[5,-4], tall:[17,8,-3], step:[.85,.7], box:[-30,-77,68,80]},
  {id:'beacon', name:'Montauk Point Lighthouse', say:'isleBeacon', at:ISLE_END, map:true, small:17, box:[-12,-50,24,52]},
  {id:'steel',  name:'The steel giants', say:'isleSteel', at:[13.9,8.3],   map:true, w:104, up:2, small:32, room:300, phone:350, step:[.8,.65], box:[-36,-64,80,66]},
  {id:'swords', name:'Casa Basso Musketeers', say:'isleSwords', at:[-13.96,-6.7], map:true, small:30, nudge:[-9,-2], tall:[31,-5,1], low:[23,-10,-1], step:[.88,.76], box:[-24,-74,106,80]}];
const isleDeck=(()=>{ const P=[[[-120,-8],[-94,-12],[-70,-25],[-30,-26]],[[-30,-26],[20,-27],[66,-15],[120,-8]]], o=[]; P.forEach(p=>{ for(let i=o.length?1:0;i<=20;i++){ const t=i/20, u=1-t, q=j=>u*u*u*p[0][j]+3*u*u*t*p[1][j]+3*u*t*t*p[2][j]+t*t*t*p[3][j]; o.push([q(0),q(1)]); } }); return o; })(); // the road over the bridge, as points
const isleDeckY=x=>{ let i=1; while(i<isleDeck.length-1&&isleDeck[i][0]<x) i++; const a=isleDeck[i-1], b=isleDeck[i]; return isleMix(a[1],b[1],(x-a[0])/(b[0]-a[0])); };
const ISLE_ART={ // drawn after photographs from several sides
  duck:()=>`<path fill="var(--m1)" d="M-36-31C-35-36-33-40-30-42C-31-38-30-34-26-32ZM-43-12C-45-22-42-30-33-32.5C-20-36-2-37 11-36.8C16-36.6 17.5-41 17.6-50V-59H35L35.4-50C36-42 39-35 42-27C45-17 44-6 40 0H-38C-41-3-42.5-7-43-12Z"/>
    <path fill="var(--m2)" d="M-43-12C-30-6-6-4 36-6L36 0H-38C-41-3-42.5-7-43-12Z"/><path fill="none" stroke="var(--m2)" stroke-width="1.7" stroke-linecap="round" d="M-41.5-24C-38-14-28-9.5-13-9.5C-9-9.6-7-11-6-13"/>
    <path fill="var(--m9)" d="M35.6-24.5H39.6C42-16 42-7 38.6 0H35.4C37.6-8 38-16 35.6-24.5Z"/>
    <g class="fine"><path fill="var(--m-bush)" d="M-50 1q1-9 9-8q4-6 11-3q7-4 12 2q7-2 10 3q6 0 7 6z"/><g fill="#E2B33C"><circle cx="-43" cy="-5" r="1.3"/><circle cx="-37" cy="-7" r="1.3"/><circle cx="-31" cy="-5.5" r="1.3"/><circle cx="-24" cy="-7.5" r="1.3"/><circle cx="-17" cy="-4" r="1.3"/><circle cx="-39" cy="-2.6" r="1.3"/><circle cx="-27" cy="-2.4" r="1.3"/></g></g>${[-79,-67,-55].map(x=>`<g class="egg" data-x="${x}" opacity="0"><ellipse cx="${x}" cy="-6.4" rx="5.5" ry="7" fill="var(--m-egg)" stroke="var(--m-shell)" stroke-width="1"/></g>`).join('')}
    <g class="head"><path class="jaw" fill="var(--m8)" d="M33-59.6Q42-59.4 47.6-58.6Q47-56.6 42-56.6L33-57Z"/><path fill="var(--m8)" d="M33-64.4Q43-63.8 48.6-61.4Q50-58.6 46.4-58.4Q40-58.4 33-58.2Z"/><path fill="var(--m1)" d="M17.5-54C16-61 18.6-68.4 26-68.6C33-68.8 36.6-64 36-58.6C35.6-55 33.6-52 33-50.5H18Z"/><path fill="var(--m7)" d="M26.6-63.6L29-65.4L31-63.2L28.8-61Z"/><circle class="eye" cx="28.9" cy="-63.2" r="1.15" fill="var(--m-eye)"/>${isleHat('newyear',21.8,-67.2,1.05,-22,'M20.6-64.5C20.4-56.5 25-53.2 35-53.6')}</g>`,
  mill:()=>`<path fill="var(--m3)" d="M-41-57h27v36h-27z"/><path fill="var(--m9)" d="M-43-56.4L-27.5-61.5L-12-56.4Z"/><path fill="var(--m3)" d="M-13-49h46v30h-46z"/><path fill="var(--m9)" d="M-16-48.4L0-55H22L36-48.4ZM-14-15L-8-25H33L41-15Z"/><path fill="var(--m-lean)" d="M-11-15.4h49V4h-49z"/>
    <path class="fine" stroke="var(--m9)" stroke-opacity=".28" stroke-width=".7" d="M-40-50h25M-40-44h25M-40-38h25M-12-43h44M-12-37h44M-12-31h44M-11-10h49M-11-5h49M-11 0h49"/>
    ${[[-37,-51],[-7,-44],[8,-44],[23,-44],[22,-12]].map(([x,y])=>`<path fill="var(--m1)" d="M${x-1}${y-1}h8v11h-8z"/><path fill="var(--m4)" d="M${x+.2} ${y+.2}h5.6v8.6h-5.6z"/>`).join('')}
    <path fill="var(--m3)" d="M-62-19h49v9h-49z"/><path fill="var(--m1)" d="M-63.5-31h52v2h-52zM-62-29h49v10h-49z"/><path fill="var(--m4)" d="M-60.5-27.6h9.6v7.4h-9.6zM-49.6-27.6h10.6v7.4h-10.6zM-37.6-27.6h10.6v7.4h-10.6zM-25.6-27.6h10.6v7.4h-10.6z"/><path stroke="var(--m3)" stroke-width="1.5" d="M-60-10V7M-50-10V7M-38-10V7M-27-10V7M-17-10V7"/>
    <path fill="var(--m6)" d="M12-4h15V9H12z"/><g class="wheel"><circle cx="0" cy="-5" r="14" fill="none" stroke="var(--m5)" stroke-width="4"/><circle cx="0" cy="-5" r="3" fill="var(--m5)"/><path stroke="var(--m5)" stroke-width="2" d="${[0,1,2,3].map(i=>{ const a=i*Math.PI/4, c=Math.cos(a)*14, d=Math.sin(a)*14; return `M${(-c).toFixed(1)} ${(-5-d).toFixed(1)}L${c.toFixed(1)} ${(-5+d).toFixed(1)}`; }).join('')}"/><path stroke="var(--m9)" stroke-width="1.3" d="${Array.from({length:16},(_,i)=>{ const a=i*Math.PI/8, c=Math.cos(a), d=Math.sin(a); return `M${(c*12.4).toFixed(1)} ${(-5+d*12.4).toFixed(1)}L${(c*16).toFixed(1)} ${(-5+d*16).toFixed(1)}`; }).join('')}"/></g>
    <g class="drops" fill="var(--m0)" opacity="0"><circle cx="-15" cy="2" r="1.4"/><circle cx="-18" cy="-3" r="1.1"/><circle cx="-12" cy="-1" r="1.1"/></g><path fill="var(--m0)" d="M-66 7Q-60 4.4-30 4.4H34Q48 4.8 54 8Q46 11.6 10 11.6H-36Q-60 11.4-66 7Z"/><path stroke="var(--m1)" stroke-opacity=".4" stroke-width=".9" d="M-52 8h15M-10 9.4h13M18 7.6h12"/>`,
  rider:()=>`<g class="trot"><path fill="none" stroke="var(--m-red2)" stroke-width="2.6" stroke-linecap="round" d="M-12-6L-17 0M-4-5L-7 1M5-5L4 1M13-6L16 0"/>
    <path fill="var(--m-red2)" d="M-43-27C-50-26-54-31-52-36C-47-36-44-33-42-30C-43-35-41-39-37-40C-34-37-34-32-36-28Z"/><path fill="var(--m-red)" d="M-14-22C-22-26-31-30-40-30C-44-24-38-15-28-10C-23-7-17-5-12-5Z"/><path fill="none" stroke="var(--m-red2)" stroke-width="1.8" d="M-21-25.500C-24-19-23-13-20-7M-29-28.500C-32-23-31-17-28-10.5"/>
    <path fill="var(--m-red)" d="M-17-14C-17-24-6-28 6-27C18-26 28-20 29-13C28-6 18-3 4-3C-9-3-17-6-17-14Z"/><path fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round" d="M9-23.500C15-22.5 19-20.5 22-17.5"/>
    <path fill="none" stroke="var(--m-red2)" stroke-width="1.5" stroke-linecap="round" d="M27-17C38-20 42-32 36-44M27-16C31-24 27-33 18-37"/><path stroke="var(--m-red2)" stroke-width="2" d="M23-19L25-24"/><circle cx="25.5" cy="-25" r="2.9" fill="#fff"/><circle cx="26.3" cy="-25" r="1.4" fill="#20262C"/>
    <path fill="none" stroke="var(--m-red)" stroke-width="4.6" stroke-linecap="round" d="M22-9C29-7 34-8 38-13"/><g class="claw"><path fill="var(--m-red)" d="M36-11C33-20 38-29 47-31C46-26 46-23 47.5-21C50-24 53-26 57-26C58-16 47-6 36-11Z"/></g>
    <g class="man"><path fill="none" stroke="var(--m-blue)" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round" d="M-1-27L8-22L5-11"/><path fill="var(--m9)" d="M2-12H8L12-8.500V-7H2Z"/><path fill="var(--m1)" d="M-7-25C-8-35-6-43 0-44C6-43 8-36 7-26C3-23-3-23-7-25Z"/><path fill="none" stroke="var(--m1)" stroke-width="4.2" stroke-linecap="round" d="M3-39L14-35"/><circle cx="16.5" cy="-35.5" r="2.3" fill="var(--m-skin)"/>
    <g class="wave"><path fill="none" stroke="var(--m1)" stroke-width="4.2" stroke-linecap="round" d="M-3-39L-13-48"/><circle cx="-15" cy="-50" r="2.4" fill="var(--m-skin)"/></g>
    <circle cx="2" cy="-51" r="6.8" fill="var(--m-skin)"/><path fill="var(--m-hair)" d="M-5-52C-6-45-3-41 3-40.500C7-41 9-44 8.5-48C6-46.5 3-46.5 1-48C-1-49-2-51-2-54Z"/><circle cx="5.5" cy="-52" r="1" fill="#20262C"/><path fill="var(--m-hat)" d="M-10-55C-4-58 8-59 14-56.500C10-54.5-4-53-10-55ZM-4-57C-4-64-1-66 2-65.500C5-66.5 8-63 8-58Z"/><path stroke="var(--m-red2)" stroke-width="1.6" d="M-4-57.600C0-59 5-59.3 8-58.7"/></g></g>`,
  talkhouse:()=>`<path fill="var(--m3)" d="M-23-24H23V0H-23Z"/><path fill="var(--m9)" d="M-28-22L-15-39H15L28-22Z"/><path fill="var(--m3)" d="M-8-39H-3V-46H-8Z"/><path fill="var(--m9)" d="M-25-13H25L22-17H-22Z"/><path fill="var(--m4)" d="M-19-11H-7V-3H-19ZM8-11H19V-3H8Z"/><path fill="var(--m-red2)" d="M-4-11.500H5V0H-4Z"/><path stroke="var(--m1)" stroke-width="1.8" d="M-23-13V0M23-13V0M-13-11V-3M13.5-11V-3"/><path fill="var(--m1)" d="M-27 0H27V2.500H-27Z"/>
    <path fill="var(--m4)" d="M-5-32H6V-26H-5Z"/><g class="notes" fill="var(--m1)" stroke="var(--m1)"><g class="note"><ellipse cx="10" cy="-49" rx="3.2" ry="2.5" transform="rotate(-18 10 -49)"/><path fill="none" stroke-width="1.7" stroke-linecap="round" d="M12.8-50V-62C15-60 18-59 18-55"/></g><g class="note b"><ellipse cx="22" cy="-60" rx="3" ry="2.3" transform="rotate(-18 22 -60)"/><ellipse cx="31" cy="-62" rx="3" ry="2.3" transform="rotate(-18 31 -62)"/><path fill="none" stroke-width="1.7" stroke-linejoin="round" d="M24.6-61V-72L33.6-74V-63"/></g></g>`,
  swords:()=>{ const [men,...arms]=ISLE_LIFE.swords.art(); return men+arms.map(([c,x,y,g])=>`<g class="${c}" style="transform-origin:${x}px ${y}px">${g}</g>`).join(''); },
  beacon:()=>`<g class="flash" opacity="0" fill="#FFE9A8"><circle cx="0" cy="-41" r="9" fill-opacity=".55"/><path d="M0-44L-34-54V-28L0-38ZM0-44L34-54V-28L0-38Z" fill-opacity=".8"/></g>`, // the tower itself is painted with the land; this is only its light
  steel:()=>`<path fill="none" stroke="var(--m2)" stroke-width="4.2" d="M-22-1A14 14 0 1 1-14-1"/><path fill="none" stroke="var(--m1)" stroke-width="1.5" d="M-29.5-20A13 13 0 0 1-17-28"/><g class="spin"><path fill="var(--m-red)" d="M-18-23L-11.5-14.500L-18-6L-24.5-14.500Z"/></g>
    <path fill="var(--m2)" d="M-1 0L6-27L10-25L5 0ZM19 0L10-27L6-25L13 0Z"/><path fill="var(--m1)" d="M8-46L18-24H-2Z"/><g class="sway"><path fill="var(--m2)" d="M7-42L-9-56L-6-59L9-46Z"/><path fill="var(--m2)" d="M8-42L27-52L26-56L7-46Z"/><circle cx="-8.5" cy="-58.5" r="3.4" fill="var(--m-hat)"/><path fill="var(--m-red)" d="M23-52L31-61L32-49Z"/></g><path fill="var(--m1)" d="M3-48L8-58L15-52L11-45Z"/><circle cx="9" cy="-51.5" r="1.9" fill="var(--m9)"/>
    <path fill="var(--m2)" d="M26-12L38-10L36 1L24 0Z"/><path fill="var(--m-red)" d="M28-22L37-24L39-14L29-12.500Z"/><path fill="var(--m1)" d="M27-31L34-33L36-25L29-23.500Z"/><path fill="var(--m-bush)" d="M-36 1Q-31-3-24 0Q-10-3 4 0Q24-3 43 1Z"/>`,
  tinymill:()=>`<path fill="var(--m3)" d="M-32-42h20v36h-20zM-13-34H28V-4H-13z"/><path fill="var(--m9)" d="M-34-41L-22-46L-10-41ZM-16-33L-2-40H18L31-33Z"/><path fill="var(--m1)" d="M-26-34h7v8h-7zM8-27h7v8H8zM19-27h7v8h-7z"/><g class="wheel"><circle cx="-6" cy="-7" r="12" fill="var(--m3)" stroke="var(--m5)" stroke-width="4.6"/><path stroke="var(--m5)" stroke-width="3" d="M-18-7H6M-6-19V5"/></g><path fill="var(--m0)" d="M-34 4Q-20 1 4 1T32 4Q10 8-10 8T-34 4Z"/>`,
  museum:()=>`<g class="art" opacity="0"><path fill="var(--m9)" d="M-36-29h30v29h-30z"/><path fill="#C9973F" d="M-35-28h28v27h-28z"/><path fill="#5E86A8" d="M-32-25h22v21h-22z"/><path fill="#fff" transform="translate(-21.5 -5) scale(.2)" d="M-43-12C-45-22-42-30-33-32.5C-20-36-2-37 11-36.8C16-36.6 17.5-41 17.6-50C16-61 18.6-68.4 26-68.6C33-68.8 36.6-64 36-58.6L35.4-50C36-42 39-35 42-27C45-17 44-6 40 0H-38C-41-3-42.5-7-43-12Z"/><path fill="#E08A32" transform="translate(-21.5 -5) scale(.2)" d="M35-65L52-60L35-56Z"/></g>
    <path fill="var(--m6)" d="M-84-13.4L20-14V0H-84Z"/><path fill="var(--m9)" d="M-62-10h16V0h-16zM-24-10.6H4V0H-24z"/><path class="fine" fill="var(--m4)" d="M-59-9h4v9h-4zM-53-9h4v9h-4zM-20-9.6h4V0h-4zM-12-9.6h4V0h-4zM-4-9.6h4V0h-4z"/>
    <path fill="var(--m9)" d="M17-14.4L36-33L57-16.4L72-29.6L88-14V0H20Z"/><path fill="var(--m-wood)" d="M20-14.4L36-30.6L54.6-15.8L49-12.6H24ZM60-15.4L72-26.6L85-14.4L81-12.6H63.6Z"/>
    <path fill="var(--m1)" d="M36-35.6L-82-21.4L-90-12.4L13.4-12.8Z"/><path class="fine" fill="var(--m2)" d="M-58-22.6l8-1-1.6 3-8 .8zM-42-24.6l8-1-1.6 3-8 .8zM-26-26.4l8-1-1.6 3-8 .8zM-10-28.4l8-1-1.6 3-8 .8zM6-30.2l8-1-1.6 3-8 .8z"/>
    <path fill="none" stroke="var(--m1)" stroke-width="2.6" stroke-linejoin="miter" d="M12-12.6L36-35L57-17.6L72-31.6L92-12.6"/><path fill="none" stroke="var(--m1)" stroke-width="1.5" d="M22-12.8H51M62.5-12.8H84M22-13V0M55-15.6V0M59-15.6V0M84-13V0M55-8.6L49.4-12.8M59-8.6L64.4-12.8"/><path fill="var(--m6)" d="M-88 0H90V1.8H-88z"/>`,
  bridge:()=>{ const f=v=>v.toFixed(1), d='M'+isleDeck.map(p=>p.map(f).join(' ')).join('L'), piers=[]; for(let x=-98;x<102;x+=14) piers.push(x); const y=isleDeckY; return `<path class="fine" fill="none" stroke="var(--m2)" stroke-width=".9" d="M-116-6L-114-50L-112-6M-115.6-16h3.2M-115.2-27h2.4M-114.8-38h1.6"/>
    <path fill="var(--m6)" d="${piers.map(x=>{ const t=y(x)+2.4, w=t<-13?1:.75; return `M${f(x-4.6)} ${f(t-1.2)}h9.2v2h-9.2zM${f(x-3.4)} ${f(t)}h2.5L${f(x-2-w)} 1h${f(-2*w)}zM${f(x+3.4)} ${f(t)}h-2.5L${f(x+2+w)} 1h${f(2*w)}z`; }).join('')}"/>
    <path class="fine" fill="none" stroke="var(--m2)" stroke-width=".8" d="${piers.filter((x,i)=>i%2).map(x=>`M${x+7} ${f(y(x+7))}v-9q0-1.6 3.4-2`).join('')}"/><g class="fine" fill="var(--m4)">${piers.filter((x,i)=>i%2).map(x=>`<circle cx="${x+10.6}" cy="${f(y(x+7)-10.8)}" r="1.1"/>`).join('')}</g>
    <g class="car" opacity="0"><path fill="#F6D365" d="M-8-9.4Q0-11 9-9.2L8-8.2H-7Z"/><path fill="#C8372D" d="M-7-1.6V-4.4L-4.6-4.8L-3-7.8H3.4L5.4-4.6L8-4V-1.6Z"/><path fill="#EAF1F6" d="M-2.6-7V-4.8H.2V-7ZM1-7V-4.8H4L2.8-7Z"/><circle cx="-4" cy="-1.4" r="1.7" fill="#14191F"/><circle cx="4.8" cy="-1.4" r="1.7" fill="#14191F"/><circle class="lamp" cx="8" cy="-3.6" r="1.1" fill="#FFE9A8"/></g>
    <path class="deck" fill="none" stroke="var(--m6)" stroke-width="3.4" d="${d}"/><path class="rail" fill="none" stroke="var(--m1)" stroke-width="1" transform="translate(0 -1.9)" d="${d}"/>`; }};
// On the map the bridge stands between its two real ends: from Ponquogue Point in Hampton Bays over the bay to the beach.
function isleBridgeOnMap(m,z,e){
  const c=isleHome(), a=isleSee(c,...m.from), b=isleSee(c,...m.at), up=Math.max(4*z,Math.hypot(b[0]-a[0],b[1]-a[1])*.42)*isleClamp(Math.abs(b[0]-a[0])/(8*z),0,1), pad=5, X=Math.min(a[0],b[0])-pad, Y=Math.min(a[1],b[1])-up-pad, w=Math.abs(b[0]-a[0])+2*pad, h=Math.abs(b[1]-a[1])+up+2*pad, f=n=>n.toFixed(1), at=k=>[isleMix(a[0],b[0],k)-X,isleMix(a[1],b[1],k)-Y], hill=k=>up*(1-Math.pow(Math.abs(2*k-1),2.4)); let deck='', piers='';
  for(let i=0;i<=16;i++){ const q=at(i/16); deck+=(i?'L':'M')+f(q[0])+' '+f(q[1]-hill(i/16)); if(i%4===0&&i&&i<16&&up>2) piers+=`M${f(q[0])} ${f(q[1]-hill(i/16))}V${f(q[1])}`; }
  e.style.cssText=`left:${f(X)}px;top:${f(Y)}px;width:${f(w)}px;height:${f(h)}px`; e.innerHTML=`<svg viewBox="0 0 ${f(w)} ${f(h)}" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="var(--m1)" stroke-width="${f(.9*z)}" d="${piers}"/><path stroke="var(--m1)" stroke-width="${f(2*z)}" d="${deck}"/></g></svg>`;
  return {m,el:e,box:[X+pad-1,Y+pad-1,w-2*pad+2,h-2*pad+2],x:(a[0]+b[0])/2,y:(a[1]+b[1])/2-up/2,r:18};
}
const isleMarkSVG=(m,small)=>`<svg viewBox="${(small&&m.tiny||m.box).join(' ')}" aria-hidden="true">${ISLE_ART[small&&m.tiny?'tiny'+m.id:m.id]()}</svg>`;
// Which landmarks follow a town on the way east: the last town a landmark lies behind, never the end of the road.
function isleMarksAfter(names,i){ return i<names.length-1?ISLE_MARKS.filter(m=>{ if(m.bay||m.map) return false; const e=m.at[0]; let at=-1; names.forEach((n,j)=>{ if(isleEast(n)<=e+3.4) at=j; }); return at===i; }):[]; }
function isleMarksOnMap(){ // small, where they really are
  let box=isle.map.querySelector('.isle-marks'); if(!box){ box=document.createElement('div'); box.className='isle-marks'; box.setAttribute('aria-hidden','true'); isle.map.insertBefore(box,document.getElementById('isleTowns')); box.innerHTML=ISLE_MARKS.filter(m=>m.small).map(m=>`<i class="isle-mark ${m.id}" data-key="${m.id}">${isleMarkSVG(m,true)}</i>`).join(''); }
  const c=isleHome(), phone=isle.W<700&&isle.W<isle.full*1.25; isle.dots=[]; ISLE_MARKS.filter(m=>m.small).forEach((m,i)=>{ const e=box.children[i], p=isleSee(c,...m.at), z=isle.W>700?1.5:isleClamp(isle.W/390,.82,1.1)*1.25; e.style.display=''; if(!p||m.map&&isle.big&&isle.W<700||m.room&&(phone?!(isle.W>=m.phone&&isle.full>isle.W*1.7):isle.W<700||isle.full<m.room||innerWidth<1000)){ e.style.display='none'; return; } if(m.bay){ isle.dots.push(isleBridgeOnMap(m,z,e)); return; }
    const [size,dx,dy]=phone&&m.tall||isle.tall<480&&m.low||[m.small,...(m.nudge||[0,0])], w=size*z, b=m.tiny||m.box, h=w*b[3]/b[2]; p[0]+=dx*z; p[1]+=dy*z; const x=p[0]-w/2, y=p[1]-h*(-b[1]/b[3]); e.style.cssText=`left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`; isle.dots.push({m,el:e,box:[x,y,w,h],x:p[0],y:p[1]-h*.4,r:Math.max(18,w*.5)}); }); isleMarksTint(isleColours());
}
function isleTintSoon(){ clearTimeout(isle.tinting); isle.tinting=setTimeout(()=>{ if(isle.t.busy||isle.held||isle.v!==undefined) return isleTintSoon(); isleMarksTint(isleSkyOf(isleColours())); },900); }
function isleMarksTint(C,near){ // the light of the hour. near: only on what is in the picture; the rule for all costs a stop, so it waits until nobody pulls
  const n=C.n, v={m0:isleBlend(C.w0,C.w1,.5),m1:isleBlend([252,251,246],[128,143,168],n),m2:isleBlend([206,208,206],[92,106,130],n),m3:isleBlend([134,121,107],[44,50,60],n),m4:isleBlend([92,104,114],[158,134,98],isleClamp(n*1.3)),m5:isleBlend([104,80,58],[116,92,70],n),'m-lean':isleBlend([154,134,111],[52,56,64],n),'m-wood':isleBlend([150,104,66],[132,98,62],n),'m-egg':isleBlend([255,251,240],[250,232,194],n),'m-shell':isleBlend([168,158,138],[126,112,92],n),'m-bush':isleSnowed(isleBlend([96,122,82],[30,44,46],n),C,.75),'m-eye':n>.35?[232,48,38]:[92,30,28],m6:isleBlend([176,176,168],[78,90,110],n),m7:[30,36,42],m8:isleBlend([217,131,48],[178,112,60],n),m9:isleSnowed(isleBlend([84,78,72],[16,23,34],n),C,.8),'m-arm':isleBlend([112,96,80],[150,156,176],.8*n),'m-red':isleBlend([226,72,56],[214,76,62],n),'m-red2':isleBlend([185,52,42],[160,54,46],n),'m-blue':isleBlend([63,103,150],[88,122,170],n),'m-skin':isleBlend([235,192,158],[216,176,146],n),'m-hair':isleBlend([255,255,255],[236,236,230],n),'m-hat':isleBlend([226,189,106],[212,174,92],n),'m-sand':isleBlend(C.shore,C.land,.12)};
  const list=Object.entries(v).map(([k,c])=>['--'+k,isleRgb(k==='m0'||k==='m-eye'?c:isleTint(c,C,.8))]), css=list.map(q=>q.join(':')).join(';'), marks=isle.lent||(isle.lent=new Set());
  if(near){ const on=!isle.at.trim()&&!isle.mid?isle.map.querySelectorAll('.isle-mark'):isle.secs.filter(s=>s.el&&s.el.isNear).flatMap(s=>[...s.el.querySelectorAll('.isle-mark,.vanes')]); on.forEach(e=>{ list.forEach(q=>e.style.setProperty(...q)); marks.add(e); }); isleTintSoon(); return; }
  if(marks.size){ marks.forEach(e=>list.forEach(q=>e.style.removeProperty(q[0]))); marks.clear(); } if(css===isle.tint) return; isle.tint=css; let e=document.getElementById('isleTint'); if(!e){ e=document.createElement('style'); e.id='isleTint'; document.head.append(e); e.sheet.insertRule('.isle-mark,.vanes{}',0); } e.sheet.cssRules[0].style.cssText=css;
}
// Land lies on both sides of this road. Only in Sag Harbor does one see water, behind the houses, where Main Street runs down to the wharf.
function isleFront(s){ s.front=s.name==='Sag Harbor'?'harbor':'land'; }
function isleWork(g,x,y,w,C){ // a small work boat, out for bay scallops: the boat that stays in the water all winter
  const n=c=>isleRgb(isleNight(c,C,.6)); g.save(); g.translate(x,y); g.scale(w/48,w/48); g.fillStyle=n([238,238,232]); g.beginPath(); g.moveTo(-25,-9); g.lineTo(8,-9); g.quadraticCurveTo(20,-11,29,-16); g.quadraticCurveTo(24,1,16,3); g.lineTo(-22,3); g.closePath(); g.fill(); g.fillStyle=n([54,92,122]); g.fillRect(-23.6,-1,43,4); g.fillStyle=n([246,246,240]); g.fillRect(-4,-25,15,16); g.fillStyle=n([96,104,112]); g.fillRect(-6.5,-27.5,20,3); g.fillStyle=C.n>.35?'#ffd58a':n([120,156,178]); g.fillRect(4,-22,5.5,6); g.fillRect(-2,-22,4,6); g.strokeStyle=n([96,104,112]); g.lineWidth=1.6; g.lineCap='round'; g.beginPath(); g.moveTo(-17,-9); g.lineTo(-17,-31); g.lineTo(-6,-24); g.moveTo(4,-28); g.lineTo(4,-37); g.stroke(); g.restore();
}
function isleBoats(g,s,C){ const k=isle.k, hy=isle.hy, deep=isle.f-52*k-hy; [[.3,.24,.38,1],[.66,.13,.26,-1],[.84,.7,.6,-1],[.16,.66,.5,1]].forEach(([a,b,z,dir],i)=>{ if(deep<90*k&&i>1) return; if(isleLeafless()){ if(i===(deep<90*k?0:2)) isleWork(g,isleClamp(s.tw*a,98*k,s.tw-98*k),hy+deep*b,44*z*k,C); return; } ISLE_DRAW.boat(g,isleClamp(s.tw*a,b>.5?98*k:0,b>.5?s.tw-98*k:s.tw),hy+deep*b,44*z*k,C,0,{dir,i},true); }); }
function isleHarbor(g,s,C){
  const k=isle.k, w=s.tw, hy=isle.hy, foot=isle.f-52*k, deep=foot-hy, land=isleBlend(C.land,[8,14,20],.12*C.n), dark=isleSunlit(isleBlend(land,[14,30,26],.34+.16*C.n),C,'wood'), shore=(t,left)=>{ const b=Math.sin(t*7)*7*k+Math.sin(t*17)*3*k; return left?(16+62*(1-t)*(1-t))*k+b:w-(14+70*(1-t)*(1-t))*k-b; };
  g.fillStyle=isleRgb(isleBlend(C.w0,C.w1,.5)); if(C.day){ const q=g.createLinearGradient(0,hy,0,foot); [[0,.5-.36*C.day],[.4,.5],[1,.5+.4*C.day]].forEach(([a,b])=>q.addColorStop(a,isleRgb(isleBlend(C.w0,C.w1,b)))); g.fillStyle=q; } g.beginPath(); for(let i=0;i<=30;i++) g.lineTo(shore(i/30,true),hy+1+deep*i/30); for(let i=30;i>=0;i--) g.lineTo(shore(i/30,false),hy+1+deep*i/30); g.closePath(); g.fill();
  const wood=(x,y,z,col)=>{ if(x<z*.66) return; g.fillStyle=isleRgb(col); g.beginPath(); g.ellipse(x,y-z*.4,z*.66,z*.56,0,0,7); g.fill(); }, far=isleBlend(dark,C.sky[2],.34-.1*C.n);
  for(let x=60*k,i=0;x<w-60*k;x+=5.4*k,i++) wood(x,hy+2,(6+2.4*Math.sin(i*1.7)+1.6*Math.sin(i*.6))*k,far); // North Haven, across the harbor
  [[0,8],[.1,9],[.24,11],[.42,13],[.62,16]].forEach(([t,z],i)=>[true,false].forEach(l=>{ for(let j=0;j<3;j++) wood(shore(t,l)+(l?-1:1)*(j*z*.8+2)*k,hy+deep*t+(3+j%2*2)*k,(z+Math.sin(i*3+j*2)*2)*k,isleBlend(dark,C.sky[2],Math.max(.04,.28-t*.5))); }));
  [[.3,.24,.38,1],[.66,.13,.26,-1],[.86,.7,.6,-1],[.13,.66,.5,1]].forEach(([a,b,z,dir],i)=>{ if(deep<90*k&&i>1) return; ISLE_DRAW.boat(g,w*a,hy+deep*b,44*z*k,C,0,{dir,i},true); });
}
function isleMarkAt(x,y){ let best=null, d=99; (isle.dots||[]).forEach(o=>{ const k=Math.hypot(o.x-x,o.y-y); if(k<o.r&&k<d){ d=k; best=o; } }); if(!best) return null; const near=isleOnHouse(x,y)||isle.houses.some(h=>{ const p=isleSee(isleHome(),...h.at); return p&&Math.hypot(p[0]-x,p[1]-6-y)<d; }); return near?null:best; } // a town that is nearer wins
function isleEgg(el,calm){ // on the road the duck lays one at each tap: three, and then it only quacks
  const e=[...el.querySelectorAll('.egg')].find(q=>!q.laid); if(!e) return; e.laid=true; if(calm) return e.setAttribute('opacity','1');
  el.firstElementChild.animate([{transform:'none'},{transform:'scale(1.03,.95)',offset:.3},{transform:'scale(.98,1.04)',offset:.6},{transform:'none'}],{duration:620,delay:420,easing:'ease-in-out'});
  const d=-42-e.dataset.x, turn=(x,a,y=0,z=1)=>({transform:`translate(${x.toFixed(1)}px,${y}px) rotate(${a.toFixed(0)}deg) scale(${z})`}); // from under the tail onto the grass, and there it rolls as far as it is round
  e.animate([{opacity:0,...turn(d,d*8,-9,.4)},{opacity:1,...turn(d-1,d*8,-7,.85),offset:.14},{opacity:1,...turn(d*.86,d*7,.6),offset:.3},{opacity:1,...turn(0,-14),offset:.76},{opacity:1,...turn(0,8),offset:.89},{opacity:1,transform:'none'}],{duration:1500,delay:760,fill:'forwards',easing:'ease-out'});
}
function isleMarkTap(id,el){
  const m=ISLE_MARKS.find(q=>q.id===id), said=t(m.say).split('|'), n=(m.n=(m.n===undefined?-1:m.n)+1)%said.length, q=s=>el.querySelector(s), calm=isleCalm(), run=(s,k,ms,o)=>{ const e=q(s); if(!e||calm) return; e.getAnimations().forEach(a=>a.cancel()); e.animate(k,{duration:ms,easing:'ease-in-out',...o}); }; let wait=0;
  if(id==='duck'){ const times=1+(n===1); run('.head',[{transform:'none'},{transform:'rotate(-13deg) translateY(-1px)',offset:.35},{transform:'rotate(5deg)',offset:.75},{transform:'none'}],480,{iterations:times}); run('.jaw',[{transform:'none'},{transform:'rotate(24deg)',offset:.4},{transform:'none',offset:.8},{transform:'none'}],480,{iterations:times}); wait=90; if(el.closest('.isle-sec')) isleEgg(el,calm); }
  if(id==='mill'){ run('.wheel',[{transform:'none'},{transform:'rotate(-540deg)'}],3800,{easing:'cubic-bezier(.35,0,.25,1)'}); run('.drops',[{opacity:0,transform:'none'},{opacity:.95,transform:'translateY(-5px)'},{opacity:0,transform:'translateY(4px)'}],560,{iterations:5,delay:300}); }
  if(id==='museum'){ run('.art',[{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'translateY(-10px)',offset:.08},{opacity:1,transform:'translateY(-31px)',offset:.2,easing:'linear'},{opacity:1,transform:'translateY(-31px)',offset:.84},{opacity:0,transform:'translateY(-4px)'}],3900); wait=560; }
  if(id==='bridge'){ const at=(p,i,a)=>{ const b=isleDeck[Math.min(i+1,40)], c=isleDeck[Math.max(0,i-1)], r=Math.atan2(b[1]-c[1],b[0]-c[0])*180/Math.PI; return `translate(${p[0].toFixed(1)}px,${(p[1]-2.2).toFixed(1)}px) rotate(${r.toFixed(1)}deg) scaleX(${a})`; }, there=isleDeck.slice(1,38).map((p,i)=>({transform:at(p,i+1,1),opacity:i<1?0:1,offset:i/36*.44})), end=isleDeck[37], back=isleDeck.slice(1,38).reverse().map((p,i)=>({transform:at(p,37-i,-1),opacity:i>35?0:1,offset:.6+i/36*.4}));
    run('.car',[...there,{transform:at(end,37,1),opacity:1,offset:.56},...back],5600,{easing:'linear'}); wait=calm?0:2500; }
  if(id==='rider'){ run('.trot',[{transform:'none'},{transform:'rotate(-9deg) translateY(-5px)',offset:.25},{transform:'rotate(3deg)',offset:.5},{transform:'rotate(-6deg) translateY(-4px)',offset:.75},{transform:'none'}],640,{iterations:3}); run('.claw',[{transform:'none'},{transform:'rotate(-20deg)'},{transform:'none'}],320,{iterations:6}); run('.wave',[{transform:'none'},{transform:'rotate(26deg)'},{transform:'none'}],480,{iterations:4}); }
  if(id==='talkhouse'){ run('.note',[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translate(-3px,6px) rotate(-10deg)',offset:.3},{opacity:1,transform:'translate(3px,-4px) rotate(10deg)',offset:.7},{opacity:0,transform:'translateY(-14px)'}],1300,{iterations:2}); run('.note.b',[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translate(3px,4px) rotate(10deg)',offset:.4},{opacity:0,transform:'translate(-2px,-14px)'}],1300,{iterations:2,delay:240}); }
  if(id==='beacon') run('.flash',[{opacity:0,transform:'scaleX(.2)'},{opacity:1,transform:'none',offset:.3},{opacity:1,transform:'none',offset:.6},{opacity:0,transform:'scaleX(.2)'}],700,{iterations:3});
  if(id==='swords'){ run('.parry',[{transform:'none'},{transform:'rotate(-24deg)'},{transform:'rotate(9deg)'},{transform:'none'}],420,{iterations:5}); run('.parry.back',[{transform:'none'},{transform:'rotate(22deg)'},{transform:'rotate(-9deg)'},{transform:'none'}],420,{iterations:5,delay:60}); }
  if(id==='steel'){ run('.sway',[{transform:'none'},{transform:'rotate(14deg)',offset:.25},{transform:'rotate(-14deg)',offset:.75},{transform:'none'}],760,{iterations:3}); run('.spin',[{transform:'none'},{transform:'rotate(360deg)'}],1150,{iterations:2}); }
  isleHush(); isle.quip=setTimeout(()=>isleQuip(m,el,said[n]),wait);
}
function isleQuip(m,el,text){ // what it says, for three seconds, over its head
  const home=isle.mid?isle.over:el.parentElement, e=document.createElement('p'), b=el.getBoundingClientRect(), a=home.getBoundingClientRect(), edge=isle.el.getBoundingClientRect(), k=b.width/m.box[2], seen=b.right>edge.left+20&&b.left<edge.right-20, tip=m.tip||(m.id==='duck'?-m.box[0]+44:m.id==='mill'?-m.box[0]+4:m.box[2]/2), art=m.id==='museum'&&!isleCalm(); if(!seen||!b.width) return; e.className='isle-quip'; e.setAttribute('role','status'); e.innerHTML=`<b>${esc(text).replace(/\. (?=.)/g,'.<br>')}</b>${m.name?`<small>${esc(m.name)}</small>`:''}`; home.append(e);
  const w=e.offsetWidth, x=b.left-a.left+(art?-m.box[0]-21:tip)*k, y=b.top-a.top-(art?27*k:5)-(m.lift||0)*k, left=isleClamp(x-w/2,edge.left-a.left+10,edge.right-a.left-10-w); e.style.cssText=`left:${left.toFixed(1)}px;top:${y.toFixed(1)}px;--tip:${isleClamp(x-left,16,w-16).toFixed(1)}px`;
  if(!isleCalm()) e.animate([{opacity:0,transform:'translateY(-100%) scale(.5)'},{opacity:1,transform:'translateY(-100%) scale(1.06)',offset:.65},{opacity:1,transform:'translateY(-100%)'}],{duration:340,easing:'ease-out'});
  isle.quip=setTimeout(()=>{ if(isleCalm()) return e.remove(); e.animate([{opacity:1},{opacity:0}],{duration:380,fill:'forwards'}).onfinish=()=>e.remove(); },3000);
}
function isleHush(){ isleTaleOff(); clearTimeout(isle.quip); const e=isle.el.querySelector('.isle-quip'); if(e) e.remove(); }
/* ---- the end of the road ----
   After East Hampton no place of ours follows, but the road goes on: past the dunes of Napeague to Montauk Point, where the island ends in the open ocean. */
function isleNapeague(g,s,C,part){
  if(part!=='back') return; const L=isleLie(C), k=L.k, a=s.tw+150*k, sand=isleSnowed(isleNight([232,214,172],C,.8),C,.75), grass=isleLeafless()?isleBlend(L.wood,[196,170,104],.62*(1-C.n)):isleBlend(L.wood,[150,160,90],.35*(1-C.n));
  isleStrew(g,s.tw+30*k,a+40*k,C,171,[.16,.26,.4,.56],null,.5);
  [[.2,20,120],[.24,150,90],[.36,70,150],[.42,190,90],[.6,20,130],[.64,130,150]].forEach(([u,x,w],i)=>{ const X=a+x*k, W=w*k, H=(10+34*u)*k, Y=L.y(u)+4*k; if(X-W*.72<0||X+W*.76>s.w) return; /* a dune that doesn't fit whole stays away */ { const c=isleBlend(sand,L.haze,isleClamp(.5-u*.6)), q=g.createLinearGradient(0,Y-H,0,Y); q.addColorStop(0,isleRgb(c)); q.addColorStop(.5,isleRgb(c)); q.addColorStop(1,isleRgb(c,0)); g.fillStyle=q; } const rise=t=>Math.exp(-Math.pow((t+.1)*3.1,2))*.8+Math.exp(-Math.pow((t-.24)*4.4,2))*(.34+.3*isleOdd(i,183)); g.beginPath(); g.moveTo(X-W*.72,Y); for(let t=-.72;t<=.76;t+=.04) g.lineTo(X+W*t,Y-H*rise(t)*isleClamp((.76-Math.abs(t))*6)); g.lineTo(X+W*.76,Y); g.fill();
    g.strokeStyle=isleRgb(isleBlend(grass,L.haze,isleClamp(.4-u*.6))); g.lineWidth=(.7+u)*k; g.beginPath(); for(let j=0;j<16;j++){ const q=isleOdd(j,i+181)-.5, r=isleOdd(j,i+191), x0=X+q*W*.8, y0=Y-H*rise(q*.8)*(.7+r*.26), z=(4+9*u)*k; [-.4,0,.45].forEach(v=>{ g.moveTo(x0,y0+1*k); g.quadraticCurveTo(x0+v*z*.3,y0-z*.6,x0+v*z,y0-z); }); } g.stroke(); });
  isleStrew(g,a,a+190*k,C,177,[.3,.5],(x,u)=>isleOdd(Math.round(x/(30*k)),u*10|0)<.4,.7);
}
function isleMontauk(g,s,C,part){
  const L=isleLie(C), k=L.k, X=s.tw+530*k, n=C.n, D=L.D, foot=L.y(.8), top=L.y(.56), end=s.w+10; if(part==='water') return isleBeacon(g,X-22*k,top+3*k,Math.min(150*k,D*.6),C); if(part==='road') return isleTheEnd(g,s,C,X,end); if(part!=='back') return;
  // the ocean, up to the horizon and on to the right
  const coast=u=>X+(-176+Math.pow(u/.8,1.5)*262+Math.sin(u*19)*7)*k, sea=(e,col)=>{ g.fillStyle=col; g.beginPath(); g.moveTo(end,L.hy-1); for(let i=0;i<=26;i++){ const u=.84*i/26; g.lineTo(coast(u)-e*(.3+u)*isleClamp((u-.07)*12)*k,L.y(u)+(i?0:-1)); } g.lineTo(end,L.y(.84)+3*k); g.fill(); };
  const q=g.createLinearGradient(0,L.hy,0,L.y(.84)), sky=C.sky[2]; q.addColorStop(0,isleRgb(isleBlend(C.w0,sky,.3))); q.addColorStop(.3,isleRgb(isleBlend(C.w0,C.w1,.4))); q.addColorStop(1,isleRgb(C.w1));
  // out there nothing stands on the horizon
  { const a=coast(0)-6*k, h=g.createLinearGradient(a,0,a+70*k,0); h.addColorStop(0,isleRgb(sky,0)); h.addColorStop(1,isleRgb(sky)); g.fillStyle=h; g.fillRect(a,L.hy-11*k,end-a,11.5*k); }
  sea(9,isleRgb(isleNight([228,210,168],C,.8))); sea(3.4,isleRgb(isleBlend(C.w1,[255,255,255],.5-.28*n))); sea(0,q);
  g.strokeStyle=isleRgb([255,255,255],.34-.18*n); g.lineCap='round'; for(let i=0;i<30;i++){ const u=.06+isleOdd(i,201)*.68, x=coast(u)+(24+isleOdd(i,202)*330)*k, z=(5+22*u)*k; if(x>end) continue; g.lineWidth=(.6+u)*k; g.beginPath(); g.moveTo(x,L.y(u)); g.quadraticCurveTo(x+z*.5,L.y(u)-2.4*u*k,x+z,L.y(u)); g.stroke(); }
  [[.14,-96,.34,1],[.27,150,.62,-1]].forEach(([u,x,z,dir],i)=>isleLeafless()?i&&isleWork(g,X+x*k,L.y(u),44*z*k,C):ISLE_DRAW.boat(g,X+x*k,L.y(u),44*z*k,C,0,{dir,i},true));
  // the bluff: green on top, washed out below, great stones at its foot
  const hill=isleSnowed(isleBlend(isleBlend(L.land,isleLeafless()?[150,146,96]:[96,150,84],.35*(1-n)),[14,34,32],.1*n),C,.85), clay=isleSnowed(isleNight([190,150,106],C,.82),C,.25), l=X-190*k, r=X+128*k;
  g.fillStyle=isleRgb(clay); g.beginPath(); g.moveTo(X+20*k,top+2*k); g.quadraticCurveTo(X+92*k,top+2*k,X+104*k,top+14*k); g.lineTo(r,foot+8*k); g.lineTo(X-10*k,foot+8*k); g.fill();
  g.fillStyle=isleRgb(hill); g.beginPath(); g.moveTo(l,L.y(.86)); g.quadraticCurveTo(X-120*k,top+10*k,X-56*k,top+1*k); g.quadraticCurveTo(X,top-2*k,X+92*k,top+2*k); g.quadraticCurveTo(X+106*k,top+5*k,X+99*k,top+15*k); g.quadraticCurveTo(X+72*k,top+22*k,X+84*k,foot-14*k); g.quadraticCurveTo(X+64*k,foot-4*k,X+76*k,foot+12*k); g.lineTo(X+76*k,L.F); g.lineTo(l,L.F); g.fill();
  g.fillStyle=isleRgb(L.land); g.beginPath(); g.moveTo(l-40*k,L.F); g.lineTo(l-10*k,L.y(.85)); g.quadraticCurveTo(X-40*k,L.y(.82),X+90*k,L.y(.86)); g.quadraticCurveTo(X+118*k,L.y(.88),X+126*k,L.F); g.lineTo(l-40*k,L.F); g.fill();
  for(let i=0;i<17;i++){ const v=isleOdd(i,211), x=X+(66+i*3.4)*k, y=foot+(4+v*9+i*.25)*k, z=(5+v*4.4)*k; g.fillStyle=isleRgb(isleNight(v<.5?[150,146,138]:[122,120,116],C,.8)); g.beginPath(); g.moveTo(x-z*.6,y); g.lineTo(x-z*.42,y-z*.66); g.lineTo(x+z*.2,y-z*.8); g.lineTo(x+z*.62,y-z*.3); g.lineTo(x+z*.6,y); g.fill(); }
  isleStrew(g,l-6*k,X-84*k,C,213,[.66],null,.3); for(let i=0;i<9;i++) isleLeaves(g,X+(-150+i*24+isleOdd(i,215)*12)*k,L.y(.84)+isleOdd(i,216)*5*k,(12+isleOdd(i,217)*9)*k,isleBlend(L.wood,L.land,.2));
}
// The tip: the road turns round, the land runs out in sand, and in front, behind and beside it there is only the ocean. In the picture from further away (isleBeach) the same shore goes on down to the beach.
const isleSands=()=>{ const m=ISLE_OUT, top=isle.f+isle.street+15*isle.k, h=(isle.H-isle.hy-isleDrop())/m+isle.hy-top, Y=h*m, b=isleClamp(isle.rail-20-isleFoot()-isleDrop(),64,150), a=b-isleClamp(b*.55,38,66), c=b+isleClamp((Y-b)*.28,34,62); return {top,h,Y,a,b,c}; };
function isleTip(y){ const k=isle.k, y0=isle.hy+(isle.f-isle.hy)*.84, y1=isle.f+isle.street*.3, S=isleSands(), Ys=S.top+S.c/ISLE_OUT; if(y<y1) return (106+30*tmEase(y0,y1,y))*k; const t=isleClamp((y-y1)/(Ys-y1)); return (136-300*(1-Math.sqrt(1-t*t)))*k; } // how far the land reaches at this height
function isleOcean(C,y){ const S=isleSands(), a=isle.hy+(isle.f-isle.hy)*.84, k=isleClamp((y-a)/(S.top+S.c/ISLE_OUT-a)); return isleBlend(C.w1,isleBlend(isleNight([48,112,150],C,.86),C.w1,.4),k); }
function isleSurf(g,X,y0,y1,at,wide,C,z,scale=1,ends=false){ // the shore from y0 to y1: sand, then water, then the white edge; at: from the road's measure to the picture's
  const P=[]; for(let i=0;i<=40;i++){ const y=y0+(y1-y0)*i/40; P.push([X+isleTip(y)+Math.sin(y/19)*1.6*isle.k,y]); } const line=by=>{ g.beginPath(); P.forEach(([x,y])=>g.lineTo(...at(x+by,y))); }, sand=isleSnowed(isleNight([236,216,170],C,.7),C,.5), foam=isleNight([250,250,246],C,.6), near=isleNight([96,164,178],C,.84), region=()=>{ line(0); g.lineTo(...at(wide,y1)); g.lineTo(...at(wide,y0)); g.closePath(); };
  g.lineJoin='round'; g.lineCap='round'; [[17,isleBlend(sand,[90,70,50],.12)],[13,sand]].forEach(([w,c])=>{ g.fillStyle=isleRgb(c); g.beginPath(); P.forEach(([x,y])=>g.lineTo(...at(x+2,y))); [...P].reverse().forEach(([x,y])=>g.lineTo(...at(x-w*isle.k*Math.min(1,(y-y0)/(70*isle.k),ends?(y1-y)/(60*isle.k)+.05:1)*z/isle.k*(1/scale),y))); g.closePath(); g.fill(); });
  { const [,a]=at(0,y0), [,b]=at(0,y1), q=g.createLinearGradient(0,a,0,b); [0,.5,1].forEach(t=>q.addColorStop(t,isleRgb(isleOcean(C,y0+(y1-y0)*t)))); g.fillStyle=q; region(); g.fill(); }
  g.save(); region(); g.clip(); [[74,.16],[46,.24],[22,.34]].forEach(([w,o])=>{ g.strokeStyle=isleRgb(near,o); g.lineWidth=w*z; line(0); g.stroke(); }); [[2,3.4,.95],[13,1.6,.5],[27,1.2,.28]].forEach(([by,w,o])=>{ g.strokeStyle=isleRgb(foam,o*(1-.35*C.n)); g.lineWidth=w*z; line(by); g.stroke(); });
  g.strokeStyle=isleRgb([255,255,255],.3-.16*C.n); g.lineWidth=1.3*z; g.beginPath(); for(let i=0;i<46;i++){ const y=y0+(y1-y0)*isleOdd(i,231), x=X+isleTip(y)+(40+isleOdd(i,232)*620)*isle.k, l=(9+isleOdd(i,233)*15)*isle.k; if(x+l>wide) continue; const [p,q]=at(x,y), [e]=at(x+l,y); g.moveTo(p,q); g.quadraticCurveTo((p+e)/2,q-2.4*z,e,q); } g.stroke(); g.restore();
}
function isleTheEnd(g,s,C0,X,end){
  const C=isleFresh(C0), k=isle.k, F=isle.f, S=isle.street, n=C.n, land=isleSunlit(isleBlend(C.land,[8,14,20],.12*n),C,'near'), r=S/2, e=X+50*k, m=F+r;
  g.fillStyle=isleRgb(land); g.beginPath(); g.rect(e,F-2,end-e,S+34*k); g.moveTo(e,F); g.arc(e,m,r,-Math.PI/2,Math.PI/2); g.lineTo(e,F); g.fill('evenodd'); // where the road turns round
  g.strokeStyle=isleRgb(isleBlend([232,230,220],[74,82,94],n)); g.lineWidth=3; g.lineCap='butt'; g.beginPath(); g.moveTo(e-1,F); g.arc(e,m,r,-Math.PI/2,Math.PI/2); g.stroke();
  for(let i=0;i<10;i++) isleLeaves(g,e+(-2+i*6.6)*k,F+S+(27+i%3*5-Math.abs(i-4)*.6)*k,(20-i*.9+isleOdd(i,241)*7)*k,isleBlend(isleNight([88,132,82],C,.8),land,.2));
  { const D=F-isle.hy, a=isle.hy+D*.62, b=isle.hy+D*.86, q=g.createLinearGradient(0,isle.hy,0,isle.hy+D*.84); q.addColorStop(0,isleRgb(isleBlend(C0.w0,C0.sky[2],.3))); q.addColorStop(.3,isleRgb(isleBlend(C0.w0,C0.w1,.4))); q.addColorStop(1,isleRgb(C0.w1)); g.fillStyle=q; g.beginPath(); g.moveTo(X+112*k,a); g.lineTo(end+4,a); g.lineTo(end+4,b+3*k); g.lineTo(X+124*k,b+3*k); g.quadraticCurveTo(X+123*k,isle.hy+D*.8,X+98*k,isle.hy+D*.795); g.lineTo(X+106*k,isle.hy+D*.7); g.fill(); } // no bank and no hedge out there
  isleSurf(g,X,F-(F-isle.hy)*.16,isle.H,(x,y)=>[x,y],end+4,C,k);
  for(let i=0;i<11;i++){ const v=isleOdd(i,251), y=isle.hy+(F-isle.hy)*(.8+i*.0085)+v*2*k, x=X+(100+22*Math.sqrt(i/10)+v*5)*k, z=(5+isleOdd(i,253)*4.6)*k; g.fillStyle=isleRgb(isleNight(v<.5?[158,152,142]:[128,124,118],C,.8)); g.beginPath(); g.moveTo(x-z*.6,y); g.lineTo(x-z*.42,y-z*.6); g.lineTo(x+z*.2,y-z*.74); g.lineTo(x+z*.62,y-z*.3); g.lineTo(x+z*.6,y); g.fill(); } // the great stones that hold the point
  // a small wooden sign, for whoever drove all the way
  const x=X+103*k, y=F+3*k, w=60*k, h=20*k; g.fillStyle=isleRgb(isleNight([122,94,66],C,.7)); g.fillRect(x-1.7*k,y-31*k,3.4*k,31*k); g.save(); g.translate(x,y-31*k); g.rotate(-.045); g.fillStyle=isleRgb(isleNight([250,247,238],C,.38)); g.beginPath(); g.roundRect(-w/2,-h/2,w,h,3.4*k); g.fill(); g.strokeStyle=isleRgb(isleNight([200,55,45],C,.3)); g.lineWidth=1.3*k; g.beginPath(); g.roundRect(-w/2+2*k,-h/2+2*k,w-4*k,h-4*k,2*k); g.stroke(); g.fillStyle=isleRgb(isleNight([178,42,34],C,.24)); g.font=`600 ${12*k}px Newsreader,serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText('The End',0,.8*k); g.restore();
}
function isleBeacon(g,x,y,h,C){ // the lighthouse: white, with one broad dark red band, a black lantern, and the keepers' long shingled house beside it
  const z=h/100, n=C.n, on=isleClamp((n-.15)*1.6), white=isleNight([248,246,238],C,.5), red=isleNight([112,44,40],C,.45), black=isleNight([42,46,52],C,.5), shingle=isleNight([116,104,92],C,.62), trim=isleNight([244,242,234],C,.55), roof=isleNight([92,96,102],C,.7), P=(col,a)=>{ g.fillStyle=isleRgb(col); g.beginPath(); a.forEach(([p,q],i)=>i?g.lineTo(p,q):g.moveTo(p,q)); g.fill(); }, at=v=>9.4-3.6*v/74; g.save(); g.translate(x,y); g.scale(z,z);
  if(on){ const q=g.createRadialGradient(0,-84,2,0,-84,46); q.addColorStop(0,`rgba(255,240,196,${.62*on})`); q.addColorStop(1,'rgba(255,240,196,0)'); [[-1,150],[1,150]].forEach(([d,l])=>{ const b=g.createLinearGradient(0,0,d*l,0); b.addColorStop(0,`rgba(255,240,196,${.5*on})`); b.addColorStop(1,'rgba(255,240,196,0)'); g.fillStyle=b; g.beginPath(); g.moveTo(0,-86); g.lineTo(d*l,-104); g.lineTo(d*l,-74); g.lineTo(0,-82); g.fill(); }); g.fillStyle=q; g.fillRect(-46,-130,92,92); }
  P(shingle,[[5,0],[5,-17],[53,-17],[53,0]]); P(roof,[[3,-17],[8,-25],[50,-25],[55,-17]]); g.fillStyle=isleRgb(isleNight([150,84,66],C,.6)); [[12,4],[45,4]].forEach(([p,w])=>g.fillRect(p,-30,w,7)); g.strokeStyle='rgba(0,0,0,.14)'; g.lineWidth=.5; g.beginPath(); for(let v=-15;v<0;v+=2.6){ g.moveTo(5,v); g.lineTo(53,v); } g.stroke();
  [-14.6,-7].forEach((v,j)=>{ for(let i=0;i<7;i++){ const p=9+i*6.3; if(j&&i===3) continue; g.fillStyle=isleRgb(trim); g.fillRect(p-.6,v-.6,4.2,5.6); g.fillStyle=n>.3&&(i+j)%3?`rgba(255,212,132,${.5+.4*n})`:isleRgb(isleNight([84,104,122],C,.6)); g.fillRect(p,v,3,4.4); } }); P(trim,[[27,0],[27,-8],[33,-8],[33,0]]);
  P(white,[[-at(0),0],[-at(74),-74],[at(74),-74],[at(0),0]]); P(red,[[-at(24),-24],[-at(50),-50],[at(50),-50],[at(24),-24]]); P(isleBlend(white,[20,28,44],.16),[[at(0)*.34,0],[at(74)*.34,-74],[at(74),-74],[at(0),0]]); P(isleBlend(red,[14,14,22],.2),[[at(24)*.34,-24],[at(50)*.34,-50],[at(50),-50],[at(24),-24]]);
  g.fillStyle=isleRgb(black); [[-2,-64],[-2,-40],[-2,-12]].forEach(([p,q])=>g.fillRect(p,q,2.6,4.4)); g.fillRect(-9,-76.6,18,2.8); g.fillRect(-7,-79.4,14,1); for(let i=0;i<6;i++) g.fillRect(-7+i*2.7,-79.4,.6,3); g.fillStyle=on?isleRgb(isleBlend([226,236,240],[255,238,184],on)):isleRgb([204,222,230]); g.fillRect(-4.6,-89,9.2,12.4); g.fillStyle=isleRgb(black); [-4.6,-1.7,1.2,4].forEach(p=>g.fillRect(p,-89,.7,12.4)); g.beginPath(); g.moveTo(-6,-88.6); g.quadraticCurveTo(-5,-95.6,0,-96.6); g.quadraticCurveTo(5,-95.6,6,-88.6); g.fill(); g.beginPath(); g.arc(0,-98,1.5,0,7); g.fill();
  g.strokeStyle=isleRgb(trim); g.lineWidth=.9; g.beginPath(); g.moveTo(66,3); g.lineTo(66,-44); g.stroke(); [0,1,2,3,4].forEach(i=>{ g.fillStyle=isleRgb(isleNight(i%2?[244,242,234]:[186,50,48],C,.5)); g.fillRect(66.4,-43.6+i*1.9,13,1.9); }); g.fillStyle=isleRgb(isleNight([40,62,120],C,.4)); g.fillRect(66.4,-43.6,5.6,5.4); g.restore();
}
/* ---- the way between two towns ----
   What one really drives past, in the order in which it comes, from the open map (Montauk Highway eastward). Behind the
   houses one looks north, in front of them south. x and w are points on the ride, in the phone's own measure; the miles
   are shortened, the order is not. Things get smaller towards the horizon the way they do from a car window. */
const ISLE_SCENES={ // how a village looks: what its houses are built of, and the row of shops behind the restaurants; way: what comes after it. clear: no trees by the road there. stops: where the ride may come to rest
  'Westhampton':{homes:['white','shingle','grey','white'],shops:['shingle','white','cream'],low:true,way:{to:'Riverhead',w:532,paint:[[isleEastQuogue,0],[islePineland,183],[isleRails,183]],clear:[[0,532]],life:[['swords',64]],deep:[[410,525]],bare:[[430,500]],stops:[124,226,404],lamps:[366],names:[[226,'East Quogue'],[422,'The Pine\nBarrens']]}},
  'Riverhead':{homes:['white','brick','cream','grey'],shops:['brick','cream','brick','white'],way:{to:'Hampton Bays',w:212,sign:-15,deep:[[96,212]],bare:[[108,206]],paint:[[isleCreek,-250]],clear:[[0,212]],marks:[['duck',66]],life:[['ducklings',146]],stops:[104],lamps:[186],names:[[66,'The Big Duck']]}},
  'Hampton Bays':{homes:['white','shingle','cream','grey'],shops:['white','shingle','cream'],low:true,way:{to:'Southampton',w:394,paint:[[isleLevel,-119],[isleHills,-309],[isleCanal,-119]],clear:[[0,394]],marks:[['rider',194]],life:[['truck',318]],deep:[[-120,394]],bare:[[6,250]],stops:[190],lamps:[],names:[[95,'Shinnecock Canal'],[258,'Shinnecock Hills']]}},
  'Southampton':{homes:['white','shingle','white','grey'],shops:['brick','white','cream','brick'],way:{to:'Sag Harbor',w:990,paint:[[isleVines,-75],[isleFields,-180],[isleWaterMill,-140],[isleBridgehampton,-212],[isleSteeple,0]],clear:[[0,990]],marks:[['museum',161],['mill',338],['steel',926]],life:[['stand',557],['antiques',734]],stops:[130,300,470,592,715,905],lamps:[263],names:[[161,'Parrish Art Museum'],[338,'Water Mill'],[755,'Bridgehampton'],[926,'Millstone Road']]}},
  'Sag Harbor':{harbor:true,shops:['brick','white','grey','cream'],way:{to:'East Hampton',w:402,back:0,sign:104,paint:[[isleTurnpike,-226],[isleCinema,-40],[isleGreen,-295]],clear:[[0,402]],life:[['horse',211]],stops:[204],lamps:[],names:[[335,'Gardiner Windmill']]}},
  'East Hampton':{homes:['shingle','white','shingle','white'],shops:['white','shingle','brick','cream'],last:{w:440,end:'Montauk',deep:[[180,2000]],bare:[[396,2000]],paint:[[isleNapeague,-100],[isleMontauk,-220]],clear:[[0,440]],marks:[['talkhouse',64]],life:[['surfer',172]],stops:[110,310],lamps:[],names:[[64,'Amagansett'],[156,'Napeague'],[292,'Montauk Point Lighthouse']]}}};
const ISLE_STUFF={white:[236,234,226],cream:[240,214,150],grey:[140,172,190],shingle:[160,146,126],brick:[190,92,70],slate:[92,98,106],bark:[104,88,72]};
const isleOdd=(i,j)=>{ const v=Math.sin(i*127.1+j*311.7)*43758.5453; return v-Math.floor(v); };
const isleNight=(c,C,k=.8,calm=1)=>isleSnowed(isleDull(isleBlend(isleTint(c,C,calm),[22,31,45],k*C.n),C),C,c===ISLE_STUFF.slate?.66:0); // a slate roof takes the snow
function isleFresh(C){ if(C.fresh) return C; const d=1-C.n, D=C.day; if(D===1) return {...C,fresh:true,land:isleSunlit(C.land,C,'mid')}; const F={...C,fresh:true,land:isleBlend(C.land,isleBlend([40,78,70],[150,190,112],d),.42+.2*d),w0:isleBlend(C.w0,[70,150,190],.5*d),w1:isleBlend(C.w1,[86,166,200],.5*d)}; F.land=isleSunlit(F.land,C,'mid'); if(D){ F.w0=isleBlend(F.w0,C.w0,D); F.w1=isleBlend(F.w1,C.w1,D); } return F; } // the ride is more colourful than the map
function isleLie(C){ const land=isleBlend(C.land,[8,14,20],.12*C.n), hy=isle.hy, D=isle.f-hy; return {k:isle.k,hy,D,F:isle.f,land,haze:isleSunlit(isleBlend(land,C.sky[2],.34-.1*C.n),C,'far'),near:isleSunlit(land,C,'near'),wood:isleSunlit(isleBlend(isleBlend(land,[62,118,78],.7*(1-C.n)),[14,34,32],.1+.3*C.n),C,'wood'),y:u=>hy+D*u}; }
const isleTwigs=[]; // three bare trees, one high and one wide at the foot (0,0): the wood, and its fine twigs
function isleBareTree(g,x,y,z,col){
  if(!isleTwigs.length) [3,8,14].forEach(seed=>{ const thick=new Path2D(), thin=new Path2D(), fine=new Path2D(); let n=seed*7; const R=()=>isleOdd(++n,seed), grow=(x,y,a,l,d)=>{ const X=x+Math.sin(a)*l, Y=y-Math.cos(a)*l, p=d<1?thick:d<3?thin:fine; p.moveTo(x,y); p.quadraticCurveTo(x+Math.sin(a*.7)*l*.5,y-Math.cos(a*.7)*l*.5,X,Y); if(d<4) (d?[-1,1]:[-1,.1,1]).forEach(q=>grow(X,Y,a+q*(.36+R()*.34),l*(.62+R()*.16),d+1)); }; grow(0,0,(R()-.5)*.1,.33,0); isleTwigs.push([thick,thin,fine]); });
  const lum=col[0]*.3+col[1]*.55+col[2]*.15, W=isle.frost, wood=W?[lum*.66,lum*.64,lum*.63]:[lum*.86,lum*.78,lum*.72], T=isleTwigs[Math.floor(z*13)%3], small=z<13*isle.k; g.save(); g.translate(x,y); g.scale(z,z); g.lineCap='round';
  g.fillStyle=isleRgb(W?[lum*.9,lum*.9,lum*.91]:[lum*1.06,lum*.97,lum*.9],small?.62:.3); g.beginPath(); g.ellipse(0,-.62,.42,.4,0,0,7); g.ellipse(.3,-.46,.27,.27,0,0,7); g.ellipse(-.3,-.46,.27,.27,0,0,7); g.fill(); // the twigs, from afar, are a haze
  g.strokeStyle=isleRgb(wood); if(small){ g.lineWidth=.09; g.beginPath(); g.moveTo(0,0); g.lineTo(0,-.5); g.moveTo(0,-.26); g.lineTo(-.22,-.62); g.moveTo(0,-.3); g.lineTo(.22,-.66); g.stroke(); } else { g.lineWidth=.07; g.stroke(T[0]); g.lineWidth=.03; g.stroke(T[1]); g.lineWidth=.013; g.stroke(T[2]); if(W){ g.translate(-.008,-.018); g.strokeStyle=isleRgb(isleSnowy(W),.9*W.snow); g.lineWidth=.02; g.stroke(T[1]); g.lineWidth=.009; g.stroke(T[2]); } } g.restore();
}
const isleTurned=(col,z)=>{ const l=col[0]*.3+col[1]*.55+col[2]*.15, v=(z*7.3)%1; return isleBlend(col,v<.34?[l*1.5,l*1.05,l*.5]:v<.62?[l*1.42,l*.78,l*.46]:[l*1.05,l*1.02,l*.62],l<60?.3:isleMix(.8,.5,isleClamp((l-110)/60))); }; // gold, rust, and some still green
const isleEver=col=>{ if(!isleLeafless()) return col; const l=col[0]*.3+col[1]*.55+col[2]*.15; return isleBlend(col,[l*.66,l*1.02,l*.8],.9); }; // pines and cedars, among the bare ones
function isleLeaves(g,x,y,z,col){ if(isle.back) return isleNote('tree',x,y,z*.72,z*.76,z*1.04,(g,x)=>isleLeaves(g,x,y,z,col)); if(isleLeafless()) return isleBareTree(g,x,y,z*1.04,col); if(isleFall()) col=isleTurned(col,z); g.fillStyle=isleRgb(col); g.beginPath(); const W=isle.frost, cap=(a,b,c,d)=>{ g.moveTo(x+a*z+c*z,y-b*z); g.ellipse(x+a*z,y-b*z,c*z,d*z*(.4+.6*W.snow),0,0,7); }, white=()=>{ g.fillStyle=isleRgb(isleBlend(col,isleSnowy(W),.4+.5*W.snow)); g.beginPath(); }; if(z<9*isle.k){ g.ellipse(x,y-z*.42,z*.66,z*.48,0,0,7); g.fill(); if(W){ white(); cap(0,.68,.48,.23); g.fill(); } return; } g.ellipse(x,y-z*.5,z*.5,z*.54,0,0,7); g.ellipse(x+z*.4,y-z*.32,z*.36,z*.38,0,0,7); g.ellipse(x-z*.38,y-z*.3,z*.34,z*.35,0,0,7); g.fill(); if(W){ white(); cap(0,.82,.4,.24); cap(.43,.55,.26,.16); cap(-.42,.5,.24,.15); g.fill(); } }
function isleCedar(g,x,y,z,col){ if(isle.back) return isleNote('tree',x,y,z*.27,z*.27,z*1.25,(g,x)=>isleCedar(g,x,y,z,col)); col=isleEver(col); g.fillStyle=isleRgb(col); g.beginPath(); g.moveTo(x-z*.27,y); g.quadraticCurveTo(x-z*.26,y-z*.7,x,y-z*1.25); g.quadraticCurveTo(x+z*.26,y-z*.7,x+z*.27,y); g.fill(); const W=isle.frost; if(W){ g.fillStyle=isleRgb(isleBlend(col,isleSnowy(W),.4+.5*W.snow)); g.beginPath(); [[0,1.1,.06,.15],[-.05,.8,.12,.08],[.05,.5,.15,.08],[-.05,.22,.17,.07]].forEach(([a,b,c,d])=>{ g.moveTo(x+(a+c)*z,y-b*z); g.ellipse(x+a*z,y-b*z,c*z,d*z*(.4+.6*W.snow),0,0,7); }); g.fill(); } }
function isleCottage(g,x,y,w,stuff,C,lit,far,haze){ // a house of the village, seen from the street in front
  if(isle.back) return isleNote('house',x,y,w*.56,w*.56,w,(g,x)=>isleCottage(g,x,y,w,stuff,C,lit,far,haze));
  const h=w*.5, r=w*.36, wall=isleBlend(isleNight(ISLE_STUFF[stuff],C),haze,far), roof=isleBlend(isleNight(ISLE_STUFF.slate,C,.86),haze,far), l=x-w/2;
  g.fillStyle=isleRgb(wall); g.fillRect(l,y-h,w,h); g.fillStyle=isleRgb(roof); g.beginPath(); g.moveTo(l-w*.05,y-h); g.lineTo(l+w*.13,y-h-r); g.lineTo(l+w*.87,y-h-r); g.lineTo(l+w*1.05,y-h); g.fill(); g.fillRect(l+w*.7,y-h-r*1.35,w*.08,r*.6); isleRim(g,C,[[l-w*.05,y-h],[l+w*.13,y-h-r],[l+w*.87,y-h-r],[l+w*1.05,y-h]],w*.07);
  if(w<10*isle.k) return; const gx=l+w*.27; g.beginPath(); g.moveTo(gx-w*.2,y-h+.5); g.lineTo(gx,y-h-r*.86); g.lineTo(gx+w*.2,y-h+.5); g.fill(); g.fillStyle=isleRgb(wall); g.beginPath(); g.moveTo(gx-w*.15,y-h+.6); g.lineTo(gx,y-h-r*.62); g.lineTo(gx+w*.15,y-h+.6); g.fill();
  g.fillStyle=lit&&C.n>.35?`rgba(255,205,120,${.62*C.n*(1-far*.6)})`:isleRgb(isleBlend(wall,[40,52,64],.45)); [.14,.34,.62,.8].forEach((p,i)=>{ if(lit&&i%2) return; g.fillRect(l+w*p-w*.05,y-h*.68,w*.1,h*.36); }); if(lit){ g.fillStyle=isleRgb(isleBlend(wall,[40,52,64],.45)); [.34,.8].forEach(p=>g.fillRect(l+w*p-w*.05,y-h*.68,w*.1,h*.36)); }
}
function isleGround(g,s,C,from,to,x0=0){ // open land from the horizon to the road, softly out of the fields and back into them
  const L=isleLie(C), q=g.createLinearGradient(0,L.hy,0,L.F); q.addColorStop(0,isleRgb(L.haze)); q.addColorStop(.45,isleRgb(L.land)); if(C.day) q.addColorStop(1,isleRgb(L.near)); g.fillStyle=q; const soft=90*L.k; if(!from&&!to){ const [a,b]=isle.only; g.fillRect(Math.max(0,a),L.hy+2,Math.min(s.w,b)-Math.max(0,a),L.F-L.hy); return; }
  for(let x=0;x<s.w;x+=6){ if(x+6<=isle.only[0]||x>=isle.only[1]) continue; const a=Math.min(from?isleClamp((x-x0-10)/soft):1,to?isleClamp((s.w-x-10)/soft):1); if(a<=0) continue; g.globalAlpha=a; g.fillRect(x,L.hy+2,Math.min(6,s.w-x),L.F-L.hy); } g.globalAlpha=1;
}
function isleVillage(g,x0,x1,C,scene,seed,off=0){ // a few roofs and round trees behind the main street
  const L=isleLie(C), k=L.k, T=[]; [.24,.42,.66].forEach((u,i)=>{ const z=66*k*u; let x=x0+isleOdd(seed,i)*z; for(let j=0;x<x1;j++){ const r=isleOdd(j+seed*31,i+3), y=u+(isleOdd(j,i+seed*3)-.5)*u*.14;
    if(r<.42&&x-x0>40*k&&x1-x>60*k){ const w=z*1.02; T.push({h:1,x:x+w/2,y,w,m:scene.homes[Math.floor(r*997)%scene.homes.length],lit:isleOdd(j,i+seed)>.3}); x+=w*1.25; } else { const w=z*(.9+isleOdd(j,i+5)*.5); if(isleOdd(j,i+17)>.2) T.push({x:x+w*.5,y:y+u*.03,w}); x+=w*(1+isleOdd(j,i+14)*.5); } } });
  isle.base+=off;
  T.sort((a,b)=>a.y-b.y).forEach(o=>{ if(o.x+off+o.w<isle.only[0]||o.x+off-o.w>isle.only[1]) return; const far=isleFades(C,o.y,.5); o.h?isleCottage(g,o.x,L.y(o.y),o.w,o.m,C,o.lit,far,L.haze):isleLeaves(g,o.x,L.y(o.y),o.w,isleBlend(L.wood,L.haze,far)); }); isle.base-=off;
}
function isleShops(g,x0,x1,C,scene,seed,end=1e9){ // the shops on the main street itself, a row behind the restaurants
  const k=isle.k, y=isle.f-8*k; let x=x0; for(let j=0;x<x1&&end-x>26*k;j++){ const r=isleOdd(j,seed), w=Math.min((44+r*18)*k,end-x), h=(scene.low?27+r*9:42+isleOdd(j,seed+2)*13)*k, wall=isleNight(ISLE_STUFF[scene.shops[(j+seed)%scene.shops.length]],C,.7), dark=isleBlend(wall,[24,32,42],.5), on=C.n>.3&&isleOdd(j,seed+4)>.25, glass=on?`rgba(255,206,122,${.35+.5*C.n})`:isleRgb(dark);
    g.fillStyle=isleRgb(wall); g.fillRect(x,y-h,w,h+8*k); if(scene.low&&r>.4){ g.fillStyle=isleRgb(isleNight(ISLE_STUFF.slate,C,.8)); g.beginPath(); g.moveTo(x-2*k,y-h); g.lineTo(x+w*.5,y-h-15*k); g.lineTo(x+w+2*k,y-h); g.fill(); isleRim(g,C,[[x-2*k,y-h],[x+w*.5,y-h-15*k],[x+w+2*k,y-h]],3*k); } else { g.fillStyle=isleRgb(isleBlend(wall,[255,255,250],.2*(1-C.n)+.1)); g.fillRect(x-1*k,y-h-2.6*k,w+2*k,3.4*k); g.fillRect(x,y-h+4*k,w,.8*k); isleRim(g,C,[[x,y-h-2.6*k],[x+w,y-h-2.6*k]],3.4*k); }
    if(!scene.low) for(let i=0;i<3;i++){ const X=x+w*(i+.5)/3, Y=y-h+9*k; g.fillStyle=on&&isleOdd(j,i+seed)>.4?glass:isleRgb(dark); g.fillRect(X-2.9*k,Y,5.8*k,9*k); g.fillStyle=isleRgb(isleNight([88,140,84],C,.6)); g.fillRect(X-4*k,Y+9*k,8*k,2.4*k); if(!isleIn(501,1031)) continue; const c=ISLE_BLOOM[(j+seed)%4][0]; g.fillStyle=isleRgb(isleSnowed(isleBlend(c,[34,40,74],.3*C.n),C,.93)); g.beginPath(); [-2.6,0,2.6].forEach(q=>{ g.moveTo(X+q*k+1.5*k,Y+8.8*k); g.arc(X+q*k,Y+8.8*k,1.5*k,0,7); }); g.fill(); }
    g.fillStyle=glass; g.fillRect(x+w*.1,y-18*k,w*.32,14*k); g.fillRect(x+w*.58,y-18*k,w*.32,14*k); x+=w+1*k; }
}
function isleStrew(g,x0,x1,C,seed,rows,keep,cedars){ // loose woods, a row here and there
  const L=isleLie(C), k=L.k; rows.filter((u,i)=>rows.length<3||i%2).forEach((u,i)=>{ let x=x0; for(let j=0;x<x1;j++){ const r=isleOdd(j+i*17,seed), z=(12+52*u)*k*(.76+r*.5), y=L.y(u)+isleOdd(j,seed+i)*7*k*u; if(x>isle.only[0]-60*k&&x<isle.only[1]+60*k&&isleOdd(j,seed+i+30)>.16&&(!isle.lane||x>=isle.lane[0]&&x<isle.lane[1])&&(!keep||keep(x,u))) (r<(cedars||.15)?isleCedar:isleLeaves)(g,x,y,z,isleBlend(L.wood,L.haze,isleFades(C,u,.46))); x+=z*(.74+isleOdd(j,seed+7)*.7); } });
}
// Hydrangeas, the flower of every garden out here: in bloom from June to September, faded in the fall, dry heads on bare canes in winter, green in May.
const ISLE_BLOOM=[[[86,126,218],[132,164,238]],[[150,112,214],[186,152,234]],[[232,120,166],[246,166,196]],[[238,240,236],[255,255,255]],[[92,150,226],[214,160,226]]];
function isleHydrangea(g,x,y,w,C,hue){ const h=w*.56, bare=isleLeafless(), full=isleIn(608,930), [a,b]=full?ISLE_BLOOM[hue%ISLE_BLOOM.length]:bare?[[176,152,120],[196,172,138]]:[[198,152,164],[180,188,146]], dim=c=>isleSnowed(isleBlend(isleTint(c,C),[34,40,74],.3*C.n),C,.93); /* under snow every blossom is a snowball */ g.fillStyle=isleRgb(isleSunlit(isleBlend(isleBlend(C.land,[54,112,66],.8),[12,34,34],.5*C.n),C,'hedge')); g.beginPath();
  if(bare){ g.strokeStyle=isleRgb(isleNight([122,102,80],C,.75)); g.lineWidth=.026*w; g.lineCap='round'; [[-.36,.42],[-.2,.66],[-.04,.8],[.12,.72],[.27,.62],[.39,.38]].forEach(([p,q])=>{ g.moveTo(x+p*w*.35,y); g.quadraticCurveTo(x+p*w*.8,y-q*h*.5,x+p*w,y-q*h); }); g.stroke(); [[-.36,.42,.075],[-.2,.66,.085],[-.04,.8,.09],[.12,.72,.08],[.27,.62,.085],[.39,.38,.07]].forEach(([p,q,r],i)=>{ g.fillStyle=isleRgb(dim(i%2?b:a)); g.beginPath(); g.arc(x+p*w,y-q*h,r*w,0,7); g.fill(); if(C.snow){ g.fillStyle=isleRgb(isleSnowy(C)); g.beginPath(); g.ellipse(x+p*w,y-(q+.09)*h,r*w,r*w*.6*(.3+.7*C.snow),0,0,7); g.fill(); } }); return; }
  g.ellipse(x,y-h*.42,w*.5,h*.46,0,0,7); g.ellipse(x-w*.26,y-h*.26,w*.27,h*.3,0,0,7); g.ellipse(x+w*.27,y-h*.26,w*.26,h*.3,0,0,7); g.fill();
  [[-.34,.36,.13],[-.16,.62,.145],[.05,.8,.14],[.25,.6,.14],[.38,.33,.12],[-.03,.42,.15],[.02,.58,.15],[.17,.26,.125],[-.2,.2,.12]].forEach(([p,q,r],i)=>{ if(isleIn(501,607)) return; const X=x+p*w, Y=y-q*h, R=r*w; g.fillStyle=isleRgb(dim(i%3===1?b:a)); g.beginPath(); g.arc(X,Y,R,0,7); g.fill(); g.fillStyle=isleRgb(dim(isleBlend(i%3===1?b:a,[255,255,255],.34))); g.beginPath(); for(let d=0;d<5;d++){ const A=d*1.257+i; g.moveTo(X+Math.cos(A)*R*.52+R*.17,Y+Math.sin(A)*R*.5-R*.1); g.arc(X+Math.cos(A)*R*.52,Y+Math.sin(A)*R*.5-R*.1,R*.17,0,7); } g.fill(); });
  if(C.snow){ g.fillStyle=isleRgb(isleSnowy(C)); g.beginPath(); [[.05,.93,.17],[-.17,.76,.15],[.26,.73,.14],[-.36,.47,.12],[.4,.44,.11]].forEach(([p,q,r])=>{ g.moveTo(x+(p+r)*w,y-q*h); g.ellipse(x+p*w,y-q*h,r*w,r*w*.55*(.3+.7*C.snow),0,0,7); }); g.fill(); } // a little cap on each, the bush looks out
}
// The Shinnecock Canal, 1.2 miles after Hampton Bays: the road goes over it, the railroad and the Sunrise Highway cross it further up.
const ISLE_LEVEL=[[.17,8,1.8,false],[.33,12,3,true]]; // how far off, how high, how thick; the second is the railroad
const isleLevelTone=(C,L,u,steel)=>isleBlend(isleNight(steel?[112,92,80]:[214,214,206],C,.75),L.haze,steel?.14:.3);
function isleLevel(g,s,C,part){ // the railroad and the Sunrise Highway: level across the land, on a low bank; in the east they go behind the hills
  if(part!=='back') return; const L=isleLie(C), k=L.k, a=s.tw-60*k, b=s.tw+366*k; ISLE_LEVEL.forEach(([u,up,thick,steel])=>{ const y=L.y(u), from=a+(steel?46:0)*k; g.fillStyle=isleRgb(isleBlend(isleBlend(L.haze,L.land,isleClamp(u/.45)),L.wood,.22)); g.beginPath(); g.moveTo(from,y-(up-thick)*k); g.lineTo(b,y-(up-thick)*k); g.lineTo(b,y+1.5*k); g.lineTo(from-6*k,y+1.5*k); g.fill(); g.fillStyle=isleRgb(isleLevelTone(C,L,u,steel)); g.fillRect(from,y-up*k,b-from,thick*k);
    const col=isleBlend(L.wood,L.haze,isleFades(C,u,.46)); [-16,4,-4].forEach((q,i)=>isleClump(g,from+q*k*(1+u),y+(3+i*1.5)*k,(i>1?46:38)*k*(.62+u),col)); });
}
function isleClump(g,x,y,z,col){ if(isle.back) return isleNote('clump',x,y,z*.72,z*.76,z*1.04,(g,x)=>isleLeaves(g,x,y,z,col)); }
function isleCanal(g,s,C,part){
  if(part==='road') return isleRailing(g,s,C);
  const L=isleLie(C), k=L.k, X=s.tw+214*k, V=u=>u>1?1+(u-1)*Math.min(1,L.D/(150*k)):u, /* this side of the road it widens no faster on a low phone, where the horizon is near */ x=u=>X-12*k*(1-V(u)), most=s.w-X-26*k, u0=Math.max(.02,isleShoreAt(s.x+X-11*k)-.008), uS=(isle.f+isle.street-isle.hy)/L.D, uE=Math.max(uS+.1,(isle.H-isle.hy)/L.D), hw=u=>Math.max(2*k,Math.min(60*k*V(u),most))+(u<.3?17*k*Math.exp(-(u-u0)/.02):0)+(u>uS?64*k*Math.pow((u-uS)/(uE-uS),1.7):0), S=isle.street, n=C.n, water=isleBlend(C.w0,C.w1,.5), wood=isleNight([128,112,92],C,.72), pale=isleNight([214,214,206],C,.76);
  const reach=(a,b)=>{ const q=g.createLinearGradient(0,L.y(a),0,L.y(b)); q.addColorStop(0,isleRgb(a<.5?C.day?isleBlend(C.w0,C.w1,.5-.36*C.day):water:isleBlend(water,C.sky[2],.06))); q.addColorStop(.6,isleRgb(isleBlend(water,C.sky[1],.1))); q.addColorStop(1,isleRgb(isleBlend(water,[8,20,40],.16))); g.fillStyle=q; const U=i=>a+(b-a)*(a<.5?i*i/576:i/24); g.beginPath(); for(let i=0;i<=24;i++) g.lineTo(x(U(i))-hw(U(i)),L.y(U(i))); for(let i=24;i>=0;i--) g.lineTo(x(U(i))+hw(U(i)),L.y(U(i))); g.fill();
    [-1,1].forEach(d=>{ g.fillStyle=isleRgb(wood); g.beginPath(); const t=u=>5*k*Math.min(u,1.4)*isleClamp((u-u0)/.08); for(let i=0;i<=24;i++) g.lineTo(x(U(i))+d*(hw(U(i))-.4*k),L.y(U(i))); for(let i=24;i>=0;i--) g.lineTo(x(U(i))+d*(hw(U(i))+t(U(i))),L.y(U(i))-t(U(i))); g.fill(); }); };
  const motor=(u,at,z,d)=>{ const y=L.y(u), X=x(u)+at*hw(u); g.save(); g.translate(X,y); g.scale(d*z*k/30,z*k/30); g.fillStyle=isleRgb(isleNight([248,248,244],C,.55)); g.beginPath(); g.moveTo(-15,-7); g.lineTo(17,-8.5); g.quadraticCurveTo(12,0,7,0); g.lineTo(-13,0); g.fill(); g.fillRect(-7,-13,11,6.5); g.fillStyle=isleRgb(isleNight([52,70,88],C,.6)); g.fillRect(-5,-12,8,3.4); g.fillRect(-14.6,-4.6,28,1.4); g.restore(); };
  if(part==='back'){ // what stands on its banks
    isleStrew(g,s.tw+20*k,X-20*k,C,41,[.14,.22,.32,.44,.58,.74]);
    isleStrew(g,X+20*k,s.tw+420*k,C,47,[.14,.21,.3]);
    return;
  }
  if(part==='water'){
    reach(u0,1);
    // the two bridges over it: Sunrise Highway, then the railroad
    ISLE_LEVEL.forEach(([u,up,thick,steel])=>{ const y=L.y(u), a=x(u)-hw(u)-2*k, b=x(u)+hw(u)+2*k; g.fillStyle=isleRgb(isleLevelTone(C,L,u,steel)); g.fillRect(a,y-up*k,b-a,thick*k); [.5,0,1].forEach(p=>{ if(b-a>18*k||p!==.5) g.fillRect(a+(b-a)*p-1.1*k,y-up*k,2.2*k,up*k); }); });
    // white houses with gables on the east bank, as they stand between the railroad and the road
    const low=Math.min(.64,1-116*k/L.D); [[low*.72,low*.97],[low,low/.64]].forEach(([u,z],q)=>{ if(low<.2) return; const w=30*k*z*1.15, y=L.y(u), l=x(u)+hw(u)+12*k*z, wall=isleBlend(isleNight([246,244,238],C,.74),L.haze,.16-.1*q), roof=isleNight([112,118,124],C,.84); g.fillStyle=isleRgb(isleNight([232,230,222],C,.76)); g.fillRect(l-7*k*z,y-1*k,w*3+12*k*z,4.5*k*z); for(let i=0;i<3;i++){ const a=l+i*w, h=22*k*z; g.fillStyle=isleRgb(roof); g.fillRect(a-1,y-h-8*k*z,w+2,9*k*z); g.fillStyle=isleRgb(isleNight([176,112,88],C,.8)); g.fillRect(a+w*.8,y-h-13*k*z,w*.13,8*k*z); g.fillStyle=isleRgb(wall); g.fillRect(a,y-h,w,h); g.beginPath(); g.moveTo(a+w*.02,y-h+.6); g.lineTo(a+w*.36,y-h-11*k*z); g.lineTo(a+w*.7,y-h+.6); g.fill(); g.strokeStyle=isleRgb(roof); g.lineWidth=1.5*k*z; g.beginPath(); g.moveTo(a-w*.03,y-h+1); g.lineTo(a+w*.36,y-h-12*k*z); g.lineTo(a+w*.75,y-h+1); g.stroke();
      for(let r=0;r<2;r++) for(let c=0;c<3;c++){ g.fillStyle=n>.35&&isleOdd(i*3+c,r+q*5)>.52?`rgba(255,208,126,${.75*n})`:isleRgb(isleBlend(wall,[44,60,76],.5)); g.fillRect(a+w*(.14+c*.29),y-h+(4+r*9.5)*k*z,w*.15,5.8*k*z); } } });
    if(!isleLeafless()){ motor(.6,.56,17,1); motor(.8,-.56,23,-1); } motor(.47,-.55,12,-1); g.strokeStyle=isleRgb(isleBlend(water,[255,255,255],.3),.7); g.lineWidth=1*k; g.beginPath(); { const y=L.y(.47), a=x(.47)-.55*hw(.47); g.moveTo(a+6*k,y); g.lineTo(a+15*k,y-3*k); g.moveTo(a+6*k,y+.6*k); g.lineTo(a+17*k,y+1.4*k); } g.stroke();
    return;
  }
  if(part!=='under') return; // under the road and on towards Shinnecock Bay
  const u1=(L.F+S-L.hy)/L.D, u2=(isle.H-L.hy)/L.D; reach(u1,u2);
  g.fillStyle=isleRgb([6,12,20],.42); g.beginPath(); g.moveTo(x(u1)-hw(u1),L.F+S); g.lineTo(x(u1)+hw(u1),L.F+S); g.lineTo(x(u1)+hw(u1)+4*k,L.F+S+13*k); g.lineTo(x(u1)-hw(u1)-4*k,L.F+S+13*k); g.fill();
  g.fillStyle=isleRgb(isleNight([176,176,168],C,.8)); g.fillRect(x(1)-hw(u1)-8*k,L.F+S-1*k,2*hw(u1)+16*k,6*k); [-.36,.36].forEach(p=>g.fillRect(x(1)+p*2*hw(u1)*.8-3*k,L.F+S+4*k,6*k,15*k));
  for(let i=0;i<5;i++){ const u=u1+(.2+i*.17), X1=x(u)-hw(u)-3*k; g.fillStyle=isleRgb(wood); g.fillRect(X1,L.y(u)-15*k,3*k,16*k); }
}
function isleRailing(g,s,C){ const k=isle.k, X=s.tw+214*k, a=X-74*k, b=X+74*k, F=isle.f; g.fillStyle=isleRgb(isleNight([214,214,206],C,.7)); g.fillRect(a,F-10*k,b-a,1.8*k); g.fillRect(a,F-6*k,b-a,1*k); for(let x=a;x<=b+1;x+=(b-a)/14) g.fillRect(x-.8*k,F-10*k,1.6*k,10*k); [a,b].forEach(x=>g.fillRect(x-2.4*k,F-13*k,4.8*k,13*k)); }
// The Shinnecock Hills, and on top of them the old windmill of Southampton that stands on the college grounds, seen to the north of the road.
function isleHills(g,s,C,part){
  if(part!=='back') return; const L=isleLie(C), k=L.k, M=s.tw+556*k, up=4*k, hill=(x,c,z)=>Math.exp(-Math.pow((x-c)/z,2)), from=M-168*k, to=s.w+30*k;
  const rise=x=>Math.min(1.02,.9*hill(x,M,104*k)+.42*hill(x,M-150*k,84*k)+.36*hill(x,M+140*k,80*k))*isleClamp((x-from)/(60*k))*isleClamp((s.w+14*k-x)/(80*k)), low=L.y(.46), crest=L.hy-up, y=x=>low-(low-crest)*rise(x)/rise(M), dry=isleBlend(isleBlend(L.land,C.sky[2],.16-.04*C.n),[168,154,100],.3*(1-C.n)+.05);
  isleStrew(g,s.tw+372*k,s.w-150*k,C,53,[.12,.17],x=>Math.abs(x-M)>60*k);
  { const q=g.createLinearGradient(0,crest,0,low); q.addColorStop(0,isleRgb(dry)); q.addColorStop(.55,isleRgb(isleBlend(dry,L.land,.6))); q.addColorStop(1,isleRgb(L.land)); g.fillStyle=q; g.beginPath(); g.moveTo(from,low+2); for(let x=from;x<=to;x+=4) g.lineTo(x,y(x)); g.lineTo(to,low+2); g.fill(); }
  for(let i=0;i<46;i++){ const x=s.tw+(388+i*8.2)*k, d=Math.abs(x-M), v=isleOdd(i,61); if(x>s.w-(s.way.w>600?120:20)*k||x<from+14*k||d<34*k) continue; const down=.04+isleOdd(i,63)*.8, Y=y(x)+(low-y(x))*down, z=(8+v*7+down*9)*k; (isleOdd(i,62)<.4?isleCedar:isleLeaves)(g,x,Y+2*k,z,isleBlend(L.wood,L.haze,.24-.14*down)); }
  isleOldMill(g,M,crest+2*k,Math.min(72*k,(L.hy-(isle.inset||0))*.42),C); g.fillStyle=isleRgb(isleBlend(L.wood,L.haze,.08)); g.beginPath(); for(let i=-4;i<=4;i++) g.ellipse(M+i*4.6*k,crest+3.4*k,4*k,(4.4+isleOdd(i+9,3)*1.6)*k,0,0,7); g.fill();
  isleStrew(g,s.tw+384*k,s.w-130*k,C,59,[.42,.53,.67],(x,u)=>isleOdd(Math.round(x/(26*k)),u*10|0)<.74,.34);
  [[70,.5,'shingle']].forEach(([d,u,m],i)=>isleCottage(g,M+d*k,L.y(u),58*k*u,m,C,i!==1,.1,L.haze));
}
function isleOldMill(g,x,y,h,C){ // a smock mill in grey shingles with a cap like a straw hat, a dormer and a small chimney
  const z=h/62, wall=isleNight([176,164,146],C,.5), shade=isleBlend(wall,[20,24,34],.3), cap=isleBlend(isleNight([134,120,100],C,.6),[0,0,0],.06), trim=isleNight([140,48,54],C,.62); g.save(); g.translate(x,y); g.scale(z,z);
  g.fillStyle=isleRgb(wall); g.beginPath(); g.moveTo(-16,0); g.lineTo(-11.4,-32); g.lineTo(11.4,-32); g.lineTo(16,0); g.fill(); g.fillStyle=isleRgb(shade); g.beginPath(); g.moveTo(7,0); g.lineTo(5.2,-32); g.lineTo(11.4,-32); g.lineTo(16,0); g.fill();
  g.strokeStyle=isleRgb([0,0,0],.12); g.lineWidth=.5; g.beginPath(); for(let i=1;i<9;i++){ const a=16-4.6*i/9; g.moveTo(-a,-32*i/9); g.lineTo(a,-32*i/9); } g.stroke();
  g.fillStyle=isleRgb(isleBlend(cap,[0,0,0],.2)); g.beginPath(); g.ellipse(0,-32,14.2,2.6,0,0,7); g.fill(); g.fillStyle=isleRgb(cap); g.beginPath(); g.moveTo(-14.2,-32); g.quadraticCurveTo(-9.5,-44,-1.6,-50); g.lineTo(2,-50); g.quadraticCurveTo(10,-43,14.2,-32); g.fill(); isleRim(g,C,[[-13.6,-33],[-8.4,-42.6],[-1.6,-49.6],[2,-49.6],[9,-42],[13.6,-33]],3.4); g.fillStyle=isleRgb(isleNight([196,176,140],C,.7)); g.fillRect(-1.2,-54.5,2.6,5.4);
  g.fillStyle=isleRgb(wall); g.fillRect(3.4,-41.6,6,8.2); g.fillStyle=isleRgb(trim); g.beginPath(); g.moveTo(2.4,-41.2); g.lineTo(6.4,-45.2); g.lineTo(10.4,-41.2); g.fill(); [[4.8,-39.8,3.2,3.8],[-3.4,-29,5.4,4.4],[6.4,-24,3.4,8]].forEach(([a,b,w,t])=>{ g.fillStyle=isleRgb(trim); g.fillRect(a-.7,b-.7,w+1.4,t+1.4); g.fillStyle=isleRgb(isleNight([74,92,112],C,.6)); g.fillRect(a,b,w,t); });
  g.restore(); /* its sails turn: ISLE_LIFE */
}
// A smock mill of the kind that still stands in Water Mill and East Hampton: eight sides of grey shingles, white windows, a round cap.
function isleWindmill(g,x,y,h,C,cone){
  const z=h/64, wall=isleNight([172,164,150],C,.62), shade=isleBlend(wall,[20,24,34],.28), white=isleNight([244,242,234],C,.6); g.save(); g.translate(x,y); g.scale(z,z);
  g.fillStyle=isleRgb(wall); g.beginPath(); g.moveTo(-15,0); g.lineTo(-9.5,-39); g.lineTo(9.5,-39); g.lineTo(15,0); g.fill(); g.fillStyle=isleRgb(isleBlend(wall,[255,255,255],.08)); g.beginPath(); g.moveTo(-15,0); g.lineTo(-9.5,-39); g.lineTo(-5,-39); g.lineTo(-8,0); g.fill(); g.fillStyle=isleRgb(shade); g.beginPath(); g.moveTo(8,0); g.lineTo(5,-39); g.lineTo(9.5,-39); g.lineTo(15,0); g.fill();
  g.strokeStyle=isleRgb([0,0,0],.1); g.lineWidth=.5; g.beginPath(); for(let i=1;i<11;i++){ const a=15-5.5*i/11; g.moveTo(-a,-39*i/11); g.lineTo(a,-39*i/11); } g.stroke();
  g.fillStyle=isleRgb(isleBlend(isleNight([128,118,104],C,.68),[0,0,0],.05)); g.beginPath(); if(cone){ g.moveTo(-11.6,-38.4); g.quadraticCurveTo(-7,-44,-1.4,-53); g.lineTo(1.4,-53); g.quadraticCurveTo(7,-44,11.6,-38.4); } else { g.moveTo(-10.8,-38.4); g.quadraticCurveTo(-11,-49,0,-50); g.quadraticCurveTo(11,-49,10.8,-38.4); } g.fill(); isleRim(g,C,cone?[[-10.6,-39.6],[-5.4,-46],[-1.4,-52.6],[1.4,-52.6],[5.4,-46],[10.6,-39.6]]:[[-10,-41.5],[-8,-46.6],[-4,-49.4],[0,-50],[4,-49.4],[8,-46.6],[10,-41.5]],3); if(cone) g.fillRect(-.5,-57,1,5);
  g.fillStyle=isleRgb(white); g.fillRect(-3.2,-10.5,6.4,10.5); [[-20,4.4,5.4],[-32,3.8,4.8]].forEach(([Y,w,q])=>g.fillRect(-w/2-.6,Y-.6,w+1.2,q+1.2)); g.fillStyle=isleRgb(isleNight([92,104,116],C,.6)); [[-20,4.4,5.4],[-32,3.8,4.8]].forEach(([Y,w,q])=>g.fillRect(-w/2,Y,w,q));
  g.restore(); // its sails turn: ISLE_LIFE.vanes
}
function islePine(g,x,y,z,col){ if(isle.back) return isleNote('tree',x,y,z*.3,z*.3,z,(g,x)=>islePine(g,x,y,z,col)); col=isleEver(col); const l=Math.sin(x*3.7)*.05*z; g.fillStyle=isleRgb(isleBlend(col,[70,52,40],.3)); g.fillRect(x-z*.03,y-z*.4,z*.06,z*.4); g.fillStyle=isleRgb(col); g.beginPath(); [[.34,.27,.13],[.52,.24,.13],[.7,.18,.12],[.87,.115,.11]].forEach(([h,w,q],i)=>{ const X=x+l*(i%2?1:-1); g.moveTo(X+z*w,y-z*h); g.ellipse(X,y-z*h,z*w,z*q,0,0,Math.PI*2); }); g.fill(); }
// A clipped privet hedge, taller than a person, with the shingled house one sees over it.
function isleHedge(g,a,b,y,h,C){ const leaf=isleSunlit(isleBlend(isleBlend(C.land,[52,84,54],.62),[10,20,22],.62*C.n),C,'hedge'), k=isle.k; g.fillStyle=isleRgb(leaf); g.beginPath(); g.moveTo(a,y); for(let x=a;x<=b;x+=2.5*k) g.lineTo(x,y-h+Math.sin(x*.8)*.4*k); g.lineTo(b,y); g.fill(); g.fillStyle=isleRgb(isleBlend(leaf,[255,255,255],.12*(1-C.n)+.03)); g.fillRect(a,y-h,b-a,1.8*k); }
function isleEstate(g,x,y,w,C,lit){ // y: the foot of the hedge
  if(isle.back) return isleNote('estate',x,y,w*.6,w*.6,w*.62,(g,x)=>isleEstate(g,x,y,w,C,lit));
  const k=isle.k, wall=isleNight([158,142,120],C), roof=isleNight([104,100,98],C,.86), white=isleNight([242,240,232],C), h=w*.3, Y=y-w*.06; g.fillStyle=isleRgb(roof); g.beginPath(); g.moveTo(x-w*.5,Y-h); g.lineTo(x-w*.42,Y-h-w*.2); g.lineTo(x+w*.42,Y-h-w*.2); g.lineTo(x+w*.5,Y-h); g.fill(); [-.3,.33].forEach(q=>g.fillRect(x+w*q,Y-h-w*.29,w*.05,w*.12)); g.fillStyle=isleRgb(wall); g.fillRect(x-w*.47,Y-h,w*.94,h);
  [-.27,.27].forEach(q=>{ g.fillStyle=isleRgb(roof); g.beginPath(); g.moveTo(x+w*(q-.16),Y-h+1); g.lineTo(x+w*(q-.1),Y-h-w*.14); g.lineTo(x+w*q,Y-h-w*.23); g.lineTo(x+w*(q+.1),Y-h-w*.14); g.lineTo(x+w*(q+.16),Y-h+1); g.fill(); g.fillStyle=isleRgb(wall); g.beginPath(); g.moveTo(x+w*(q-.13),Y-h+1); g.lineTo(x+w*(q-.082),Y-h-w*.12); g.lineTo(x+w*q,Y-h-w*.19); g.lineTo(x+w*(q+.082),Y-h-w*.12); g.lineTo(x+w*(q+.13),Y-h+1); g.fill(); });
  const pane=(X,Y,W,H,on)=>{ g.fillStyle=isleRgb(white); g.fillRect(X-W/2-.8*k,Y-.8*k,W+1.6*k,H+1.6*k); g.fillStyle=on&&C.n>.35?`rgba(255,208,126,${.75*C.n})`:isleRgb(isleNight([84,100,114],C,.7)); g.fillRect(X-W/2,Y,W,H); }; [-.27,.27].forEach((q,i)=>pane(x+w*q,Y-h-w*.1,w*.06,w*.075,lit&&i)); [-.38,-.2,.2,.38].forEach((q,i)=>pane(x+w*q,Y-h*.8,w*.07,h*.4,lit&&i!==1)); pane(x,Y-h*.84,w*.13,h*.44,lit);
  isleHedge(g,x-w*.72,x-w*.13,y,w*.17,C); isleHedge(g,x+w*.13,x+w*.72,y,w*.17,C); g.fillStyle=isleRgb(white); [-.12,.12].forEach(q=>g.fillRect(x+w*q-w*.018,y-w*.19,w*.036,w*.19)); for(let i=-4;i<=4;i++) g.fillRect(x+i*w*.024-w*.006,y-w*.11,w*.012,w*.11); g.fillRect(x-w*.11,y-w*.09,w*.22,w*.012); g.fillRect(x-w*.11,y-w*.035,w*.22,w*.012);
}
// Westhampton to Riverhead: along the bay to East Quogue, then up Route 104 through the Pine Barrens, over the tracks of the Long Island Rail Road.
function isleEastQuogue(g,s,C,part){ // a short main street of shingle and white, houses and round trees behind it
  const k=isle.k, X=s.tw+226*k, scene={homes:['shingle','white','grey','white'],shops:['white','shingle','cream'],low:true}; if(part==='back'){ isleStrew(g,s.tw+10*k,X+130*k,C,163,[.13,.2,.29],null,.2); isleVillage(g,s.tw+130*k,X+120*k,C,scene,4); } if(part!=='water') return;
  isleShops(g,X-66*k,X+18*k,C,scene,8,X+18*k); // and the green at the corner of Lewis Road, where bands play in July: a small stage under strings of bulbs
  const y=isle.f, x=X+62*k, n=C.n, wood=isleNight([176,132,88],C,.72), post=isleNight([92,74,58],C,.6), top=isleNight([214,72,56],C,.55), pale=isleNight([246,242,230],C,.6); g.fillStyle=isleRgb(isleNight([122,170,96],C,.8)); g.fillRect(X+20*k,y-4*k,86*k,4*k); g.fillStyle=isleRgb(wood); g.fillRect(x-25*k,y-10*k,50*k,7*k); g.fillStyle=isleRgb(isleBlend(wood,[0,0,0],.25)); for(let i=-2;i<=2;i++) g.fillRect(x+i*10*k-.4*k,y-10*k,.8*k,7*k);
  g.fillStyle=isleRgb(post); [-23,21].forEach(q=>g.fillRect(x+q*k,y-40*k,2*k,30*k)); for(let i=0;i<6;i++){ g.fillStyle=isleRgb(i%2?pale:top); g.beginPath(); g.moveTo(x+(-18+i*6)*k,y-52*k); g.lineTo(x+(-12+i*6)*k,y-52*k); g.lineTo(x+(-18+(i+1)*9-9)*k,y-38*k); g.lineTo(x+(-27+i*9)*k,y-38*k); g.fill(); }
  g.fillStyle=isleRgb(isleNight([60,66,84],C,.5)); [[-9,6],[9,6]].forEach(([q,z])=>g.fillRect(x+(q-z/2)*k,y-20*k,z*k,10*k)); g.strokeStyle=isleRgb(post); g.lineWidth=1*k; g.beginPath(); g.moveTo(x,y-10*k); g.lineTo(x,y-24*k); g.stroke(); g.fillStyle=isleRgb(isleNight([40,44,52],C,.4)); g.beginPath(); g.arc(x,y-25*k,1.9*k,0,7); g.fill();
  [[-24,-44],[24,44]].forEach(([a,b])=>{ const A=[x+a*k,y-40*k], B=[x+b*k,y-24*k]; g.fillStyle=isleRgb(post); g.fillRect(B[0]-.8*k,B[1],1.6*k,24*k); g.strokeStyle=isleRgb(post,.8); g.lineWidth=.6*k; g.beginPath(); g.moveTo(...A); g.quadraticCurveTo((A[0]+B[0])/2,Math.max(A[1],B[1])-2*k,...B); g.stroke(); for(let i=1;i<5;i++){ const t=i/5, px=A[0]*(1-t)*(1-t)+(A[0]+B[0])*t*(1-t)+B[0]*t*t, py=A[1]*(1-t)*(1-t)+2*(Math.max(A[1],B[1])-2*k)*t*(1-t)+B[1]*t*t; if(n>.2){ g.fillStyle=`rgba(255,206,120,${.3*n})`; g.beginPath(); g.arc(px,py,4.4*k,0,7); g.fill(); } g.fillStyle=n>.2?'#ffe3a0':isleRgb([255,248,226]); g.beginPath(); g.arc(px,py+.6*k,1.3*k,0,7); g.fill(); } });
}
function islePineland(g,s,C,part){
  if(part!=='back') return; const L=isleLie(C), k=L.k, X=s.tw+282*k; [.13,.2,.29,.4,.53,.68,.84].forEach((u,i)=>{ let x=s.tw+(150+i*6)*k; for(let j=0;x<s.w-(30+40*u)*k;j++){ const z=(12+58*u)*k*(.7+isleOdd(j,i+71)*.6), y=L.y(u)+isleOdd(j,i+77)*9*k*u; if(x>isle.only[0]-60*k&&x<isle.only[1]+60*k&&Math.abs(x-X+9*k*(1-u))>26*k*u+z*.3) isleOdd(j,i+90)<.5&&(isleOdd(j,i+80)<.8?islePine:isleLeaves)(g,x,y,isleOdd(j,i+80)<.7?z:z*.55,isleBlend(isleBlend(L.wood,L.haze,isleFades(C,u,.5)),[0,0,0],.1*isleOdd(j,i+83))); x+=z*(.42+isleOdd(j,i+86)*.4); } });
}
function isleRails(g,s,C,part){
  const L=isleLie(C), k=L.k, X=s.tw+282*k, most=s.w-X-12*k, x=u=>X-9*k*(1-Math.min(u,1.9)), hw=u=>Math.min(17*k*u,most-8*k), stone=isleNight([150,142,132],C,.8), tie=isleNight([96,80,68],C,.74), iron=isleNight([196,200,204],C,.55), S=isle.street, u1=(L.F+S-L.hy)/L.D, u2=(isle.H-L.hy)/L.D;
  const bed=(a,b)=>{ g.fillStyle=isleRgb(stone); g.beginPath(); g.moveTo(x(a)-hw(a),L.y(a)); g.lineTo(x(a)+hw(a),L.y(a)); g.lineTo(x(b)+hw(b),L.y(b)); g.lineTo(x(b)-hw(b),L.y(b)); g.fill(); g.fillStyle=isleRgb(tie); for(let u=a;u<b;u*=1.075) g.fillRect(x(u)-hw(u)*.8,L.y(u),hw(u)*1.6,Math.max(.6,3.4*k*u*u)); g.fillStyle=isleRgb(iron); [-.5,.5].forEach(q=>{ g.beginPath(); g.moveTo(x(a)+hw(a)*q,L.y(a)); g.lineTo(x(b)+hw(b)*q-1*k*b,L.y(b)); g.lineTo(x(b)+hw(b)*q+1*k*b,L.y(b)); g.fill(); }); };
  if(part==='water') bed(.012,1); if(part==='under') bed(u1,u2);
  if(part==='road'){ g.fillStyle=isleRgb(iron,.75); [-.5,.5].forEach(q=>{ g.beginPath(); g.moveTo(x(1)+hw(1)*q-1*k,L.F); g.lineTo(x(1)+hw(1)*q+1*k,L.F); g.lineTo(x(u1)+hw(u1)*q+1.2*k,L.F+S); g.lineTo(x(u1)+hw(u1)*q-1.2*k,L.F+S); g.fill(); });
    [-34,34].forEach(d=>{ const a=X+d*k, y=L.F, w=isleNight([246,246,242],C,.45); g.fillStyle=isleRgb(isleNight([190,194,198],C,.6)); g.fillRect(a-1.2*k,y-46*k,2.4*k,46*k); g.save(); g.translate(a,y-42*k); g.fillStyle=isleRgb(w); [.62,-.62].forEach(q=>{ g.save(); g.rotate(q); g.fillRect(-13*k,-2.1*k,26*k,4.2*k); g.restore(); }); g.restore(); g.fillStyle=isleRgb([18,20,24]); g.fillRect(a-9*k,y-29.4*k,18*k,1.6*k); [-7,7].forEach(q=>{ g.fillStyle=isleRgb([18,20,24]); g.beginPath(); g.arc(a+q*k,y-28.6*k,4*k,0,7); g.fill(); { const on=(q<0)===(d<0)&&C.n>.2; if(on){ g.fillStyle='rgba(255,70,56,.28)'; g.beginPath(); g.arc(a+q*k,y-28.6*k,8*k,0,7); g.fill(); } g.fillStyle=on?'#ff5a48':isleRgb([140,40,36]); g.beginPath(); g.arc(a+q*k,y-28.6*k,2.6*k,0,7); g.fill(); } }); }); }
}
// Riverhead to Hampton Bays: past the Big Duck in Flanders, then woods, and salt creeks that come in from the bay to the north.
const isleCreekAt=(X,u,k)=>X+Math.sin(u*13)*16*k*(.25+u)-20*k*(1-u);
function isleCreek(g,s,C,part){
  if(part==='road') return; const L=isleLie(C), k=L.k, X=s.tw+404*k, water=isleBlend(C.w0,C.w1,.5), marsh=isleSnowed(isleNight(isleLeafless()?[190,168,118]:[170,164,104],C,.86),C,.7), mid=u=>isleCreekAt(X,u,k), u0=Math.max(.03,isleShoreAt(s.x+mid(.05))-.006), hw=u=>(3+22*u*u+16*Math.exp(-(u-u0)/.022))*k, reed=u=>(9+21*u)*k*Math.sqrt(isleClamp((u-u0)/.16))+hw(u)*.8;
  if(part==='under'){ const S=isle.street, a=(L.F+S-L.hy)/L.D, b=(isle.H-L.hy)/L.D, far=mid(1), c=u=>far-(u-a)*34*k+Math.sin((u-a)*7)*7*k, wide=(e,h)=>{ g.beginPath(); for(let i=0;i<=14;i++) g.lineTo(c(a+(b-a)*i/14)-h(i/14)-e,L.y(a+(b-a)*i/14)); for(let i=14;i>=0;i--) g.lineTo(c(a+(b-a)*i/14)+h(i/14)+e,L.y(a+(b-a)*i/14)); g.fill(); }, h=t=>(21+13*t)*k; g.fillStyle=isleRgb(isleBlend(marsh,L.land,.3)); wide(9*k,h); g.fillStyle=isleRgb(isleBlend(water,C.w1,.4*(C.day||0))); wide(0,h); g.fillStyle=isleRgb([6,12,20],.34); g.beginPath(); g.moveTo(c(a)-22*k,L.F+S); g.lineTo(c(a)+22*k,L.F+S); g.lineTo(c(a)+22*k,L.F+S+8*k); g.lineTo(c(a)-22*k,L.F+S+8*k); g.fill(); return; }
  if(part==='back') return isleStrew(g,s.tw+16*k,s.w-60*k,C,91,[.13,.2,.29,.4,.53,.68],null,.3);
  const at=i=>u0+(1-u0)*i/36; g.fillStyle=isleRgb(isleBlend(marsh,L.haze,.25)); g.beginPath(); for(let i=0;i<=36;i++) g.lineTo(mid(at(i))-reed(at(i)),L.y(at(i))); for(let i=36;i>=0;i--) g.lineTo(mid(at(i))+reed(at(i)),L.y(at(i))); g.fill();
  { const q=g.createLinearGradient(0,L.y(u0),0,L.y(1)), far=C.day?isleBlend(C.w0,C.w1,.5-.36*C.day):water; q.addColorStop(0,isleRgb(far)); q.addColorStop(.5,isleRgb(isleBlend(water,C.sky[2],.14))); q.addColorStop(1,isleRgb(isleBlend(water,C.w1,.4*C.day))); g.fillStyle=q; } g.beginPath(); for(let i=0;i<=36;i++) g.lineTo(mid(at(i))-hw(at(i)),L.y(at(i))); for(let i=36;i>=0;i--) g.lineTo(mid(at(i))+hw(at(i)),L.y(at(i))); g.fill();
  g.strokeStyle=isleRgb(isleBlend(marsh,[30,40,24],.4)); g.lineWidth=.9*k; g.beginPath(); for(let i=0;i<70;i++){ const u=.24+isleOdd(i,93)*.7, d=isleOdd(i,94)<.5?-1:1, x=mid(u)+d*(hw(u)+isleOdd(i,95)*34*k*u), z=(3+9*u)*k; [-.3,0,.3].forEach(q=>{ g.moveTo(x,L.y(u)); g.lineTo(x+q*z,L.y(u)-z); }); } g.stroke();
}
// Southampton to Sag Harbor: vines, the Parrish, Water Mill with its pond and its two mills, open fields, Bridgehampton, and the turnpike through the woods.
function isleVines(g,s,C,part){
  if(part!=='back') return; const L=isleLie(C), k=L.k, a=s.tw+78*k, b=s.tw+362*k, v=s.tw+221*k, green=isleNight([10,11,0,1,2,3].includes(new LIDate().getMonth())?[150,118,72]:[96,134,70],C,.62), soil=isleSnowed(isleBlend(isleNight([168,158,118],C,.88),L.land,.45),C,.85);
  isleStrew(g,a-20*k,b+20*k,C,101,[.14,.2,.26]); const u0=.32, u1=.86, X=(x,u)=>v+(x-v)*(u/u1); g.fillStyle=isleRgb(soil); g.beginPath(); g.moveTo(X(a,u0),L.y(u0)); g.lineTo(X(b,u0),L.y(u0)); g.lineTo(b,L.y(u1)); g.lineTo(a,L.y(u1)); g.fill();
  g.fillStyle=isleRgb(isleSnowed(isleBlend(green,L.land,.12),C,.35)); for(let i=0;i<=16;i++){ const x=a+(b-a)*i/16, d=x<v?1:-1; g.beginPath(); g.moveTo(X(x,u0)-.7*d*k,L.y(u0)-3*k); g.lineTo(X(x,u0)+.7*d*k,L.y(u0)); g.lineTo(x+3.6*d*k,L.y(u1)); g.lineTo(x-3.6*d*k,L.y(u1)-11*k); g.fill(); }
  isleBarn(g,s.tw+176*k,L.y(.306),38*k,C,'shingle'); isleCedar(g,s.tw+206*k,L.y(.304),20*k,isleBlend(L.wood,L.haze,.2)); isleCedar(g,s.tw+216*k,L.y(.304),17*k,isleBlend(L.wood,L.haze,.24));
}
function isleBarn(g,x,y,w,C,m){ if(isle.back) return isleNote('barn',x,y,w*.57,w*.57,w*.78,(g,x)=>isleBarn(g,x,y,w,C,m)); const wall=isleNight(ISLE_STUFF[m],C), roof=isleNight(ISLE_STUFF.slate,C,.86), h=w*.5; g.fillStyle=isleRgb(wall); g.fillRect(x-w/2,y-h,w,h); g.fillStyle=isleRgb(roof); g.beginPath(); g.moveTo(x-w*.56,y-h+.5); g.lineTo(x-w*.4,y-h-w*.26); g.lineTo(x+w*.4,y-h-w*.26); g.lineTo(x+w*.56,y-h+.5); g.fill(); isleRim(g,C,[[x-w*.56,y-h+.5],[x-w*.4,y-h-w*.26],[x+w*.4,y-h-w*.26],[x+w*.56,y-h+.5]],w*.06); g.fillStyle=isleRgb(isleNight([240,238,230],C)); g.fillRect(x-w*.14,y-h*.76,w*.28,h*.76); g.fillStyle=isleRgb(isleBlend(wall,[0,0,0],.12)); g.fillRect(x-w*.115,y-h*.7,w*.23,h*.7); }
const ISLE_POND=.585;
function isleWaterMill(g,s,C,part){ // the pond lies right at the road, the windmill stands on the green (across the road; here on this side of it, so one sees it whole)
  const L=isleLie(C), k=L.k, X=s.tw+498*k; if(part==='water') return isleWindmill(g,s.tw+585*k,L.F-14*k,Math.min(84*k,L.D*.62),C,false); if(part!=='back') return;
  const water=isleBlend(C.w0,C.w1,.5), bank=isleNight([150,150,100],C,.86), pool=(e,col)=>{ g.fillStyle=isleRgb(col); g.beginPath(); for(let i=0;i<=48;i++){ const a=i/48*Math.PI*2, q=1+.09*Math.sin(a*3+1)+.05*Math.sin(a*5), u=ISLE_POND+Math.sin(a)*(.13+e*.012)*q; g.lineTo(X+Math.cos(a)*(94+e*3)*k*q*(.55+u*.62),L.y(u)); } g.fill(); };
  isleStrew(g,s.tw+398*k,s.tw+700*k,C,111,[.14,.2,.28,.37]); isleCottage(g,X-54*k,L.y(.4),28*k,'white',C,true,.15,L.haze); isleCottage(g,X+58*k,L.y(.39),27*k,'shingle',C,false,.16,L.haze);
  pool(1.6,isleBlend(bank,L.land,.3)); const q=g.createLinearGradient(0,L.y(ISLE_POND-.15),0,L.y(ISLE_POND+.15)); q.addColorStop(0,isleRgb(isleBlend(water,C.sky[2],.34))); q.addColorStop(1,isleRgb(isleBlend(water,[8,20,40],.1))); g.save(); pool(0,water); g.fillStyle=q; g.fill(); g.restore();
  g.strokeStyle=isleRgb(isleBlend(bank,[40,50,26],.35)); g.lineWidth=1*k; g.beginPath(); for(let i=0;i<34;i++){ const a=-.4+isleOdd(i,97)*3.9, u=ISLE_POND+Math.sin(a)*.14, x=X+Math.cos(a)*97*k*(.55+u*.62), z=(5+6*u)*k; [-.25,0,.25].forEach(q=>{ g.moveTo(x+isleOdd(i,98)*6*k,L.y(u)+1); g.lineTo(x+isleOdd(i,98)*6*k+q*z,L.y(u)-z); }); } g.stroke();
  isleStrew(g,X+112*k,X+250*k,C,117,[.52,.66]);
}
function isleSteeple(g,s,C,part){ if(part==='water') ISLE_DRAW.church(g,s.tw+38*isle.k,isle.f-10*isle.k,46*isle.k,C); } // the white church of Southampton
function isleField(g,P,q){ g.beginPath(); P.forEach((p,i)=>{ const a=P[(i+3)%4], b=P[(i+1)%4], t=(o,n)=>{ const l=Math.hypot(o[0]-p[0],o[1]-p[1])||1, z=Math.min(n,l/2)/l; return [p[0]+(o[0]-p[0])*z,p[1]+(o[1]-p[1])*z]; }, u=t(a,q), v=t(b,q); g.lineTo(...u); g.quadraticCurveTo(...p,...v); }); g.fill(); }
function isleFields(g,s,C,part){
  if(part==='back'){ const L=isleLie(C), k=L.k, a=s.tw+700*k, winter=[10,11,0,1,2,3].includes(new LIDate().getMonth()), crop=winter?[[176,160,118],[132,146,104]]:[[196,184,126],[120,148,98]]; isleStrew(g,a-10*k,a+200*k,C,121,[.15,.21]); [[.25,.34,0],[.39,.52,1]].forEach(([u0,u1,i])=>{ g.fillStyle=isleRgb(isleSnowed(isleBlend(isleNight(crop[i],C,.88),i?L.land:L.haze,.58),C,.7)); isleField(g,[[a+6*k,L.y(u0)],[a+172*k,L.y(u0)],[a+184*k,L.y(u1)],[a-4*k,L.y(u1)]],9*k); }); isleStrew(g,a-6*k,a+190*k,C,127,[.36],null,.05); isleBarn(g,a+38*k,L.y(.386),34*k,C,'brick'); isleEstate(g,a+104*k,L.y(.68),104*k,C,true); isleLeaves(g,a+14*k,L.y(.7),44*k,isleBlend(L.wood,L.haze,.04)); isleLeaves(g,a+196*k,L.y(.71),50*k,L.wood); }
}
function isleMonument(g,x,C){ // the Founders' Monument of 1910 on its little green: a stone shaft with an eagle on it
  const k=isle.k, y=isle.f-3*k, stone=isleNight([206,200,186],C,.7), dark=isleBlend(stone,[40,44,52],.28), gold=isleNight([188,146,70],C,.6); g.fillStyle=isleRgb(isleNight([122,170,96],C,.8)); g.beginPath(); g.ellipse(x,y+1*k,17*k,3.4*k,0,Math.PI,0); g.fill(); g.fillStyle=isleRgb(dark); g.fillRect(x-9*k,y-6*k,18*k,6*k); g.fillStyle=isleRgb(stone); g.fillRect(x-7*k,y-10*k,14*k,5*k); g.beginPath(); g.moveTo(x-4.6*k,y-10*k); g.lineTo(x-3.4*k,y-42*k); g.lineTo(x+3.4*k,y-42*k); g.lineTo(x+4.6*k,y-10*k); g.fill(); g.fillRect(x-5*k,y-44*k,10*k,2.6*k); g.fillStyle=isleRgb(dark); g.fillRect(x-2.4*k,y-26*k,4.8*k,7*k);
  g.fillStyle=isleRgb(gold); g.beginPath(); g.arc(x,y-47*k,3*k,0,7); g.fill(); [-1,1].forEach(d=>{ g.beginPath(); g.moveTo(x,y-50*k); g.quadraticCurveTo(x+d*6*k,y-59*k,x+d*13*k,y-58*k); g.quadraticCurveTo(x+d*9*k,y-51*k,x+d*2*k,y-47*k); g.fill(); }); g.beginPath(); g.ellipse(x,y-52*k,2.2*k,4*k,0,0,7); g.fill(); g.beginPath(); g.arc(x+.6*k,y-57*k,1.8*k,0,7); g.fill();
}
function isleBridgehampton(g,s,C,part){
  const L=isleLie(C), k=L.k, X=s.tw+940*k, scene={homes:['white','shingle','white','grey'],shops:['white','brick','cream','shingle']};
  if(part==='back'){ isleStrew(g,X+96*k,s.w-20*k,C,131,[.13,.2,.29,.4,.53,.68,.82],(x,u)=>x>X+(150-50*u)*k,.12); g.save(); g.translate(X-120*k,0); isleVillage(g,0,214*k,C,scene,5,X-120*k); g.restore(); }
  if(part==='water'){ ISLE_DRAW.church(g,X+84*k,isle.f-10*k,58*k,C); isleMonument(g,X-74*k,C); }
}
// Sag Harbor to East Hampton: the woods of Route 114, then open farm land, and at the edge of the village the windmill on the green.
function isleCinema(g,s,C,part){ // a white front with red neon, as the old picture house on Main Street
  if(part!=='water') return; const k=isle.k, x=s.tw+92*k, y=isle.f-3*k, w=84*k, h=74*k, wall=isleNight([246,244,238],C,.52), n=C.n; g.fillStyle=isleRgb(wall); g.beginPath(); g.moveTo(x-w/2,y); g.lineTo(x-w/2,y-h+9*k); g.quadraticCurveTo(x-w/2,y-h,x-w/2+9*k,y-h); g.lineTo(x+w/2-9*k,y-h); g.quadraticCurveTo(x+w/2,y-h,x+w/2,y-h+9*k); g.lineTo(x+w/2,y); g.fill(); g.strokeStyle=isleRgb(isleNight([44,62,120],C,.4)); g.lineWidth=2*k; g.beginPath(); g.moveTo(x-w/2+1*k,y-h+12*k); g.quadraticCurveTo(x-w/2+1*k,y-h+1*k,x-w/2+11*k,y-h+1*k); g.lineTo(x+w/2-11*k,y-h+1*k); g.quadraticCurveTo(x+w/2-1*k,y-h+1*k,x+w/2-1*k,y-h+12*k); g.stroke();
  if(n>.2){ const q=g.createRadialGradient(x,y-h*.6,4*k,x,y-h*.6,62*k); q.addColorStop(0,`rgba(255,70,58,${.42*n})`); q.addColorStop(1,'rgba(255,70,58,0)'); g.fillStyle=q; g.fillRect(x-64*k,y-h*.6-64*k,128*k,118*k); }
  g.font=`700 ${17*k}px 'Libre Franklin',sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.save(); g.translate(x,y-h*.62); g.scale(.98,1.18); g.lineJoin='round'; g.lineWidth=2.6*k; g.strokeStyle=isleRgb([150,24,24]); g.strokeText('CINEMA',0,0); g.fillStyle=isleRgb(isleBlend([232,52,44],[255,92,76],n)); g.fillText('CINEMA',0,0); if(n>.2){ g.lineWidth=.9*k; g.strokeStyle='rgba(255,214,200,.9)'; g.strokeText('CINEMA',0,0); } g.restore();
  g.fillStyle=isleRgb(isleNight([44,62,120],C,.5)); g.fillRect(x-w*.42,y-31*k,w*.84,5*k); for(let i=0;i<11;i++){ g.fillStyle=n>.2?'#ffe3a0':'#fff6dc'; g.beginPath(); g.arc(x-w*.38+i*w*.076,y-28.5*k,1.25*k,0,7); g.fill(); }
  g.fillStyle=isleRgb(isleNight([44,62,120],C,.5)); g.fillRect(x-w*.36,y-25*k,w*.72,25*k); [-.27,-.09,.09,.27].forEach(q=>{ g.fillStyle=n>.2?`rgba(255,212,132,${.5+.45*n})`:isleRgb([188,206,220]); g.fillRect(x+q*w-w*.07,y-22*k,w*.14,18*k); }); isleHydrangea(g,x-.64*w,y+2*k,20*k,C,0);
}
function isleTurnpike(g,s,C,part){
  if(part!=='back') return; const L=isleLie(C), k=L.k, a=s.tw+352*k, winter=[10,11,0,1,2,3].includes(new LIDate().getMonth()), crop=winter?[[132,146,104],[176,160,118]]:[[120,148,98],[196,184,126]]; isleStrew(g,s.tw+8*k,a+30*k,C,141,[.13,.2,.29,.4,.53,.68,.82],(x,u)=>x<a+(24-60*u)*k,.14);
  [[.22,.3],[.35,.47]].forEach(([u0,u1],i)=>{ const l=a+(20-i*10)*k, w=(140+i*8)*k; g.fillStyle=isleRgb(isleBlend(isleNight(crop[i%2],C,.88),i<1?L.haze:L.land,.58)); isleField(g,[[l,L.y(u0)],[l+w,L.y(u0)],[l+w+8*k,L.y(u1)],[l-10*k,L.y(u1)]],9*k); }); isleStrew(g,a+24*k,a+190*k,C,143,[.17,.32],null,.05); isleBarn(g,a+66*k,L.y(.346),32*k,C,'shingle'); isleEstate(g,a+106*k,L.y(.72),100*k,C,true); isleLeaves(g,a-14*k,L.y(.73),50*k,L.wood); isleLeaves(g,a+184*k,L.y(.74),52*k,L.wood);
}
function isleGreen(g,s,C,part){
  const L=isleLie(C), k=L.k, X=s.tw+630*k; if(part==='back') isleStrew(g,X-60*k,X+70*k,C,151,[.2,.3,.42,.56]); if(part==='water'){ isleWindmill(g,X,L.F-16*k,Math.min(104*k,L.D*.72),C,true); }
}
// Old street lanterns, a warm light every few hundred yards once it is dark.
function isleLantern(g,x,C){ const k=isle.k, y=isle.f, n=isleClamp((C.n-.15)*1.4), h=54*k; if(n>0){ const q=g.createRadialGradient(x,y-h,2*k,x,y-h,46*k); q.addColorStop(0,`rgba(255,206,120,${.5*n})`); q.addColorStop(1,'rgba(255,206,120,0)'); g.fillStyle=q; g.fillRect(x-46*k,y-h-46*k,92*k,92*k); g.fillStyle=`rgba(255,206,120,${.16*n})`; g.beginPath(); g.ellipse(x,y+1*k,30*k,5*k,0,0,7); g.fill(); }
  g.fillStyle=isleRgb(isleNight([44,58,66],C,.4)); g.fillRect(x-1.2*k,y-h+5*k,2.4*k,h-5*k); g.fillRect(x-3.4*k,y-3*k,6.8*k,3*k); g.fillRect(x-4.4*k,y-h+4*k,8.8*k,1.6*k); g.beginPath(); g.moveTo(x-5.4*k,y-h-6*k); g.lineTo(x,y-h-11*k); g.lineTo(x+5.4*k,y-h-6*k); g.fill(); isleRim(g,C,[[x-4.6*k,y-h-7*k],[x,y-h-11*k],[x+4.6*k,y-h-7*k]],2.6*k); g.fillStyle=n>0?isleRgb(isleBlend([236,232,214],[255,226,150],n)):isleRgb([236,240,236]); g.beginPath(); g.moveTo(x-4*k,y-h-6*k); g.lineTo(x+4*k,y-h-6*k); g.lineTo(x+3*k,y-h+4*k); g.lineTo(x-3*k,y-h+4*k); g.fill(); }
// The meadow in front: small flowers, another kind in every town. The page repeats one little picture, so it costs nothing to slide.
function isleMeadow(i,H=132){ if(!isleIn(501,1031)){ const R=(q,j)=>isleOdd(q+i*7,j), O=[]; for(let q=0;q<Math.max(4,Math.round(H/11));q++){ const x=14+R(q,1)*272, y=9+((q*37+R(q,2)*20)%112)/112*Math.max(0,H-16), z=1.1+R(q,3)*.9; O.push(`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(2)})" d="M0 3Q-.6 0-3-2M0 3Q-.3-1-.8-4M0 3Q.4-1 1.4-3.6M0 3Q1 .4 3.4-1"/>`); } return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="${H}" viewBox="0 0 300 ${H}" preserveAspectRatio="none"><g fill="none" stroke="#D9C88F" stroke-opacity=".55" stroke-width=".7" stroke-linecap="round">${O.join('')}</g></svg>`)}")`; } const [a,b]=[['#fff','#F6C93F'],['#F7D34C','#D98A2B'],['#F3B4CF','#fff'],['#fff','#F6C93F'],['#B9A2EE','#fff'],['#F7D34C','#D98A2B']][i%6], R=(q,j)=>isleOdd(q+i*7,j), O=[], P=[]; /* none grows into another */ for(let q=0;q<Math.max(4,Math.round(H/12));q++){ const z=1.7+R(q,3)*1.1; let x,y; for(let n=0;n<9;n++){ x=Math.round(14+R(q+n*13,1)*272); y=Math.round(6.5+((q*37+R(q+n*13,2)*20)%112)/112*Math.max(0,H-(H>40?23:14.5))); if(!P.some(p=>Math.min(Math.abs(p[0]-x),300-Math.abs(p[0]-x))<20&&Math.abs(p[1]-y)<26)) break; } P.push([x,y]); O.push(`<g transform="translate(${x} ${y}) scale(${z.toFixed(2)})"><path stroke="#2F6B45" stroke-width=".7" stroke-linecap="round" fill="none" d="M0 0Q.6 3 0 5.4M0 5.4Q-2-0.4-3 2.6M0 5.4Q2 1.6 3.2 3"/><g fill="${a}"><circle cy="-1.7" r="1.15"/><circle cx="1.6" cy="-.5" r="1.15"/><circle cx="1" cy="1.4" r="1.15"/><circle cx="-1" cy="1.4" r="1.15"/><circle cx="-1.6" cy="-.5" r="1.15"/></g><circle r=".95" fill="${b}"/></g>`); } return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="${H}" viewBox="0 0 300 ${H}" preserveAspectRatio="none">${O.join('')}</svg>`)}")`; }
// Where the ride comes to rest between two towns. Where two such places lie further apart than one easy swipe reaches, one more goes between them, or the phone would pull the road back.
function isleStops(s){ const W=isle.W, next=isle.secs?isle.secs[s.i+1]:null, wide=q=>q.tw>W+16, A=[wide(s)?s.tw-W/2:isleMid(s),...s.way.stops.map(x=>s.tw+x*isle.k),...(next?[s.w+(wide(next)?W/2:next.tw/2)]:[])], O=[]; for(let i=1;i<A.length;i++){ const gap=A[i]-A[i-1], n=Math.ceil(gap/Math.min(W*.82,420)); for(let j=1;j<n;j++) O.push(A[i-1]+gap*j/n); if(i<A.length-1||!next) O.push(A[i]); } return O; }
// The sights of a stretch; the number beside each says how far it has moved towards its town, so that hardly a yard of road is empty.
function isleSights(g,s,C,part){ isle.lane=[0,s.w]; s.way.paint.forEach(([f,by])=>f(g,Object.assign(Object.create(s),{tw:s.tw+by*isle.k}),C,part)); isle.lane=null; }
function isleScene(s,names){ // the stretch after a town: from ISLE_SCENES, if the next town is the one it leads to
  const S=isle.scenes[s.name], k=isle.k; s.scene=S||null; s.way=S&&S.way&&names[s.i+1]===S.way.to?S.way:S&&S.last&&s.i===names.length-1?S.last:null; if(!s.way) return; s.w=Math.round(s.tw+s.way.w*k); if(s.way.end){ const at=s.way.stops[s.way.stops.length-1]*k+isle.W*.12; s.way={...s.way,stops:[...s.way.stops.slice(0,-1),at/k]}; s.w=Math.round(s.tw+at+isle.W/2)+1; } // the lighthouse stands left of the middle, and the rest is ocean
  s.marks=(s.way.marks||[]).map(([id,x])=>{ const m=ISLE_MARKS.find(q=>q.id===id); if(!m) return null; const w=m.w*k; return {m,w,h:w*m.box[3]/m.box[2],x:s.tw+x*k}; }).filter(Boolean);
}
/* ---- the land behind the houses, planned once for the whole road ----
   What stands back there (houses, barns, trees) is first noted down for a whole stretch, then what would stand in water, on the
   tracks, in a field, behind a road sign or on another roof is left out, and the rest is painted from the back to the front. So a
   town's edge cuts nothing, and nothing grows where it can't. */
const isleNil=new Proxy(()=>{},{get:(o,p)=>p===Symbol.toPrimitive?()=>0:isleNil,apply:()=>isleNil,set:()=>true}); // paper that keeps nothing
function isleNote(kind,x,y,l,r,h,f){ if(isle.back>1) isle.plot.push({kind,x:isle.base+x,y,l,r,h,f}); return true; }
const isleSecAt=n=>isle.secs.find(s=>s.name===n&&s.way);
/* Where water lies north of the road, from the real map: Great Peconic Bay from Flanders to the Shinnecock Hills, half a mile to two miles off; the
   harbor at the foot of Sag Harbor's Main Street, with the bay on both sides of it; Napeague Harbor, where the land is a narrow neck of sand. Behind the other towns the water is four miles away and more, and one sees woods. */
function isleBays(){
  const k=isle.k, D=isle.f-isle.hy, A=isleSecAt('Riverhead'), H=isleSecAt('Hampton Bays'), S=isleSecAt('Sag Harbor'), E=isleSecAt('East Hampton'), B=[];
  if(H){ const a=A&&A.way&&A.i===H.i-1?A.x+A.tw:H.x+30*k, c=H.x+H.tw+95*k, e=H.x+H.w; B.push([[a,0],[a+50*k,.03],[a+110*k,.052],[Math.max(a+111*k,c-150*k),.058],[c-40*k,.066],[c,.085],[c+44*k,.066],[c+150*k,.05],[e-20*k,.03],[e+60*k,0]]); }
  if(S){ const a=S.x, b=S.x+S.tw, f=(D-52*k)/D; B.push([[a-300*k,0],[a-190*k,.022],[a-70*k,.05],[a-14*k,.11],[a+18*k,.24],[a+42*k,.5],[a+62*k,f],[b-66*k,f],[b-46*k,.5],[b-20*k,.24],[b+18*k,.11],[b+90*k,.055],[b+210*k,.03],[b+340*k,0]]); }
  if(E&&E.way&&E.way.end){ const a=E.x+E.tw; B.push([[a+6*k,0],[a+46*k,.034],[a+92*k,.066],[a+140*k,.086],[a+190*k,.07],[a+230*k,0]]); }
  return B;
}
function isleShoreAt(x){ // how far down towards the road the water reaches at this spot: 0 the horizon, 1 the road
  let u=0; isle.bays.forEach(b=>{ if(x<=b[0][0]||x>=b[b.length-1][0]) return; const at=v=>{ v=isleClamp(v,b[0][0],b[b.length-1][0]); let i=1; while(b[i][0]<v) i++; const p=b[i-1], q=b[i]; return p[1]+(q[1]-p[1])*(v-p[0])/(q[0]-p[0]); }, m=9*isle.k; u=Math.max(u,(at(x-m)+at(x)*2+at(x+m))/4); }); return u<.004?0:u+(Math.sin(x/29)*.005+Math.sin(x/11)*.0022)*Math.min(1,u*14);
}
function isleWaters(g,s,C){ // the bay behind this stretch
  const L=isleLie(C), k=L.k, from=Math.max(0,Math.floor(isle.only[0]/4)*4-4), to=Math.min(s.w,isle.only[1]+8), P=[]; let any=false; for(let x=from;x<=to+4;x+=4){ const u=isleShoreAt(s.x+x); any=any||u>0; P.push([x,L.y(u)]); } if(!any) return;
  const line=()=>{ g.beginPath(); P.forEach(([x,y],i)=>i&&(P[i-1][1]>L.hy+.4||y>L.hy+.4)?g.lineTo(x,y):g.moveTo(x,y)); }, foot=L.F-52*k; line(); g.strokeStyle=isleRgb(isleBlend(isleBlend(C.shore,L.land,.35),L.haze,.2)); g.lineWidth=3*k; g.lineJoin='round'; g.stroke();
  g.beginPath(); P.forEach(([x,y])=>g.lineTo(x,y>L.hy?y:L.hy-.5)); g.lineTo(P[P.length-1][0],L.hy-.5); g.lineTo(P[0][0],L.hy-.5); g.closePath(); g.fillStyle=isleRgb(isleBlend(C.w0,C.w1,.5)); if(C.day){ const q=g.createLinearGradient(0,L.hy,0,foot); [[0,.5-.36*C.day],[.4,.5],[1,.5+.4*C.day]].forEach(([a,b])=>q.addColorStop(a,isleRgb(isleBlend(C.w0,C.w1,b)))); g.fillStyle=q; } g.fill();
}
function isleShoreWoods(s,C){ // low woods along the water's edge
  const L=isleLie(C), k=L.k, i0=s.x; let j=0; for(let x=0;x<s.w;j++){ const u=isleShoreAt(i0+x), z=(8+46*u)*k*(.8+isleOdd(j,s.i+221)*.45); if(u>.02&&u<.6&&isleOdd(j,s.i+223)>(u<.1?.42:.12)){ const v=u+.022+.05*u; isleLeaves(isleNil,x,L.y(v),z,isleBlend(L.wood,L.haze,isleFades(C,v,.46)*.8)); } x+=Math.max(6*k,z*(u>.12?.5:1.1)); }
}
function isleZones(){ // where nothing may stand. hit(x, u, half its width, height as a share, is it a house)
  const k=isle.k, D=isle.f-isle.hy, Z=[], add=(a,b,hit)=>Z.push({a,b,hit}), low=Math.min(.64,1-116*k/D);
  isle.secs.forEach(s=>{ if(!s.way) return; s.way.paint.forEach(([f,by])=>{ const T=s.x+s.tw+by*k, end=s.x+s.w;
    if(f===isleRails) add(T+200*k,T+360*k,(x,u,w)=>Math.abs(x-(T+282*k-9*k*(1-u)))<(17*u+7)*k+w);
    if(f===isleCanal){ const X=T+214*k, c=u=>X-12*k*(1-u), hw=u=>60*k*u; add(X-260*k,X+330*k,(x,u,w,h,house)=>{ if(Math.abs(x-c(u))<hw(u)+(house?17:15)*k+w) return true;
        return low>=.2&&[[low*.72,low*.97],[low,low/.64]].some(([v,z])=>{ const l=c(v)+hw(v)+5*k*z, r=l+110*k*z; return x+w>l-3*k&&x-w<r+3*k&&(house?u>v-40*k*z/D&&u-h<v+6*k*z/D:u>v-.01&&u-h<v+4*k*z/D); }); }); }
    if(f===isleLevel) add(T-90*k,T+372*k,(x,u)=>ISLE_LEVEL.some(([v,up])=>u>v-(up+3)*k/D&&u<v+5*k/D));
    if(f===isleCreek) add(T+250*k,T+560*k,(x,u,w)=>u>.03&&[u,u-.05].some(v=>Math.abs(x-isleCreekAt(T+404*k,v,k))<(14+42*u)*k+w));
    if(f===isleWaterMill) add(T+330*k,T+640*k,(x,u,w,h)=>{ const X=T+498*k, r=u>.41&&u<.8?108*k*(.55+u*.62):0; return r&&Math.abs(x-X)<r+w*.8||u>=.8&&u-h<.78&&Math.abs(x-X)<104*k; });
    if(f===isleVines) add(T+40*k,T+430*k,(x,u,w)=>u>.33&&u<.9&&x+w*.7>T+221*k-143*k*(u/.86)&&x-w*.7<T+221*k+141*k*(u/.86));
    if(f===isleHills) add(T+440*k,T+680*k,(x,u,w,h,house)=>house&&u<.47&&Math.abs(x-T-556*k)<104*k+w);
    if(f===isleFields) add(T+680*k,T+900*k,(x,u,w)=>(u>.245&&u<.345||u>.387&&u<.525)&&x+w*.5>T+700*k&&x-w*.5<T+880*k);
    if(f===isleTurnpike) add(T+330*k,T+540*k,(x,u,w)=>(u>.215&&u<.305||u>.347&&u<.475)&&x+w*.5>T+362*k&&x-w*.5<T+516*k);
    if(f===isleMontauk) add(T+330*k,1e9,(x,u,w)=>u<.88&&x+w>T+(354+Math.pow(u/.8,1.5)*262+Math.sin(u*19)*7)*k-16*k||x+w>T+588*k); });
    const next=isle.secs[s.i+1], sign=(X,name)=>{ const half=name.length*3.7+17, t=(isle.f-100*k-42-isle.hy)/D, b=(isle.f-100*k-13-isle.hy)/D; add(X-160*k,X+160*k,(x,u,w,h,house)=>house&&(Math.abs(x-X)<w+4*k&&u>t||Math.abs(x-X)<w+half&&u>t&&u-h<b)); };
    if(next){ if(!isleOnePost(s)) sign(s.x+s.tw+(s.way.sign||10)*k,next.name); if(s.way.back!==0) sign(s.x+s.w-12*k,s.name); } });
  return Z;
}
function isleNoted(s,C){ // everything of one stretch, noted down in this light
  const old=isle.plots[s.i], tone=[C.a,C.sky[0],C.sky[2],C.w1].join(); if(old&&old.tone===tone) return old.P; const k=isle.k, only=isle.only, p=isle.secs[s.i-1]; isle.back=2; isle.plot=[]; isle.base=s.x; isle.only=[-1e6,1e6];
  if(s.way) isleSights(isleNil,s,C,'back'); isleShoreWoods(s,C); if(!s.scene.harbor) isleVillage(isleNil,p&&p.way?-150*k:16*k,s.tw+(s.way?44*k:s===isle.secs[isle.secs.length-1]?80*k:-20*k),C,s.scene,s.name.length);
  isle.back=0; isle.only=only; const P=isle.plot; isle.plots[s.i]={tone,P}; return P;
}
function islePlan(C){ // what stays
  const key=[isle.laidRoad,isle.hy,isle.f,isle.H,isle.k,isle.end].join(); if(isle.planned===key) return; isle.planned=key; isle.plots=[]; isle.bays=isleBays(); const Z=isleZones(), D=isle.f-isle.hy, A=[], homes=[], rank={clump:0,barn:0,estate:0,house:1,tree:2};
  isle.secs.forEach(s=>s.scene&&isleNoted(s,C).forEach((o,i)=>A.push({...o,s:s.i,i}))); isle.stays=isle.secs.map(()=>new Set());
  const meet=(a,b)=>Math.min(a.x+a.r,b.x+b.r)-Math.max(a.x-a.l,b.x-b.l);
  A.sort((a,b)=>rank[a.kind]-rank[b.kind]||b.y-a.y).forEach(o=>{ const u=(o.y-isle.hy)/D, w=Math.max(o.l,o.r), house=o.kind!=='tree'&&o.kind!=='clump', fixed=rank[o.kind]===0;
    if([-w*.8,0,w*.8].some(d=>{ const v=isleShoreAt(o.x+d); return v&&u<v+.012; })) return; if(!fixed&&Z.some(z=>o.x+w>z.a&&o.x-w<z.b&&z.hit(o.x,u,w,o.h/D,house))) return;
    for(const q of homes){ const over=meet(o,q); if(over<=0) continue; const down=Math.min(o.y,q.y)-Math.max(o.y-o.h,q.y-q.h); if(house?over>-2&&down>0:o.y>=q.y-1&&down>0&&over*down>.1*(q.l+q.r)*q.h) return; } // no roof on a roof, no tree in front of a door
    if(house) homes.push(o); isle.stays[o.s].add(o.i); });
}
function isleStands(g,s,C){ // and it is painted, from the back to the front
  const [a,b]=isle.only, O=[]; [s.i-1,s.i,s.i+1].forEach(i=>{ const q=isle.secs[i]; if(!q||!q.scene) return; isleNoted(q,C).forEach((o,j)=>{ if(isle.stays[i].has(j)&&o.x+o.r>s.x+a&&o.x-o.l<s.x+b) O.push(o); }); }); O.sort((p,q)=>p.y-q.y||p.x-q.x).forEach(o=>o.f(g,o.x-s.x));
}
function isleSceneBack(g,s,C){ // all that lies between the horizon and the road; a village reaches over into its neighbour's picture, so there is no seam
  const k=isle.k, prev=isle.secs[s.i-1], next=isle.secs[s.i+1], bay=s.scene.harbor, on=q=>q&&q.scene&&!q.scene.harbor; isleGround(g,s,C,!isle.woods&&(bay||!(prev&&prev.way)),!isle.woods&&!!next&&!s.way,bay&&!isle.woods?s.tw-86*k:0);
  islePlan(C); isleWaters(g,s,C); if(s.scene.harbor) isleBoats(g,s,C); isle.back=1; if(s.way) isleSights(g,s,C,'back'); isle.back=0; isleStands(g,s,C);
}
// The beds between the houses, and the bees that visit them.
function isleBeds(s){ const H=isle.houses.filter(h=>h.town===s.name).map(h=>h.x).sort((a,b)=>a-b), k=isle.k, o=[]; H.forEach((x,i)=>{ if(i) o.push([(H[i-1]+x)/2,23*k,i+s.i*2]); }); if(H.length){ o.unshift([H[0]-54*k,22*k,s.i+3]); o.push([H[H.length-1]+54*k,22*k,s.i+4]); } return o; }
function isleBees(s){ if(!isleIn(501,1020)) return ''; const k=isle.k, B=isleBeds(s); return B.filter((b,i)=>i%2||B.length<3).slice(0,2).map(([x,z],i)=>`<i class="isle-bee" aria-hidden="true" style="left:${Math.round(x)}px;top:calc(var(--f) - ${Math.round(z*.8)}px);--go:${7+i*2}s"><svg class="wing" viewBox="-9 -9 18 16"><g fill="#fff" fill-opacity=".8"><ellipse cx="-1.4" cy="-4.6" rx="2.5" ry="3.8" transform="rotate(-24 -1.4 -4.6)"/><ellipse cx="2.4" cy="-4.4" rx="2.2" ry="3.4" transform="rotate(20 2.4 -4.4)"/></g></svg><svg viewBox="-9 -9 18 16"><ellipse rx="6" ry="4" fill="#F6BE2F"/><path fill="#2A2118" d="M-3.4-3.3Q-1.6 0-3.4 3.3L-1.2 3.9Q.4 0-1.2-3.9ZM1.4-3.9Q3 0 1.4 3.9L3.4 3.3Q4.8 0 3.4-3.3Z"/><circle cx="5.2" cy="-.8" r="2.5" fill="#2A2118"/><circle cx="6" cy="-1.4" r=".7" fill="#fff"/>${isleHat('newyear',4.8,-2.9,.4,10)}</svg></i>`).join(''); }
// Sag Harbor was a whaling town. Now the whale comes to visit: soon after one arrives, and then every once in a while.
function isleWhaling(ms){ clearTimeout(isle.whaling); if(isle.f-isle.hy<190) return; isle.whaling=setTimeout(()=>{ if(isle.at!=='Sag Harbor') return; const s=isle.secs.find(q=>q.name==='Sag Harbor'), k=isle.k, D=isle.f-isle.hy, x=isle.ride.scrollLeft-s.x+isle.W*(.36+Math.random()*.28); if(x<90*k||x>s.tw-90*k||!isleQuiet()) return isleWhaling(1600); isleComesUp('whale',{host:s.el,at:[x,isle.hy+(D-52*k)*.66-30*k,2.3]}); /* in the open water behind the two near boats */ isleWhaling(15000+Math.random()*12000); },ms); }
/* ---- what the Hamptons are known for ----
   One small scene at a time along the road, drawn by us: it stands there, and one part of it moves now and then.
   box: the drawing's own measure, with the ground at 0. w: how wide on the ride. art: its layers from back to front; a
   layer that moves is [how, where it turns (x, y), the drawing]. Each is a picture of its own, so the phone moves it
   without painting it again. */
const isleVanes=(x,y,l,from,b,at)=>['<path d="M0 0"/>',['turns',x,y,`<g fill="none" stroke="var(--m-arm)" transform="translate(${x} ${y}) rotate(${at})">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" stroke-width="1.4" d="M0 0H${l}"/><path transform="rotate(${a})" stroke-width=".7" d="M${from}-${b}H${l}M${from} ${b}H${l}${Array.from({length:10},(_,q)=>`M${(from+(l-from)*q/9).toFixed(1)}-${b}V${b}`).join('')}"/>`).join('')}<circle r="1.8" fill="var(--m-arm)" stroke="none"/></g>`]];
const ISLE_LIFE={
  vanes:{box:[-40,-83,80,80],size:(k,D)=>{ const z=Math.min(104*k,D*.72)/64; return [80*z,16*k+3*z]; },art:()=>isleVanes(0,-43,33,8,3.6,35.5)}, // the Gardiner Windmill's sails; two more mills have theirs
  'vanes green':{box:[-40,-83,80,80],size:(k,D)=>{ const z=Math.min(84*k,D*.62)/64; return [80*z,14*k+3*z]; },art:()=>isleVanes(0,-43,33,8,3.6,54.4)},
  // land: on a low screen the ground in front stands higher than this one's foot, and hides what is behind it
  'vanes hill':{box:[-51,-83,84,84],size:(k,D)=>{ const z=Math.min(72*k,(isle.hy-(isle.inset||0))*.42)/62; return [84*z,D+2*k-z]; },land:74,art:()=>isleVanes(-9,-41,38,9,4.4,54.4)},
  canal:{box:[0,0,1,1],size:(k,D)=>[104*k,8*k,Math.min(130*k,D*.6)],art:()=>['']}, // nothing to see: where the boat comes through
  deep:{box:[0,0,1,1],size:(k,D)=>[110*k,D*.42,D*.44],art:()=>['']}, // and where the whale comes up
  swords:{box:[-24,-74,106,80],w:112,up:0,art:()=>{ const man=(a,b,hat)=>`<path fill="#B9B4A8" d="M-15 0H16V6H-15Z"/><path fill="#CFCABD" d="M-15 0H16V1.8H-15Z"/><path fill="${b}" d="M-5-44C-15-40-19-28-18-15L-8-19C-9-31-7-39-1-44Z"/><path fill="#3B2A21" d="M-8 0L-7-15H-1L-1.4 0ZM3 0L2-15H8L10-4L12.6 0Z"/><path fill="#6A4A35" d="M-8-16.4H-.4V-12.6H-7.4ZM1.4-16.4H9V-12.6H2.2Z"/><path fill="#E9DCC0" d="M-7.4-16L-6-28H7.4L8.4-16H1.8L.6-22L-.8-16Z"/><path fill="${a}" d="M-9-26C-9-37-7-43-1-45H3C9-43 10.4-37 9.6-26Z"/><path fill="none" stroke="#E7B73F" stroke-width="1.5" d="M-8.6-29.4H9.4M-6-41L8-31"/><path fill="#fff" d="M-4.6-45.6H5.6L7-41.6L.6-40L-6-41.6Z"/><path stroke="${a}" stroke-width="4.6" stroke-linecap="round" fill="none" d="M-6-40L-12-33L-7-29"/><circle cx="1" cy="-50.4" r="5.2" fill="#F0C49C"/><path fill="#4A2F1F" d="M-4.8-53C-7-49-6.6-45.4-4.6-43.4L-1.6-46.6L-2-52Z"/><path fill="none" stroke="#4A2F1F" stroke-width="1.3" stroke-linecap="round" d="M1.6-48.2Q4-46.8 6.8-49M4.2-46.4V-44.4"/><circle cx="3.8" cy="-51" r=".8" fill="#20262C"/><path fill="${hat}" d="M-11-53.4Q1-57.6 14-53.4Q7-51 1-51.4Q-6-51-11-53.4ZM-5.4-54.4Q-5-61.6 2-61.8Q8.4-61.4 7.6-54.4Z"/><path fill="#fff" d="M-3.6-58C-12-64-19-59.6-20-51.6C-16-55.4-10-56-3.6-55.4Z"/>`, arm=a=>`<path stroke="${a}" stroke-width="5" stroke-linecap="round" d="M6-40L16-44.6"/><path stroke="#DCE3EA" stroke-width="1.7" stroke-linecap="round" d="M18-46L42-67"/><path stroke="#E7B73F" stroke-width="1.9" stroke-linecap="round" d="M15.4-49.4L21.6-42.6"/><circle cx="17.6" cy="-45.4" r="2.9" fill="#fff"/>`; return [man('#C8372D','#2F4B8F','#2B3354')+`<g transform="translate(58 0) scale(-1 1)">${man('#2F6FB3','#8E2F3C','#4B2E3A')}</g>`,['parry',6,-40,arm('#C8372D')],['parry back',52,-40,`<g transform="translate(58 0) scale(-1 1)">${arm('#2F6FB3')}</g>`]]; }},
  ducklings:{box:[-30,-16,60,18],w:52,up:0,art:()=>[-20,-1,17].map((x,i)=>['hop h'+i,x,0,`<g transform="translate(${x} 0)"><path fill="#E58A2E" d="M-1.6-1.6h1.2V.6h-1.2zM1.4-1.6h1.2V.6H1.4z"/><path fill="#F7CF46" d="M-7-7.4Q-5-1 1-1Q6.6-1 6-7Q3.6-9.4.6-7.6Q-3-5.6-7-7.4Z"/><circle cx="4" cy="-10" r="3.6" fill="#F9D85E"/><path fill="#E58A2E" d="M7.2-10.8L10.4-9.8L7.2-8.6Z"/><circle cx="5" cy="-10.8" r=".7" fill="#20262C"/>${isleHat('newyear',3.4,-12.9,.42,-12,'M3.3-12Q3.6-8 6.4-6.8')}</g>`])},
  truck:{box:[-66,-52,132,54],w:134,up:-2,art:()=>[`<path fill="#4E9CC4" d="M-62-30H22V-10H-62Z"/><path fill="#6FB4D6" d="M-62-30H22V-26H-62Z"/><path stroke="#3C82A8" stroke-width="1" d="M-41-26V-10M-20-26V-10M1-26V-10"/><path fill="#4E9CC4" d="M18-10V-34C18-47 21-49 28-49H37C43-49 45-46 47-33L58-30C62-29 63-26 63-22V-10Z"/><path fill="#DDF0F6" d="M24-34C24-43 25-45 29-45H33V-33H24ZM36-45C41-45 42-43 43.6-33H36Z"/><path stroke="#3C82A8" stroke-width="1" fill="none" d="M34.6-33V-10M37-26H41"/><path class="pane" fill="#FFE7A6" d="M59-26H63V-20H59Z"/><path fill="#E9EEF0" d="M-65-12H-55V-8H-65ZM54-11H66V-7H54Z"/><path fill="#fff" d="M-64-24H-61V-19H-64Z"/><g fill="#2A2F36"><circle cx="-42" cy="-8" r="9.6"/><circle cx="47" cy="-8" r="9.6"/></g><g fill="#E9EEF0"><circle cx="-42" cy="-8" r="4.6"/><circle cx="47" cy="-8" r="4.6"/></g><g fill="#D9382E"><circle cx="-42" cy="-8" r="1.7"/><circle cx="47" cy="-8" r="1.7"/></g>`]},
  stand:{box:[-84,-84,168,92],w:168,up:-1,art:()=>{ const stalk=(x,f)=>`<g transform="translate(${x} 0) scale(${f} 1)"><g><path stroke="#9FAE4C" stroke-width="2.2" stroke-linecap="round" d="M0 0V-42M5 0L7-36M-5 0L-7-34"/><path fill="none" stroke="#7E9A3C" stroke-width="2.6" stroke-linecap="round" d="M0-16Q-9-26-13-18M0-24Q10-34 14-25M6-14Q14-22 17-13M-6-12Q-13-18-16-10M0-34Q-7-42-11-36"/><path stroke="#D9B45A" stroke-width="1.8" stroke-linecap="round" d="M0-42L-3-49M0-42V-50M0-42L3-49M7-36L10-42M7-36L6-43M-7-34L-10-40"/></g></g>`, corn=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="2.3" ry="6" fill="#F6C93F"/><path fill="#6FA34A" d="M-3 6.4C-4.4 1-3-2-1-3C-1.6 1-.6 4 0 6.4C.6 4 1.6 1 1-3C3-2 4.4 1 3 6.4Z"/></g>`, squash=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r})"><ellipse cx="-4.4" cy="-5" rx="4.6" ry="5.4" fill="#D96B1E"/><ellipse cx="4.4" cy="-5" rx="4.6" ry="5.4" fill="#D96B1E"/><ellipse cy="-5" rx="5" ry="5.9" fill="#EE8430"/><path stroke="#5E8A3E" stroke-width="2" stroke-linecap="round" d="M0-10.6Q.4-13 2.4-13.6"/></g>`;
    const corn1=isleIn(710,1012), fall=isleIn(910,1109); if(isleLeafless()) return [`<path fill="#A67C52" d="M-34-36H34V0H-34Z"/><path fill="#7A6E62" d="M-43-35L-34-51H34L43-35Z"/><path fill="#8D8174" d="M-43-35L-34-51H-20L-27-35Z"/><path fill="#B98D5C" d="M-32-35H32V0H-32Z"/><path stroke="#96703F" stroke-width="1" d="M-24-35V0M-16-35V0M-8-35V0M0-35V0M8-35V0M16-35V0M24-35V0"/><path stroke="#8F6843" stroke-width="2.6" d="M-32-29H32M-32-6H32"/><path fill="#F2EBDC" d="M-36-36H-32V0H-36ZM32-36H36V0H32Z"/><path fill="#F7F3E6" d="M-25-26H25V-11H-25Z"/><text x="0" y="-19.8" text-anchor="middle" font-family="Libre Franklin,sans-serif" font-weight="800" font-size="6" fill="#2F7A46">SEE YOU</text><text x="0" y="-13.2" text-anchor="middle" font-family="Libre Franklin,sans-serif" font-weight="800" font-size="6" fill="#2F7A46">IN SPRING</text><path fill="#A67C52" d="M40-10H56V0H40ZM42-19H54V-10H42Z"/><path stroke="#8F6843" stroke-width="1" d="M40-5H56M42-14.500H54"/>`]; return [corn1?['sway',-52,0,stalk(-52,1)]:'',corn1?['sway back',52,0,stalk(52,-1)]:'',`<path fill="#A67C52" d="M-34-36H34V0H-34Z"/><path fill="#8F6843" d="M-34-36H34V-24H-34Z"/><path fill="#7A6E62" d="M-43-35L-34-51H34L43-35Z"/><path fill="#8D8174" d="M-43-35L-34-51H-20L-27-35Z"/><path fill="#F7F3E6" d="M-31-64.6H31V-52H-31Z"/><path stroke="#7A6E62" stroke-width="1.6" d="M-14-52V-50M14-52V-50"/><text x="0" y="-54.9" text-anchor="middle" font-family="Libre Franklin,sans-serif" font-weight="800" font-size="${corn1?8.6:fall?7.4:6.7}" letter-spacing=".3" fill="#2F7A46">${corn1?'SWEET CORN':fall?'PUMPKINS':'STRAWBERRIES'}</text><path fill="#F2EBDC" d="M-36-36H-32V0H-36ZM32-36H36V0H32Z"/><path fill="#C99B62" d="M-32-17H32V-1H-32Z"/><path stroke="#A67C52" stroke-width="1" d="M-32-9H32M-10.6-17V-1M10.6-17V-1"/>${[-27,-22.4,-17.8,-13.4].map((x,i)=>corn1?corn(x,-20,i%2?9:-8):fall?'':`<circle cx="${x}" cy="${-19.4-(i%2)*2.2}" r="2.5" fill="#D83A2E"/>`).join('')}${[-6,-1.6,2.8,7].map((x,i)=>`<circle cx="${x}" cy="${-19.4-(i%2)*2.6}" r="3" fill="#D83A2E"/><path stroke="#4F8A3C" stroke-width="1" d="M${x-1.4} ${-22-(i%2)*2.6}h2.8"/>`).join('')}${[15,20.4,26].map((x,i)=>`<path stroke="#5E9A44" stroke-width="1.4" d="M${x}-17V-25"/><circle cx="${x}" cy="${-27-i%2*2}" r="3.6" fill="#F4B92E"/><circle cx="${x}" cy="${-27-i%2*2}" r="1.6" fill="#6B4226"/>`).join('')}${fall?squash(-31,5,1.35)+squash(-14,6,.95)+squash(33,5,1.7)+squash(15,6,.8):''}${isleHat('newyear',33,-20.6,.95,6)}`]; }},
  antiques:{box:[-40,-108,84,108],w:86,up:0,art:()=>[`<path fill="#F6F0E2" d="M-32-62H32V0H-32Z"/><path stroke="#E4DAC6" stroke-width=".7" d="M-32-56H32M-32-50H32M-32-44H32M-32-38H32"/><path fill="#fff" d="M-34-66H34V-61H-34Z"/><path fill="#D3C7B0" d="M-34-61H34V-59.6H-34Z"/>${[-20,0,20].map(x=>`<path fill="#2E7A5A" d="M${x-8}-54h3v13h-3zM${x+5}-54h3v13h-3z"/><path class="pane" fill="#FFD583" d="M${x-4.4}-54h8.8v13h-8.8z"/><path stroke="#fff" stroke-width="1" d="M${x}-54v13M${x-4.4}-47.6h8.8"/>`).join('')}<path fill="#2F5F8F" d="M-32-36H32V-27H-32Z"/><text x="0" y="-28.9" text-anchor="middle" font-family="Newsreader,serif" font-weight="700" font-style="italic" font-size="9.4" fill="#fff">Antiques</text><path class="pane" fill="#FFD583" d="M-28-19H-7V-3H-28ZM7-19H28V-3H7Z"/><path fill="#2E7A5A" d="M-6-20H6V0H-6Z"/><path class="pane" fill="#FFD583" d="M-4-18H4V-8H-4Z"/><path fill="#fff" d="M-34-27H34L37-18H-37Z"/>${[0,1,2,3,4].map(i=>`<path fill="#2F5F8F" d="M${-34+i*13.6}-27h6.8l${(i-2)*.9} 9h-7.4z"/>`).join('')}<path fill="#7A4A2A" d="M-14-74H12V-66H-14Z"/><path fill="#94603A" d="M-16-75.6H14V-73.4H-16Z"/><ellipse cx="-2" cy="-76.4" rx="11" ry="1.9" fill="#23262B"/><circle cx="-2" cy="-76.6" r="1.6" fill="#D8323A"/>`,['sway',9,-75,`<path fill="none" stroke="#B98A2C" stroke-width="3" stroke-linecap="round" d="M4-76Q12-77 12-84Q12-89 16-91"/><path fill="#E8B93F" d="M14-93C20-94 24-100 25-108C33-104 39-96 39-86C32-87 24-86 18-88Z"/><ellipse cx="32" cy="-97" rx="4.6" ry="13" transform="rotate(-33 32 -97)" fill="#B98A2C"/><path stroke="#fff" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round" d="M18-92.4Q22-94 24.4-98"/>`]]},
  horse:{box:[-70,-72,140,74],w:136,up:0,art:()=>[['fore far',14.3,-20,'<path fill="#5A3320" d="M12-22H16.6V-10Q14.4-8.4 12.3-10Z"/>'],['shin far',14.4,-10.6,'<path fill="#5A3320" d="M12.2-11.6H16.5V0H12.6Z"/>'],`<path fill="#5A3320" d="M-15-20H-10.6L-11 0H-15Z"/><path fill="#8C5230" d="M-22-24H-15L-17.6 0H-22Z"/><path fill="#fff" d="M-22-5H-17.1L-17.6 0H-22Z"/>`,
    ['trunk',-18,-21,'<path fill="#8C5230" d="M-25-33C-18-39 4-37 15-37C22-36 26-31 25-24C24-18 19-16.4 13-16.4C2-14.4-10-14.4-17-17C-25-19-28-26-25-33Z"/>'],['fore',20.5,-21,'<path fill="#8C5230" d="M17.6-24H23.4L22.8-10Q20.5-8.2 18.2-10Z"/>'],['shin',20.5,-10.6,'<path fill="#8C5230" d="M18.2-11.8H22.9L22.6 0H18.4Z"/><path fill="#fff" d="M18.300-5H22.8L22.6 0H18.4Z"/>'],['swish',-23,-33,`<path fill="#3A2116" d="M-25-34C-34-31-36-18-32-7C-29-13-27-23-22-29Z"/>`],['nod',16,-30,`<path fill="#8C5230" d="M10-36C16-44 24-54 31-60L39-51C34-44 29-34 25-25Z"/><path fill="#8C5230" d="M29-61C34-64 41-62 44-56L51.6-45C52.4-42 49-39.6 46-41L36.4-47C31-50 28-55 29-61Z"/><path fill="#8C5230" d="M31-60L32-67L36.4-61.4Z"/><path fill="#3A2116" d="M8-36C15-46 23-57 31.6-63.6L31-57C25-50 19-41 14.6-33.6Z"/><path fill="#fff" d="M40.4-59L48.6-46.6L46-45.6L38.8-56.6Z"/><circle cx="37.6" cy="-55.4" r="1.2" fill="#1B120D"/><path stroke="#5A3320" stroke-width="1" stroke-linecap="round" d="M47-42.6L49.6-43.4"/>${isleHat('newyear',33,-62,.95,6,'M34.5-59.5Q36.6-52 34.5-46.4')}`],`<path fill="#CBD3D6" d="M-70-18.6H70V-17.8H-70ZM-70-10.6H-15V-9.8H-70ZM15-10.6H70V-9.8H15Z"/><path fill="#fff" d="M-70-22H70V-18.6H-70ZM-70-6.4H70V-3H-70ZM-70-14H-13V-10.6H-70ZM13-14H70V-10.6H13ZM-68-25H-64V1H-68ZM-42-25H-38V1H-42ZM38-25H42V1H38ZM64-25H68V1H64ZM-15-26.5H-11V1H-15ZM11-26.5H15V1H11Z"/><circle cx="-13" cy="-29.4" r="2.2" fill="#fff"/><circle cx="13" cy="-29.4" r="2.2" fill="#fff"/><path fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" d="M8-20.3H2C-8.5-20.3-7.5-13.5 0-12.5C7.5-11.5 8.5-4.7-2-4.7H-8"/>`]},
  surfer:{box:[-34,-72,104,74],w:104,up:0,art:()=>{ const suit=isleIn(601,1015)?c=>c:()=>'#262C33', skin=suit('#D99566'), top=suit('#fff'), low=suit('#2F8FA8'), shoe=suit('#E2573F'); return [`<path fill="#8D949B" d="M45-50H48V0H45Z"/><rect x="25" y="-60" width="43" height="17" rx="3" fill="#1F6A4C" stroke="#fff" stroke-width="1.2"/><text x="46.5" y="-48.2" text-anchor="middle" font-family="Libre Franklin,sans-serif" font-weight="600" font-size="8.8" fill="#fff">Montauk</text><g transform="rotate(-5 -9 0)"><path fill="#F8CB3F" d="M-9-68C-1-58 .4-14-6 0H-12C-18.4-14-17-58-9-68Z"/><path fill="none" stroke="#E2573F" stroke-width="2.2" d="M-9-66V0"/><path fill="none" stroke="#2F8FA8" stroke-width="1.6" d="M-15.4-34H-2.6M-15.4-30H-2.6"/></g><path fill="none" stroke="${skin}" stroke-width="4.6" stroke-linecap="round" d="M.4-17L-1-3M6.4-17L7.6-3"/><path stroke="${shoe}" stroke-width="2.6" stroke-linecap="round" d="M-2-1H3M6.6-1H11.6"/><path fill="${low}" d="M-4-27H10L11-14H4.6L3.2-20L1.8-14H-4.6Z"/><circle cx="0" cy="-20" r="1.5" fill="#fff"/><circle cx="7.6" cy="-22" r="1.5" fill="#fff"/><path fill="${top}" d="M-4.6-41Q3-44 10-41L10.6-25.6H-4.6Z"/><path fill="none" stroke="#E2573F" stroke-width="2" d="M-4.6-33H10.4"/><path fill="none" stroke="${skin}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M-3.6-38.6L-11-31L-13-24"/><circle cx="3.4" cy="-48.6" r="6" fill="#E2A074"/><path fill="#F2D06B" d="M-3-47C-5-56 5-60 9.6-54.6C11.4-52 10.4-50 9.4-50.4C5-50 1-51.4-.4-52.6C-.4-49-1-44.6-3.4-42.6C-4.4-44-3.4-45.6-3-47Z"/><path fill="#20262C" d="M1.6-50H9.6V-47.6Q7.8-46 6-47.8Q4-46 1.8-47.6Z"/><path fill="none" stroke="#8C4A32" stroke-width="1" stroke-linecap="round" d="M4-44.8Q6-43.4 8-45"/>${isleHat('newyear',2.8,-54,.8,-12)}`,['wave',9,-39,`<path fill="none" stroke="${skin}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M9-39L16.4-33L20.4-40"/><path stroke="${skin}" stroke-width="2" stroke-linecap="round" d="M20.6-41V-45.4"/>`]]; }}};
// A tap on one of them, or on a bee or the whale, and it answers once. Nothing says so and nothing hangs on it.
const ISLE_ANSWER={ // the turns of each part one after another, how long, and how much later the next one of its kind begins
  nod:[[0,-13,-13,-8,-14,0],1900,0], swish:[[0,22,-12,18,-8,0],1300,250], wave:[[0,20,-10,22,-8,16,0],1500,180], parry:[[0,13,-9,13,-9,11,0],1100,0], sway:[[0,7,-6,6,-4,3,0],1300,90], hop:[[0,-13,0,-9,0],760,120]
};
// The horse goes up on two legs. at: when; then how far each part has turned by then. The body turns about the hip and takes all the rest along; a shin hangs from its fore leg.
const ISLE_REARS={ms:2500,at:[0,.1,.27,.4,.53,.66,.79,.88,1],hip:[-18,-21],trunk:[0,3,-43,-39,-46,-41,3,-2,0],
  fore:[0,-4,-42,-78,-36,-74,-8,2,0],shin:[0,12,92,38,98,42,14,0,0],far:[0,-4,-76,-34,-80,-30,-8,2,0],farShin:[0,12,40,96,36,90,14,0,0],nod:[0,9,-12,5,-14,3,12,-4,0],swish:[0,-6,28,8,32,10,-12,7,0]};
function isleRears(e){ const L=ISLE_LIFE.horse, R=ISLE_REARS, z=e.offsetWidth/L.box[2], from=(p,q)=>`${((p[0]-q[0])*z).toFixed(2)}px,${((p[1]-q[1])*z).toFixed(2)}px`; let d=0;
  return L.art().filter(a=>typeof a!=='string').map((a,i)=>{ const svg=e.querySelectorAll('svg[class]')[i], [part,far]=a[0].split(' '), own=[a[1],a[2]], legs=far?[R.far,R.farShin]:[R.fore,R.shin], top=far?[14.3,-20]:[20.5,-21], turn=(p,v)=>`translate(${from(p,own)}) rotate(${v}deg) translate(${from(own,p)})`;
    return svg.animate(R.at.map((offset,j)=>({offset,easing:'ease-in-out',transform:[turn(R.hip,R.trunk[j]),part==='shin'?turn(top,legs[0][j]):'',part==='trunk'?'':`rotate(${part==='fore'?legs[0][j]:part==='shin'?legs[1][j]:R[part][j]}deg)`].filter(Boolean).join(' ')})),{duration:R.ms}); });
}
let isleNeighs=-1;
function isleAnswers(x,y){
  let best=null, d=1e9; isle.ride.querySelectorAll('.near .isle-life,.near .isle-bee,.isle-beast.whale').forEach(e=>{ const b=(e.querySelector('svg')||e).getBoundingClientRect(), far=Math.max(b.left-x,x-b.right,b.top-y,y-b.bottom,0), k=far+Math.hypot(b.left+b.width/2-x,b.top+b.height/2-y)/1e3; if(far<=12&&k<d){ d=k; best=e; } });
  if(!best) return; const busy=best.isleBusy, horse=best.classList.contains('horse'), calm=isleCalm(); if(horse){ const said=t('isleNeigh').split('|'); isleNeighs=(isleNeighs+1)%said.length; isleHush(); isle.quip=setTimeout(()=>isleQuip({id:'horse',name:'',box:ISLE_LIFE.horse.box,tip:calm?108:92,lift:calm?0:27},best,said[isleNeighs]),calm||busy?0:430); } if(calm||busy) return; const move=(e,f,ms,wait=0)=>e.animate(f,{duration:ms,delay:wait,easing:'ease-in-out'}), ends=[];
  if(best.matches('.canal,.deep')) return void isleVisit(best); if(best.matches('.vanes')) ends.push(best.querySelector('.turns').animate([{transform:'rotate(0deg)'},{transform:'rotate(1080deg)'}],{duration:4200,easing:'cubic-bezier(.3,0,.2,1)'}));
  else if(best.classList.contains('whale')) { const w=best.getAnimations({subtree:true}).filter(a=>a.currentTime<4300); w.forEach(a=>{ a.playbackRate=Math.max(1,(4300-a.currentTime)/450); }); setTimeout(()=>w.forEach(a=>{ a.playbackRate=1; }),450); } // down it goes, the tail comes up
  else if(best.classList.contains('isle-bee')) ends.push(move(best,[[0,0,0],[10,-16,-12],[-2,-32,0],[-16,-20,14],[-6,-4,0],[8,-14,-10],[0,0,0]].map(([a,b,r])=>({transform:`translate(${a}px,${b}px) rotate(${r}deg)`})),1700));
  else if(horse) ends.push(...isleRears(best));
  else best.querySelectorAll('svg[class]').forEach((e,i)=>{ const [f,ms,late]=ISLE_ANSWER[e.classList[0]]||ISLE_ANSWER.sway, up=e.classList[0]==='hop', way=e.classList.contains('back')?-1:1; ends.push(move(e,f.map(v=>({transform:up?`translateY(${v}px)`:`rotate(${v*way}deg)`})),ms,late*i)); });
  if(ends.length){ best.isleBusy=true; Promise.all(ends.map(a=>a.finished)).catch(()=>{}).then(()=>{ best.isleBusy=false; }); }
}
// Two that aren't always there: a boat slips through the canal, and off Montauk a whale comes up. By themselves once in a while, or when one taps the water.
function isleVisit(e){ const s=isle.secs.find(q=>q.el.contains(e)); if(!s||isleCalm()||isle.f-isle.hy<62) return; /* on so low a screen there's hardly any water */ (isle.cameAt=isle.cameAt||{})[e.dataset.key]=performance.now(); if(e.matches('.canal')) return isleSlips(e,s); const D=isle.f-isle.hy, sea=Math.min(D*.5,D-80*isle.k); if(sea>44&&isleComesUp('whale',{host:s.el,at:[e.offsetLeft+e.offsetWidth/2,isle.hy+sea,(isle.W>700?.78:.95)*Math.min(1,sea/70)]})) isleOnly(9300); /* where the hills in front leave it no water, it stays below */ }const isleOnly=ms=>{ clearTimeout(isle.only1); isle.ride.classList.add('isle-one'); isle.only1=setTimeout(()=>isle.ride.classList.remove('isle-one'),ms); }; // while one of the two is there, what else stirs on the road holds still
function isleVisits(ms){ clearTimeout(isle.visit); if(!isle.at.trim()) return; isle.visit=setTimeout(()=>{ if(isleQuiet()){ const e=[...isle.ride.querySelectorAll('.near .isle-life:is(.canal,.deep)')].find(e=>{ const b=e.getBoundingClientRect(), a=isle.ride.getBoundingClientRect(), x=(b.left+b.width/2-a.left)/a.width; return x>.12&&x<.88&&!(performance.now()-(isle.cameAt||{})[e.dataset.key]<55000); }); if(e) isleVisit(e); } isleVisits(2500); },ms); }
function isleSlips(e,s){ // from the railroad's bridge down to the road, under it, and on towards Shinnecock Bay: straight down the middle, in no hurry
  if(e.isleBusy) return; e.isleBusy=true; isleOnly(13400); const k=isle.k, D=isle.f-isle.hy, V=u=>u>1?1+(u-1)*Math.min(1,D/(150*k)):u, x0=parseFloat(e.style.left)+e.offsetWidth/2, n=isleColours().n, uS=(isle.f+isle.street+5*k-isle.hy)/D, uE=(isle.H-isle.hy)/D;
  const boat=ISLE_SLIP.replace(/#[0-9A-F]{6}|#fff/g,c=>c==='#5E7F98'&&n>.35?'#FFE2A6':isleRgb(isleBlend(c==='#fff'?[255,255,255]:[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),[0,0,0],.3*n)));
  const go=(from,to,top,foot,ms,wait)=>{ // it is drawn once, as large as it gets, and only made smaller: so nothing is drawn anew on the way, and nothing trembles
    const d=document.createElement('div'), Z=k*.92*Math.max(V(from),V(to)), w=40*Z, h=34*Z; d.className='isle-slip'; d.style.cssText=`left:${Math.round(x0-90*k)}px;width:${Math.round(180*k)}px;top:${Math.round(top)}px;height:${Math.round(foot)-Math.round(top)}px`; d.innerHTML=boat; const b=d.firstChild; b.style.cssText=`width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;left:${(-w/2).toFixed(1)}px;top:${(-h*30/34).toFixed(1)}px;transform-origin:50% ${(3000/34).toFixed(2)}%`;
    s.el.insertBefore(d,s.el.querySelector('button')); const N=28, F=Array.from({length:N+1},(_,i)=>{ const v=i/N, u=from+(to-from)*Math.pow(v,from<1?1.35:1); return {offset:v,opacity:from<1?Math.min(1,v*9):1,transform:`translate(${(90*k-12*k*(1-V(u))).toFixed(2)}px,${(isle.hy+D*u-Math.round(top)).toFixed(2)}px) scale(${(k*.92*V(u)/Z).toFixed(4)})`}; });
    return b.animate(F,{duration:ms,delay:wait,fill:'both',easing:'linear'}).finished.catch(()=>{}).then(()=>d.remove()); };
  Promise.all([go(.35,1.1,isle.hy,isle.f-1*k,9000,0),...(uE>uS+.1?[go(uS-.12,uE+.3,isle.f+isle.street+5*k,isle.H,4400,8800)]:[])]).then(()=>{ e.isleBusy=false; });
}
const ISLE_SLIP='<svg viewBox="-20 -30 40 34" width="40" height="34"><ellipse cy="0" rx="17" ry="2.2" fill="#fff" fill-opacity=".55"/><path fill="#F2EFE6" d="M-9-22H9L10.500-10H-10.500Z"/><path fill="#5E7F98" d="M-7.500-20H-.700V-14.500H-8.200ZM.7-20H7.500L8.200-14.500H.700Z"/><path fill="#fff" d="M-10.500-24.400H10.500V-21.600H-10.500Z"/><path stroke="#8D949B" stroke-width="1" d="M0-24V-30"/><path fill="#E2403A" d="M.500-30L6.500-28.200L.500-26.400Z"/><path fill="#FBFAF6" d="M-14.500-11.500Q0-14.500 14.500-11.500Q12-2.500 3 .5H-3Q-12-2.500-14.500-11.500Z"/><path fill="#2F6F9F" d="M-13.500-8.500Q0-11.200 13.500-8.500L12.400-5.800Q0-8.200-12.400-5.800Z"/><path fill="none" stroke="#C9CDD0" stroke-width=".8" d="M0-12.800V.4"/><path fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round" d="M-4 1Q-9-.5-13 2M4 1Q9-.5 13 2"/></svg>';
function isleLively(s){ // the scenes of this stretch, as the page's own drawings
  const k=isle.k, own=s.way&&s.way.life||[], end=s.i===isle.secs.length-1&&s.scene&&s.scene.end||[]; const D=isle.f-isle.hy, by=(s.way&&s.way.paint||[]).flatMap(([f,off])=>f===isleGreen?[['vanes',630+off]]:f===isleWaterMill?[['vanes green',585+off]]:f===isleHills?[['vanes hill',547+off]]:f===isleCanal?[['canal',214+off]]:f===isleMontauk?[['deep',642+off]]:[]).filter(([id,x])=>x>0&&x<s.way.w+(id==='deep'?400:0)); return own.concat(end,by).filter(([id])=>id!=='ducklings'||isleIn(415,831)).map(([id,x])=>{ const L=ISLE_LIFE[id], [W,up,H]=L.size?L.size(k,D):[L.w*k,L.up*k], z=W/L.box[2], w=Math.round(W), h=Math.round(H||w*L.box[3]/L.box[2]), v=`viewBox="${L.box.join(' ')}"`; return `<span class="isle-life ${id}" data-key="life-${id}" aria-hidden="true" style="left:${Math.round(Math.min(s.tw+x*k-w/2,s.i<isle.secs.length-1&&!/^(vanes|canal|deep)/.test(id)?s.w-w-18:1e6))}px;width:${w}px;height:${h}px;top:calc(var(--f) - ${h+Math.round(up)}px)${L.land*k>up?`;clip-path:inset(-60px -60px ${Math.round(L.land*k-up)}px)`:''}">${L.art().map(a=>typeof a==='string'?`<svg ${v}>${a}</svg>`:`<svg ${v} class="${a[0]}" style="transform-origin:${((a[1]-L.box[0])*z).toFixed(1)}px ${((a[2]-L.box[1])*z).toFixed(1)}px">${a[3]}</svg>`).join('')}</span>`; }).join('');
}
/* ---- painted signs ----
   A place whose real front isn't drawn yet has a plain house. It gets a hand-painted board with its own name, as old village signs stand there: our own lettering and colours, no logo, nothing that claims to be the real house. */
const ISLE_SERIF="Newsreader,Georgia,serif", ISLE_SANS="'Libre Franklin',sans-serif";
// how: roof (stands on the eaves), hang (from an arm), post (beside the door); then breadth and height in hundredths of the house, colours of board, edge and letters, and the lines: words, size, font, how far down (0 to 1), spread
const ISLE_SIGNS={
  'six corners fine wines & spirits':{how:'roof',w:88,h:56,shape:'six',board:[38,74,58],edge:[222,178,84],ink:[246,222,160],lines:[['Six Corners','700 19',ISLE_SERIF,.44],['WINES & SPIRITS','700 8.4',ISLE_SANS,.68,.6]]},
  'sushi by bou':{how:'hang',w:52,h:62,shape:'disc',board:[34,48,92],edge:[232,226,208],ink:[250,244,228],lines:[['sushi','600 18',ISLE_SERIF,.45],['by bou','600 14',ISLE_SERIF,.7]]},
  'hampton bays wine & spirits':{how:'roof',w:98,h:48,shape:'oval',board:[122,34,52],edge:[226,190,120],ink:[252,232,196],lines:[['Hampton Bays','600 16.5',ISLE_SERIF,.47],['WINE & SPIRITS','700 8.6',ISLE_SANS,.72,.7]]},
  'k pasa':{how:'roof',w:84,h:42,shape:'wave',board:[250,190,52],edge:[30,132,138],ink:[24,104,112],lines:[['K PASA','900 22',ISLE_SANS,.7,1]]},
  'sen':{how:'hang',w:46,h:46,shape:'round',board:[36,40,44],edge:[196,162,104],ink:[244,236,218],lines:[['sen','500 24',ISLE_SERIF,.66]]},
  'smokey buns':{how:'roof',w:92,h:44,shape:'plank',board:[126,66,36],edge:[72,38,24],ink:[255,226,166],lines:[['SMOKEY','900 16',ISLE_SANS,.45,1.4],['BUNS','900 16',ISLE_SANS,.85,3]]},
  'kumiso':{how:'roof',w:90,h:34,shape:'round',board:[24,112,116],edge:[242,128,96],ink:[255,240,222],lines:[['KUMISO','700 19',ISLE_SANS,.7,3]]},
  "frankie's fabulous italiano":{how:'roof',w:98,h:52,shape:'scroll',board:[246,240,222],edge:[36,116,72],ink:[176,42,38],lines:[["Frankie's",'italic 600 23',ISLE_SERIF,.5],['FABULOUS ITALIANO','800 7.8',ISLE_SANS,.78,.4]]}
};
function isleBoard(g,shape,x,y,w,h){ const l=x-w/2, r=x+w/2, b=y+h, q=Math.min(w,h); g.beginPath();
  if(shape==='six'){ g.moveTo(l+w*.13,y); g.lineTo(r-w*.13,y); g.lineTo(r,y+h/2); g.lineTo(r-w*.13,b); g.lineTo(l+w*.13,b); g.lineTo(l,y+h/2); g.closePath(); }
  else if(shape==='arch'){ g.moveTo(l,b); g.lineTo(l,y+h*.42); g.quadraticCurveTo(x,y-h*.34,r,y+h*.42); g.lineTo(r,b); g.closePath(); }
  else if(shape==='disc'||shape==='oval') g.ellipse(x,y+h/2,w/2,h/2,0,0,7);
  else if(shape==='wave'){ g.moveTo(l,y+h*.2); g.quadraticCurveTo(l+w*.25,y-h*.14,x,y+h*.1); g.quadraticCurveTo(r-w*.25,y+h*.32,r,y+h*.02); g.lineTo(r,b-h*.14); g.quadraticCurveTo(r-w*.25,b+h*.14,x,b-h*.06); g.quadraticCurveTo(l+w*.25,b-h*.22,l,b); g.closePath(); }
  else if(shape==='plank'){ const c=h*.16; g.moveTo(l+c,y); g.lineTo(r-c,y); g.lineTo(r-c*.4,y+h*.25); g.lineTo(r,y+h/2); g.lineTo(r-c*.4,b-h*.25); g.lineTo(r-c,b); g.lineTo(l+c,b); g.lineTo(l+c*.4,b-h*.25); g.lineTo(l,y+h/2); g.lineTo(l+c*.4,y+h*.25); g.closePath(); }
  else if(shape==='scroll'){ const c=q*.2; g.moveTo(l+c,y); g.lineTo(r-c,y); g.quadraticCurveTo(r-c,y+c,r,y+c); g.lineTo(r,b-c); g.quadraticCurveTo(r-c,b-c,r-c,b); g.lineTo(l+c,b); g.quadraticCurveTo(l+c,b-c,l,b-c); g.lineTo(l,y+c); g.quadraticCurveTo(l+c,y+c,l+c,y); g.closePath(); }
  else { const c=q*.2; g.moveTo(l+c,y); g.arcTo(r,y,r,b,c); g.arcTo(r,b,l,b,c); g.arcTo(l,b,l,y,c); g.arcTo(l,y,r,y,c); g.closePath(); } }
function isleSign(g,o,F,W,C){ // returns how high the house stands with its sign, or 0 where there is none
  const name=String(o.label||'').toLowerCase().replace(/[’']/g,"'").trim(), S=ISLE_SIGNS[Object.keys(ISLE_SIGNS).find(k=>name===k||name.startsWith(k+' '))]; if(!S||!o.box) return 0;
  const u=W/100, lit=o.lit||0, day=c=>isleRgb(isleNight(c,C,.62-.42*lit,1.5*(1-lit))), wood=isleRgb(isleNight([92,74,58],C,.75)), [l,top,,all]=o.box, eave=F-W*(o.kind%2?.62:.72), w=S.w*u, h=S.h*u, hang=S.how==='hang'; let x=o.x, y=eave-h+5*u;
  g.save(); g.lineJoin='round'; g.lineCap='round'; g.strokeStyle=wood; g.lineWidth=2.6*u;
  if(hang){ x=l+W-w*.36; y=eave-h*.5; g.beginPath(); g.moveTo(x-w*.62,y-8*u); g.lineTo(x+w*.42,y-8*u); g.moveTo(x-w*.62,y+10*u); g.quadraticCurveTo(x-w*.6,y-6*u,x-w*.3,y-8*u); g.moveTo(x-w*.22,y-8*u); g.lineTo(x-w*.22,y+6*u); g.moveTo(x+w*.22,y-8*u); g.lineTo(x+w*.22,y+6*u); g.stroke(); }
  else { g.beginPath(); for(const q of [-.3,.3]){ g.moveTo(x+w*q,y+h*.5); g.lineTo(x+w*q,eave+4*u); } g.stroke(); }
  isleBoard(g,S.shape,x,y,w,h); g.fillStyle=day(S.edge); g.fill(); const e=3.2*u; isleBoard(g,S.shape,x,y+e,w-e*2,h-e*2); g.fillStyle=day(S.board); g.fill();
  g.fillStyle=isleRgb(isleNight(S.ink,C,.34-.34*lit,.5*(1-lit))); g.textAlign='center'; g.textBaseline='alphabetic';
  // set at eight times the size and drawn small: tiny letters are pushed to whole pixels in some browsers, and then they stand crooked
  for(const [text,font,family,down,gap] of S.lines){ const m=font.match(/^(.*?)([\d.]+)$/), room=(w-({disc:20,oval:28,six:26,scroll:24}[S.shape]||20)*u)*8; let z=+m[2]*u*8; const set=()=>{ g.font=`${m[1]}${z}px ${family}`; if('letterSpacing' in g) g.letterSpacing=(gap||0)*u*8+'px'; }; set(); const is=g.measureText(text).width; if(is>room){ z*=room/is; set(); } g.save(); g.translate(x+(gap||0)*u/2,y+h*down); g.scale(.125,.125); g.fillText(text,0,0); g.restore(); }
  if('letterSpacing' in g) g.letterSpacing='0px'; g.restore(); return Math.max(all,F-y+(hang?10*u:0));
}
/* ---- the first time somebody opens the map ----
   Three small notes, one at a time, in the bottom row of the map: tap a town, slide along the road, pull to see later (that
   one only for people who may look ahead). A dot shows the movement where the finger goes, and doing it brings the next
   note. They come once on a phone; "How it works" in the profile brings them back. Nothing of it is counted. */
const ISLE_HINTS={"en": "Pull for the next {n} hours", "es": "Tira: próximas {n} horas", "fr": "Tirez : {n} heures à venir", "de": "Zieh: nächste {n} Stunden", "zh": "拖动看未来{n}小时"};
const ISLE_HOURS={en:'{n} hours',es:'{n} horas',fr:'{n} heures',de:'{n} Stunden',zh:'{n}小时'}; // at the end of the line
const isleHint=()=>(ISLE_HINTS[lang]||ISLE_HINTS.en).replace('{n}',TM_REACH_HOURS);
// Whoever is new gets three small notes, each with its tail at the thing it speaks of: a house with its lights on, the red
// handle, and the way out to the whole island and back into a town. They come once somebody has looked for ten seconds without touching anything, or
// from "How it works". Doing it brings the next one, "Next" does it for them, "Skip" ends it. Each comes once per phone (dt_walk
// keeps which have been there), and what somebody has done by hand isn't asked. Whoever asks gets two more: the card, the list.
const ISLE_WALK={
en:{day:'Deals are live here. Tap a house.',house:'Lights are on, that means deals are live! Tap a house.',pull:'Pull me to see what’s on later.',free:' Free with an account.',far:'This way out.',town:'Pick a town, any town.',card:'What’s on, and until when. Tap it for the whole story.',list:'The same deals, as a list.'},
es:{day:'Aquí hay ofertas ahora. Toca una casa.',house:'¡Si las luces están encendidas, hay ofertas ahora! Toca una casa.',pull:'Muéveme y verás qué hay más tarde.',free:' Gratis con una cuenta.',far:'Por aquí se sale.',town:'Elige un pueblo.',card:'Qué hay y hasta cuándo. Tócala para saberlo todo.',list:'Las mismas ofertas, en una lista.'},
fr:{day:'Des offres ici, en ce moment. Touchez une maison.',house:'Lumière allumée, offre en cours ! Touchez une maison.',pull:'Tirez-moi pour voir ce qu’il y a plus tard.',free:' Gratuit avec un compte.',far:'La sortie, c’est par ici.',town:'Choisissez une ville.',card:'Ce qu’il y a, et jusqu’à quand. Touchez pour tout savoir.',list:'Les mêmes offres, en liste.'},
de:{day:'Hier laufen gerade Angebote. Tippe auf ein Haus.',house:'Das Licht ist an, also läuft ein Angebot! Tippe auf ein Haus.',pull:'Zieh mich und sieh, was später läuft.',free:' Mit Konto kostenlos.',far:'Hier geht’s raus.',town:'Such dir einen Ort aus.',card:'Was läuft und bis wann. Tipp drauf für alles Weitere.',list:'Dieselben Angebote als Liste.'},
zh:{day:'这里现在有优惠。点一个房子。',house:'灯亮着，就是有优惠！点一个房子。',pull:'拖动我，看看稍后有什么。',free:'注册账户即可免费使用。',far:'从这里出去。',town:'挑个小镇，哪个都行。',card:'有什么优惠、到几点。点一下看全部。',list:'同样的优惠，列表显示。'}};
const isleWhole1=()=>!(isle.at||'').trim();
function isleHintSeen(){ try{ return localStorage.getItem('dt_walk')==='1'||localStorage.getItem('dt_admin')==='1'; }catch(e){ return true; } }
const isleHintKeep=x=>{ try{ localStorage.setItem('dt_walk',x); }catch(e){} };
const ISLE_HAND=['pointerdown','pointerup','pointercancel','touchend','touchcancel','keydown','wheel','scroll'];
function isleHints(asked){
  if(isle.hint||isleHintSeen()) return; let had=''; try{ had=localStorage.getItem('dt_walk')||''; }catch(e){} const did={}; had.split(',').forEach(k=>{ if(k) did[k]=true; });
  const H=isle.hint={n:0,calm:0,did,wait:asked?900:3500,stir:0,x:isle.ride.scrollLeft,quiet:performance.now()-(asked?1e4:0),steps:['house',...(asked?['card']:[]),...(isle.t.open?['pull']:[]),'far',...(asked&&!listBeside()?['list']:[])]}; H.hand=e=>{ if(e.type==='scroll'){ const x=e.target===isle.ride?isle.ride.scrollLeft:H.x; if(Math.abs(x-H.x)<3) return; H.x=x; } H.quiet=performance.now(); if(e.type==='scroll') H.stir=H.quiet; }; ISLE_HAND.forEach(n=>addEventListener(n,H.hand,{passive:true,capture:true})); isleWalk();
}
function isleWalk(){ // five times a second: does the map stand still, and what has been done
  const H=isle.hint; if(!H) return; H.run=setTimeout(isleWalk,200); if(isle.show){ H.quiet=performance.now(); if(H.el) isleHintOff(); return; } const D=H.did, whole=isleWhole1()&&!isle.mid, here=document.getElementById('screenDiner').classList.contains('active'), sheet=!!document.querySelector('#pvSheet.on,#tourOv.show');
  if(isle.card) D.house=H.met=true; else if(H.met) D.card=true; if(sheet&&H.met) D.card=true; if(listUp) D.list=true; if(!isle.card&&!isleLit().length) D.house=D.card=true; // no lights on: nothing to say about them
  if(H.was!==whole||isle.v!==undefined||isle.closing){ H.was=whole; H.for=0; } if(++H.for>2){ if(isle.mid) H.out=true; else if(!whole){ if(H.out) D.far=true; H.in=true; } else if(H.in||H.steps[H.n]==='far') H.out=true; } // out to all towns, and into one again
  if(D[H.steps[H.n]]&&(isle.t.busy||isle.t.down)&&!isle.t.nudge) return void(H.el&&isleHintOff()); // the hand is still at it
  if(D[H.steps[H.n]]){ isleHintOff(); H.calm=0; while(D[H.steps[H.n]]){ if(H.told!==H.n) H.left=(H.left||0)+1; H.n++; } if(H.n>=H.steps.length){ isleHintEnd(); return; } }
  const now=performance.now(); if(isle.held||isle.t.down||isle.t.busy&&!isle.t.nudge||isle.v!==undefined||isle.closing) H.quiet=H.stir=now; // nothing is said while something is pulled or slid
  const k=H.steps[H.n], free=here&&!(k==='far'&&isle.mid)&&now-H.stir>300&&!isle.t.down&&!sheet&&!listUp&&!isle.held&&!isle.closing&&isle.v===undefined&&!(isle.zoom&&isle.zoom.busy)&&(k==='card')===!!isle.card&&(!isle.t.busy||isle.t.nudge)&&(k!=='house'||isleHintSees());
  if(k==='house'&&H.wait<1e3&&!free&&!H.went&&here&&!isle.mid&&!isleWhole1()&&now-H.stir>300&&!isleHintSees()){ H.went=true; const h=isleHintHouse(); if(h&&h.want) isleGo(h.town); } // asked for, and no such house in sight: over to one
  if(!free){ H.calm=0; if(H.el) isleHintOff(); return; }
  if(!H.el){ if(now-H.quiet>=(!H.on?1e4:k==='far'&&isleVeiled()?5000:H.wait)&&++H.calm>3) isleHintOn(H); return; } // a guest reads first why the houses stay as they are
  if(H.says!==lang+(k==='far'&&whole)+(k==='house'&&isleHintDay())) isleHintSay(H); isleHintAt(H);
}
function isleHintSay(H){
  const k=H.steps[H.n], X=ISLE_WALK[lang]||ISLE_WALK.en, town=k==='far'&&isleWhole1()&&!isle.mid, last=H.n===H.steps.length-1&&(k!=='far'||town), at=H.steps.indexOf('far'); if(k==='far'&&!town) H.out1=true; const out=H.out1||H.n<at&&!(isleWhole1()&&!isle.mid)?1:0; /* whoever starts over the whole island needs no way out, so it isn't counted */ H.says=lang+town+(k==='house'&&isleHintDay()); H.at='';
  H.el.innerHTML=`<p>${esc(X[town?'town':k==='house'&&isleHintDay()?'day':k]+(k==='pull'&&isle.t.shut?X.free:''))}</p><div><small>${H.n+1-(H.left||0)+(town||H.n>at?out:0)} / ${H.steps.length+out-(H.left||0)}</small>${town?'':`<button type="button" class="skip">${esc(t('tourSkip'))}</button>`}<button type="button" class="next">${esc(t(last?'tourGo':'tourNext'))}</button></div>`;
  const skip=H.el.querySelector('.skip'); if(skip) skip.onclick=()=>isleHintEnd();
  H.el.querySelector('.next').onclick=()=>{ if(k==='pull'){ isle.t.touched=true; return islePull(isle.t.from+3*36e5); } if(k==='far') return isleWhole(true); if(k==='card') return isleShut(); if(k==='list') return isleHintEnd(); const h=isleHintHouse(); if(h) isleOpen(h.rid); else H.did.house=H.did.card=true; };
}
const isleHintDay=()=>isle.el.classList.contains('light'); // by day one sees no lights
function isleHintSees(){ // a house with a deal, whole in the picture
  const h=isleHintHouse(), b=isle.el.getBoundingClientRect(), q=h&&h.want&&isleHintThing('house'); return !!q&&q.right>q.left&&q.left>=b.left&&q.right<=b.right;
}
const isleHintTowns=on=>[...document.querySelectorAll(`#isleTowns .isle-town${on?':not(:disabled)':''}`)].map(b=>b.getBoundingClientRect()).filter(q=>q.width);
function isleHintThing(k){ // where it stands on the page right now
  const box=isle.el.getBoundingClientRect(), whole=isleWhole1()&&!isle.mid;
  if(k==='house'){ const h=isleHintHouse(), p=h&&isleWhole1()&&isleSee(isleHome(),...h.at); if(p){ const x=box.left+p[0], y=box.top+p[1]; return {left:x-12,right:x+12,top:y-12,bottom:y+12}; } return h&&h.door&&h.door.getBoundingClientRect(); }
  if(k==='pull') return document.getElementById('isleGrip').getBoundingClientRect(); if(k==='card') return isle.card&&isle.card.el.getBoundingClientRect(); if(k==='list') return document.getElementById('listTab').getBoundingClientRect(); if(!whole) return document.getElementById('isleWholeOne').getBoundingClientRect(); return isleHintTowns(true)[0];
}
function isleHintAt(H){ // the note beside its thing, on the side where it covers least; any town will do
  const k=H.steps[H.n], e=H.el, r=isleHintThing(k); if(!r) return; const at=[r.left,r.top,r.right,r.bottom].map(Math.round).join()+innerWidth; if(at===H.at) return; H.at=at;
  const w=e.offsetWidth, h=e.offsetHeight, by=q=>document.getElementById(q).getBoundingClientRect(), nav=by('nav'), whole=isleWhole1()&&!isle.mid, town=k==='far'&&whole, foot=by('tabbar'), end=(foot.height&&foot.top>innerHeight/2?foot.top:innerHeight)-6, own=k==='house'&&isleHintHouse();
  // what it had better not lie on, and how much: least of all on the way back, the town's name and the line under it, then the handle, then other houses with their lights on
  const not=[...(town?isleHintTowns():[r]).map(c=>[c,1]),[by('isleGrip'),6],[by('listTab'),2],[by('isleTitle'),whole?0:30],...(whole?isleHintName().map(c=>[c,30]):[[by('isleWholeOne'),30],[by('isleSub'),30],...isle.houses.filter(q=>q.want&&q!==own&&q.door).map(q=>[q.door.getBoundingClientRect(),1])])], lies=(X,Y)=>not.reduce((n,[c,much])=>n+Math.max(0,Math.min(X+w,c.right)-Math.max(X,c.left))*Math.max(0,Math.min(Y+h,c.bottom)-Math.max(Y,c.top))*much,0);
  let best=null; for(const q of town?isleHintTowns(true):[r]) for(const side of ['over','under','left','right']) for(const lean of side==='over'||side==='under'?[.5,.2,.8]:[.5]){ const x=(q.left+q.right)/2, y=(q.top+q.bottom)/2, X=side==='left'?q.left-w-12:side==='right'?q.right+12:isleClamp(x-w*lean,12,innerWidth-12-w), Y=side==='over'?q.top-h-12:side==='under'?Math.min(q.bottom+12,Math.max(q.bottom-22,end-h)):isleClamp(y-h/2,nav.bottom+4,end-h);
    const out=Math.max(0,8-X)+Math.max(0,X+w-innerWidth+8)+Math.max(0,nav.bottom+2-Y)+Math.max(0,Y+h-end), cost=out*1e5+lies(X,Y)+(side==='over'?0:side==='under'?1:2)+(lean===.5?0:.5); if(!best||cost<best.cost) best={cost,side,X,Y,tail:side==='left'||side==='right'?isleClamp(y-Y,18,h-18):isleClamp(x-X,20,w-20)}; }
  e.style.maxWidth=''; e.classList.remove('slim'); isle.el.classList.remove('beside');
  if(town&&best.cost>60){ const [name,line,back]=isleHintName(), X=Math.max(name.right,back.right)+14, room=innerWidth-12-X; // no free place beside a town: up in the sky beside the name, without a tail; the line under the name makes way meanwhile
    if(room>=110){ e.classList.toggle('slim',room<150); e.style.maxWidth=room+'px'; best={side:'',X:innerWidth-12-e.offsetWidth,Y:nav.bottom+6,tail:0}; isle.el.classList.toggle('beside',best.Y+e.offsetHeight>line.top-4&&best.X<line.right+8); } }
  if(k==='far'&&!whole){ const X=12, Y=Math.max(nav.bottom+10,by('isleSub').bottom+12), over=lies(X,Y)+3; if(over<best.cost) best={side:'under',X,Y,tail:isleClamp((r.left+r.right)/2-X,20,w-20)}; } // the way back stands above the name: the note waits under both, its tail towards them
  e.dataset.side=best.side; e.style.left=best.X.toFixed(1)+'px'; e.style.top=best.Y.toFixed(1)+'px'; e.style.setProperty('--tail',best.tail.toFixed(1)+'px');
}
function isleHintName(){ // the name on top, the line under it and "Back to now", each as wide as its words
  return ['isleTitle','isleSub','isleNowOne'].map(q=>{ const e=document.getElementById(q), g=document.createRange(); if(q==='isleNowOne') return e.getBoundingClientRect(); g.selectNodeContents(e); return g.getBoundingClientRect(); });
}
function isleHintHouse(){ // the lit house nearest to the middle of what one sees, else any
  const box=isle.el.getBoundingClientRect(), mid=box.left+box.width/2, at=h=>{ if(isleWhole1()){ const p=isleSee(isleHome(),...h.at); return p?box.left+p[0]:1e6; } if(!h.door) return 1e6; const b=h.door.getBoundingClientRect(); return b.left+b.width/2; }; let best=null, d=1e5; for(const h of isle.houses){ const x=Math.abs(at(h)-mid)+(h.want?0:3e3); if(x<d){ d=x; best=h; } } return best;
}
function isleHintOn(H){
  const k=H.steps[H.n], e=H.el=document.createElement('div'); H.on=true; H.told=H.n; isleHintKeep([...new Set([...Object.keys(H.did).filter(x=>H.did[x]),k])].join()); e.className='isle-hint'; e.setAttribute('role','status'); isleHintSay(H); document.body.append(e); isle.el.classList.add('unlock'); isleHintAt(H);
  if(!isleCalm()){ const by={under:'0 -8px',left:'-8px 0',right:'8px 0'}[e.dataset.side]||'0 8px'; e.animate([{opacity:0,translate:by},{opacity:1,translate:'0 0'}],{duration:320,easing:'ease-out'}); if(k==='pull'){ isle.t.touched=false; isle.t.nudge=performance.now(); isle.t.busy=true; isleRun(); } } // the handle itself moves a little and comes back
}
function isleHintPull(){ if(isle.hint) isle.hint.did.pull=true; }
function isleHintOff(){ const H=isle.hint, e=H&&H.el; if(!e) return; H.el=null; isle.el.classList.remove('unlock','beside'); if(isleCalm()) return e.remove(); e.style.pointerEvents='none'; e.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).onfinish=()=>e.remove(); setTimeout(()=>e.remove(),400); }
function isleHintEnd(){ const H=isle.hint; if(!H) return; isleHintOff(); clearTimeout(H.run); ISLE_HAND.forEach(n=>removeEventListener(n,H.hand,{capture:true})); isleHintKeep('1'); isle.hint=null; }

/* ---- the real places ----
   One house is one function (g, C, lit, w): 100 wide, standing on y = 0, centred on x = 0. w is its width on the screen in points:
   under 27 only the shapes that make it itself are drawn. It is put together from the parts below; hang says between which two points its banner is tied, tall how high it is. */
const ISLE_PART={
  roof:(C,day,night)=>isleRgb(isleSnowed(isleBlend(day,night,C.n),C,.82)),
  mix:(C,day,night,lit=0,warm)=>{ const c=isleBlend(day,night,C.n); return isleRgb(warm&&lit?isleBlend(c,warm,lit*C.n):c); }, // warm: how lamplight leaves it when a deal is on
  box(g,c,x,y,w,h){ g.fillStyle=c; g.fillRect(x,y,w,h); },
  shape(g,c,p){ g.fillStyle=c; g.beginPath(); for(let i=0;i<p.length;i+=2) i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]); g.fill(); },
  lines(g,c,lw,p){ g.strokeStyle=c; g.lineWidth=lw; g.beginPath(); for(let i=0;i<p.length;i+=4){ g.moveTo(p[i],p[i+1]); g.lineTo(p[i+2],p[i+3]); } g.stroke(); },
  // brick or clapboard: thin courses, and for brick a few joints
  courses(g,c,x,y,w,h,step,joints){ const p=[]; for(let i=1;i*step<h;i++){ const Y=y+i*step; p.push(x,Y,x+w,Y); if(joints) for(let X=x+(i%2?4:8);X<x+w;X+=8) p.push(X,Y,X,Y+Math.min(step,y+h-Y)); } ISLE_PART.lines(g,c,.35,p); },
  // glass: dark by day, dark with a little moon in it by night, warm once a deal is on, by day as much as by night
  glass(g,C,lit,x,y,w,h){ g.fillStyle=isleRgb(isleBlend(isleBlend([88,102,112],[38,50,70],C.n),isleBlend([255,204,74],[255,200,112],C.n),lit*.96)); g.fillRect(x,y,w,h); if(w>7){ g.fillStyle=`rgba(255,255,255,${(.15-.07*C.n)*(1-lit*C.n)})`; g.beginPath(); g.moveTo(x+w*.16,y); g.lineTo(x+w*.46,y); g.lineTo(x+w*.22,y+h); g.lineTo(x,y+h); g.lineTo(x,y+h*.55); g.fill(); } },
  // light that falls on the wall from above, by night
  wash(g,C,lit,x,y,w,h){ const a=C.n*(.08+.5*lit); if(a<.02) return; g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip(); g.translate(x+w/2,y+h*.62); g.scale(1,h/w*1.25); const q=g.createRadialGradient(0,0,0,0,0,w*.52); q.addColorStop(0,`rgba(255,214,120,${a})`); q.addColorStop(.55,`rgba(255,206,110,${a*.62})`); q.addColorStop(1,'rgba(255,190,90,0)'); g.fillStyle=q; g.fillRect(-w/2,-w*2,w,w*4); g.restore(); },
  // a striped awning that comes forward; a, b: the two colours; drop: the hanging edge with its scallops
  awning(g,a,b,x,y,w,h,out,n,edge,drop,from=0,part=1){ g.fillStyle=a; g.beginPath(); g.moveTo(x,y); g.lineTo(x+w,y); g.lineTo(x+w+out,y+h); g.lineTo(x-out,y+h); g.fill(); g.fillStyle=b; const W=w+2*out; g.beginPath(); for(let i=from;i<n;i+=2){ const u=i/n, v=(i+part)/n; g.moveTo(x+u*w,y); g.lineTo(x+v*w,y); g.lineTo(x-out+v*W,y+h); g.lineTo(x-out+u*W,y+h); } g.fill();
    if(drop){ g.fillStyle=edge; g.beginPath(); g.moveTo(x-out,y+h-.2); const k=Math.round(W/5); for(let i=0;i<k;i++) g.quadraticCurveTo(x-out+(i+.5)*W/k,y+h+drop*1.7,x-out+(i+1)*W/k,y+h+drop*.55); g.lineTo(x-out+W,y+h-.2); g.fill(); } },
  words(g,s,x,y,size,c,font='700',max){ const k=size/40; g.save(); g.translate(x,y); g.scale(k,k); g.fillStyle=c; g.font=`${font.replace('serif ','')} 40px ${/italic|serif/.test(font)?'Newsreader,serif':'"Libre Franklin",sans-serif'}`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(s,0,0,max?max/k:undefined); g.restore(); },
  // a lamp on a bent arm over a sign
  arm(g,C,lit,x,y,c){ g.strokeStyle=c; g.lineWidth=.8; g.beginPath(); g.moveTo(x,y+1); g.quadraticCurveTo(x-.5,y-5,x+2.6,y-4.4); g.quadraticCurveTo(x+4,y-4,x+3.7,y-2); g.stroke(); g.fillStyle=c; g.beginPath(); g.moveTo(x+1.7,y); g.lineTo(x+3,y-2.4); g.lineTo(x+4.4,y-2.4); g.lineTo(x+5.7,y); g.fill(); if(C.n>.2){ g.fillStyle=`rgba(255,226,150,${C.n*(.35+.65*lit)})`; g.fillRect(x+2.3,y,2.8,.9); } },
  // somebody at a table, seen against the light
  heads(g,C,lit,list){ const a=lit*C.n; if(a<.05) return; g.fillStyle=`rgba(74,38,20,${.62*a})`; g.beginPath(); list.forEach(([x,y,r])=>{ g.moveTo(x+r,y); g.arc(x,y,r,0,7); g.moveTo(x+r*2,y+r*3.4); g.arc(x,y+r*3.4,r*2,0,Math.PI,true); }); g.fill(); }
};
// A brick lane off the street: red bricks underfoot, the brick side of the next building, and black lamps on a wire from its wall to a post. side: where that building stands, up: how high the wire hangs
function isleLane(g,C,lit,w,side,up){ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, brick=m([170,92,74],[62,46,56]), joint=m([144,74,60],[50,38,48]), x=side<0?-61:51;
  P.box(g,brick,x,-60,10,60); if(w>60) P.courses(g,joint,x,-60,10,60,2.6,true); P.box(g,m([122,66,54],[44,34,44]),x-1,-61.6,12,2.2); if(big) P.box(g,brick,side<0?-59:55,-69,5,8);
  P.box(g,m([184,100,80],[70,50,58],[176,104,72]),-61,-2.6,122,4.6); if(w>60) P.courses(g,joint,-61,-2.6,122,4.6,1.5,true);
  if(big){ const iron=m([46,46,52],[18,22,30]); P.box(g,iron,side<0?57.6:-59,-up-1,1.4,up+1); if(up>62) P.box(g,iron,side<0?-57:55.6,-up-1,1.4,up-61); g.strokeStyle=iron; g.lineWidth=.6; g.beginPath(); g.moveTo(-58.3,-up); g.quadraticCurveTo(0,-up+8,58.3,-up); g.stroke();
    [-40,-14,14,40].forEach(X=>{ const y=-up+4*(1-Math.pow(X/58.3,2)); g.fillStyle=m([34,34,38],[16,20,28]); g.beginPath(); g.moveTo(X-1,y); g.lineTo(X+1,y); g.lineTo(X+4,y+3.6); g.lineTo(X-4,y+3.6); g.fill(); if(C.n>.2){ g.fillStyle=`rgba(255,226,150,${C.n*(.45+.55*lit)})`; g.fillRect(X-2.8,y+3.6,5.6,1.1); } }); } }
const ISLE_REAL={
  // Sag Pizza, Main Street, Sag Harbor. Drawn after its own pictures: sagpizza.com (evening) and its page on docktalk.chat (day).
  'Sag Pizza':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, white=m([240,236,226],[62,72,90]), red=m([200,55,45],[128,44,46],[206,58,46]), cream=m([250,243,224],[112,114,118],[250,226,172]);
    if(big){ // the garden beside it, under its strings of lights
      P.shape(g,m([214,198,164],[70,72,78]),[-40,-46,-59,-39,-59,-35,-40,-41]); P.box(g,m([96,128,84],[26,44,42]),-58,-12,17,12); P.box(g,m([176,170,158],[44,54,68]),-59.4,-41,1.1,41);
      g.strokeStyle=m([120,116,108],[58,60,66]); g.lineWidth=.4; [[-40,-38,-59,-34,-31],[-40,-31,-59,-29,-24]].forEach(([a,b,c,d,s],j)=>{ g.beginPath(); g.moveTo(a,b); g.quadraticCurveTo(-49,s+3,c,d); g.stroke(); for(let i=1;i<7;i++){ const t=i/7, X=(1-t)*(1-t)*a+2*t*(1-t)*-49+t*t*c, Y=(1-t)*(1-t)*b+2*t*(1-t)*(s+3)+t*t*d; g.fillStyle=C.n>.15?`rgba(255,226,150,${.35+.65*Math.max(lit,.25)*C.n})`:'#fff8e4'; g.beginPath(); g.arc(X,Y+.9,.95,0,7); g.fill(); } }); }
    P.box(g,white,-40,-70,90,70); if(w>60) P.courses(g,m([214,208,196],[50,60,77]),-40,-70,90,70,3.1,true);
    P.box(g,m([92,90,86],[24,32,44]),-41,-71.6,92,2.2); if(big){ P.box(g,m([222,216,204],[52,62,79]),-40,-68,90,1); const d=[]; for(let x=-39;x<50;x+=2.6) d.push(x,-67,x,-65.4); P.lines(g,m([214,206,192],[48,58,74]),1.1,d); }
    P.wash(g,C,lit,-40,-68,90,38);
    g.fillStyle=m([200,178,158],[92,86,84]); g.beginPath(); g.arc(-4,-55.5,big?4.6:6,0,7); g.fill();
    P.box(g,m([222,184,70],[112,98,62],[226,186,84]),-33,-49.6,76,8.4); P.box(g,m([252,248,236],[128,130,132],[255,240,198]),-32,-48.6,74,6.4);
    if(big){ P.words(g,'SAG PIZZA',6,-45.2,w>60?5:6.4,red,'800'); if(w>60){ const green=m([38,110,72],[30,70,58],[34,104,70]); P.words(g,'RESTAURANT',-21,-45.2,3,green,'800'); P.words(g,'PIZZERIA',31.5,-45.2,3.3,green,'800'); } } else P.box(g,red,-12,-47.4,34,4);
    // the shop window with its red neon, and the open front
    P.box(g,m([120,116,108],[34,42,56]),-31.4,-30,81,30); P.glass(g,C,lit,-30,-28,20,22.5); P.box(g,white,-31.4,-5.5,23,5.5); P.glass(g,C,lit,-6.6,-28,17,28); P.glass(g,C,lit,12,-28,35,28);
    if(big){ P.heads(g,C,lit,[[-24,-10.5,1.5],[-16.5,-10,1.5],[2,-13,1.7],[20,-9.5,1.6],[26,-10,1.6],[38,-12.5,1.7]]); if(C.n*lit>.1){ g.fillStyle=`rgba(255,244,206,${C.n*lit})`; [[-1,-22],[18,-22.5],[29,-22.5],[40,-22.5]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,1.3,0,7); g.fill(); }); }
      g.strokeStyle=C.n>.2?`rgba(255,${84+30*lit},${70+30*lit},${.55+.45*lit})`:'#d8493c'; g.lineWidth=1; g.lineCap='round'; g.beginPath(); g.moveTo(-23,-20.4); g.bezierCurveTo(-27.5,-23.5,-27.5,-17.5,-24,-18.4); g.bezierCurveTo(-21,-16.4,-26,-13.8,-26.6,-16); g.moveTo(-22,-17.4); g.bezierCurveTo(-19,-21,-19.6,-14.4,-17.6,-18); g.bezierCurveTo(-15,-21,-16.4,-11.4,-18.6,-13); g.stroke(); g.lineCap='butt'; }
    P.awning(g,m([246,238,220],[118,120,122],[248,226,178]),red,-37,-39.5,84,8.5,2.2,big?25:9,cream,3,1);
    if(w>90){ P.words(g,'WOOD OVEN',-28,-29.4,1.9,red,'700'); P.words(g,'PIZZERIA',5,-29.4,1.9,red,'700'); P.words(g,'TO GO',40,-29.4,1.9,red,'700'); }
    if(big){ // the white chairs, and the yellow bicycle from their picture
      const c=m([255,255,252],[142,152,168]); P.lines(g,c,.8,[30,0,30.6,-10,36,0,35.4,-5,30.4,-5,35.8,-5,30.5,-8,34,-8,39,0,39.6,-10,45,0,44.4,-5,39.4,-5,44.8,-5,39.5,-8,43,-8]);
      g.strokeStyle=m([48,50,54],[14,18,26]); g.lineWidth=.9; g.beginPath(); g.arc(14,-3.6,3.6,0,7); g.moveTo(28.6,-3.6); g.arc(25,-3.6,3.6,0,7); g.stroke(); g.strokeStyle=m([240,196,40],[176,146,52]); g.lineWidth=1.15; g.beginPath(); g.moveTo(14,-3.6); g.lineTo(17,-8.4); g.lineTo(23,-8.8); g.lineTo(19,-3.4); g.lineTo(14,-3.6); g.moveTo(19,-3.4); g.lineTo(16.6,-9.6); g.moveTo(25,-3.6); g.lineTo(22.6,-11); g.lineTo(20.6,-11.4); g.stroke(); } },{hang:[-38,-68.5,48,-68.5],top:72,from:'sagpizza.com and docktalk.chat'}),
  // Uncle Joe's Pizza & Parlour, Hampton Bays. Drawn after the picture on its page on docktalk.chat.
  'Uncle Joe’s':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, white=m([242,242,238],[60,71,91]), trim=m([255,255,253],[92,105,127]), roof=P.roof(C,[74,78,86],[13,20,31]), navy=m([34,42,62],[17,24,42],[36,42,62]), line=m([214,216,214],[49,60,79]);
    P.shape(g,roof,[-50,-55,-43,-73,43,-73,50,-55]); P.box(g,trim,-52,-56.5,104,3); P.box(g,white,-48,-54,96,54); if(w>60) P.courses(g,line,-48,-54,96,44,3.1);
    // the tall gable with its one small window
    P.shape(g,white,[-31,-54,0,-100,31,-54]); if(w>60){ const p=[]; for(let y=-57;y>-94;y-=3.1){ const k=(100+y)/46*31-2; p.push(-k,y,k,y); } P.lines(g,line,.35,p); }
    P.shape(g,trim,[-36,-53,-32,-50,0,-96.4,32,-50,36,-53,0,-104]); P.box(g,trim,-5.4,-84,10.8,12.4); P.glass(g,C,lit*.7,-4,-82.6,8,9.6);
    P.wash(g,C,lit,-48,-54,96,30);
    // sign with its pink edge, four bent lamps
    P.box(g,m([222,150,140],[104,80,86],[226,150,130]),-32,-47.6,64,9.6); P.box(g,m([253,251,246],[124,128,134],[255,242,208]),-31,-46.6,62,7.6); if(big){ P.words(g,'Uncle Joe’s',w>60?-16.4:0,-42.9,w>60?6.2:9,m([40,44,52],[24,30,42],[44,40,40]),'italic 600'); w>60&&P.words(g,'PIZZA & PARLOUR',15.4,-42.7,2.9,m([112,108,102],[62,64,72],[110,90,76]),'700'); [-27,-10,8,24].forEach(x=>P.arm(g,C,lit,x-3,-48.6,m([120,124,128],[104,112,126]))); } else P.box(g,navy,-22,-44.6,42,3.4);
    // two pairs of windows over brick, the glass door in the middle
    const brick=m([156,98,80],[52,44,52]); P.box(g,brick,-48,-10,96,10); if(w>60) P.courses(g,m([186,140,122],[66,56,62]),-48,-10,96,10,2.4,true);
    P.box(g,trim,-45,-29,32,19.6); P.box(g,trim,13,-29,32,19.6); [-43.6,-28.4,14.4,29.6].forEach(x=>{ P.glass(g,C,lit,x,-27.6,14,16.8); if(big) P.lines(g,trim,.7,[x,-23.4,x+14,-23.4,x+4.7,-27.6,x+4.7,-23.4,x+9.3,-27.6,x+9.3,-23.4]); });
    P.box(g,trim,-10.6,-29,21.2,29); P.glass(g,C,lit,-9,-27.4,8,24); P.glass(g,C,lit,1,-27.4,8,24); if(big){ P.box(g,m([150,154,158],[110,116,126]),-.6,-15,1.2,4); P.heads(g,C,lit,[[-38,-15.4,1.6],[-32.6,-15,1.5],[-19,-15.4,1.6],[20,-15,1.5],[25,-15.4,1.6],[38,-15,1.6]]);
      if(C.n*lit>.1){ g.fillStyle=`rgba(255,244,206,${C.n*lit})`; [-36,-21,22,37].forEach(x=>{ g.beginPath(); g.arc(x,-20.8,1.2,0,7); g.fill(); }); } }
    P.awning(g,navy,m([250,250,246],[112,120,134],[240,232,214]),-25,-37.4,50,9,3,big?17:9,navy,0,1,big?.42:.6); },{hang:[-43,-65,43,-65],tall:12,top:104,from:'docktalk.chat'}),
  // Southampton Publick House, Jobs Lane. Drawn after its own pictures: publick.com (day) and its page on docktalk.chat (night).
  'Southampton Publick House':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, wall=m([240,234,218],[60,68,86],[112,102,88]), pale=m([252,248,236],[84,94,114],[136,122,100]), edge=m([88,92,98],[18,26,38]), navy=m([26,36,66],[14,22,42],[28,38,68]), red=m([190,60,52],[104,46,50],[190,62,54]), cream=m([250,244,226],[130,132,138],[255,238,198]);
    P.box(g,wall,-49,-49,30,49); P.shape(g,pale,[-49,-46,-51,-53,-19,-53,-19,-46]); P.box(g,edge,-51.6,-54.2,33,1.6); // the lower half: bar and grill
    P.box(g,wall,-20,-72,69,72); P.shape(g,pale,[-20,-69,-23,-77,52,-77,49,-69]); P.box(g,edge,-23.6,-78.6,76.2,1.9); if(w>60) P.lines(g,m([216,208,190],[52,60,78]),.5,[-21,-71.2,50,-71.2,-22,-74.4,51,-74.4,-49.6,-49,-19,-49,-20,-54,49,-54]);
    P.wash(g,C,lit,-20,-68,69,34); P.wash(g,C,lit,-49,-50,29,18);
    P.box(g,navy,-45,-44.6,22,6.6); P.box(g,red,-17.4,-53.6,55,13); P.box(g,navy,-16.8,-53,53.8,11.8); if(big){ P.words(g,'SOUTHAMPTON',10.1,-48.4,7,cream,'serif 600',50); if(w>60){ P.words(g,'PUBLICK HOUSE',10.1,-43.4,3,cream,'serif 600'); P.words(g,'BAR & GRILL',-34,-41.2,3.1,cream,'serif 600'); } } else P.box(g,cream,-11,-49.6,43,4.4);
    // the copper canopy with its small lamps, and the folding doors
    P.shape(g,m([152,132,104],[44,48,58],[120,100,74]),[-18,-39.4,46,-39.4,51,-34.4,-22,-34.4]); P.box(g,pale,-22.4,-34.8,74,2.6); P.box(g,pale,-50,-36.4,30,1.8); if(big&&C.n*lit>.1){ g.fillStyle=`rgba(255,226,140,${C.n*lit})`; [-12,4,20,36].forEach(x=>g.fillRect(x,-32.2,4.4,.9)); }
    [-16,-4,8,20,32].forEach(x=>{ P.box(g,cream,x,-30.4,12.2,30.4); P.glass(g,C,lit,x+1.5,-28.6,9.2,24.4); }); if(big) P.heads(g,C,lit,[[-10,-12,1.6],[3,-12.6,1.6],[25,-12,1.6],[38,-12.4,1.5]]);
    P.box(g,cream,-45.6,-31,22.4,31); P.glass(g,C,lit,-44.4,-29.6,5,25.6); P.glass(g,C,lit,-37.6,-24.6,7.6,20.4); P.glass(g,C,lit,-37.6,-29.6,7.6,3.8); P.glass(g,C,lit,-28.8,-29.6,5,25.6);
    // the flag by the door, and the street lamp
    const flag=(x,y,h)=>{ g.save(); g.translate(x,y); g.rotate(.16); P.box(g,m([120,92,60],[48,44,46]),-.5,-1.6,1,h+4); for(let i=0;i<7;i++) P.box(g,i%2?m([250,248,242],[140,146,158]):m([196,52,50],[112,42,48]),.5+i*1.05,0,1.06,h-(i*.5)); P.box(g,m([44,60,112],[26,36,66]),.5,0,7.3,h*.36); g.restore(); };
    if(big){ flag(-22,-33,19); const post=m([54,58,62],[12,17,26]); g.save(); g.translate(4.6,0); P.box(g,post,43.2,-50,1.5,50); P.box(g,post,42.4,-3,3.1,3); P.box(g,post,38.6,-50.6,6,1); P.shape(g,m([214,170,78],[120,100,66],[250,206,110]),[35.6,-45.4,37.6,-48.6,40.4,-48.6,42.4,-45.4]); P.box(g,post,38.6,-50.4,.8,2); if(C.n>.15){ g.fillStyle=`rgba(255,240,190,${C.n})`; g.beginPath(); g.arc(39,-45,1.2,0,7); g.fill(); } g.restore(); } },{hang:[-19,-68.4,48,-68.4],tall:13,top:79,from:'publick.com and docktalk.chat'}),
  // Cruust, Sag Harbor. Drawn after the picture on its page on docktalk.chat.
  'Cruust':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, brick=m([164,92,74],[56,44,52]), joint=m([198,150,130],[72,58,64]), roof=P.roof(C,[112,94,86],[24,26,34]), band=m([236,234,222],[66,76,94],[126,116,98]), frame=m([52,46,46],[14,18,28]), gold=m([232,206,138],[116,106,82],[250,216,136]), red=m([176,48,44],[96,40,44],[178,46,40]);
    P.shape(g,roof,[-51,-42,-46,-70,46,-70,51,-42]); if(w>60){ const p=[]; for(let i=1;i<9;i++){ const y=-42-i*3.1, k=51-i*.56; p.push(-k,y,k,y); } P.lines(g,m([134,114,104],[34,36,46]),.5,p); }
    P.box(g,band,-52,-43.4,104,9.6); if(w>60){ const p=[]; for(let x=-50;x<52;x+=2.6) p.push(x,-43,x,-34.2); P.lines(g,m([214,212,200],[56,66,84]),.35,p); } P.box(g,frame,-52,-34.4,104,1.6);
    P.box(g,brick,-50,-33,100,33); if(w>60) P.courses(g,joint,-50,-33,100,33,2.5,true); P.box(g,m([124,34,36],[50,30,38],[120,40,38]),-46,-32.6,92,3);
    [[-46,42],[8,38]].forEach(([x,W])=>{ P.box(g,frame,x,-30,W,20); P.glass(g,C,lit,x+1.2,-28.8,W/2-1.8,17.6); P.glass(g,C,lit,x+W/2+.6,-28.8,W/2-1.8,17.6); });
    P.wash(g,C,lit,-26,-58,60,26); P.box(g,gold,-22,-51,48,13.6); if(big){ P.words(g,'CRUUST',2,-46.2,w>60?8:9.4,red,'600'); w>60&&P.words(g,'SAG HARBOR, NY',2,-40.2,3,m([54,70,80],[34,42,56],[62,66,66]),'600'); [-17,0,17].forEach(x=>P.arm(g,C,lit,x-2,-52,m([40,42,46],[12,16,24]))); } else P.box(g,red,-15,-47.6,34,6);
    if(big){ P.heads(g,C,lit,[[-34,-15,1.6],[-18,-14.6,1.5],[20,-15,1.6],[36,-14.6,1.5]]); g.fillStyle=m([238,178,70],[134,104,60],[250,188,78]); g.beginPath(); g.arc(-40,-15.4,3.1,0,7); g.fill(); g.strokeStyle=frame; g.lineWidth=.6; g.beginPath(); g.arc(-40,-15.6,1.8,.3,2.84); g.stroke(); g.fillStyle=frame; g.fillRect(-41.4,-17,.7,1.3); g.fillRect(-39.3,-17,.7,1.3); } },{hang:[-45,-70,45,-70],tall:13,top:71,from:'docktalk.chat'}),
  // Funchos, in Riverhead and in Westhampton: both look like this. Drawn after the picture of the one in Riverhead on docktalk.chat.
  'Funchos':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, black=m([46,46,50],[16,20,30]), pink=m([232,70,140],[132,48,92],[232,76,140]), sea=m([42,186,158],[26,84,84],[44,158,136]), wood=m([170,100,62],[62,46,44],[136,84,54]), yellow=m([250,206,56],[140,118,58],[255,212,80]);
    P.shape(g,m([70,72,78],[20,26,36]),[-26,-42,-18,-49,46,-49,51,-42]); P.box(g,pink,-27,-43,78.6,1.9); P.box(g,black,-25,-41.2,75,41.2);
    [-4,10,24,38].forEach(x=>{ P.box(g,m([140,40,56],[62,32,46]),x-.8,-36.4,12.2,16.4); P.glass(g,C,lit,x,-35.4,10.6,15); }); if(big) P.heads(g,C,lit,[[2,-24,1.6],[16,-24.4,1.5],[30,-24,1.6],[44,-24.4,1.5]]);
    // the turquoise bar with its yellow stools
    P.box(g,m([206,176,130],[78,72,70],[170,136,92]),-8,-19.6,59,1.8); P.box(g,sea,-7,-17.8,57,17.8); if(big){ const p=[]; for(let y=-15.6;y<-1;y+=2.7) p.push(-7,y,50,y); P.lines(g,m([28,140,122],[18,62,66],[28,112,100]),.8,p); P.lines(g,yellow,.9,[4,0,4.8,-10,9,0,8.2,-10,2.6,-10.4,10.4,-10.4,20,0,20.8,-10,25,0,24.2,-10,18.6,-10.4,26.4,-10.4,36,0,36.8,-10,41,0,40.2,-10,34.6,-10.4,42.4,-10.4]); }
    // the wooden gate
    P.box(g,wood,-25,-50,2.4,50); P.box(g,wood,-11,-50,2.4,50); P.box(g,wood,-28,-53.4,22,4); P.box(g,wood,-28,-46.4,22,1.7); if(big){ P.words(g,'FUNCHOS',-17,-51.3,3.2,m([250,240,214],[120,116,112],[255,226,160]),'800'); P.glass(g,C,lit,-22,-38,10.6,38); P.box(g,wood,-31,-9,7,9); P.box(g,wood,-10,-9,5,9); g.fillStyle=m([80,140,80],[26,54,46]); [[-27.6,-10.6],[-7.6,-10.6]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,3,0,7); g.fill(); }); }
    // the tall sign: pink frame, black board, a skull of our own
    P.box(g,pink,-52,-62,21,45); P.box(g,black,-50.2,-60.2,17.4,33); P.box(g,pink,-52,-19,2,19); P.box(g,pink,-33,-19,2,19); if(big) P.words(g,'FUNCHOS',-41.5,-55.4,3.5,yellow,'900',15.6); const bone=m([246,244,236],[134,138,146],[255,240,206]); g.fillStyle=bone; g.beginPath(); g.arc(-41.5,-43.4,5.4,0,7); g.fill(); g.fillRect(-44.3,-40,5.6,5); g.fillStyle=black; [[-43.7,-43.2],[-39.3,-43.2]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,1.5,0,7); g.fill(); }); if(big){ g.fillRect(-42.9,-37.6,.6,2.6); g.fillRect(-41.8,-37.6,.6,2.6); g.fillRect(-40.7,-37.6,.6,2.6); P.box(g,sea,-47,-31.4,11,1.6); }
    if(big){ for(let x=-55;x<-31;x+=3.4) P.box(g,black,x,-12,1.5,12); P.box(g,black,-55,-9.4,24,1.2); P.box(g,black,-55,-4,24,1.2); P.box(g,wood,48.6,-66,1.8,24); } P.wash(g,C,lit,-25,-42,75,20); },{hang:[-30,-64,49,-64],tall:13,top:66,from:'docktalk.chat'}),
  // sen, Sag Harbor: nearly all glass in black frames under one long green awning, grey clapboard above, wooden rails along the sidewalk. Drawn after the picture on senrestaurant.com, the name in our own letters.
  'sen':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, wall=m([138,146,152],[44,54,72]), line=m([116,124,130],[36,45,61]), trim=m([244,243,238],[92,104,126]), black=m([34,36,40],[12,16,24]), green=m([24,104,78],[16,48,50],[26,92,70]), dark=m([16,78,60],[12,36,40],[20,70,54]), wood=m([206,160,104],[74,66,64],[182,136,88]), under=m([170,124,76],[56,50,52],[146,104,66]);
    P.box(g,wall,-50,-76,100,36); if(w>60) P.courses(g,line,-50,-76,100,36,2.9); P.box(g,trim,-52,-79.4,104,4); P.box(g,trim,-50,-75.4,1.8,34); P.box(g,trim,48.2,-75.4,1.8,34);
    [-40,-16,8,32].forEach((x,i)=>{ P.box(g,trim,x-1.2,-71.6,10.4,21); P.glass(g,C,i===1||i===2?lit*.55:0,x,-70.4,8,18.6); if(w>60) P.box(g,trim,x,-61.6,8,.9); });
    P.box(g,black,-50,-42,100,42); [-47.4,-30.6,16,32.6].forEach(x=>{ P.glass(g,C,lit,x,-37.6,14.6,5.6); P.glass(g,C,lit,x,-30.6,14.6,27); }); P.glass(g,C,lit,1.4,-30.6,11,30.6); P.glass(g,C,lit,1.4,-37.6,11,5.6); if(big) P.box(g,black,6.5,-30.6,.9,30.6);
    if(big){ P.heads(g,C,lit,[[-43,-16.6,1.7],[-36.6,-16,1.6],[-26,-16.6,1.7],[20,-16.2,1.7],[27,-16.8,1.6],[38,-16.2,1.7]]); P.words(g,'sen',-6.8,-20,w>60?9.4:10.5,m([244,148,56],[206,132,66],[255,166,72]),'italic 600',12.4); }
    P.wash(g,C,lit,-50,-42,100,42);
    P.shape(g,green,[-50,-46,50,-46,54,-35.4,-54,-35.4]); P.box(g,dark,-54,-35.6,108,3); if(w>60) P.lines(g,dark,.45,[-25,-46,-27,-35.4,0,-46,0,-35.4,25,-46,27,-35.4]);
    // the rails, with the way in left open
    [[-52,36],[17,35]].forEach(([x,W])=>{ P.box(g,wood,x,-10.6,W,3.4); P.box(g,wood,x,-5.4,W,3); [x+1,x+W/2-1.2,x+W-3.4].forEach(X=>P.box(g,under,X,-11.6,2.4,11.6)); });
    if(big){ g.fillStyle=m([88,142,84],[28,56,48]); [[-45,-13],[45.4,-13]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,3.4,0,7); g.fill(); }); [[-46.6,-14.4],[-43.6,-13.4],[-45,-15.8],[43.9,-14.4],[46.9,-13.4],[45.4,-15.8]].forEach(([x,y],i)=>{ g.fillStyle=i%2?m([250,246,246],[132,136,152]):m([226,72,130],[122,52,92]); g.beginPath(); g.arc(x,y,1.1,0,7); g.fill(); }); } },{hang:[-48,-77,48,-77],tall:13,top:79,from:'senrestaurant.com'}),
  // Sushi by Bou, Westhampton Beach: a white farmhouse with a wide gable, blue-grey shutters and a porch, two evergreens in front. Drawn after the picture on sydneysgourmet.com.
  'Sushi by Bou Westhampton Beach @ Sydney\'s Taylor Made Cuisine':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, white=m([246,245,240],[66,77,97]), line=m([220,220,214],[54,65,84]), trim=m([255,255,252],[98,111,133]), roof=P.roof(C,[112,114,120],[22,28,40]), blue=m([118,140,158],[42,56,76]), black=m([38,38,42],[14,18,26]), pine=m([48,92,62],[16,38,38]), pine2=m([66,114,76],[22,48,46]), trunk=m([110,84,62],[38,36,42]);
    P.box(g,white,-40,-62,80,62); P.shape(g,white,[-40,-61.8,0,-88,40,-61.8]); if(w>60){ P.courses(g,line,-40,-62,80,30,3); const p=[]; for(let y=-64.6;y>-84;y-=3){ const k=(88+y)/26.2*40-2; p.push(-k,y,k,y); } P.lines(g,line,.35,p); }
    P.shape(g,roof,[-47,-58,-47,-61.6,0,-93,47,-61.6,47,-58,0,-88.6]); P.shape(g,trim,[-45,-58,-45,-59.8,0,-89.4,45,-59.8,45,-58,0,-86.8]);
    // the small pointed window in the gable, and three below it with their shutters
    [-5.4,0,5.4].forEach((x,i)=>{ const h=i===1?12:9.4; g.fillStyle=i===1?trim:blue; g.beginPath(); g.moveTo(x-2.4,-66.4); g.lineTo(x-2.4,-66.4-h*.6); g.quadraticCurveTo(x-2,-66.4-h*.9,x,-66.4-h); g.quadraticCurveTo(x+2,-66.4-h*.9,x+2.4,-66.4-h*.6); g.lineTo(x+2.4,-66.4); g.fill(); }); P.glass(g,C,lit*.6,-1.3,-74,2.6,6.6);
    [-26,-4.6,16.8].forEach((x,i)=>{ P.box(g,blue,x-4.8,-57,4,17); P.box(g,blue,x+10,-57,4,17); P.box(g,trim,x-.6,-57.4,10.4,17.8); P.glass(g,C,i===1?lit*.8:lit*.4,x+.6,-56.2,8,15.4); if(w>60){ P.box(g,trim,x+.6,-49,8,.8); P.box(g,trim,x+4.2,-56.2,.8,15.4); } });
    // the porch
    P.shape(g,roof,[-46,-37.4,46,-37.4,52,-31.4,-52,-31.4]); P.box(g,trim,-52,-31.6,104,3.2); P.glass(g,C,lit,-33,-26,16,18); P.glass(g,C,lit,17,-26,16,18); P.box(g,trim,-9,-27.6,18,27.6); P.glass(g,C,lit,-7.6,-26,7,24); P.glass(g,C,lit,.6,-26,7,24); if(big) P.heads(g,C,lit,[[-28,-12,1.6],[-21,-12.6,1.5],[22,-12,1.6],[29,-12.4,1.6]]);
    P.wash(g,C,lit,-48,-31,96,24); [-50,-25,-12.4,10.6,23.2,48].forEach(x=>P.box(g,trim,x,-28.6,1.8,28.6)); [[-50,38],[12,37]].forEach(([x,W])=>{ P.box(g,trim,x,-9.4,W,1.3); P.box(g,trim,x,-1.8,W,1.2); if(big) for(let X=x+2.6;X<x+W;X+=2.6) P.box(g,trim,X,-8.4,.7,7); });
    // the name on a board under the porch roof
    P.box(g,black,-22,-37.2,44,9.4); if(big) P.words(g,'SUSHI BY BOU',0,-32.4,w>60?5.4:6,m([246,238,218],[190,182,162],[255,238,200]),'600',40); else P.box(g,m([246,238,218],[190,182,162]),-15,-33.4,30,1.8);
    [[-41,40],[41,36]].forEach(([x,h],i)=>{ P.box(g,trunk,x-1,-3,2,3); P.shape(g,pine,[x-10.5,-2,x-7.4,-h*.42,x-3.6,-h*.78,x,-h,x+3.6,-h*.78,x+7.4,-h*.42,x+10.5,-2]); if(big) P.shape(g,pine2,[x-7.6,-4,x-4.6,-h*.46,x-1,-h*.86,x-1.6,-h*.5,x-3,-4]); }); },{hang:[-38,-60,38,-60],tall:13,top:93,from:'sydneysgourmet.com'}),
  // KUMISO, East Hampton: off Newtown Lane, at the end of a brick lane. White boards above, grey-green shingles below, a white gable on two posts with the pink letters, a black door. Drawn after Matthew's photo of December 29.
  'KUMISO':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, white=m([243,245,246],[66,78,98]), line=m([208,214,219],[53,64,83]), trim=m([255,255,253],[100,113,135]), sage=m([146,150,138],[48,58,64],[150,142,116]), sage2=m([128,133,121],[40,49,56]), black=m([34,34,38],[13,16,24]), pink=m([224,36,112],[150,40,92],[238,64,130]), clay=m([190,98,66],[84,52,52]), pine=m([56,98,66],[18,40,40]), glass=[-38,10,18];
    isleLane(g,C,lit,w,-1,83);
    P.box(g,white,-45,-70,90,38); P.box(g,sage,-45,-33,90,33); if(w>60){ P.courses(g,line,-45,-68,90,35,2.7); P.courses(g,sage2,-45,-33,90,33,3.6); } P.box(g,trim,-47,-72.6,94,3.4); if(big) P.box(g,line,-47,-69.4,94,.7); P.box(g,trim,-45,-33.6,90,1.2);
    [-20.4,.6,21.6].forEach(x=>{ P.box(g,trim,x-5.4,-66.6,10.8,17.8); P.glass(g,C,lit*.45,x-4,-65.2,8,15); if(big) P.box(g,trim,x-4,-58.2,8,.9); });
    // the wide windows on both sides of the door, and who sits behind them
    [[-41,31],[11,20]].forEach(([x,W])=>{ P.box(g,trim,x-1.2,-30.2,W+2.4,23.2); P.glass(g,C,lit,x,-29,W,20.8); P.box(g,trim,x+W*.5-.6,-29,1.2,20.8); }); if(big) P.heads(g,C,lit,[[-35,-17,1.7],[-29.4,-16.2,1.6],[-20,-17.2,1.7],[-14,-16.4,1.6],[16,-17,1.7],[26,-16.4,1.6]]);
    P.wash(g,C,lit,-45,-33,90,26);
    // the porch: a wide white gable on two posts
    P.shape(g,m([96,98,102],[24,30,42]),[-34,-37.4,0.6,-62.6,35.2,-37.4,35.2,-35.6,-34,-35.6]); P.shape(g,m([255,255,253],[100,113,135],[236,226,214]),[-32,-36.4,0.6,-60.2,33.2,-36.4]); if(w>60){ const p=[]; for(let x=-27;x<=28;x+=2.6) p.push(x+.6,-37.2,x+.6,-59+Math.abs(x)*.73); P.lines(g,line,.35,p); } P.box(g,trim,-31,-38.2,63.2,3.4); if(big) P.box(g,line,-31,-35.2,63.2,.6);
    [-28,25.8].forEach(x=>{ P.box(g,trim,x,-35,3.4,35); if(big) P.box(g,line,x+2.7,-35,.7,35); });
    if(big){ if(w>60) P.words(g,'KUMISO',1.2,-42.7,9.4,m([176,180,186],[44,54,72]),'900',34); P.words(g,'KUMISO',.6,-43.3,9.4,pink,'900',34); } else P.box(g,pink,-12,-46,25,4.6);
    // the door: black, with the round sign
    P.box(g,trim,-8.6,-33.4,18.4,33.4); P.box(g,black,-7.4,-32.4,16,32.4); P.glass(g,C,lit*.8,-5.4,-30.6,12,13); g.fillStyle=trim; g.beginPath(); g.arc(.6,-25,big?3.9:3.4,0,7); g.fill(); if(big){ g.fillStyle=pink; g.beginPath(); g.arc(.6,-25.8,1.9,Math.PI,0); g.fill(); g.fillStyle=black; g.fillRect(-1.6,-25.2,4.4,1.3); P.box(g,trim,-7.4,-15.6,16,1); }
    // pots with little firs, and the board with what there is
    [[-36,17],[-22.6,14],[21.4,14]].forEach(([x,h],i)=>{ P.shape(g,i?m([228,226,220],[92,98,112]):clay,[x-3.4,-5.4,x+3.4,-5.4,x+2.6,0,x-2.6,0]); P.shape(g,pine,[x-4,-5,x-2.6,-h*.7,x,-h-3,x+2.6,-h*.7,x+4,-5]); });
    P.shape(g,black,[33,0,35.2,-15.6,43.2,-15.6,45.4,0,43.6,0,41.8,-12,36.4,-12,34.8,0]); P.box(g,trim,35.6,-14.8,7.2,11.6); if(big){ P.box(g,pink,36.8,-13.6,4.8,1.6); P.lines(g,m([120,120,126],[60,66,80]),.5,[37,-10.6,41.4,-10.6,37,-8.8,41.4,-8.8,37,-7,41.4,-7,37,-5.2,41.4,-5.2]); }
  },{hang:[-43,-70,43,-70],tall:12,top:73,from:'a photo Matthew took, 2026-12-29'}),
  // Smokey Buns, East Hampton: long, low and white on the same kind of brick lane, a black awning, big clay pots and the tall white words in the bay window. Drawn after Matthew's photo of December 29.
  'Smokey Buns':Object.assign((g,C,lit,w=100)=>{ const P=ISLE_PART, m=(a,b,c)=>P.mix(C,a,b,lit,c), big=w>=27, white=m([246,246,242],[68,79,99]), line=m([216,216,210],[54,65,84]), trim=m([255,255,253],[102,115,137]), roof=P.roof(C,[74,72,74],[20,25,36]), black=m([34,34,38],[13,16,24]), clay=m([186,92,62],[84,50,50]), pine=m([54,94,62],[18,40,40]), hedge=m([62,98,58],[20,42,40]), stone=m([176,176,172],[62,70,84]), ink=isleRgb(isleBlend(isleBlend([252,252,250],[176,184,200],C.n),[74,40,22],lit));
    isleLane(g,C,lit,w,1,63);
    P.box(g,white,-52,-40,106,40); if(w>60){ P.courses(g,line,-52,-36,106,36,4); const p=[]; for(let r=0;r<8;r++) for(let x=-49+(r%2)*4.5;x<54;x+=9) p.push(x,-36+r*4,x,-32+r*4); P.lines(g,line,.35,p); }
    // the roof comes down flat and dark, with a broad white edge
    P.shape(g,roof,[-50,-51,51,-51,59,-40.6,-58,-40.6]); if(w>60) P.lines(g,m([92,90,92],[28,34,46]),.4,[-52.6,-47.6,53.6,-47.6,-55.2,-44.2,56.2,-44.2]); P.box(g,trim,-57,-40.8,115,4); if(big) P.box(g,line,-57,-37,115,.7);
    // the window on the left with the name, under its black awning
    P.box(g,trim,-47.4,-30.6,22.8,21); P.glass(g,C,lit,-46,-29.2,9.6,18.2); P.glass(g,C,lit,-35.2,-29.2,9.2,18.2); if(w>60){ P.words(g,'SMOKEY',-41.2,-20.4,2.8,ink,'900',8.4); P.words(g,'BUNS',-41.2,-17.2,3.4,ink,'900',8.4); }
    // the door
    P.box(g,trim,-19.6,-31,13.6,31); P.glass(g,C,lit,-17.2,-28.4,8.8,23); if(big){ P.box(g,trim,-17.2,-17,8.8,.9); P.box(g,line,-19.6,-31,.7,31); }
    // the bay window: a narrow pane, the wide one with the words, a narrow pane
    P.shape(g,trim,[1,-33.4,41,-33.4,43,-9.6,-1,-9.6]); P.box(g,line,-1,-9.8,44,1.4); [[3,-31.6,5.6,20],[10.6,-31.6,20.8,20],[33.4,-31.6,5.8,20]].forEach(([x,y,W,H])=>P.glass(g,C,lit,x,y,W,H)); if(big) P.heads(g,C,lit*.9,[[5.8,-16,1.4],[36.2,-15.6,1.4]]); [[3.4],[36]].forEach(([x])=>P.box(g,trim,x,-8.6,2.6,3));
    if(big){ [["I'M IN",-29,4.4],['EAST',-24.2,5.8],['HAMPTON',-19.2,4],['VILLAGE',-14.6,4.6]].forEach(([s,y,z])=>P.words(g,s,21,y+.2,z*1.02,ink,'900',18.6)); } else P.lines(g,ink,1.8,[13,-28,29,-28,12,-23.4,30,-23.4,13,-18.8,29,-18.8,12,-14.6,30,-14.6]);
    P.wash(g,C,lit,-52,-36,106,30);
    P.shape(g,black,[-47.6,-33.4,-24.4,-33.4,-22.6,-27.4,-49.4,-27.4]); g.fillStyle=black; g.beginPath(); g.moveTo(-49.4,-27.6); for(let i=0;i<7;i++) g.quadraticCurveTo(-49.4+(i+.5)*26.8/7,-24,-49.4+(i+1)*26.8/7,-27); g.lineTo(-22.6,-27.6); g.fill();
    if(big) P.arm(g,C,lit,46,-24,black);
    // the hedge with its stone edge, and the two clay pots beside the door
    [[-49,24],[0,46]].forEach(([x,W])=>{ g.fillStyle=hedge; g.beginPath(); g.moveTo(x,0); for(let i=0;i<W/4;i++) g.quadraticCurveTo(x+(i+.5)*4,-9.4-(i*7%3)*.7,x+Math.min(W,(i+1)*4),-5.8); g.lineTo(x+W,0); g.fill(); P.box(g,stone,x-1,-1.7,W+2,1.9); });
    [-23,-2.6].forEach(x=>{ P.shape(g,clay,[x-3.8,-9.4,x+3.8,-9.4,x+3,0,x-3,0]); P.shape(g,pine,[x-3.6,-9,x-2.6,-16,x,-22.4,x+2.6,-16,x+3.6,-9]); if(big){ g.fillStyle=m([168,96,150],[74,54,88]); [-2.2,0,2.2].forEach(d=>{ g.beginPath(); g.arc(x+d,-9.8,1.3,0,7); g.fill(); }); } });
  },{hang:[-50,-40,52,-40],tall:12,top:52,from:'a photo Matthew took, 2026-12-29'}),
};
// Two restaurants can share a name; then the town belongs to it ('Funchos, Riverhead' would be the one there alone).
function isleRealName(name,town){ const plain=x=>String(x||'').toLowerCase().replace(/[’']/g,"'").trim(), n=plain(name); return Object.keys(ISLE_REAL).find(k=>plain(k)===n+', '+plain(town))||Object.keys(ISLE_REAL).find(k=>plain(k)===n); }
/* A house is painted once for each size and light and then only copied, so forty of them cost what forty plain ones do.
   x, y: the middle of its foot, w: its width in points. Gives back its height. */
const isleShots=new Map(), ISLE_SIZES=[16,26,40,58,84,120,180];
function isleReal(g,name,x,y,w,C,lit,dpr=2,shade=null){
  const h=ISLE_REAL[name], late=(name.length*7+name.charCodeAt(1))%10/10, n=isleClamp((Math.round(C.n*10+late-.5)-late+.5)/10), l=Math.round(lit*5)/5, size=ISLE_SIZES.find(v=>v>=w)||Math.ceil(w), key=[name,size,n.toFixed(2),l,dpr,shade?shade[0]:'',Math.round((C.snow||0)*4)].join('|'); let p=isleShots.get(key); // late: not every house changes its light in the same frame
  if(!p){ if(isleShots.size>160) isleShots.delete(isleShots.keys().next().value); p=document.createElement('canvas'); const k=size/100*dpr; p.width=Math.ceil(126*k); p.height=Math.ceil(114*k); const q=p.getContext('2d'); q.setTransform(k,0,0,k,63*k,112*k); h(q,{...C,n},l,size); if(shade){ q.globalCompositeOperation='source-atop'; q.fillStyle=isleRgb(shade[1],(.34-.31*l)*shade[2]); q.fillRect(-70,-120,140,130); } if(C.snow>.12){ q.globalCompositeOperation='source-atop'; q.fillStyle=isleRgb([128,140,154],.16*C.snow*(1-n)); q.fillRect(-70,-120,140,130); const s=isle.sift||(isle.sift=document.createElement('canvas')), c=s.getContext('2d'); s.width=p.width; s.height=p.height; c.drawImage(p,0,-Math.max(1,.9*k*Math.round(C.snow*4))); c.globalCompositeOperation='source-in'; c.fillStyle=isleRgb(isleSnowy(C)); c.fillRect(0,0,s.width,s.height); q.setTransform(1,0,0,1,0,0); q.globalCompositeOperation='destination-over'; q.drawImage(s,0,0); } isleShots.set(key,p); } // snow lies on every edge that looks up, whatever the house
  const u=w/100; g.drawImage(p,x-63*u,y-112*u,126*u,114*u); return h.top*u; }
/* ---- a banner on the house ----
   B: {words, cloth:[r,g,b], mark:'slice'|'fish'|'glass'|'', logo:canvas or null}. The owner chooses these and nothing else; size, lettering, ink and
   how bright it may be are the drawing's own, the same for everybody. near: 0 it lies on the front, words too small to read; 1 it opens so the words are 11.5 points high; -1 we stand right in front of it. */
const ISLE_INK=[[20,20,20],[255,252,244]];
function isleLight(c){ const f=v=>{ v/=255; return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4); }; return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]); }
function isleContrast(a,b){ const x=isleLight(a), y=isleLight(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); }
function isleCloth(c){ // any colour, made to belong: neither glaring nor muddy
  const l=c[0]*.3+c[1]*.59+c[2]*.11; c=c.map(v=>l+(v-l)*.82); const hi=Math.max(...c), k=hi>244?244/hi:1; c=c.map(v=>isleClamp(v*k,22,244)); // and always one its words can be read on, by day and by night
  const ink=isleInk(c), to=ink===ISLE_INK[0]?[250,250,250]:[10,10,14]; for(let i=0;i<30&&Math.min(isleContrast(c,ink),isleContrast(isleBlend(c,[14,22,38],.22),ink))<5;i++) c=isleBlend(c,to,.06); return c.map(v=>v|0); }
function isleInk(c){ return isleContrast(c,ISLE_INK[0])>=isleContrast(c,ISLE_INK[1])?ISLE_INK[0]:ISLE_INK[1]; }
const ISLE_MARK={ // 20 by 20, middle at 0
  slice(g,ink,cloth){ g.fillStyle=ink; g.beginPath(); g.moveTo(0,9.5); g.lineTo(-8.4,-5.4); g.quadraticCurveTo(0,-9.6,8.4,-5.4); g.fill(); g.strokeStyle=cloth; g.lineWidth=1.3; g.beginPath(); g.moveTo(-7,-3.2); g.quadraticCurveTo(0,-6.6,7,-3.2); g.stroke(); g.fillStyle=cloth; [[-2.6,-.6,1.7],[2.8,-.2,1.5],[0,4,1.3]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }); },
  fish(g,ink,cloth){ g.fillStyle=ink; g.beginPath(); g.moveTo(-9.6,0); g.quadraticCurveTo(-2,-8,5,-.6); g.lineTo(9.6,-5); g.quadraticCurveTo(8,0,9.6,5); g.lineTo(5,.6); g.quadraticCurveTo(-2,8,-9.6,0); g.fill(); g.fillStyle=cloth; g.beginPath(); g.arc(-5.4,-1,1.1,0,7); g.fill(); g.strokeStyle=cloth; g.lineWidth=1; g.beginPath(); g.moveTo(-2.2,-3.6); g.quadraticCurveTo(-.4,0,-2.2,3.6); g.stroke(); },
  glass(g,ink,cloth){ g.fillStyle=ink; g.beginPath(); g.moveTo(-7,-9); g.lineTo(7,-9); g.lineTo(1,-.6); g.lineTo(1,6.6); g.lineTo(4.6,8.4); g.lineTo(4.6,9.4); g.lineTo(-4.6,9.4); g.lineTo(-4.6,8.4); g.lineTo(-1,6.6); g.lineTo(-1,-.6); g.fill(); g.fillStyle=cloth; g.beginPath(); g.moveTo(-4.4,-6.8); g.lineTo(4.4,-6.8); g.lineTo(2.8,-4.6); g.lineTo(-2.8,-4.6); g.fill(); }
};
const isleFlags=new Map();
function isleFlagPic(B,C,mini,px,ratio){ // the flat cloth, painted once and kept. ratio: width by height it has to fill, or none: as wide as its words
  const n=Math.round(C.n*8)/8, key=[B.words,B.cloth,B.mark,B.logo&&B.logo.key,mini,px,n,ratio&&ratio.toFixed(1)].join('|'); let p=isleFlags.get(key); if(p) return p; if(isleFlags.size>120) isleFlags.clear();
  const day=isleCloth(B.cloth), ink0=isleInk(day), cloth=isleBlend(day,[14,22,38],.22*n), ink=isleBlend(ink0,[14,22,38],ink0===ISLE_INK[1]?.05*n:0), cv=document.createElement('canvas'), g=cv.getContext('2d'), size=ratio?14:11.5, font='700 100px "Libre Franklin",sans-serif';
  const words=mini?'':B.words.trim(), all=words.replace(/(\S{16})(?=\S)/g,'$1 ').split(/\s+/); let rows=[all.join(' ')]; if(words.length>(ratio?22:14)&&all.length>1){ let best=1e9; for(let i=1;i<all.length;i++){ const a=all.slice(0,i).join(' '), b=all.slice(i).join(' '), d=Math.max(a.length,b.length); if(d<best){ best=d; rows=[a,b]; } } }
  const step=size*1.06, h0=mini?16:size*.72+step*(rows.length-1)+(ratio?13:10.5); g.font=font; const wide=words?Math.max(...rows.map(r=>g.measureText(r).width*size/100)):0, logo=B.logo, mh=h0-(ratio?6:5), mw=logo?Math.min(mh*2.4,mh*logo.width/logo.height):B.mark?mh:0, gap=wide&&mw?6:0, w0=mini?84:Math.max(34,wide+mw+gap+(ratio?20:15)), W=ratio?Math.max(w0,h0*ratio):w0, H=ratio?W/ratio:h0, k=px/H;
  cv.width=Math.ceil(W*k); cv.height=Math.ceil(H*k); g.scale(k,k); g.fillStyle=isleRgb(cloth); g.fillRect(0,0,W,H); if(!mini){ g.strokeStyle=isleRgb(ink,.3); g.lineWidth=.6; g.strokeRect(2,2,W-4,H-4); }
  let x=(W-(mw+gap+wide))/2; const y=H/2; if(logo){ if(logo.patch){ g.fillStyle=logo.patch; g.beginPath(); g.roundRect?g.roundRect(x-2,y-mh/2-1.4,mw+4,mh+2.8,2):g.rect(x-2,y-mh/2-1.4,mw+4,mh+2.8); g.fill(); } g.imageSmoothingQuality='high'; g.drawImage(logo,x,y-mh/2,mw,mh); } else if(B.mark){ g.save(); g.translate(x+mw/2,y); g.scale(mh/20,mh/20); ISLE_MARK[B.mark](g,isleRgb(ink),isleRgb(cloth)); g.restore(); }
  if(mini&&!mw){ g.fillStyle=isleRgb(ink,.8); g.fillRect(W*.2,H*.34,W*.6,1.7); g.fillRect(W*.3,H*.58,W*.4,1.7); }
  if(wide){ x+=mw+gap; g.font=font; g.fillStyle=isleRgb(ink); g.textBaseline='alphabetic'; g.textAlign='center'; rows.forEach((r,i)=>{ g.save(); g.translate(x+wide/2,y+size*.36+(i-(rows.length-1)/2)*step); g.scale(size/100,size/100); g.fillText(r,0,0); g.restore(); }); }
  p={cv,W,H,cloth,ink}; isleFlags.set(key,p); return p;
}
const isleBare=B=>!B||!(B.words.trim()||B.mark||B.logo);
// x, y: where the house stands, w: its width in points. drop: 0 rolled up under the roof, 1 down. t: time in ms, 0 when calm.
function isleBanner(g,house,x,y,w,B,C,near=0,drop=1,t=0,dpr=2,gust=0){
  if(isleBare(B)||w<11) return null; const [x0,y0,x1]=house.hang, tall=house.tall||16, u=w/100, front=(x1-x0)*u, large=near<0||w>=150, mini=!large&&near<.3; if(w<27){ const c=isleBlend(isleCloth(B.cloth),[14,22,38],.24*C.n); g.fillStyle=isleRgb(c); g.fillRect(x+x0*u,y+y0*u,front,Math.max(2,(tall-1)*u)); return null; }
  const rest=!large&&isleFlagPic(B,C,false,20*dpr), fit=large?1:Math.min(1,124/rest.W), W=large?front*.95:isleMix(front,rest.W*fit,isleClamp(near)), H=large?tall*u:isleMix(tall*u,rest.H*fit,isleClamp(near)), p=large?isleFlagPic(B,C,false,Math.ceil(tall*u*dpr/20)*20,W/H):mini?isleFlagPic(B,C,true,20*dpr):rest;
  const cx=x+(x0+x1)/2*u, lift=large?0:isleClamp(near), top=y+isleMix(y0+tall+.4,-(house.top||98)-7,lift)*u-H, n=large?36:mini?1:10, sway=t?Math.sin(t/1300)*.5+Math.sin(t/710)*.3:0, amp=(large?1.5:.7)*(t?1:.35)+gust*2.2, h=H*isleClamp(drop,.03,1), l=cx-W/2;
  // its ropes, to the two hooks
  g.strokeStyle=isleRgb(isleBlend([110,104,94],[150,150,150],C.n),.9); g.lineWidth=large?1.2:.7; g.beginPath(); [[x+x0*u,l],[x+x1*u,l+W]].forEach(([a,b])=>{ g.moveTo(a,y+(y0-2)*u); g.lineTo(lift>.4?isleMix(b,cx,.12):b,lift>.4?top+H-1:top+1); }); g.stroke();
  if(large){ g.fillStyle='rgba(0,0,0,.16)'; g.fillRect(l+3,top+5,W,h); }
  if(n===1){ g.drawImage(p.cv,l,top,W,h); return [l,top,W,h]; }
  const wave=v=>(Math.sin(v*7+t/420)+.5*Math.sin(v*12-t/530))*amp*Math.sin(Math.PI*v)+Math.sin(Math.PI*v)*(large?u*.7:1.2)+sway*(v-.5)*1.4; const s=W/n;
  for(let i=0;i<n;i++){ const v=(i+.5)/n, Y=top+wave(v), X=l+i*s; g.drawImage(p.cv,i/n*p.cv.width,0,p.cv.width/n,p.cv.height,X,Y,s+.5,h);
    const d=Math.cos(v*7+t/420)*amp; g.fillStyle=d>0?`rgba(255,255,255,${Math.min(.16,d*.05)})`:`rgba(0,0,0,${Math.min(.18,-d*.06)})`; g.fillRect(X,Y,s+.5,h); }
  if(drop<.98){ g.fillStyle=isleRgb(isleBlend(p.cloth,[0,0,0],.18)); g.beginPath(); g.roundRect?g.roundRect(l-2,top+h-3,W+4,7,3.5):g.rect(l-2,top+h-3,W+4,7); g.fill(); }
  if(C.n>.1&&large){ const q=g.createLinearGradient(0,top-4,0,top+h); q.addColorStop(0,`rgba(255,220,140,${.1*C.n})`); q.addColorStop(1,'rgba(255,220,140,0)'); g.fillStyle=q; g.fillRect(l,top-2,W,h); }
  return [l,top,W,h];
}


/* ---- to the page and away from it ---- */
function isleScreen(id){ // the bars come back on every other page
  const here=id==='screenDiner'; if(here&&!isle.open&&feedShown) isleStart(); isleRoot.classList.toggle('isle-on',here&&!!isle.open); if(here&&isle.open&&isle.v===undefined) isleTrail(); if(here) setTimeout(isleRun,0);
}

/* ---- into the page ---- */
const ISLE_CSS=`/* ══════════ THE SOUTH FORK FROM ABOVE ("isle") ══════════
   The first thing on the Tonight page: the whole fork, a lamp for every place with a deal on.
   The drawing itself is in the script, look for "THE SOUTH FORK FROM ABOVE". */
.isle{user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;color:#fff;--lamp:#FFC361;}
.isle-on .isle{background:#1c2c4a;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;color:#fff;--lamp:#FFC361;}
.isle canvas{position:absolute;left:0;top:0;display:block;}
.isle-top{position:absolute;left:18px;right:14px;top:11px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;pointer-events:none;z-index:2;}
.isle-top button{pointer-events:auto;}
.isle-say{min-width:0;margin-right:auto;}
.isle-round{width:44px;padding:0;justify-content:center;flex:none;}
/* a town's own name: see ISLE_NAMES */
.tn{--a:var(--team);position:relative;display:inline-block;white-space:pre;font-variant-numeric:normal;}
.tn b{position:relative;display:inline-block;font:inherit;}.tn i{font:inherit;}
.tn svg{position:absolute;left:0;top:.76em;width:1em;height:1em;overflow:visible;fill:currentColor;pointer-events:none;}
.tn .own>i,.tn .storm>i{visibility:hidden;}
.tn .lean{transform:translateY(calc(var(--i)*-.011em)) skewX(calc(var(--i)*-2.6deg));transform-origin:0 .76em;}
.tn .storm svg{color:var(--a);}
.tn .sea{--w:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 100' preserveAspectRatio='none'%3E%3Cpath fill='%232F63C9' d='M0 52C20 52 26 38 46 38C60 38 62 50 74 50C92 50 98 52 120 52V100H0Z'/%3E%3Cpath fill='none' stroke='%23DCE9FF' stroke-width='4' d='M0 52C20 52 26 38 46 38C60 38 62 50 74 50C92 50 98 52 120 52'/%3E%3C/svg%3E");display:inline-block;padding-bottom:.1em;margin-bottom:-.1em;color:transparent;background:var(--w) 0 0/1.2em 1em repeat-x,linear-gradient(var(--team),var(--team));-webkit-background-clip:text;background-clip:text;}
.tn .own svg,.tn .bees svg{z-index:1;}.tn .helm-o{margin:0 .06em;}
.tn .gap{width:.62em;}.tn .gap.wide{width:.9em;}.tn .gap svg{left:.1em;}
.tn .shell{fill:#E9E2D2;}.tn .rib{fill:none;stroke:#8C8371;stroke-width:3;stroke-linecap:round;}
.tn .bees{--y:#F3CA10;--k:#141414;color:transparent;background:repeating-linear-gradient(105deg,var(--y) 0 .3em,var(--k) .3em .35em);-webkit-background-clip:text;background-clip:text;padding-bottom:.14em;margin-bottom:-.14em;}
.tn .bee{transform:translate(47px,-59px) rotate(-10deg) scale(1.15);}.tn .wings{fill:#fff;fill-opacity:.92;}
.tn .fluke{fill:#141414;}.tn .sink{clip-path:inset(-100em -100em calc(100% - .015em) -100em);}.tn .ripple{fill:none;stroke:var(--a);stroke-width:4;stroke-linecap:round;}
.tn .net{fill:none;stroke:#8A8A8A;stroke-width:2.6;}.tn .gull .wing{fill:#fff;}.tn .gull .back{fill:#7E909E;}.tn .gull .leg{stroke:#E39A2B;stroke-width:2.4;}
.tn .band{fill:var(--team);}.tn .lamp{fill:#FFD98A;}.tn .beam{fill:url(#isleRay);opacity:.7;}
@media (prefers-reduced-motion:no-preference){
.tn .lean{animation:tnLean 1.5s cubic-bezier(.3,1.5,.5,1) both;animation-delay:calc(var(--i)*50ms);}@keyframes tnLean{0%{transform:none;}45%{transform:translateY(calc(var(--i)*-.022em)) skewX(calc(var(--i)*-4.2deg));}}
.tn .spin{animation:tnSpin 2.6s cubic-bezier(.2,.7,.2,1) both;}@keyframes tnSpin{from{transform:rotate(-400deg);}}
.tn .helm{animation-name:tnHelm;}@keyframes tnHelm{0%{transform:rotate(-135deg);}60%{transform:rotate(18deg);}}
.tn .sea{animation:tnSea 3.4s cubic-bezier(.25,.5,.3,1) both;}@keyframes tnSea{from{background-position:-4.8em .34em,0 0;}}
.tn .rake{animation:tnRake 1.7s ease-in-out both;transform-origin:18px -52px;}@keyframes tnRake{0%,100%{transform:none;}25%{transform:rotate(-13deg);}55%{transform:rotate(9deg);}78%{transform:rotate(-4deg);}}
.tn .clam{animation:tnClam .6s 1.2s cubic-bezier(.3,1.6,.5,1) both;}@keyframes tnClam{from{transform:translateY(14px) scale(.6);opacity:0;}}
.tn .bee{animation:tnBee 2.4s cubic-bezier(.3,.4,.3,1) both;}@keyframes tnBee{0%{transform:translate(520px,-40px) rotate(-20deg);opacity:0;}12%{opacity:1;}40%{transform:translate(300px,-84px) rotate(8deg);}70%{transform:translate(120px,-66px) rotate(-16deg);}}
.tn .fluke{animation:tnFluke 2.2s cubic-bezier(.25,.9,.3,1) both;transform-origin:35px 6px;}@keyframes tnFluke{0%{transform:translateY(70px) rotate(14deg);}60%{transform:translateY(-5px) rotate(-5deg);}}
.tn .gull{animation:tnGull 1.6s cubic-bezier(.25,.7,.3,1) both;}@keyframes tnGull{0%{transform:translate(-130px,-30px);opacity:0;}25%{opacity:1;}}
.tn .beam{animation:tnBeam 3s ease-in-out both;transform-origin:14px -77px;}@keyframes tnBeam{0%{transform:scaleX(0);opacity:0;}25%{transform:scaleX(-.5);opacity:.5;}60%{transform:scaleX(1);opacity:.6;}}
}
html[data-theme] body .isle-title .tn,html[data-theme] body .isle-title .tn *{font-family:'Newsreader',serif!important;font-weight:500!important;}

.tn{color:var(--team);isolation:isolate;-webkit-text-stroke:.12em var(--rim);paint-order:stroke fill;stroke-linejoin:round;}
.tn svg{paint-order:normal;filter:drop-shadow(1.1px 0 0 var(--rim)) drop-shadow(-1.1px 0 0 var(--rim)) drop-shadow(0 1.1px 0 var(--rim)) drop-shadow(0 -1.1px 0 var(--rim));-webkit-text-stroke:0;}
.tn :is(.sea,.bees){position:relative;-webkit-text-stroke:0;}.tn .rim{position:absolute;left:0;top:0;color:var(--rim);-webkit-text-stroke:.12em var(--rim);}
.tn .tower{fill:#fff;}.tn svg:has(.beam){filter:none;}.tn .tower{stroke:var(--team);stroke-width:3;stroke-linejoin:round;}
html[data-theme] body .isle-title{font:500 29px/1.05 'Newsreader',serif!important;letter-spacing:-.5px;color:#fff;margin:0;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums;}
.isle-sub{font-size:14.5px;font-weight:600;line-height:1.25;margin-top:1px;text-wrap:balance;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.86);}
.isle.light .isle-title,.isle.light .isle-sub,html[data-theme] body .isle.light .isle-title{color:#141414;}
.isle-pill{display:inline-flex;align-items:center;gap:7px;min-height:44px;border:0;border-radius:10px;padding:0 16px;background:#1A2333;color:#fff;font:600 15px/1 'Libre Franklin',sans-serif;cursor:pointer;white-space:nowrap;}
.isle-pill svg{width:16px;height:16px;flex:none;}
.isle.light .isle-pill,.isle.light .isle-out{background:#fff;color:#141414;}
.isle-towns{position:absolute;inset:0;z-index:1;list-style:none;margin:0;padding:0;pointer-events:none;overflow:hidden;}
.isle-towns li{position:absolute;left:0;top:0;}
.isle-town{pointer-events:auto;display:flex;align-items:center;gap:4px;min-height:var(--gap,36px);padding:0 10px;border:0;background:none;color:#fff;font:500 13px/1.1 'Libre Franklin',sans-serif;white-space:nowrap;cursor:pointer;}
@media (max-width:349px){.isle-town{font-size:12.5px;}}
.isle-town>b{color:var(--team);font-size:.8em;font-weight:600;font-variant-numeric:tabular-nums;-webkit-text-stroke:.2em var(--rim);paint-order:stroke fill;stroke-linejoin:round;transition:opacity .4s,--team .5s,--rim .5s;--day:#2C3A46;--night:#D3DBE4;}
@property --team{syntax:'<color>';inherits:true;initial-value:#141414;}@property --rim{syntax:'<color>';inherits:true;initial-value:#fff;}
.isle-town .tn,.isle-town>b{--team:var(--day);--rim:rgba(255,255,255,.28);}.isle-towns.dusk .isle-town .tn,.isle-towns.dusk .isle-town>b{--team:var(--night);--rim:rgba(12,23,34,.6);}.isle-towns.half .isle-town>*{--rim:rgba(255,255,255,.6)!important;}.isle-towns.half.dusk .isle-town>*{--rim:rgba(12,23,34,.85)!important;}@media (hover:hover){.isle-town:hover .tn{--team:var(--full);}.isle-towns.dusk .isle-town:hover .tn{--team:var(--lit);}}.isle-town .tn{transition:--team .5s,--rim .5s;}
html[data-theme] body .isle-town .tn{font-family:'Newsreader',serif!important;font-weight:500!important;}.isle-town .tn{font-size:1.04em;line-height:1.1;letter-spacing:.01em;-webkit-text-stroke-width:.14em;}
.isle-towns li{transition:opacity .4s,visibility .4s;}.isle-town.none>b{display:none;}.isle-town:disabled{cursor:default;pointer-events:none;}
.isle-town:focus-visible,.isle-pill:focus-visible{outline:3px solid #fff;outline-offset:-3px;border-radius:10px;}
/* pulling the sun: its own handle in the sky, and the red grip under it */
.isle-rail{display:none;}
.isle-on .isle-rail{display:block;position:absolute;left:0;right:0;bottom:100%;height:56px;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;}
.isle-rail:active{cursor:grabbing;}
.isle-rail{pointer-events:none;}.isle-rail:after{content:"";position:absolute;inset:10px 0 0;}.isle-rail:after,.isle-rail .isle-grip{pointer-events:auto;touch-action:pan-y;} /* the top strip is left to a name that lies just over the hours; the grip itself always answers */
.isle-rail:before{content:"";position:absolute;left:8px;right:8px;top:-1px;bottom:0;border-radius:13px;background:rgba(18,27,42,.66);}.isle.light~.isle-low .isle-rail:before{background:rgba(255,255,255,.76);}
.isle-grip{z-index:1;position:absolute;left:-46px;bottom:20px;width:92px;height:32px;border-radius:9px;background:#C8372D;color:#fff;font-style:normal;pointer-events:none;will-change:transform;display:flex;align-items:center;justify-content:center;}.isle-grip b{font:700 13.5px/1 'Libre Franklin',sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums;}
.isle-on .big~.isle-low .isle-grip b{font-size:8.5px;}.isle-on .big~.isle-low .isle-grip b.long{font-size:5.5px;}
.isle-range:focus-visible~.isle-grip{outline:3px solid #fff;outline-offset:2px;}
.isle-range{position:absolute!important;opacity:0;pointer-events:none;left:0;right:0;bottom:21px;width:100%;height:30px;margin:0;}
.isle-hours{position:absolute;left:0;right:0;bottom:2px;height:17px;font-size:12.5px;font-weight:600;line-height:17px;color:#fff;pointer-events:none;}
.isle-hours span{position:absolute;transform:translateX(-50%);}
/* until one pulls: a word that there is more to come */
.isle-later{position:absolute;left:112px;bottom:21px;line-height:30px;font-size:14px;font-weight:600;color:#fff;opacity:.9;pointer-events:none;transition:opacity .4s;}
.isle-rail.on .isle-later{opacity:0;}
.isle.light~.isle-low :is(.isle-later,.isle-hours){color:#141414;}
.isle.light.town:not(.mid)~.isle-low :is(.isle-later,.isle-hours){color:#fff;text-shadow:0 1px 3px rgba(20,40,24,.55);}
/* the list below, as it always was, now a sheet that rises when a town is picked */
/* one deal, one line of three: small enough that the first one stands whole above the bottom bar */
.feed-card.isle-here{animation:isleHere 1s ease;}
@keyframes isleHere{0%,60%{outline:3px solid var(--accent);outline-offset:3px;}100%{outline:3px solid transparent;outline-offset:3px;}}
@media (min-width:700px){.isle-top{left:32px;right:32px;top:20px;}html[data-theme] body .isle-title{font-size:42px!important;}.isle-town{font-size:15px;}}
@media (prefers-reduced-motion:reduce){.isle-hours,.isle-later,.isle-town>b,.isle-town .tn,.feed-card.isle-here{transition:none;animation:none;}}
/* the row above holds every filter, so the cards follow at once; count and Refresh stand below them */
#isleProbe{position:absolute;visibility:hidden;font:400 16px/1 'Libre Franklin',sans-serif;}
/* large letters: everything still fits, because the words that repeat step back */
html[data-theme] body .isle.big .isle-title{font-size:21px!important;}
.isle.big .isle-pill{font-size:11px;padding:0 13px;}
.isle.big .isle-town{font-size:8.8px;}
.isle.big .isle-sub{font-size:9.5px;}
.isle-on .big~.isle-low .isle-hours{font-size:8px;}
.isle.big .isle-pill span{display:none;}
.isle.big .isle-pill svg{display:block!important;}
/* near me */
@keyframes isleRise{from{opacity:0;}}
/* large letters on the cards */
.isle-on .big~.isle-low .isle-later{font-size:9px;}
/* ---- the whole phone is the map ---- */
html.isle-on,html.isle-on body{overscroll-behavior-x:none;}/* a swipe at the end of the road never leaves the page */
.isle-letters.isle-on .isle-later{height:30px;line-height:1;display:flex;align-items:center;}
/* the site's own bars, so large letters stay inside them */
/* ---- pictures that only move: sky and sea stand still, the ride slides over them ---- */
.isle canvas{touch-action:auto;}
.isle{--h1:#6E8ED8;--h2:#EFF3FB;}.isle:not(.light){--h1:#5A76C0;--h2:#CBD6F0;}.isle-dress{display:none;}.isle[data-dress=newyear] .isle-dress.newyear{display:inline;}.isle-mark svg,.isle-bee svg,.isle-beast svg{overflow:visible;}
.isle-ball{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;--z:.62;}.isle-ball svg{position:absolute;left:calc(-24px*var(--z));top:calc(-62px*var(--z));width:calc(48px*var(--z));height:calc(64px*var(--z));overflow:visible;}.isle-ball .ball{transform:translateY(calc(var(--fall,0)*34px));}.isle-ball text{font:700 17px 'Libre Franklin',sans-serif;fill:#fff;paint-order:stroke;stroke:rgba(20,32,64,.8);stroke-width:3px;}.isle-map .isle-ball{--z:1;}.isle-map .isle-ball text{font-size:15px;}.isle-ball .glow{fill:#fff;opacity:.22;}.isle-ball .star{transform-box:fill-box;transform-origin:50% 50%;animation:isleStar 1.8s ease-in-out infinite;}@keyframes isleStar{0%,100%{transform:scale(.35);opacity:.3;}50%{transform:scale(1);opacity:1;}}.isle-ball.falls .glow{opacity:.42;}

.isle.flagged .isle-say{position:relative;}.isle.flagged:not(.town):not(.mid) .isle-now{position:absolute;left:var(--nowx);top:var(--nowy);margin:0;padding:0 .7em;transform:translateY(-50%);font-size:var(--nowf);white-space:nowrap;}
.isle-show{position:absolute;left:0;top:0;right:0;bottom:0;z-index:7;overflow:hidden;pointer-events:none;background:linear-gradient(rgba(10,16,44,.78) 0,rgba(10,16,44,.78) calc(var(--sky)*.6),rgba(10,16,44,.6) var(--sky),rgba(10,16,44,.45));}.isle-show p:before{content:'';position:absolute;z-index:-1;inset:-6% 4% -14%;background:radial-gradient(closest-side,rgba(10,16,44,.82),rgba(10,16,44,.55) 60%,rgba(10,16,44,0));}.isle-show p{position:absolute;left:0;right:0;z-index:2;margin:0;text-align:center;color:#fff;transform:translateY(-50%);}.isle-show b,.isle-show span{display:block;font-family:'Newsreader',serif;font-weight:600;line-height:1;text-shadow:0 0 22px rgba(120,150,255,.9),0 2px 6px rgba(10,16,44,.8);}.isle-show span{margin-top:.35em;font-weight:500;}.isle.midnight .isle-say{visibility:hidden;}.isle-show .flash{animation:isleFlash .55s ease-out both;}@keyframes isleFlash{0%{opacity:0;}20%{opacity:1;}100%{opacity:0;transform:scale(1.7);}}:is(.isle-towns,.isle-post,.isle-garland,.isle-ball text){transition:opacity .4s;}.isle.midnight :is(.isle-towns,.isle-post,.isle-garland,.isle-ball text,.isle-door span,.isle-by){opacity:0;}
.isle-garland{position:absolute;left:0;text-decoration:none;transition:opacity .3s;}.isle-garland svg{display:block;}.isle-garland text{font-family:'Libre Franklin',sans-serif;font-weight:800;text-anchor:middle;}.isle:is(.town,.mid) .isle-garland{opacity:0;}.isle-garland .bulbs{fill:#F2F6FF;stroke:rgba(190,212,255,.4);stroke-width:4;}.isle.light .isle-garland .bulbs{display:none;}.isle:not(.light) .isle-garland .flags{opacity:.8;}
.isle-burst,.isle-plane{position:absolute;text-decoration:none;pointer-events:none;will-change:transform,opacity;}.isle-burst svg{display:block;width:100%;height:100%;overflow:visible;}
.isle-plane{left:0;display:flex;align-items:center;width:max-content;}.isle-plane b{padding:.3em .75em .34em;border-radius:2px;background:var(--h2);color:#22345C;font:700 1em/1.1 'Libre Franklin',sans-serif;white-space:nowrap;}.isle-plane svg{width:4.2em;height:1.82em;overflow:visible;}.isle-plane .prop{animation:isleProp .12s linear infinite alternate;}@keyframes isleProp{from{opacity:.9;}to{opacity:.25;}}
.isle-heaven{position:absolute;left:0;top:-300px;right:0;height:calc(var(--hy,118px) + 300px);overflow:hidden;pointer-events:none;}.isle-heaven>*{margin-top:300px;}/* cut off at the horizon only */
.isle-heaven i{position:absolute;left:0;top:0;width:26px;height:26px;border-radius:50%;will-change:transform;}
#isleMoon{background:#ECE9DC;}
.isle-far{position:absolute;left:0;top:0;right:0;height:var(--deep,460px);overflow:hidden;pointer-events:none;}
.isle-far canvas{will-change:transform;}
.isle-ghost{position:absolute!important;left:0;top:0;height:var(--deep,460px)!important;pointer-events:none;will-change:transform,opacity;}
.isle-ride{position:absolute;left:0;top:0;right:0;height:var(--deep,460px);overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;outline-offset:-4px;}
.isle-ride::-webkit-scrollbar{display:none;}
.isle-lane,.isle-street{display:flex;height:100%;width:max-content;}
.isle-map{position:relative;flex:none;height:100%;scroll-snap-align:start;will-change:transform,opacity;}
.isle-beam{position:absolute;left:0;top:0;width:0;height:0;opacity:0;pointer-events:none;}
.isle-beam b{position:absolute;right:0;top:-24px;width:210px;height:48px;transform-origin:100% 50%;background:linear-gradient(270deg,rgba(255,240,200,.6),rgba(255,240,200,0));clip-path:polygon(100% 49%,100% 51%,0 100%,0 0);animation:isleBeam 9s ease-in-out infinite alternate;}
@keyframes isleBeam{from{transform:rotate(-34deg);}to{transform:rotate(16deg);}}
.isle-sec{position:relative;flex:none;height:100%;}.isle-street.asleep .isle-sec:not(.up){content-visibility:hidden;}.isle-sec:before{content:"";position:absolute;left:0;right:-1px;top:var(--low,420px);bottom:0;background:var(--lawn,transparent);}.isle-mead{position:absolute;left:0;right:0;top:var(--mead,426px);height:var(--meadow,0);background-repeat:repeat-x;opacity:.95;pointer-events:none;}.isle:not(.light) .isle-mead{opacity:.5;}
.isle-door{position:absolute;top:calc(var(--f) - var(--roof));height:calc(var(--roof) + var(--street));padding:0;border:0;background:none;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;}
.isle-door span{position:absolute;left:4px;right:4px;bottom:11px;height:calc(var(--street) - 13px);display:flex;align-items:center;justify-content:center;text-align:center;font:600 13px/1.15 'Libre Franklin',sans-serif;color:rgba(255,255,255,.72);transition:color .5s;text-wrap:balance;}
.isle-door.on span{color:#fff;}.isle.snowed .isle-door span{color:#222b32;}.isle.snowed .isle-door.on span{color:#12171c;}.isle.snowed .isle-by{color:#222b32;}.isle.snowed .isle-sight b{color:#222b32;text-shadow:none;}.isle.snowed.town:not(.mid)~.isle-low :is(.isle-later,.isle-hours),.isle.light.snowed.town:not(.mid)~.isle-low :is(.isle-later,.isle-hours),.isle.snowed.town:not(.mid) :is(#isleNextOne,#isleNearOne),.isle.light.snowed.town:not(.mid) :is(#isleNextOne,#isleNearOne){color:#141414;text-shadow:none;} .isle.snowed:not(.light) .isle-door:not(.on) span,.isle.snowed:not(.light) .isle-by,.isle.snowed:not(.light) .isle-sight b{color:#1a2127;} /* white under the names: they turn dark, and darker still in the dusk */
.isle.wintry .isle-bee{display:none;}.isle-mead{transition:opacity .8s;}.isle.wintry .isle-mead,.isle.wintry:not(.light) .isle-mead{opacity:0;}
.isle-door i{position:absolute;left:50%;bottom:calc(var(--street) + var(--up,80px));width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#e8402f;box-shadow:0 0 0 2px #fff;opacity:0;transform:scale(.3);transition:opacity .4s,transform .4s;pointer-events:none;} .isle-door.on i{opacity:1;transform:none;} .isle-door.told i{opacity:0!important;} /* a deal is on in there. Its card says so instead */
.isle-door span.long{font-size:11.5px;line-height:1.1;}.isle-door span.three{font-size:11px;line-height:1.05;}
/* what lives along the road: only in the town one looks at */
.isle-life,.isle-bee{position:absolute;pointer-events:none;visibility:hidden;}.near .isle-life,.near .isle-bee{visibility:visible;}
.isle-life{z-index:0;}.isle-slip{position:absolute;overflow:hidden;pointer-events:none;z-index:0;}.isle-slip svg{position:absolute;overflow:visible;will-change:transform;}.isle-mark .egg{transform-box:fill-box;transform-origin:50% 50%;}.isle-life svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;}
.isle:not(.light) .isle-life:not(.vanes){filter:brightness(.74) saturate(.92);}.isle-life:before{content:'';position:absolute;inset:-40px -14px 0;pointer-events:none;}.isle.light .isle-life .pane{fill:#8FB2C6;}
.isle-life svg[class],.isle-bee,.isle-bee .wing{animation:7s ease-in-out infinite paused;}
.near .isle-life svg[class],.near .isle-bee,.near .isle-bee .wing{animation-play-state:running;will-change:transform;}
.isle-bee{width:15px;height:13px;margin:-7px 0 0 -7px;z-index:2;animation-name:isleBee;animation-duration:var(--go,7s);}
.isle-bee svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;}.isle-bee .wing{transform-origin:50% 48%;animation:isleWing .14s linear infinite alternate paused;}
.back{--s:-1;}
.isle-life .parry{animation-name:isleParry;animation-duration:3.4s;}
@keyframes isleParry{0%,52%,100%{transform:none;}58%{transform:rotate(calc(var(--s,1)*9deg));}64%{transform:rotate(calc(var(--s,1)*-7deg));}70%{transform:rotate(calc(var(--s,1)*7deg));}76%{transform:rotate(calc(var(--s,1)*-5deg));}84%{transform:none;}}
.isle-life .hop{animation-name:isleHop;animation-duration:.8s;}.isle-life .h1{animation-delay:-.27s;}.isle-life .h2{animation-delay:-.54s;}@keyframes isleHop{0%,100%{transform:rotate(-4deg);}50%{transform:translateY(-2px) rotate(5deg);}}
.isle-life .wave{animation-name:isleWave;animation-duration:4.6s;}.isle-life .late{animation-delay:-2.1s;}
@keyframes isleWave{0%,60%,100%{transform:none;}68%{transform:rotate(calc(var(--s,1)*12deg));}76%{transform:rotate(calc(var(--s,1)*-6deg));}84%{transform:rotate(calc(var(--s,1)*11deg));}92%{transform:rotate(calc(var(--s,1)*-2deg));}}
.near .isle-life .turns{animation:none;will-change:auto;}.isle-one .near .isle-life svg[class]{animation-play-state:paused;}.isle-life .sway{animation-name:isleStalk;animation-duration:4.4s;animation-direction:alternate;}@keyframes isleStalk{from{transform:rotate(-1.6deg);}to{transform:rotate(1.8deg);}}
.isle-life .nod{animation-name:isleNod;animation-duration:7.5s;}@keyframes isleNod{0%,44%,100%{transform:none;}54%{transform:rotate(11deg);}62%{transform:rotate(4deg);}70%{transform:rotate(12deg);}82%{transform:none;}}
.isle-life .swish{animation-name:isleTail;animation-duration:4.2s;}@keyframes isleTail{0%,60%,100%{transform:none;}70%{transform:rotate(16deg);}82%{transform:rotate(-7deg);}}
@keyframes isleWing{to{transform:scaleY(.45);}}
@keyframes isleBee{0%,100%{transform:translate(-9px,2px);}14%{transform:translate(4px,-9px) rotate(-8deg);}26%{transform:translate(11px,-2px);}40%{transform:translate(12px,-1px);}48%{transform:translate(13px,-2px) scaleX(-1);}62%{transform:translate(-2px,-15px) scaleX(-1) rotate(6deg);}76%{transform:translate(-14px,-6px) scaleX(-1);}92%{transform:translate(-13px,1px) scaleX(-1);}96%{transform:translate(-12px,1px);}}
@media (prefers-reduced-motion:reduce){.isle-life svg[class],.isle-bee,.isle-bee .wing{animation:none!important;}}
.isle-by{position:absolute;top:calc(var(--f) + 2px);height:calc(var(--street) - 4px);transform:translateX(-50%);display:flex;align-items:center;text-align:center;white-space:pre;font:italic 500 13.5px/1.15 'Newsreader',serif;color:rgba(255,255,255,.8);pointer-events:none;}
.isle.big .isle-by{font-size:8.5px;}
@media (max-width:699px){html[data-theme] body .isle.big .isle-title{font-size:12.5px!important;}html[data-theme] body .isle.big .ahead .isle-title{font-size:10.5px!important;}}/* the longest name stays clear of the x */
@media (max-width:350px){html[data-theme] body .isle:not(.big) .ahead .isle-title{font-size:21px!important;}}
.isle-door:focus-visible,.isle-post button:focus-visible{outline:3px solid #fff;outline-offset:-2px;border-radius:12px;}
/* the green signs of the road out east, where one town ends and the next begins */
.isle-post{position:absolute;top:calc(var(--f) - var(--roof) - 50px);height:calc(var(--roof) + 52px);transform:translateX(-50%);z-index:2;display:flex;flex-direction:column;align-items:center;}
.isle-post:before{content:"";position:absolute;top:4px;bottom:0;left:50%;width:3px;margin-left:-1.5px;background:#8d949b;z-index:-2;}
.isle-post button{display:flex;align-items:center;gap:5px;min-height:32px;padding:4px 0;border:0;background:none;color:#fff;font:600 12.5px/1 'Libre Franklin',sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;}
.isle-post button{position:absolute;top:6px;opacity:0;visibility:hidden;transition:opacity .45s,visibility .45s;}
.isle-sec.here .isle-post .on,.isle-sec.west .isle-post .back{opacity:1;visibility:visible;}
.isle-post button:before{content:"";position:absolute;inset:3px -8px;border-radius:5px;background:#1f6a4c;box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.75);z-index:-1;}
.isle-post.still{top:calc(var(--f) - 78px);height:80px;}
.isle-post.still b{position:relative;margin-top:9px;padding:5px 8px;border-radius:5px;background:#1f6a4c;box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.75);color:#fff;font:600 12.5px/1 'Libre Franklin',sans-serif;white-space:nowrap;}
.isle:not(.light) .isle-post.still b{background:#1a5a41;box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.5);}
.isle.low .isle-post:not(.still){display:none;}.isle-post i{font-style:normal;font-size:15px;line-height:.8;}
.isle:not(.light) .isle-post button:before{background:#1a5a41;box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.5);}
.isle.big .isle-door span{font-size:8.5px;}.isle.big .isle-post button,.isle.big .isle-post.still b{font-size:7.5px;}.isle.big .isle-post i{font-size:8px;}
.isle.away .isle-beam b{animation-play-state:paused;}
@media (min-width:700px){.isle-heaven i{width:38px;height:38px;}.isle-ride{cursor:grab;}}
@media (prefers-reduced-motion:reduce){.isle-beam b,.isle-ball .star{animation:none;}.isle-door i,.isle-door span,.isle-towns li{transition:none!important;}}
/* in a town the round button steps up into the sky, away from the houses */
/* pictures of all towns lie at the bottom, then the doors, the signs, and on top the cards: also over the next town's picture */
.isle-sec canvas{z-index:0;}.isle-door{z-index:1;}.isle-post{z-index:2;}
.isle-over{position:absolute;left:0;top:0;right:0;height:var(--deep,460px);overflow:hidden;pointer-events:none;}
/* a page zoomed to twice its size on a phone: words first, the photo steps back */
@media (max-width:260px){.isle-on #screenDiner .inner{padding-left:12px;padding-right:12px;}
html[data-theme] body .isle-title{font-size:15px!important;}.isle-sub{font-size:10.5px;}.nav-right{gap:6px!important;}.nav{padding:12px 8px!important;}.isle-top{left:10px;right:8px;}.nav .wordmark{font-size:19px!important;}.nav .nav-back{display:none!important;}.nav .lang-select{max-width:64px;}.tabbar .tabbar-btn{font-size:12.5px!important;}}
/* a town longer than the screen: one can also come to rest at either end of it */
.isle-stop{position:absolute;top:0;left:0;width:1px;height:1px;scroll-snap-align:start;pointer-events:none;}.isle-stop.end{scroll-snap-align:end;}.isle-stop.mid{scroll-snap-align:center;}
/* the landmarks */
.isle-marks{position:absolute;inset:0;pointer-events:none;}
.isle-mark{position:absolute;display:block;padding:0;border:0;background:none;z-index:1;-webkit-tap-highlight-color:transparent;}
button.isle-mark{cursor:pointer;touch-action:auto;}
.isle-mark svg{display:block;width:100%;height:100%;overflow:visible;}
.isle-marks .isle-mark:before{content:"";position:absolute;inset:-34% -16% -26%;background:radial-gradient(closest-side,rgba(255,206,132,.2),rgba(255,206,132,.07) 55%,transparent);opacity:0;transition:opacity .6s;}.isle:not(.light) .isle-marks .isle-mark:not(.bridge,.beacon):before{opacity:1;}.isle-marks svg{position:relative;}
.isle:not(.light) .isle-marks .isle-mark:not(.bridge){--m1:#E9EAE4!important;--m2:#AEB4BE!important;--m3:#8A7C6C!important;--m5:#A98C68!important;--m6:#8D96A6!important;--m8:#E08A32!important;--m9:#4A4C54!important;--m-wood:#B98A58!important;}
.isle-mark .flash{transform-box:view-box;transform-origin:0 -41px;}.isle-mark :is(.trot,.wave,.claw,.spin,.sway,.note){transform-box:fill-box;transform-origin:50% 100%;}.isle-mark .wave{transform-origin:100% 100%;}.isle-mark .claw{transform-origin:0 100%;}.isle-mark .spin{transform-origin:50% 50%;}
.isle-marks .fine{display:none;}.isle-marks .isle-mark{--m4:rgba(96,108,122,.8)!important;}
.isle-mark .head{transform-origin:25px -52px;}.isle-mark .jaw{transform-origin:34px -58.6px;}.isle-mark .wheel{transform-origin:0 -5px;}.isle-marks .mill .wheel{transform-origin:-6px -7px;}
button.isle-mark:focus-visible{outline:3px solid #fff;outline-offset:4px;border-radius:12px;}
.isle-quip{position:absolute;z-index:6;margin:0;padding:8px 13px 8px;border-radius:12px;background:#F4F5F7;color:#141414;box-shadow:0 2px 8px rgba(6,12,24,.22);transform:translateY(-100%);transform-origin:var(--tip,50%) 100%;pointer-events:none;width:max-content;max-width:min(calc(100vw - 20px),330px);box-sizing:border-box;text-wrap:balance;text-align:left;}
.isle-quip:after{content:"";position:absolute;left:var(--tip,50%);bottom:-5px;width:12px;height:12px;margin-left:-6px;background:inherit;transform:rotate(45deg);border-radius:2px;}
.isle-quip b{display:block;font:500 19px/1.15 'Newsreader',serif;letter-spacing:-.2px;}
.isle-quip small{display:block;margin-top:2px;font:600 11.5px/1.2 'Libre Franklin',sans-serif;color:rgba(20,20,20,.62);}
.isle.big .isle-quip b{font-size:12px;}.isle.big .isle-quip small{font-size:7.5px;}
.isle-post.split{transform:none;}.isle-post.split button{transform:translateX(-50%);left:50%;}.isle-post.split:before{opacity:0;transition:opacity .45s;}.here .isle-post.split:not(.back):before,.west .isle-post.split.back:before{opacity:1;}
.isle:not(.light) .isle-marks .bridge{--m6:#8390AC!important;--m1:#B9C4D8!important;}
/* one place, on the map: a card that grows out of its house */
.isle-grown{position:absolute;z-index:7;width:max-content;min-width:216px;max-width:min(calc(100vw - 20px),312px);box-sizing:border-box;border-radius:12px;background:#fff;color:#141414;box-shadow:0 2px 10px rgba(6,12,24,.24);touch-action:pan-x;cursor:default;text-align:left;}
.isle-grown:after{content:"";position:absolute;left:var(--tip,50%);bottom:-6px;width:13px;height:13px;margin-left:-6.5px;background:inherit;transform:rotate(45deg);border-radius:2px;}
.isle-grown.down:after{bottom:auto;top:-6px;}.isle-grown.over:after{display:none;}
.isle-grown-in{display:flex;gap:11px;align-items:center;padding:10px 14px 10px 10px;}
.isle-grown-in>i{flex:none;width:60px;height:60px;border-radius:7px;background-size:cover;background-position:center;}
.isle-grown-in>i.whole{background-size:calc(84%*min(1,var(--c))/var(--f)) auto;background-repeat:no-repeat;}
.isle-grown-in>div{min-width:0;}
html[data-theme] body .isle-grown b{display:block;font:500 19px/1.15 'Newsreader',serif!important;letter-spacing:-.2px;color:inherit;}
.isle-grown span{display:block;margin-top:2px;font-size:15px;font-weight:600;line-height:1.25;color:#B8281E;}
.isle-deal{display:block;width:100%;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;}.isle-grown-in.opens{cursor:pointer;border-radius:12px 12px 0 0;}.isle-grown-in.opens::after{content:'›';content:'›' / '';flex:none;margin-left:auto;font:600 19px/.8 'Libre Franklin',sans-serif;}.isle-grown-in.opens:active{background:rgba(127,140,160,.18);}.isle-deal:focus-visible{outline:3px solid currentColor;outline-offset:2px;border-radius:6px;}
.isle-grown small{display:block;margin-top:1px;font-size:13px;line-height:1.3;color:rgba(20,20,20,.68);}
.isle-full{position:relative;z-index:1;display:flex;width:100%;min-height:44px;align-items:center;justify-content:space-between;padding:0 14px;border:0;border-top:1px solid rgba(20,20,20,.13);background:none;color:inherit;font:600 14.5px/1 'Libre Franklin',sans-serif;cursor:pointer;}
.isle-full i{font-style:normal;font-size:19px;line-height:.8;}
.isle-full:focus-visible{outline:3px solid currentColor;outline-offset:-4px;border-radius:10px;}
.isle-x{position:absolute;right:0;top:0;z-index:2;width:44px;height:44px;padding:0;border:0;background:none;color:inherit;opacity:.72;cursor:pointer;}.isle-x svg{display:block;width:16px;height:16px;margin:auto;}.isle-x:focus-visible{outline:3px solid currentColor;outline-offset:-6px;border-radius:12px;}
html[data-theme] body .isle-grown b{padding-right:24px;}
.isle-full:focus-visible{outline:3px solid currentColor;outline-offset:-4px;border-radius:10px;}
.isle:not(.light) .isle-grown{background:#1A2333;color:#fff;}.isle:not(.light) .isle-grown span{color:#FFC361;}.isle:not(.light) .isle-grown small{color:rgba(255,255,255,.76);}.isle:not(.light) .isle-full{border-color:rgba(255,255,255,.18);}
.isle.big .isle-grown{max-width:min(calc(100vw - 20px),330px);}html[data-theme] body .isle.big .isle-grown b{font-size:11.5px!important;}.isle.big .isle-grown span{font-size:9.5px;}.isle.big .isle-grown small{font-size:8.5px;}.isle.big .isle-full{font-size:9px;}.isle.big .isle-grown-in>i{display:none;}.isle.big .isle-grown-in{padding-left:14px;}
@media (max-width:359px){.isle-grown-in>i{display:none;}.isle-grown-in{padding:8px 14px;}}
.isle.tight .isle-top,.isle.over-count #isleSub{opacity:0;visibility:hidden;}.isle-top{transition:opacity .3s,visibility .3s;}
/* the sea and the sky, now and then */
.isle-sea{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;}
.isle-beast{position:absolute;width:0;height:0;}.isle-beast.big .back path:first-child,.isle-beast.big .tail path:first-child{stroke:var(--b2);stroke-width:.75;}.isle-beast.big .spout{stroke-width:2;}
.isle-beast svg{position:absolute;display:block;overflow:hidden;}
.isle-beast i{position:absolute;left:-26px;top:-3.5px;width:52px;height:8px;border-radius:50%;border:1.2px solid var(--b3);opacity:0;}
.isle-beast.seal i{left:-17px;width:34px;height:6px;top:-3px;}
.isle-beast .head{transform-origin:0 0;}
.isle-wish{position:absolute;height:2px;transform-origin:0 50%;pointer-events:none;}
.isle-wish s{display:block;height:1.6px;border-radius:2px;transform-origin:100% 50%;background:linear-gradient(90deg,rgba(255,255,255,0),#fff);opacity:0;}
/* the weather: finished layers, moved by the phone itself */
.isle-wx,.isle-rain,.isle-snow{position:absolute;left:0;top:0;right:0;height:var(--deep,460px);overflow:hidden;pointer-events:none;}
.isle-wx>div,.isle-clouds{position:absolute;pointer-events:none;}
.isle-wx>div,.isle-clouds,.isle-rain,.isle-snow{opacity:0;display:none;}
.isle-clouds{left:0;top:0;height:100%;width:max(200%,1560px);animation:isleDrift 150s linear infinite;}
.isle-clouds svg{display:block;width:100%;height:100%;overflow:visible;}
@keyframes isleDrift{to{transform:translate3d(-50%,0,0);}}
.isle-fog{left:-10%;right:-10%;top:calc(var(--hy,118px) - 40px);height:190px;}
.isle-fog canvas{position:absolute;left:0;top:0;width:100%;height:90px;margin-top:-14px;opacity:.62;animation:isleSway 26s ease-in-out infinite alternate;}
.isle-fog canvas+canvas{top:40px;height:138px;opacity:.42;animation-duration:37s;animation-direction:alternate-reverse;}
@keyframes isleSway{from{transform:translate3d(-7%,0,0);}to{transform:translate3d(7%,0,0);}}
.isle-caps{left:0;right:0;top:calc(var(--hy,118px) + 14px);bottom:0;overflow:hidden;}
.isle-caps canvas{position:absolute;animation:isleCaps 16s linear infinite;}
@keyframes isleCaps{to{transform:translate3d(260px,0,0);}}
.isle-rain canvas,.isle-snow canvas{position:absolute;}
.isle-rain canvas{animation:isleRain .62s linear infinite;}
@keyframes isleRain{from{transform:translate3d(var(--fx),var(--fy),0);}to{transform:translate3d(0,0,0);}}
.isle-snow canvas{animation:isleSnow 9s linear infinite;}
.isle-snow canvas+canvas{opacity:.7;animation-name:isleSnow2;animation-duration:14s;}
@keyframes isleSnow{from{transform:translate3d(0,-200px,0);}50%{transform:translate3d(14px,-100px,0);}to{transform:translate3d(0,0,0);}}
@keyframes isleSnow2{from{transform:translate3d(0,-288px,0);}50%{transform:translate3d(-18px,-144px,0);}to{transform:translate3d(0,0,0);}}
.isle.away .isle-wx *,.isle.away .isle-rain canvas,.isle.away .isle-snow canvas,.isle.away .isle-clouds{animation-play-state:paused;}
@media (prefers-reduced-motion:reduce){.isle-clouds,.isle-wx *,.isle-rain canvas,.isle-snow canvas{animation:none;}}
/* where the shapes come from */
.isle-credit{position:absolute;right:10px;bottom:4px;z-index:3;padding:4px 0;font:500 10px/1.2 'Libre Franklin',sans-serif;color:#fff;opacity:.72;text-decoration:none;}
.isle.light .isle-credit{color:#141414;}.isle.town .isle-credit{display:none;}
.isle.big .isle-credit{font-size:5.5px;}
.isle-say.ahead .isle-where{pointer-events:auto;cursor:pointer;}
/* ---- the notes for the first time ---- */
.isle-hint{position:fixed;z-index:60;box-sizing:border-box;width:max-content;max-width:min(264px,calc(100vw - 56px));padding:10px 4px 0 14px;border-radius:14px;background:#fff;color:#141414;box-shadow:0 4px 18px rgba(6,12,24,.3);}
.isle-hint:after{content:"";position:absolute;width:13px;height:13px;background:inherit;transform:rotate(45deg);border-radius:2px;left:var(--tail,50%);margin-left:-6.5px;bottom:-5px;}
.isle-hint[data-side=under]:after{bottom:auto;top:-5px;}:is(.isle-hint[data-side=left],.isle-hint[data-side=right]):after{left:auto;right:-5px;bottom:auto;top:var(--tail,50%);margin:-6.5px 0 0;}.isle-hint[data-side=right]:after{right:auto;left:-5px;}
.isle-hint p{max-width:222px;margin:0 10px 0 0;font:600 15px/1.32 'Libre Franklin',sans-serif;}
.isle-hint div{display:flex;align-items:center;}
.isle-hint :is(small,button){white-space:nowrap;}.isle-hint small{margin-right:auto;padding-right:10px;font:500 13px/1.3 'Libre Franklin',sans-serif;color:#5b6470;}
.isle-hint[data-side=""]:after{display:none;}.isle-hint button{min-height:44px;padding:0 8px;border:0;background:none;color:#5b6470;font:600 14.5px/1.2 'Libre Franklin',sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;}
.isle-hint .next{color:#B8281E;margin-left:auto;}.isle-hint.slim small{display:none;}
.isle-hint button:focus-visible{outline:3px solid #C8372D;outline-offset:-4px;border-radius:10px;}
.isle #isleSub{transition:opacity .2s;}.isle.beside #isleSub{opacity:0;}.isle.unlock .isle-lock{display:none;} /* one note at a time */
/* two quick taps or two fingers on the map never enlarge the page; on the list below they work as anywhere. Once the page is enlarged, two fingers bring it back everywhere */
:where(.isle-on:not(.isle-zoomed) .isle,.isle-on:not(.isle-zoomed) .isle *){touch-action:pan-x pan-y;}
/* While the list is shut a finger only goes along the map, however slanted it swipes: the page stays, and so does the browser's bar. The list comes with its tab, tapped or pulled. */
.isle-on.list-shut:not(.isle-zoomed) :is(.isle,.isle *,.nav,.nav *,.tabbar,.tabbar *){touch-action:pan-x;}.isle-on.list-shut:not(.isle-zoomed) :is(.isle-low,.isle-low *,.isle-orb){touch-action:none;}.isle-on.list-shut #tonightList{pointer-events:none;}.isle-on.list-shut #listTab{pointer-events:auto;}
/* without an account: what comes later is a shape, with the way to a free account on it */
/* one Back on every page: the one in the bar. Only the full screen, which has no bar, keeps its own */
/* ---- tonight's page: the map fills it. From the top: the bar, the way out and the town, the street, the red handle's band, and in one row the list's tab and the next deal ---- */
.isle-on .isle-top{top:calc(env(safe-area-inset-top,0px) + var(--navh) + 6px);}@media (min-width:900px) and (min-height:560px){.isle-on .isle-top{top:20px;}}
.isle-low{position:fixed;left:0;right:0;bottom:auto;top:calc(var(--sv) - var(--bar) - 56px);z-index:2;box-sizing:border-box;max-width:640px;height:0;margin:0 auto;}
:is(#isleNextOne,#isleNearOne){position:absolute;right:14px;bottom:calc(var(--bar) + 8px);z-index:8;padding:0 12px 0 17px;}#isleNextOne[hidden],#isleNearOne[hidden],#isleWholeOne[hidden]{display:none;}#isleNextOne:before{content:'';position:absolute;inset:-6px -8px -4px;}
@media (min-width:900px) and (min-height:560px){.isle-low{right:430px;top:calc(var(--sv) - var(--bar) - 10px);}:is(#isleNextOne,#isleNearOne){bottom:auto;top:20px;right:24px;}.isle-tell{bottom:auto!important;top:72px;}.isle-tell:after{bottom:auto!important;top:-5px;}}
/* the way back out to the whole South Fork, right above the town one is in */
.isle-out{position:relative;display:flex;align-items:center;gap:3px;height:30px;margin:0 0 6px -4px;padding:0 12px 0 7px;border:0;border-radius:9px;background:#1A2333;color:#fff;font:600 14.5px/1 'Libre Franklin',sans-serif;white-space:nowrap;cursor:pointer;}.isle-out:before{content:"";position:absolute;inset:-7px -10px -7px -14px;}.isle-row{display:flex;flex-wrap:wrap;gap:8px 12px;min-height:36px;}.isle-now{margin:0;padding:0 12px;background:#fff;color:#141414;}.isle.light .isle-now{background:#141414;color:#fff;}.isle-now[hidden]{display:none;}.isle-out svg{width:14px;height:14px;flex:none;}.isle-out:focus-visible{outline:3px solid #fff;outline-offset:-3px;}
.isle-where{transition:opacity .3s;}.isle.big .isle-out{font-size:10px;}
html[data-theme].isle-on body .isle:not(.big) .ahead .isle-title{font-size:24px;line-height:1.3;}
@media (max-height:480px) and (min-width:600px){.isle-on .isle-top{top:9px;left:170px;right:190px;}.isle-say{display:flex;align-items:center;gap:14px;}.isle-say .isle-out{margin:0;}.isle-row{min-height:0;flex-wrap:nowrap;}html[data-theme].isle-on body .isle .isle-title{font-size:22px!important;}.isle .isle-post{display:none;}.isle-low{top:calc(var(--sv) - var(--bar) + 4px);max-width:none;left:calc(max(0px,50% - 320px) + 214px);right:150px;}}/* a phone on its side: all of it in two rows, the street between them */
@media (max-width:350px){.isle-row{gap:8px;}.isle-now{font-size:13px;padding:0 9px;}:is(#isleNextOne,#isleNearOne){width:44px;padding:0;justify-content:center;}:is(#isleNextOne,#isleNearOne) span{display:none;}}
.isle-lane,.isle-street{position:relative;}.isle-beach{position:absolute;z-index:3;pointer-events:none;}
.isle-mt{position:absolute;top:calc(var(--low) + 6px);z-index:4;transform:translateX(-50%) scale(2.38);transform-origin:50% 0;display:flex;gap:6px;color:#fff;font:600 16px/1.1 'Libre Franklin',sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .25s;text-shadow:0 1px 0 rgba(10,16,28,.75),0 -1px 0 rgba(10,16,28,.75),1px 0 0 rgba(10,16,28,.75),-1px 0 0 rgba(10,16,28,.75);}.isle-mt b{color:var(--lamp);font-variant-numeric:tabular-nums;}
.isle.light .isle-mt{color:#141414;text-shadow:0 1px 0 rgba(232,238,226,.85),0 -1px 0 rgba(232,238,226,.85),1px 0 0 rgba(232,238,226,.85),-1px 0 0 rgba(232,238,226,.85);}.isle.light .isle-mt b{color:inherit;opacity:.62;}.isle.big .isle-mt{font-size:10.5px;}
.isle-mt.low{margin-top:40px;}.isle.mid .isle-mt{opacity:1;}.isle-by{transition:opacity .2s;}.isle.mid .isle-by{opacity:0;}.isle-door span,.isle-post{transition:opacity .2s;}.isle.mid .isle-door span,.isle.mid .isle-post,.isle.mid .isle-sec .isle-post :is(.on,.back){opacity:0;visibility:hidden;}.isle.mid .isle-door i{scale:1.9;}.isle.mid .isle-bee:not(.isle-scout){display:none;}.isle-street .isle-scout{animation:none;z-index:5;pointer-events:none;}.isle-scout.sits .wing{animation:isleWing 1.6s ease-in-out infinite alternate!important;}
.isle-sights{position:absolute;inset:0;z-index:4;pointer-events:none;visibility:hidden;transition:visibility 0s .3s;}.isle.mid .isle-sights{visibility:visible;transition:none;}
.isle-sight{position:absolute;padding:0;border:0;background:none;color:inherit;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent;transform:scaleY(0);transform-origin:50% 100%;transition:transform .3s ease-in;}.isle.mid .isle-sight{transform:none;transition:transform .55s cubic-bezier(.3,1.5,.5,1);}
.isle-sight svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;}.isle:not(.light) .isle-sight svg{filter:brightness(.74) saturate(.92);}
.isle-sight:before{content:"";position:absolute;inset:-24px 0 -78px;}.isle-sight.bridge2:before{inset:-6px -26px;}.isle-sight .boat{opacity:0;}.isle-sight.bridge2 .boat{opacity:1;}.isle-sight.bridge2 .boat g{opacity:0;}
.isle-sight b{position:absolute;left:50%;top:calc(100% + 3px);transform:translateX(-50%);white-space:nowrap;font:italic 600 27px/34px 'Libre Franklin',sans-serif;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5);}
.isle-sight svg.sails{inset:auto;left:0;top:9.6%;height:75.8%;will-change:transform;animation:isleSails 26s linear infinite paused;}.isle.mid .isle-sight svg.sails{animation-play-state:running;}@keyframes isleSails{to{transform:rotate(360deg);}}
.isle-sight:focus-visible{outline:7px solid #C8372D;outline-offset:4px;border-radius:14px;}
.isle.mid :is(.isle-sec .isle-mark,.isle-life){pointer-events:none;}.isle-life:is(.surfer,.vanes){transition:opacity .2s;}.isle.mid .isle-life:is(.surfer,.vanes:not(.hill)){opacity:0;}.isle.big .isle-sight b{font-size:14px;}.isle.big .isle-mt.low{margin-top:58px;}html[data-theme] body .isle.big .isle-tale b{font-size:12.5px;}.isle.big .isle-tale small{font-size:9px;}
.isle-bigger{transition:transform .5s cubic-bezier(.3,1.4,.5,1);transform-origin:50% 100%;}.isle.mid .isle-bigger{transform:translateX(var(--dx,0px)) scale(var(--big));z-index:3;}
.isle-tale{position:absolute;z-index:8;box-sizing:border-box;width:max-content;max-width:min(262px,calc(100% - 20px));margin:0;padding:10px 14px 11px;border-radius:14px;background:#fff;color:#141414;box-shadow:0 3px 14px rgba(6,12,24,.3);pointer-events:none;}
.isle-tale:after{content:"";position:absolute;left:var(--tip,50%);bottom:-5px;width:12px;height:12px;margin-left:-6px;background:inherit;transform:rotate(45deg);border-radius:2px;}.isle-tale.beside:after{left:-5px;bottom:auto;top:var(--tip);margin:-6px 0 0;}
html[data-theme] body .isle-tale b{display:block;font:500 20px/1.15 'Newsreader',serif;letter-spacing:-.2px;}.isle-tale small{display:block;margin-top:4px;font:500 14px/1.32 'Libre Franklin',sans-serif;color:rgba(20,20,20,.74);}
@media (prefers-reduced-motion:reduce){.isle-sight,.isle-bigger{transition:none!important;}.isle-sight .sails{animation:none;}}
.isle-lock{position:absolute;left:12px;right:70px;bottom:calc(var(--bar) + 118px);z-index:6;display:flex;flex-wrap:wrap;gap:8px;max-width:400px;box-sizing:border-box;padding:12px;border-radius:14px;background:#fff;color:#141414;box-shadow:0 2px 12px rgba(6,12,24,.3);}.isle-lock[hidden]{display:none;}.isle-lock p{flex:1 0 100%;margin:0 0 2px;font:600 15px/1.3 'Libre Franklin',sans-serif;}
.isle-lock button{flex:1 1 auto;min-height:44px;padding:4px 12px;border:0;border-radius:10px;background:#ECEBE7;color:#141414;font:600 14.5px/1.15 'Libre Franklin',sans-serif;cursor:pointer;}.isle-lock .a{background:#141414;color:#fff;}.isle-lock button:focus-visible{outline:3px solid #C8372D;outline-offset:2px;}.isle.big .isle-lock p{font-size:9.5px;}.isle.big .isle-lock button{font-size:9px;}
@media (max-height:480px){.isle-lock{left:auto;right:76px;bottom:calc(var(--bar) + 62px);max-width:340px;}}@media (min-width:900px) and (min-height:560px){.isle-lock{left:32px;right:auto;bottom:calc(var(--bar) + 74px);}}
/* ---- quiet at rest: words and lines on the sky, no boxes; what belongs to pulling comes with the finger ---- */
.isle-street{margin-top:var(--down,0px);}#isleAir,.isle-far,.isle-heaven{transition:transform .9s cubic-bezier(.45,0,.2,1);}
.isle-grip{left:-38px;width:76px;height:34px;bottom:19px;border-radius:17px;box-shadow:0 2px 8px rgba(8,12,22,.35);}.isle-grip b{font-size:14.5px;}.isle-grip b.long{font-size:11px;letter-spacing:-.1px;}
.isle-rail:before{display:none;}.isle-band{position:absolute;inset:0;overflow:hidden;pointer-events:none;}.isle-slide{position:absolute;inset:0;will-change:transform;}.isle-line{position:absolute;bottom:35px;height:2px;border-radius:1px;background:rgba(255,255,255,.5);}.isle-line:after{content:"";position:absolute;right:0;top:-4px;width:10px;height:10px;border-radius:50%;background:#fff;}.isle-gone{position:absolute;left:0;bottom:35px;width:1px;height:2px;background:#C8372D;transform-origin:0 50%;will-change:transform;}
.isle.light~.isle-low .isle-line{background:rgba(20,20,20,.4);}.isle.light~.isle-low .isle-line:after{background:#141414;}@media (min-width:700px){.isle-band{-webkit-mask-image:linear-gradient(90deg,transparent,#000 26px calc(100% - 26px),transparent);mask-image:linear-gradient(90deg,transparent,#000 26px calc(100% - 26px),transparent);}}
.isle-rail .isle-later{left:auto;right:18px;bottom:9px;padding:0;background:none;line-height:18px;font-size:13px;opacity:.85;}.isle-on .big~.isle-low .isle-later{height:18px;}
.isle-hours{opacity:0;transition:opacity .25s;}.isle-rail.on .isle-hours,.isle-rail:focus-within .isle-hours{opacity:1;}
.isle:not(.light) .isle-out:not(.isle-now),.isle.light .isle-out:not(.isle-now){background:none;padding:0 6px 0 0;margin-left:-3px;}.isle.light .isle-out:not(.isle-now){color:#141414;}
.isle-sub b{color:#FFC361;font-weight:700;}.isle:not(.light) .isle-sub{color:#fff;text-shadow:0 1px 0 rgba(10,16,28,.75),0 -1px 0 rgba(10,16,28,.75),1px 0 0 rgba(10,16,28,.75),-1px 0 0 rgba(10,16,28,.75);}.isle.light .isle-sub b{color:#A3251C;}
.isle :is(#isleNextOne,#isleNearOne){background:none;color:#fff;right:14px;padding:0 4px;gap:4px;}.isle #isleNearOne{gap:7px;}.isle.light :is(#isleNextOne,#isleNearOne){color:#141414;}.busy svg{animation:isleSeek .8s ease-in-out infinite alternate;}@keyframes isleSeek{to{opacity:.2;}}
.isle-tell{position:absolute;right:12px;bottom:calc(var(--bar) + 118px);z-index:9;display:flex;align-items:flex-start;box-sizing:border-box;width:max-content;max-width:min(300px,calc(100vw - 24px));padding:12px 0 13px 16px;border-radius:14px;background:#fff;color:#141414;box-shadow:0 4px 18px rgba(6,12,24,.3);}.isle-tell[hidden]{display:none;}.isle-tell:after{content:"";position:absolute;right:26px;bottom:-5px;width:13px;height:13px;background:inherit;transform:rotate(45deg);border-radius:2px;}.isle-tell p{margin:0;font:600 15px/1.32 'Libre Franklin',sans-serif;}html[data-theme] body .isle-tell.joke p{font:500 21px/1.2 'Newsreader',serif!important;letter-spacing:-.2px;text-wrap:balance;}.isle.big .isle-tell p{font-size:9.5px;}html[data-theme] body .isle.big .isle-tell.joke p{font-size:12.5px!important;}@media (max-height:480px){.isle-tell{bottom:calc(var(--bar) + 58px);}}.isle-tell button{flex:none;width:44px;height:44px;margin:-12px 0 -13px;border:0;background:none;color:inherit;opacity:.7;cursor:pointer;}.isle-tell button svg{display:block;width:15px;height:15px;margin:auto;}.isle.light:not(.mid) #isleNextOne{color:#fff;text-shadow:0 1px 3px rgba(20,40,24,.55);}
html[data-theme].on-map:not(.list-up) .nav#nav :is(select.lang-select,button.nav-login:not(.nav-avatar)){background:none!important;border-color:transparent!important;}
html:not(.isle-on) .isle>:not(.map-fork){visibility:hidden;} /* map.js is here before the deals: the small picture stands alone until the road does */
.isle-orb{position:absolute;left:-32px;top:-32px;width:64px;height:64px;border-radius:50%;z-index:2;touch-action:pan-y;cursor:grab;}.isle-orb:active{cursor:grabbing;}.isle.reading .isle-orb{pointer-events:none;}
.isle-zoom{display:none;}@media (min-width:900px) and (min-height:560px){.isle-zoom{position:absolute;right:24px;top:78px;z-index:7;box-sizing:border-box;width:44px;height:176px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:4px 0;color:#fff;touch-action:none;cursor:grab;transition:opacity .25s;}.isle-zoom:active{cursor:grabbing;}}
.isle.light .isle-zoom{color:#141414;}.isle.reading .isle-zoom{opacity:0;pointer-events:none;}.isle-zoom:focus-visible{outline:3px solid currentColor;outline-offset:2px;border-radius:12px;}.isle-zoom b{height:14px;font:600 13px/14px 'Libre Franklin',sans-serif;opacity:.9;}.isle.big .isle-zoom b{font-size:7.8px;}.isle-zoom svg{width:20px;height:16px;flex:none;opacity:.9;}
.isle-zoom .t{position:absolute;left:21px;top:28px;bottom:28px;width:2px;border-radius:1px;background:currentColor;opacity:.45;}.isle-zoom .t:before{content:"";position:absolute;left:-2px;top:calc(50% - 3px);width:6px;height:6px;border-radius:50%;background:currentColor;}.isle-zoom .k{position:absolute;left:13px;bottom:calc(26px + (100% - 70px)*var(--at,0));width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35);}.isle.light .isle-zoom .k{background:#141414;box-shadow:none;}
.isle-string{position:absolute;left:0;top:0;width:1px;height:1000px;background:#fff;opacity:0;pointer-events:none;transition:opacity .3s;z-index:1;}.isle.light .isle-string{background:#141414;}
`;
const ISLE_HTML=`    <canvas id="isleAir" aria-hidden="true"></canvas>
    <div class="isle-heaven" aria-hidden="true"><canvas id="isleStars"></canvas><i id="isleSun"></i><i id="isleMoon"></i></div>
    <div class="isle-far" id="isleFar" aria-hidden="true"><canvas></canvas></div>
    <div class="isle-top">
      <div class="isle-say"><div class="isle-row"><button type="button" class="isle-out" id="isleWholeOne" onclick="isleWhole()"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg><span></span></button><button type="button" class="isle-out isle-now" id="isleNowOne" onclick="islePull(0)" hidden></button></div><div class="isle-where" onclick="isleOnward()"><div class="isle-title" id="isleTitle"></div><div class="isle-sub" id="isleSub"></div></div></div>
    </div>
    <button type="button" class="isle-pill" id="isleNextOne" onclick="isleNextDeal()"><span data-i18n="isleNextOne"></span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg></button>
    <button type="button" class="isle-pill" id="isleNearOne" onclick="isleNearMe()"><span></span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 2.5 2.8 8.7l6.3 2.2 2.2 6.3z"/></svg></button>
    <div class="isle-tell" id="isleWord" role="status" hidden><p></p><button type="button" onclick="isleWord('')"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.500 3.500l9 9M12.500 3.500l-9 9"/></svg></button></div>
    <div class="isle-zoom" id="isleZoom" role="slider" tabindex="0" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="2" aria-valuenow="0"><b></b><i class="t"></i><i class="k"></i><svg viewBox="0 0 24 20" fill="currentColor" aria-hidden="true"><path d="M12 1.500 1.500 10h3V18.500h5.500V13h4v5.500h5.500V10h3z"/></svg></div>
    <div class="isle-ride" id="isleRide" role="group" tabindex="0">
      <div class="isle-lane">
        <div class="isle-map" id="isleMap"><canvas id="isleCv" aria-hidden="true"></canvas><i class="isle-beam" id="isleBeam" aria-hidden="true"><b></b></i><ul class="isle-towns" id="isleTowns"></ul></div>
        <div class="isle-street"></div>
      </div>
    </div>
    <div class="isle-lock" id="isleLock" role="status" hidden></div>
    <i class="isle-string" id="isleString" aria-hidden="true"></i>
    <i class="isle-orb" id="isleOrb" aria-hidden="true"></i>
    <a class="isle-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
    <i id="isleProbe" aria-hidden="true">M</i>
    <div class="isle-over" id="isleOver" aria-hidden="true"></div>
  `, ISLE_LOW=`<div class="isle-low"><div class="isle-rail" id="isleRail"><div class="isle-band" aria-hidden="true"><div class="isle-slide" id="isleSlide"><i class="isle-line" id="isleLine"></i><div class="isle-hours" id="isleHours"></div></div><i class="isle-gone" id="isleGone"></i></div><input class="isle-range" id="isleRange" type="range" min="0" step="15" aria-label="Time"><i class="isle-grip" id="isleGrip"><b></b></i><span class="isle-later" aria-hidden="true"></span></div></div>`;
{ const css=document.createElement('style'), el=document.getElementById('isle'); css.textContent=ISLE_CSS; document.head.append(css); el.insertAdjacentHTML('beforeend',ISLE_HTML); el.insertAdjacentHTML('afterend',ISLE_LOW);
  [el,el.nextElementSibling].forEach(b=>b.querySelectorAll('[data-i18n^="isle"]').forEach(e=>e.textContent=t(e.dataset.i18n)));
}
mapScreen=isleScreen; mapDrawn=()=>{ if(isle.open) isleSync(); else if(feedRows&&document.getElementById('screenDiner').classList.contains('active')) requestAnimationFrame(()=>setTimeout(isleStart)); }; // the tab says its number first
// One place as a picture of its own, for a card or a page without a photo.
function isleHousePic(name,town,kind,big){
  const cv=document.createElement('canvas'), d=2, w=big?390:350, h=big?290:127, g=cv.getContext('2d'); cv.width=w*d; cv.height=h*d; g.setTransform(d,0,0,d,0,0);
  const now=new LIDate(), m=now.getHours()+now.getMinutes()/60, C=isleColours(m<7||m>17?-16:m>15.5?4:30), F=big?h-118:h-19, sky=g.createLinearGradient(0,0,0,F);
  [0,.6,1].forEach((x,i)=>sky.addColorStop(x,isleRgb(C.sky[i]))); g.fillStyle=sky; g.fillRect(0,0,w,h);
  g.fillStyle=isleRgb(isleBlend(C.land,[96,124,82],.35*(1-C.n))); g.beginPath(); g.moveTo(0,F-14); g.quadraticCurveTo(w*.3,F-26,w*.62,F-12); g.quadraticCurveTo(w*.85,F-3,w,F-16); g.lineTo(w,h); g.lineTo(0,h); g.fill();
  [[24,30,0],[52,22,1],[92,26,1],[w-14,30,0]].forEach(([x,z,kind])=>ISLE_DRAW.tree(g,x,F+2,z,C,0,{kind}));
  g.fillStyle=isleRgb(isleBlend([206,196,176],[40,48,60],C.n)); g.fillRect(0,F,w,big?24:h-F); if(big){ g.fillStyle=isleRgb(isleBlend(C.land,[70,96,62],.3*(1-C.n))); g.fillRect(0,F+24,w,h); }
  const W=big?124:82, x=w*(big?.66:.70), real=isleRealName(name,town), o={x,kind,lit:C.n>.3?1:0,label:name}; if(real) isleReal(g,real,x,F,W,C,o.lit,d); else { isleHouse(g,x,F,W,o.kind,o.lit,C,true,o); isleSign(g,o,F,W,C); }
  return cv.toDataURL('image/webp',.92);
}
// The free house of the front door (openDoor in index.html): a street at dusk with one dark house in the middle. on: 0 dark, 1 the lights are on.
// near: up to two names of the chosen town, as they stand on the map, one on each side.
function isleLot(cv,on,kind,town,near=[],S=52){
  const d=Math.min(2,devicePixelRatio||1), w=cv.clientWidth, h=cv.clientHeight; if(!w||!h) return; if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){ cv.width=Math.round(w*d); cv.height=Math.round(h*d); } const g=cv.getContext('2d'); g.setTransform(d,0,0,d,0,0);
  const C=isleColours(-5), F=h-S, x=w/2, W=112, sky=g.createLinearGradient(0,0,0,F); [0,.62,1].forEach((q,i)=>sky.addColorStop(q,isleRgb(C.sky[i]))); g.fillStyle=sky; g.fillRect(0,0,w,h);
  g.fillStyle=isleRgb(C.land); g.beginPath(); g.moveTo(0,F-30); g.quadraticCurveTo(w*.3,F-52,w*.6,F-34); g.quadraticCurveTo(w*.85,F-20,w,F-38); g.lineTo(w,F); g.lineTo(0,F); g.fill();
  [[x-92,44,1],[x+90,38,0],[x-w*.44,34,0],[x+w*.45,46,1]].forEach(([a,z,k])=>ISLE_DRAW.tree(g,a,F,z,C,0,{kind:k}));
  near.slice(0,2).forEach((name,i)=>{ const a=x+(i?1:-1)*Math.max(146,w*.4), real=isleRealName(name,town); if(real) isleReal(g,real,a,F,104,C,.25,d); else isleHouse(g,a,F,104,(name.length+i)%4,.25,C,true); });
  if(!near.length&&town==='Montauk') ISLE_DRAW.light(g,x+Math.max(120,w*.36),F,58,C); // nobody there yet, but the lighthouse is
  if(on){ const q=g.createRadialGradient(x,F-30,6,x,F-30,120); q.addColorStop(0,`rgba(255,190,105,${.5*on})`); q.addColorStop(1,'rgba(255,170,84,0)'); g.fillStyle=q; g.fillRect(x-120,F-150,240,150); }
  isleHouse(g,x,F,W,kind,on,C,true);
  g.fillStyle='#2A313C'; g.fillRect(0,F,w,S); g.fillStyle=isleRgb(isleBlend([232,230,220],[74,82,94],C.n)); g.fillRect(0,F-1.5,w,3);
}
Object.assign(window,{isleLot,isleNearMe,isleNearOff,isleWord,isle,isleHintEnd,isleHintSees,isleHintHouse,isleHints,isleDay,isleJoin,isleVeiled,isleZoomAt,isleZoomGo,isleSeen,isleComesUp,isleFalls,isleGo,isleHousePic,isleMarkTap,isleNextDeal,isleOnward,isleOpen,isleOut,islePull,isleRead,isleRedo,isleShut,isleStart,isleSync,isleWhole,isleX});
})();
