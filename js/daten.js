/* ---------- Übungsdatenbank: Name|Muskel|Gerät|Typ (w=kg×Wdh, r=Wdh, t=Zeit, c=Cardio) ---------- */
const RAW=`Bankdrücken|Brust|Langhantel|w
Schrägbankdrücken|Brust|Langhantel|w
Negativbankdrücken|Brust|Langhantel|w
Kurzhantel-Bankdrücken|Brust|Kurzhantel|w
Kurzhantel-Schrägbankdrücken|Brust|Kurzhantel|w
Kurzhantel-Fliegende|Brust|Kurzhantel|w
Pullover|Brust|Kurzhantel|w
Brustpresse|Brust|Maschine|w
Schräge Brustpresse|Brust|Maschine|w
Brustpresse (Plate-Loaded)|Brust|Plate-Loaded|w
Schräge Brustpresse (Plate-Loaded)|Brust|Plate-Loaded|w
Butterfly|Brust|Maschine|w
Kabel-Crossover|Brust|Kabelzug|w
Kabel-Fliegende tief nach hoch|Brust|Kabelzug|w
Bankdrücken (Multipresse)|Brust|Multipresse|w
Schrägbankdrücken (Multipresse)|Brust|Multipresse|w
Liegestütze|Brust|Körpergewicht|r
Dips (Brust)|Brust|Körpergewicht|r
Kreuzheben|Rücken|Langhantel|w
Trap-Bar-Kreuzheben|Rücken|Trap Bar|w
Rack Pulls|Rücken|Langhantel|w
Langhantelrudern|Rücken|Langhantel|w
Pendlay-Rudern|Rücken|Langhantel|w
Meadows-Rudern|Rücken|Langhantel|w
T-Bar-Rudern|Rücken|Plate-Loaded|w
Kurzhantelrudern einarmig|Rücken|Kurzhantel|w
Latzug breit|Rücken|Kabelzug|w
Latzug eng|Rücken|Kabelzug|w
Latzug Untergriff|Rücken|Kabelzug|w
Latzug einarmig|Rücken|Kabelzug|w
Latzug-Maschine|Rücken|Maschine|w
Latzug (Plate-Loaded)|Rücken|Plate-Loaded|w
Rudern am Kabel sitzend|Rücken|Kabelzug|w
Brustgestütztes Rudern|Rücken|Maschine|w
Low-Row-Maschine|Rücken|Maschine|w
Rudern am Gerät|Rücken|Maschine|w
Rudern (Plate-Loaded)|Rücken|Plate-Loaded|w
Rudern (Multipresse)|Rücken|Multipresse|w
Straight-Arm Pulldown|Rücken|Kabelzug|w
Pullover-Maschine|Rücken|Maschine|w
Klimmzüge|Rücken|Körpergewicht|r
Klimmzüge Untergriff|Rücken|Körpergewicht|r
Unterstützte Klimmzüge|Rücken|Maschine|w
Inverted Rows|Rücken|Körpergewicht|r
Band-Rudern|Rücken|Band|r
Hyperextensions|Unterer Rücken|Sonstiges|r
Rückenstrecker-Maschine|Unterer Rücken|Maschine|w
Good Mornings|Unterer Rücken|Langhantel|w
Shrugs Langhantel|Nacken|Langhantel|w
Shrugs Kurzhantel|Nacken|Kurzhantel|w
Shrug-Maschine|Nacken|Maschine|w
Schulterdrücken stehend|Schultern|Langhantel|w
Kurzhantel-Schulterdrücken|Schultern|Kurzhantel|w
Arnold Press|Schultern|Kurzhantel|w
Schulterpresse|Schultern|Maschine|w
Schulterpresse (Plate-Loaded)|Schultern|Plate-Loaded|w
Schulterdrücken (Multipresse)|Schultern|Multipresse|w
Landmine Press|Schultern|Langhantel|w
Seitheben|Schultern|Kurzhantel|w
Seitheben am Kabel|Schultern|Kabelzug|w
Seitheben-Maschine|Schultern|Maschine|w
Frontheben|Schultern|Kurzhantel|w
Reverse Butterfly|Schultern|Maschine|w
Vorgebeugtes Seitheben|Schultern|Kurzhantel|w
Face Pulls|Schultern|Kabelzug|w
Aufrechtes Rudern|Schultern|Langhantel|w
Band Pull-Aparts|Schultern|Band|r
Langhantel-Curls|Bizeps|Langhantel|w
SZ-Curls|Bizeps|SZ-Stange|w
Kurzhantel-Curls|Bizeps|Kurzhantel|w
Hammer Curls|Bizeps|Kurzhantel|w
Schrägbank-Curls|Bizeps|Kurzhantel|w
Konzentrationscurls|Bizeps|Kurzhantel|w
Spider Curls|Bizeps|Kurzhantel|w
Scott-Curls|Bizeps|SZ-Stange|w
Bizeps-Maschine|Bizeps|Maschine|w
Kabel-Curls|Bizeps|Kabelzug|w
Bayesian Curls|Bizeps|Kabelzug|w
Trizepsdrücken am Kabel (Seil)|Trizeps|Kabelzug|w
Trizepsdrücken am Kabel (Stange)|Trizeps|Kabelzug|w
Überkopf-Trizepsdrücken am Kabel|Trizeps|Kabelzug|w
French Press|Trizeps|SZ-Stange|w
Kurzhantel-Überkopfdrücken|Trizeps|Kurzhantel|w
Enges Bankdrücken|Trizeps|Langhantel|w
JM Press|Trizeps|Langhantel|w
Trizeps-Maschine|Trizeps|Maschine|w
Dip-Maschine|Trizeps|Maschine|w
Dips|Trizeps|Körpergewicht|r
Kickbacks|Trizeps|Kurzhantel|w
Handgelenk-Curls|Unterarme|Langhantel|w
Reverse Curls|Unterarme|SZ-Stange|w
Farmer's Walk|Unterarme|Kurzhantel|w
Dead Hang|Unterarme|Körpergewicht|t
Kniebeugen|Quadrizeps|Langhantel|w
Frontkniebeugen|Quadrizeps|Langhantel|w
Kniebeugen (Multipresse)|Quadrizeps|Multipresse|w
Beinpresse|Quadrizeps|Plate-Loaded|w
Horizontale Beinpresse|Quadrizeps|Maschine|w
Hackenschmidt|Quadrizeps|Plate-Loaded|w
Pendulum Squat|Quadrizeps|Plate-Loaded|w
V-Squat|Quadrizeps|Plate-Loaded|w
Belt Squat|Quadrizeps|Maschine|w
Beinstrecker|Quadrizeps|Maschine|w
Beinstrecker einbeinig|Quadrizeps|Maschine|w
Bulgarian Split Squats|Quadrizeps|Kurzhantel|w
Ausfallschritte|Quadrizeps|Kurzhantel|w
Goblet Squats|Quadrizeps|Kurzhantel|w
Step-ups|Quadrizeps|Kurzhantel|w
Sissy Squats|Quadrizeps|Körpergewicht|r
Rumänisches Kreuzheben|Beinbeuger|Langhantel|w
Kurzhantel-RDL|Beinbeuger|Kurzhantel|w
Beinbeuger liegend|Beinbeuger|Maschine|w
Beinbeuger sitzend|Beinbeuger|Maschine|w
Beinbeuger stehend|Beinbeuger|Maschine|w
Nordic Curls|Beinbeuger|Körpergewicht|r
Glute Ham Raise|Beinbeuger|Sonstiges|r
Hip Thrust|Gesäß|Langhantel|w
Hip-Thrust-Maschine|Gesäß|Maschine|w
Glute Bridge|Gesäß|Körpergewicht|r
Glute-Kickback-Maschine|Gesäß|Maschine|w
Kabel-Kickbacks|Gesäß|Kabelzug|w
Abduktoren-Maschine|Abduktoren|Maschine|w
Kabel-Abduktion|Abduktoren|Kabelzug|w
Adduktoren-Maschine|Adduktoren|Maschine|w
Wadenheben stehend|Waden|Maschine|w
Wadenheben sitzend|Waden|Maschine|w
Wadenheben an der Beinpresse|Waden|Plate-Loaded|w
Wadenheben (Multipresse)|Waden|Multipresse|w
Crunches|Bauch|Körpergewicht|r
Bauchmaschine|Bauch|Maschine|w
Kabel-Crunches|Bauch|Kabelzug|w
Beinheben hängend|Bauch|Körpergewicht|r
Beinheben am Dip-Barren|Bauch|Körpergewicht|r
Ab Wheel|Bauch|Sonstiges|r
Russian Twists|Bauch|Körpergewicht|r
Rotationsmaschine|Bauch|Maschine|w
Pallof Press|Bauch|Kabelzug|w
Woodchopper am Kabel|Bauch|Kabelzug|w
Plank|Bauch|Körpergewicht|t
Seitstütz|Bauch|Körpergewicht|t
Kettlebell Swings|Ganzkörper|Kettlebell|w
Kettlebell Goblet Squat|Quadrizeps|Kettlebell|w
Turkish Get-up|Ganzkörper|Kettlebell|w
Power Clean|Ganzkörper|Langhantel|w
Thrusters|Ganzkörper|Langhantel|w
Schlitten schieben|Ganzkörper|Sonstiges|w
Burpees|Ganzkörper|Körpergewicht|r
Laufband|Cardio|Cardio-Gerät|c
Crosstrainer|Cardio|Cardio-Gerät|c
Rudergerät|Cardio|Cardio-Gerät|c
Fahrradergometer|Cardio|Cardio-Gerät|c
Air Bike|Cardio|Cardio-Gerät|c
Stepper|Cardio|Cardio-Gerät|c
Treppensteiger|Cardio|Cardio-Gerät|c
Laufen draußen|Cardio|Sonstiges|c
Seilspringen|Cardio|Sonstiges|t
Aufrechtes Rudern am Kabel|Schultern|Kabelzug|w
Frontheben am Kabel|Schultern|Kabelzug|w
Reverse Fliegende am Kabel|Schultern|Kabelzug|w
Schulterdrücken am Kabel|Schultern|Kabelzug|w
Y-Raises am Kabel|Schultern|Kabelzug|w
Shrugs am Kabel|Nacken|Kabelzug|w
Kabel-Fliegende hoch nach tief|Brust|Kabelzug|w
Brustpresse am Kabel stehend|Brust|Kabelzug|w
Rudern am Kabel breiter Griff|Rücken|Kabelzug|w
Rudern am Kabel einarmig|Rücken|Kabelzug|w
Hohes Rudern am Kabel|Rücken|Kabelzug|w
Latzug Neutralgriff|Rücken|Kabelzug|w
Kabel-Pull-Through|Gesäß|Kabelzug|w
Hammer Curls am Kabel (Seil)|Bizeps|Kabelzug|w
Kabel-Curls einarmig|Bizeps|Kabelzug|w
Kabel-Curls über Kopf|Bizeps|Kabelzug|w
Scott-Curls am Kabel|Bizeps|Kabelzug|w
Reverse Curls am Kabel|Unterarme|Kabelzug|w
Trizepsdrücken am Kabel einarmig|Trizeps|Kabelzug|w
Trizepsdrücken am Kabel (V-Griff)|Trizeps|Kabelzug|w
Trizepsdrücken Untergriff am Kabel|Trizeps|Kabelzug|w
Trizeps-Kickbacks am Kabel|Trizeps|Kabelzug|w
Kabel-Seitbeugen|Bauch|Kabelzug|w
Kabel-Adduktion|Adduktoren|Kabelzug|w
Reverse Hyperextension|Gesäß|Maschine|w
Ausfallschritte (Multipresse)|Quadrizeps|Multipresse|w
Hip Thrust (Multipresse)|Gesäß|Multipresse|w
Rumänisches Kreuzheben (Multipresse)|Beinbeuger|Multipresse|w
Sumo-Kreuzheben|Gesäß|Langhantel|w
Dips an der Bank|Trizeps|Körpergewicht|r
Beinschere|Bauch|Körpergewicht|r
Aerobic|Cardio|Sonstiges|t
Around the World|Brust|Kurzhantel|w
Pistol Squat|Quadrizeps|Körpergewicht|r
Ball Slams|Ganzkörper|Sonstiges|w
Battle Ropes|Cardio|Sonstiges|t
Bear Crawl|Ganzkörper|Körpergewicht|t
Handgelenk-Curls hinter dem Rücken|Unterarme|Langhantel|w
Bankdrücken am Kabel|Brust|Kabelzug|w
Kurzhantelrudern beidarmig|Rücken|Kurzhantel|w
Bizepscurl (Schlingentrainer)|Bizeps|Schlingentrainer|r
Bicycle Crunch|Bauch|Körpergewicht|r
Bird Dog|Gesäß|Körpergewicht|r
Box Jump|Quadrizeps|Körpergewicht|r
Box Squat|Quadrizeps|Langhantel|w
Boxen|Cardio|Sonstiges|t
Fliegende mit Band|Brust|Band|r
Brustpresse mit Band|Brust|Band|r
Fliegende (Schlingentrainer)|Brust|Schlingentrainer|r
Kurzhantelrudern auf der Schrägbank|Rücken|Kurzhantel|w
Y-Raises auf der Schrägbank|Schultern|Kurzhantel|w
Clamshell|Abduktoren|Körpergewicht|r
Clean and Jerk|Ganzkörper|Langhantel|w
Clean and Press|Ganzkörper|Langhantel|w
Klettern|Cardio|Sonstiges|t
Curtsy Lunge|Gesäß|Kurzhantel|w
Dead Bug|Bauch|Körpergewicht|r
Kreuzheben mit Kurzhanteln|Beinbeuger|Kurzhantel|w
Kurzhantel-Negativbankdrücken|Brust|Kurzhantel|w
Negative Brustpresse|Brust|Maschine|w
Negativbankdrücken (Multipresse)|Brust|Multipresse|w
Negativ-Crunches|Bauch|Körpergewicht|r
Diamant-Liegestütze|Trizeps|Körpergewicht|r
Herabschauender Hund|Ganzkörper|Körpergewicht|t
Drag Curl|Bizeps|Langhantel|w
Dragon Flag|Bauch|Körpergewicht|r
Kurzhantel-Snatch|Ganzkörper|Kurzhantel|w
Squeeze Press|Brust|Kurzhantel|w
Fire Hydrants|Abduktoren|Körpergewicht|r
Floor Press|Brust|Langhantel|w
Front Lever|Rücken|Körpergewicht|t
Glute Kickback am Boden|Gesäß|Körpergewicht|r
Kettlebell-Rudern|Rücken|Kettlebell|w
Handstand|Schultern|Körpergewicht|t
Handstand-Liegestütze|Schultern|Körpergewicht|r
Snatch (Reißen)|Ganzkörper|Langhantel|w
Knieheben hängend|Bauch|Körpergewicht|r
Heel Taps|Bauch|Körpergewicht|r
High Knees|Cardio|Körpergewicht|t
HIIT|Cardio|Sonstiges|t
Wandern|Cardio|Sonstiges|c
Hollow Body Hold|Bauch|Körpergewicht|t
Schrägbank-Fliegende|Brust|Kurzhantel|w
Jackknife (Schlingentrainer)|Bauch|Schlingentrainer|r
Jackknife Sit-ups|Bauch|Körpergewicht|r
Jump Squats|Quadrizeps|Körpergewicht|r
Hampelmann|Cardio|Körpergewicht|t
Kettlebell Clean|Ganzkörper|Kettlebell|w
Kettlebell-Halo|Schultern|Kettlebell|w
Kettlebell-Schulterdrücken|Schultern|Kettlebell|w
Kettlebell Snatch|Ganzkörper|Kettlebell|w
Liegestütze kniend|Brust|Körpergewicht|r
L-Sit|Bauch|Körpergewicht|t
Landmine 180|Bauch|Langhantel|w
Landmine Squat and Press|Ganzkörper|Langhantel|w
Monster Walks mit Band|Abduktoren|Band|r
Seitliches Beinheben|Abduktoren|Körpergewicht|r
Seitliche Ausfallschritte|Adduktoren|Kurzhantel|w
Rudern (Schlingentrainer)|Rücken|Schlingentrainer|r
Beinheben liegend|Bauch|Körpergewicht|r
Nackenbeugen liegend|Nacken|Sonstiges|w
Nackenstrecken liegend|Nacken|Sonstiges|w
Mountain Climber|Bauch|Körpergewicht|t
Muscle-ups|Rücken|Körpergewicht|r
Seitliche Crunches|Bauch|Körpergewicht|r
Overhead Squat|Ganzkörper|Langhantel|w
Pike-Liegestütze|Schultern|Körpergewicht|r
Pilates|Ganzkörper|Sonstiges|t
Push Press|Schultern|Langhantel|w
Liegeergometer|Cardio|Cardio-Gerät|c
Renegade Rows|Rücken|Kurzhantel|w
Reverse Crunches|Bauch|Körpergewicht|r
Ausfallschritte rückwärts|Quadrizeps|Kurzhantel|w
Handgelenk-Strecken|Unterarme|Kurzhantel|w
Scapular Pull-ups|Rücken|Körpergewicht|r
Seal Row|Rücken|Langhantel|w
Shoulder Taps|Bauch|Körpergewicht|r
Seitbeugen mit Kurzhantel|Bauch|Kurzhantel|w
Einbeiniges Rumänisches Kreuzheben|Beinbeuger|Kurzhantel|w
Sit-ups|Bauch|Körpergewicht|r
Inlineskaten|Cardio|Sonstiges|c
Skifahren|Cardio|Sonstiges|t
Snowboarden|Cardio|Sonstiges|t
SkiErg|Cardio|Cardio-Gerät|c
Schlitten ziehen|Ganzkörper|Sonstiges|w
Kniebeugen ohne Gewicht|Quadrizeps|Körpergewicht|r
Dehnen|Ganzkörper|Sonstiges|t
Sumo-Kniebeugen|Quadrizeps|Kurzhantel|w
Superman|Unterer Rücken|Körpergewicht|r
Schwimmen|Cardio|Sonstiges|t
Trizepsdrücken (Schlingentrainer)|Trizeps|Schlingentrainer|r
V-Ups|Bauch|Körpergewicht|r
Gehen|Cardio|Sonstiges|c
Gehende Ausfallschritte|Quadrizeps|Kurzhantel|w
Wall Balls|Ganzkörper|Sonstiges|w
Wall Sit|Quadrizeps|Körpergewicht|t
Aufwärmen|Ganzkörper|Sonstiges|t
Wrist Roller|Unterarme|Sonstiges|w
Yoga|Ganzkörper|Sonstiges|t`;
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^\w]+/g,'-').replace(/^-|-$/g,'');
const BASE=RAW.split('\n').map(l=>{const[n,m,e,ty]=l.split('|');return{id:slug(n),n,m,e,ty}});
const MUSCLES=[...new Set(BASE.map(x=>x.m))];
const EQUIP=['Langhantel','Kurzhantel','Maschine','Plate-Loaded','Kabelzug','Multipresse','SZ-Stange','Trap Bar','Kettlebell','Körpergewicht','Band','Schlingentrainer','Cardio-Gerät','Sonstiges'];
const EQ_SHORT={Langhantel:'LH',Kurzhantel:'KH',Maschine:'MA',['Plate-Loaded']:'PL',Kabelzug:'KZ',Multipresse:'MP',['SZ-Stange']:'SZ',['Trap Bar']:'TB',Kettlebell:'KB',['Körpergewicht']:'KG',Band:'BA',Schlingentrainer:'TRX',['Cardio-Gerät']:'CA',Sonstiges:'SO'};
const FOLDERS=()=>[...new Set([...S.routines.map(r=>r.folder).filter(Boolean),...(S.folders||[])])].sort((a,b)=>a.localeCompare(b,'de'));
function animGo(i){const a=i.parentNode;if(!a)return;const L=[...a.querySelectorAll('img')];if(L.every(x=>x.complete&&x.naturalWidth)){Promise.all(L.map(x=>x.decode?x.decode().catch(()=>{}):0)).then(()=>a.classList.add('ok'))}}
const ANIM=new Set('ab-wheel,abduktoren-maschine,adduktoren-maschine,aerobic,air-bike,arnold-press,around-the-world,aufrechtes-rudern,aufrechtes-rudern-am-kabel,aufwa-rmen,ausfallschritte,ausfallschritte-multipresse,ausfallschritte-ru-ckwa-rts,ball-slams,band-pull-aparts,band-rudern,bankdru-cken,bankdru-cken-am-kabel,bankdru-cken-multipresse,battle-ropes,bauchmaschine,bayesian-curls,bear-crawl,beinbeuger-liegend,beinbeuger-sitzend,beinbeuger-stehend,beinheben-am-dip-barren,beinheben-ha-ngend,beinheben-liegend,beinpresse,beinpresse-45,beinschere,beinstrecker,beinstrecker-einbeinig,belt-squat,bicycle-crunch,bird-dog,bizeps-maschine,bizepscurl-schlingentrainer,box-jump,box-squat,boxen,brustgestu-tztes-rudern,brustpresse,brustpresse-am-kabel-stehend,brustpresse-mit-band,brustpresse-plate-loaded,bulgarian-split-squats,burpees,butterfly,clamshell,clean-and-jerk,clean-and-press,crosstrainer,crunches,curtsy-lunge,dead-bug,dead-hang,dehnen,diamant-liegestu-tze,dip-maschine,dips,dips-an-der-bank,dips-brust,drag-curl,dragon-flag,einbeiniges-ruma-nisches-kreuzheben,enges-bankdru-cken,face-pulls,fahrradergometer,farmer-s-walk,fire-hydrants,fliegende-mit-band,fliegende-schlingentrainer,floor-press,french-press,front-lever,frontheben,frontheben-am-kabel,frontkniebeugen,gehen,gehende-ausfallschritte,glute-bridge,glute-ham-raise,glute-kickback-am-boden,glute-kickback-maschine,goblet-squats,good-mornings,hackenschmidt,hammer-curls,hammer-curls-am-kabel-seil,hampelmann,handgelenk-curls,handgelenk-curls-hinter-dem-ru-cken,handgelenk-strecken,handstand,handstand-liegestu-tze,heel-taps,herabschauender-hund,high-knees,hiit,hip-thrust,hip-thrust-maschine,hip-thrust-multipresse,hohes-rudern-am-kabel,hollow-body-hold,horizontale-beinpresse,hyperextensions,inlineskaten,inverted-rows,jackknife-schlingentrainer,jackknife-sit-ups,jm-press,jump-squats,kabel-abduktion,kabel-adduktion,kabel-crossover,kabel-crunches,kabel-curls,kabel-curls-einarmig,kabel-curls-u-ber-kopf,kabel-fliegende-hoch-nach-tief,kabel-fliegende-tief-nach-hoch,kabel-kickbacks,kabel-pull-through,kabel-seitbeugen,kettlebell-clean,kettlebell-goblet-squat,kettlebell-halo,kettlebell-rudern,kettlebell-schulterdru-cken,kettlebell-snatch,kettlebell-swings,kickbacks,klettern,klimmzu-ge,klimmzu-ge-untergriff,kniebeugen,kniebeugen-multipresse,kniebeugen-ohne-gewicht,knieheben-ha-ngend,konzentrationscurls,kreuzheben,kreuzheben-mit-kurzhanteln,kurzhantel-bankdru-cken,kurzhantel-curls,kurzhantel-fliegende,kurzhantel-negativbankdru-cken,kurzhantel-rdl,kurzhantel-schra-gbankdru-cken,kurzhantel-schulterdru-cken,kurzhantel-snatch,kurzhantel-u-berkopfdru-cken,kurzhantelrudern-auf-der-schra-gbank,kurzhantelrudern-beidarmig,kurzhantelrudern-einarmig,l-sit,landmine-180,landmine-press,landmine-squat-and-press,langhantel-curls,langhantelrudern,latzug-breit,latzug-einarmig,latzug-eng,latzug-maschine,latzug-neutralgriff,latzug-plate-loaded,latzug-untergriff,laufband,laufen-drau-en,liegeergometer,liegestu-tze,liegestu-tze-kniend,low-row-maschine,meadows-rudern,monster-walks-mit-band,mountain-climber,muscle-ups,nackenbeugen-liegend,nackenstrecken-liegend,negativ-crunches,negativbankdru-cken,negativbankdru-cken-multipresse,negative-brustpresse,nordic-curls,overhead-squat,pallof-press,pendlay-rudern,pendulum-squat,pike-liegestu-tze,pilates,pistol-squat,plank,power-clean,pullover,pullover-maschine,push-press,rack-pulls,renegade-rows,reverse-butterfly,reverse-crunches,reverse-curls,reverse-curls-am-kabel,reverse-fliegende-am-kabel,reverse-hyperextension,rotationsmaschine,ru-ckenstrecker-maschine,rudergera-t,rudermaschine,rudern-am-gera-t,rudern-am-kabel-breiter-griff,rudern-am-kabel-einarmig,rudern-am-kabel-sitzend,rudern-multipresse,rudern-plate-loaded,rudern-schlingentrainer,ruma-nisches-kreuzheben,ruma-nisches-kreuzheben-multipresse,russian-twists,scapular-pull-ups,schlitten-schieben,schlitten-ziehen,schra-gbank-curls,schra-gbank-fliegende,schra-gbankdru-cken,schra-gbankdru-cken-multipresse,schra-ge-brustpresse,schra-ge-brustpresse-plate-loaded,schulterdru-cken-am-kabel,schulterdru-cken-multipresse,schulterdru-cken-stehend,schulterpresse,schulterpresse-plate-loaded,schwimmen,scott-curls,scott-curls-am-kabel,seal-row,seilspringen,seitbeugen-mit-kurzhantel,seitheben,seitheben-am-kabel,seitheben-maschine,seitliche-ausfallschritte,seitliche-crunches,seitliches-beinheben,seitstu-tz,shoulder-taps,shrug-maschine,shrugs-am-kabel,shrugs-kurzhantel,shrugs-langhantel,sissy-squats,sit-ups,skierg,skifahren,snatch-rei-en,snowboarden,spider-curls,squeeze-press,step-ups,stepper,straight-arm-pulldown,sumo-kniebeugen,sumo-kreuzheben,superman,sz-curls,t-bar-rudern,thrusters,trap-bar-kreuzheben,treppensteiger,trizeps-kickbacks-am-kabel,trizeps-maschine,trizepsdru-cken-am-kabel-einarmig,trizepsdru-cken-am-kabel-seil,trizepsdru-cken-am-kabel-stange,trizepsdru-cken-am-kabel-v-griff,trizepsdru-cken-schlingentrainer,trizepsdru-cken-untergriff-am-kabel,turkish-get-up,u-berkopf-trizepsdru-cken-am-kabel,unterstu-tzte-klimmzu-ge,v-squat,v-ups,vorgebeugtes-seitheben,wadenheben-an-der-beinpresse,wadenheben-multipresse,wadenheben-sitzend,wadenheben-stehend,wall-balls,wall-sit,wandern,woodchopper-am-kabel,wrist-roller,y-raises-am-kabel,y-raises-auf-der-schra-gbank,yoga'.split(',').filter(Boolean));
const IMG=new Set('rudern-am-gera-t,bankdru-cken,schra-gbankdru-cken,negativbankdru-cken,kurzhantel-bankdru-cken,kurzhantel-schra-gbankdru-cken,kurzhantel-fliegende,pullover,brustpresse,schra-ge-brustpresse,brustpresse-plate-loaded,schra-ge-brustpresse-plate-loaded,butterfly,kabel-crossover,kabel-fliegende-tief-nach-hoch,bankdru-cken-multipresse,schra-gbankdru-cken-multipresse,liegestu-tze,dips-brust,kreuzheben,trap-bar-kreuzheben,rack-pulls,langhantelrudern,pendlay-rudern,meadows-rudern,t-bar-rudern,kurzhantelrudern-einarmig,latzug-breit,latzug-eng,latzug-untergriff,latzug-einarmig,latzug-maschine,latzug-plate-loaded,rudern-am-kabel-sitzend,rudermaschine,brustgestu-tztes-rudern,low-row-maschine,rudern-plate-loaded,rudern-multipresse,straight-arm-pulldown,pullover-maschine,klimmzu-ge,klimmzu-ge-untergriff,unterstu-tzte-klimmzu-ge,inverted-rows,band-rudern,hyperextensions,ru-ckenstrecker-maschine,good-mornings,shrugs-langhantel,shrugs-kurzhantel,shrug-maschine,schulterdru-cken-stehend,kurzhantel-schulterdru-cken,arnold-press,schulterpresse,schulterpresse-plate-loaded,schulterdru-cken-multipresse,landmine-press,seitheben,seitheben-am-kabel,seitheben-maschine,frontheben,reverse-butterfly,vorgebeugtes-seitheben,face-pulls,aufrechtes-rudern,band-pull-aparts,langhantel-curls,sz-curls,kurzhantel-curls,hammer-curls,schra-gbank-curls,konzentrationscurls,spider-curls,scott-curls,bizeps-maschine,kabel-curls,bayesian-curls,trizepsdru-cken-am-kabel-seil,trizepsdru-cken-am-kabel-stange,u-berkopf-trizepsdru-cken-am-kabel,french-press,kurzhantel-u-berkopfdru-cken,enges-bankdru-cken,jm-press,trizeps-maschine,dip-maschine,dips,kickbacks,handgelenk-curls,reverse-curls,farmer-s-walk,dead-hang,kniebeugen,frontkniebeugen,kniebeugen-multipresse,beinpresse,beinpresse-45,horizontale-beinpresse,hackenschmidt,pendulum-squat,v-squat,belt-squat,beinstrecker,beinstrecker-einbeinig,bulgarian-split-squats,ausfallschritte,goblet-squats,step-ups,sissy-squats,ruma-nisches-kreuzheben,kurzhantel-rdl,beinbeuger-liegend,beinbeuger-sitzend,beinbeuger-stehend,nordic-curls,glute-ham-raise,hip-thrust,hip-thrust-maschine,glute-bridge,glute-kickback-maschine,kabel-kickbacks,abduktoren-maschine,kabel-abduktion,adduktoren-maschine,wadenheben-stehend,wadenheben-sitzend,wadenheben-an-der-beinpresse,wadenheben-multipresse,crunches,bauchmaschine,kabel-crunches,beinheben-ha-ngend,beinheben-am-dip-barren,ab-wheel,russian-twists,rotationsmaschine,pallof-press,woodchopper-am-kabel,plank,seitstu-tz,kettlebell-swings,kettlebell-goblet-squat,turkish-get-up,power-clean,thrusters,schlitten-schieben,burpees,laufband,crosstrainer,rudergera-t,fahrradergometer,air-bike,stepper,treppensteiger,laufen-drau-en,seilspringen,aufrechtes-rudern-am-kabel,frontheben-am-kabel,reverse-fliegende-am-kabel,schulterdru-cken-am-kabel,y-raises-am-kabel,shrugs-am-kabel,kabel-fliegende-hoch-nach-tief,brustpresse-am-kabel-stehend,rudern-am-kabel-breiter-griff,rudern-am-kabel-einarmig,hohes-rudern-am-kabel,latzug-neutralgriff,kabel-pull-through,hammer-curls-am-kabel-seil,kabel-curls-einarmig,kabel-curls-u-ber-kopf,scott-curls-am-kabel,reverse-curls-am-kabel,trizepsdru-cken-am-kabel-einarmig,trizepsdru-cken-am-kabel-v-griff,trizepsdru-cken-untergriff-am-kabel,trizeps-kickbacks-am-kabel,kabel-seitbeugen,kabel-adduktion,reverse-hyperextension,ausfallschritte-multipresse,hip-thrust-multipresse,ruma-nisches-kreuzheben-multipresse,sumo-kreuzheben,dips-an-der-bank,beinschere,aerobic,around-the-world,pistol-squat,ball-slams,battle-ropes,bear-crawl,handgelenk-curls-hinter-dem-ru-cken,bankdru-cken-am-kabel,kurzhantelrudern-beidarmig,bizepscurl-schlingentrainer,bicycle-crunch,bird-dog,box-jump,box-squat,boxen,fliegende-mit-band,brustpresse-mit-band,fliegende-schlingentrainer,kurzhantelrudern-auf-der-schra-gbank,y-raises-auf-der-schra-gbank,clamshell,clean-and-jerk,clean-and-press,klettern,curtsy-lunge,dead-bug,kreuzheben-mit-kurzhanteln,kurzhantel-negativbankdru-cken,negative-brustpresse,negativbankdru-cken-multipresse,negativ-crunches,diamant-liegestu-tze,herabschauender-hund,drag-curl,dragon-flag,kurzhantel-snatch,squeeze-press,fire-hydrants,floor-press,front-lever,glute-kickback-am-boden,kettlebell-rudern,handstand,handstand-liegestu-tze,snatch-rei-en,knieheben-ha-ngend,heel-taps,high-knees,hiit,wandern,hollow-body-hold,schra-gbank-fliegende,jackknife-schlingentrainer,jackknife-sit-ups,jump-squats,hampelmann,kettlebell-clean,kettlebell-halo,kettlebell-schulterdru-cken,kettlebell-snatch,liegestu-tze-kniend,l-sit,landmine-180,landmine-squat-and-press,monster-walks-mit-band,seitliches-beinheben,seitliche-ausfallschritte,rudern-schlingentrainer,beinheben-liegend,nackenbeugen-liegend,nackenstrecken-liegend,mountain-climber,muscle-ups,seitliche-crunches,overhead-squat,pike-liegestu-tze,pilates,push-press,liegeergometer,renegade-rows,reverse-crunches,ausfallschritte-ru-ckwa-rts,handgelenk-strecken,scapular-pull-ups,seal-row,shoulder-taps,seitbeugen-mit-kurzhantel,einbeiniges-ruma-nisches-kreuzheben,sit-ups,inlineskaten,skifahren,snowboarden,skierg,schlitten-ziehen,kniebeugen-ohne-gewicht,dehnen,sumo-kniebeugen,superman,schwimmen,trizepsdru-cken-schlingentrainer,v-ups,gehen,gehende-ausfallschritte,wall-balls,wall-sit,aufwa-rmen,wrist-roller,yoga'.split(','));
const FEM=()=>S.settings.sex==='w';
const WANIM=new Set(''.split(',').filter(Boolean));
const AP=id=>FEM()&&WANIM.has(id)?'img/anim/w/':'img/anim/';
const thumb=x=>FEM()&&WANIM.has(x.id)?`<img class="thumb" src="img/anim/w/${x.id}-t.jpg" loading="lazy" alt="">`:IMG.has(x.id)?`<img class="thumb" src="img/${x.id}-t.jpg" loading="lazy" alt="">`:`<span class="ico">${EQ_SHORT[x.e]||'SO'}</span>`;
const TYPES={w:'Gewicht × Wdh.',r:'Nur Wdh.',t:'Zeit',c:'Cardio (Min + km)'};

