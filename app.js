const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const lessons = [
["Driving on the left","In New Zealand, vehicles travel on the LEFT. The driver normally sits on the RIGHT side of the car. Keep left unless passing or road signs direct otherwise.","ਨਿਊਜ਼ੀਲੈਂਡ ਵਿੱਚ ਗੱਡੀਆਂ ਸੜਕ ਦੇ ਖੱਬੇ ਪਾਸੇ ਚਲਦੀਆਂ ਹਨ। ਆਮ ਤੌਰ 'ਤੇ ਡਰਾਈਵਰ ਸੱਜੇ ਪਾਸੇ ਬੈਠਦਾ ਹੈ।","Remember: look right carefully at intersections, and do not carry over assumptions from driving in India."],
["Speed and conditions","A speed limit is the maximum legal speed in suitable conditions, not a target. Slow down for rain, fog, gravel, bends, roadworks, traffic and poor visibility. Follow temporary speed limits.","ਗਤੀ ਸੀਮਾ ਵੱਧ ਤੋਂ ਵੱਧ ਕਾਨੂੰਨੀ ਗਤੀ ਹੈ। ਮੀਂਹ, ਧੁੰਦ ਜਾਂ ਖਰਾਬ ਸੜਕ 'ਤੇ ਹੌਲੀ ਚਲਾਓ।","Always read the sign. Do not assume every road has the same limit."],
["Give-way basics","Give way means the other road user should not need to stop, brake, swerve or take avoiding action because of you. If turning, give way to traffic that is not turning. A driver turning right gives way to oncoming traffic turning left.","Give way ਦਾ ਮਤਲਬ ਹੈ ਦੂਜੇ ਵਾਹਨ ਨੂੰ ਪਹਿਲਾਂ ਜਾਣ ਦਿਓ। ਸੱਜੇ ਮੁੜਦੇ ਸਮੇਂ ਸਾਹਮਣੇ ਤੋਂ ਖੱਬੇ ਮੁੜ ਰਹੇ ਵਾਹਨ ਨੂੰ ਰਸਤਾ ਦਿਓ।","Follow the exact NZTA give-way diagrams and signs. Some intersection layouts have special rules."],
["Stop and Give Way signs","At a STOP sign, come to a complete stop at the stop line. At a GIVE WAY sign, slow down and be prepared to stop; give way to traffic with priority.","STOP 'ਤੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਰੁਕੋ। GIVE WAY 'ਤੇ ਹੌਲੀ ਕਰੋ ਅਤੇ ਲੋੜ ਪਏ ਤਾਂ ਰੁਕੋ।","A rolling stop is not a complete stop."],
["Traffic lights","Red means stop. Amber means stop if you can do so safely. Green means proceed only if the intersection is clear and safe. A green signal does not remove your duty to look for pedestrians and other road users.","ਲਾਲ = ਰੁਕੋ। ਪੀਲਾ = ਜੇ ਸੁਰੱਖਿਅਤ ਹੋਵੇ ਤਾਂ ਰੁਕੋ। ਹਰਾ = ਰਸਤਾ ਸਾਫ਼ ਅਤੇ ਸੁਰੱਖਿਅਤ ਹੋਵੇ ਤਾਂ ਜਾਓ।","Do not enter an intersection if traffic ahead prevents you from clearing it."],
["Roundabouts","Slow down on approach. Give way to vehicles already on the roundabout. Choose the correct lane by signs and markings. Signal left when exiting, and watch for cyclists and motorcyclists.","ਗੋਲ ਚੌਰਾਹੇ 'ਤੇ ਹੌਲੀ ਕਰੋ। ਪਹਿਲਾਂ ਤੋਂ ਚੱਲ ਰਹੇ ਵਾਹਨਾਂ ਨੂੰ ਰਸਤਾ ਦਿਓ। ਬਾਹਰ ਨਿਕਲਦੇ ਸਮੇਂ ਖੱਬਾ ਇੰਡੀਕੇਟਰ ਲਗਾਓ।","Always follow lane arrows and road markings; do not change lanes suddenly."],
["Following distance","Use at least a 2-second following gap in normal conditions. Increase to at least 4 seconds in wet or slippery conditions. Total stopping distance includes thinking distance and braking distance.","ਆਮ ਹਾਲਤ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 2 ਸਕਿੰਟ ਦਾ ਫਾਸਲਾ ਰੱਖੋ। ਗਿੱਲੀ ਜਾਂ ਤਿਲਕਣ ਸੜਕ 'ਤੇ ਘੱਟੋ-ਘੱਟ 4 ਸਕਿੰਟ ਰੱਖੋ।","Higher speed, fatigue, poor tyres and slippery surfaces increase stopping distance."],
["Pedestrians and crossings","Slow down near pedestrian crossings, schools and shopping areas. Stop and give way to pedestrians on a pedestrian crossing. Check footpaths and cycleways when turning or crossing them.","ਪੈਦਲ ਯਾਤਰੀਆਂ ਦੇ ਕ੍ਰਾਸਿੰਗ 'ਤੇ ਰੁਕੋ ਅਤੇ ਰਸਤਾ ਦਿਓ। ਸਕੂਲਾਂ ਅਤੇ ਦੁਕਾਨਾਂ ਕੋਲ ਖਾਸ ਧਿਆਨ ਰੱਖੋ।","Look for people waiting to cross and follow crossing patrol instructions."],
["School buses and child restraints","When passing a stopped school bus picking up or dropping off children, the maximum speed is 20 km/h in either direction. Children under 7 generally need an approved child restraint, subject to legal requirements and exceptions.","ਬੱਚਿਆਂ ਨੂੰ ਚੜ੍ਹਾਉਣ ਜਾਂ ਉਤਾਰਣ ਲਈ ਰੁਕੀ ਸਕੂਲ ਬੱਸ ਕੋਲ ਦੋਵੇਂ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ 20 ਕਿਮੀ/ਘੰਟਾ ਜਾਂ ਇਸ ਤੋਂ ਘੱਟ ਚਲਾਓ।","Check the current NZTA child-restraint guidance for exact requirements and exceptions."],
["Alcohol, drugs, fatigue and phones","Do not drive impaired by alcohol, drugs, fatigue or medication. Drivers under 20 have a zero alcohol limit. Avoid hand-held mobile phone use while driving. Stop somewhere safe if sleepy.","ਸ਼ਰਾਬ, ਨਸ਼ੇ ਜਾਂ ਨੀਂਦ ਦੇ ਅਸਰ ਹੇਠ ਗੱਡੀ ਨਾ ਚਲਾਓ। ਥੱਕੇ ਹੋ ਤਾਂ ਸੁਰੱਖਿਅਤ ਥਾਂ ਰੁਕੋ।","The safest alcohol choice before driving is none. Set navigation before moving."],
["Rural roads, hazards and emergencies","Rural roads can be narrow, winding, gravel-covered and shared with stock, cyclists and heavy vehicles. Slow before bends, keep left, and never overtake unless you can see it is safe and legal. Follow roadwork and emergency instructions.","ਪਿੰਡਾਂ ਦੀਆਂ ਸੜਕਾਂ ਤੰਗ, ਮੋੜਦਾਰ ਜਾਂ ਕੰਕਰੀਟ/ਗ੍ਰੈਵਲ ਵਾਲੀਆਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੋੜ ਤੋਂ ਪਹਿਲਾਂ ਹੌਲੀ ਕਰੋ ਅਤੇ ਖੱਬੇ ਰਹੋ।","Watch for one-lane bridges, railway crossings, stock and hidden driveways."],
["Overseas licences and new residents","You must have a current valid overseas licence and meet NZTA conditions. If it is not in English, carry an acceptable translation or an international driving permit as required. The permitted time depends on your last arrival date. Check NZTA before driving.","ਵਿਦੇਸ਼ੀ ਲਾਇਸੈਂਸ ਨਾਲ ਗੱਡੀ ਚਲਾਉਣ ਲਈ NZTA ਦੀਆਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ। ਲਾਇਸੈਂਸ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਨਾ ਹੋਵੇ ਤਾਂ ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਅਨੁਵਾਦ ਜਾਂ IDP ਦੀ ਲੋੜ ਹੋ ਸਕਦੀ ਹੈ।","NZTA says the overseas car-licence period is 18 months for people last arriving before 1 November 2026, and 12 months for people last arriving on or after that date. Rules can change; check the official page."]
];

const questions = [
["Basics","Which side of the road do vehicles drive on in New Zealand?",["Right","Left","Either side","Middle"],1,"New Zealand drives on the left. Keep left unless passing or directed otherwise."],
["Basics","Where is the steering wheel normally positioned in a New Zealand car?",["Left","Right","Middle","At the back"],1,"Most New Zealand cars have the steering wheel on the right."],
["Speed","A speed limit is:",["A target speed","The maximum legal speed in suitable conditions","The minimum speed","Only advice"],1,"A speed limit is a maximum. You may need to drive slower."],
["Speed","A stopped school bus is picking up or dropping off children. What is the maximum speed when passing?",["10 km/h","20 km/h","30 km/h","50 km/h"],1,"Pass at 20 km/h or less in either direction."],
["Speed","When approaching roadworks with a temporary speed limit, you must:",["Ignore it if no workers are visible","Obey the temporary limit","Follow the car ahead","Only slow if a worker waves"],1,"Temporary speed limits and traffic-control instructions must be obeyed."],
["Following","What following gap should you use in normal conditions?",["1 second","At least 2 seconds","At least 8 seconds","No gap"],1,"Use at least a 2-second gap in normal conditions."],
["Following","What following gap should you use in wet or slippery conditions?",["1 second","2 seconds","At least 4 seconds","No change"],2,"Increase to at least 4 seconds in wet or slippery conditions."],
["Following","Stopping distance includes:",["Only braking distance","Thinking distance and braking distance","Only reaction time","Tyre length"],1,"Stopping distance is made up of thinking distance plus braking distance."],
["Intersections","If you are turning, you generally give way to:",["Traffic that is not turning","Only trucks","Vehicles behind you","Nobody"],0,"Turning traffic generally gives way to traffic that is not turning."],
["Intersections","You are turning right and an oncoming vehicle is turning left. Who gives way?",["The left-turning vehicle","The right-turning vehicle","The faster vehicle","Neither"],1,"The driver turning right gives way to oncoming traffic turning left."],
["Intersections","At an uncontrolled intersection, in general, give way to traffic coming from:",["Left","Right","Behind","The largest road only"],1,"The general rule is give way to your right, subject to other specific rules."],
["Intersections","At a STOP sign you must:",["Slow only","Stop completely","Stop only if another car appears","Sound the horn"],1,"A STOP sign requires a complete stop at the stop line or required position."],
["Intersections","A GIVE WAY sign means:",["You always have priority","Slow down and give way; stop if necessary","Accelerate","Stop for 10 seconds"],1,"You must give way to road users with priority."],
["Intersections","You should enter an intersection only when:",["The light is green","There is room to clear it safely","The car behind is close","You have sounded the horn"],1,"Do not enter if traffic ahead will leave you blocking the intersection."],
["Traffic lights","A red traffic signal means:",["Proceed carefully","Stop","Turn left","Speed up"],1,"Red means stop."],
["Traffic lights","At an amber signal, you should:",["Always accelerate","Stop if you can do so safely","Never stop","Reverse"],1,"Stop if you can do so safely."],
["Traffic lights","A green signal means:",["Go without looking","Proceed if safe and the intersection is clear","Pedestrians never have priority","Speed up"],1,"Green does not remove your responsibility to check that it is safe."],
["Roundabouts","When approaching a roundabout, you generally give way to:",["Vehicles already on it","Vehicles behind you","Parked vehicles","Nobody"],0,"Give way to traffic already on the roundabout."],
["Roundabouts","When should you signal left at a roundabout?",["When exiting","Only after exiting","Never","Only at night"],0,"Signal left when exiting, following the road rules and lane markings."],
["Signs","A red eight-sided sign means:",["Give Way","STOP","No parking","One way"],1,"The red octagonal sign is STOP."],
["Signs","A triangular Give Way sign means:",["You have priority","You must give way","Road closed","No pedestrians"],1,"Slow down and give way; stop if necessary."],
["Signs","Warning signs are mainly used to:",["Alert you to hazards ahead","Set parking fees","Permit speeding","Show a compulsory stop"],0,"Warning signs alert drivers to hazards or changes ahead."],
["Vulnerable road users","At a pedestrian crossing, you must:",["Stop and give way to pedestrians on it","Sound the horn","Drive around people","Accelerate"],0,"Stop and give way to pedestrians on the crossing."],
["Vulnerable road users","Before turning across a cycle lane, you should:",["Check mirrors and blind spots for cyclists","Turn without looking","Only sound the horn","Move suddenly"],0,"Check for cyclists before crossing their path."],
["Vulnerable road users","When passing a cyclist, you should:",["Leave plenty of space","Pass as closely as possible","Force them off the road","Follow closely"],0,"Give cyclists plenty of room."],
["Children","When passing a stopped school bus picking up or dropping off children, the limit applies:",["Only behind it","Only if children are visible","In both directions","Only in a 50 zone"],2,"The 20 km/h limit applies in both directions."],
["Alcohol","What is the alcohol limit for drivers under 20?",["Zero alcohol","One drink","Two drinks","Same as all adults"],0,"Drivers under 20 have a zero alcohol limit."],
["Fatigue","If you feel sleepy while driving, you should:",["Open a window and continue","Stop somewhere safe and rest","Drive faster","Turn up music"],1,"Stop safely and rest. Do not continue when dangerously tired."],
["Mobile phone","When should you set your navigation destination?",["Before driving","While moving","At a crossing","While turning"],0,"Set navigation before you start driving."],
["Night driving","When should you dip high-beam headlights?",["When they could dazzle others","Never","Only in towns","When following closely"],0,"Dip headlights to avoid dazzling oncoming drivers and drivers ahead."],
["Safety","Before moving away from the kerb, you should:",["Check mirrors, blind spots and signal as needed","Move immediately","Only check rear-view mirror","Sound horn"],0,"Check for traffic, cyclists and pedestrians before moving."],
["Safety","Why should seatbelts be worn?",["They reduce injury risk","They improve fuel economy","They increase speed","Only for motorways"],0,"Seatbelts help protect occupants in a crash."],
["Hazards","On a blind rural bend, you should:",["Slow down and keep left","Move to the centre","Overtake","Accelerate"],0,"You must be able to stop safely if a hazard appears."],
["Hazards","When approaching a one-lane bridge, you should:",["Read priority signs and give way as required","Assume you always have priority","Race across","Stop in the middle"],0,"Follow the priority signs at one-lane bridges."],
["Hazards","At a railway crossing, you should:",["Obey signals and barriers and check carefully","Drive around lowered barriers","Stop on the tracks","Ignore warning bells"],0,"Never cross when signals or barriers tell you to stop."],
["Hazards","If an emergency vehicle approaches with flashing lights and siren, you should:",["Make way safely","Race it","Stop in the middle of the road","Follow closely"],0,"Give way and move safely out of its path without creating another hazard."],
["New residents","Before driving on an overseas licence, you should:",["Assume it is valid forever","Check NZTA eligibility, validity and time limits","Ask only a friend","Drive without carrying it"],1,"Overseas licence use has conditions and time limits."],
["New residents","If an overseas licence is not in English, what may be required?",["Nothing","An acceptable translation or international driving permit","A bank statement","A New Zealand passport"],1,"NZTA requires an acceptable translation or IDP when applicable."],
["New residents","If you last arrived in New Zealand on or after 1 November 2026, the overseas car licence period is generally:",["6 months","12 months","18 months","24 months"],1,"NZTA's current rule is 12 months for arrivals on or after 1 November 2026."],
["Parking","Before opening a car door into traffic, you should:",["Check for cyclists and vehicles","Open it quickly","Only check the dashboard","Leave it open"],0,"Check before opening a door so you do not endanger passing road users."],
["Weather","If glare makes it difficult to see, you should:",["Slow down and increase caution","Drive faster","Close your eyes briefly","Follow closely"],0,"Reduce speed and increase caution when visibility is poor."],
["Road markings","A solid centre line generally indicates:",["There are restrictions on crossing it","You may always overtake","The road is one-way","Parking is allowed"],0,"Solid lines restrict crossing. Follow the exact marking and signs."],
["Buses","On roads with a speed limit of 60 km/h or less, you should generally give way to a bus leaving a bus stop when:",["It indicates for at least 3 seconds","It flashes headlights","It sounds its horn","It moves without indicating"],0,"NZTA says give way to buses indicating for at least 3 seconds when leaving stops on roads with a 60 km/h or lower limit."],
["Road definition","Which can legally be a road under New Zealand road law?",["Only sealed streets","Beaches, bridges, car parks and motorways can be roads","Only motorways","Only public highways"],1,"The legal definition of road can include beaches, bridges, car parks, streets and motorways."],
["Night driving","At night, you must be able to:",["Stop within the clear distance you can see ahead","Drive faster than daytime","Look only at headlights","Use high beam at all times"],0,"Drive at a speed that lets you stop within the clear distance you can see."],
["Vehicle checks","Before driving, what should you check?",["Tyres and lights","Mirrors and windows","Seatbelt and vehicle condition","All of these"],3,"A basic vehicle check helps identify problems before travelling."],
["Parking","You must not park where you:",["Block a driveway or create a danger","Are in a marked legal park","Follow a parking sign","Use a permitted space"],0,"Do not block driveways or park where prohibited or unsafe."],
["Hazards","On loose gravel, you should:",["Reduce speed and avoid sudden actions","Drive at maximum speed","Brake sharply in every corner","Follow closely"],0,"Gravel reduces grip. Smooth, gentle driving is safer."],
["Give way","Giving way means the other road user should not have to:",["Stop, brake, swerve or take avoiding action","Use an indicator","Drive at night","Use a seatbelt"],0,"That is the practical meaning of giving way in NZTA guidance."]
];



// Additional original SVG learning diagrams. These are simplified illustrations, not legal diagrams.

function scenarioSvg(kind){
 const common=`<rect width="340" height="210" rx="14" fill="#e8f0e8"/><text x="170" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#263746">NEW ZEALAND — KEEP LEFT</text>`;
 const car=(x,y,color="#2479bd",rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-15" y="-25" width="30" height="50" rx="8" fill="${color}" stroke="white" stroke-width="2"/><rect x="-10" y="-16" width="20" height="12" rx="3" fill="#bde1ef"/><rect x="-10" y="8" width="20" height="9" rx="3" fill="#bde1ef"/></g>`;
 const road=(x=0,y=65,w=340,h=80)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#59636c"/><path d="M${x} ${y+h/2}H${x+w}" stroke="white" stroke-width="2" stroke-dasharray="12 9"/>`;
 let art='';
 if(kind==='indicator') art=`${road(0,73,340,76)}<path d="M0 111H340" stroke="white" stroke-width="2" stroke-dasharray="12 9"/><path d="M265 73V25H340" fill="none" stroke="#59636c" stroke-width="48"/><path d="M265 73V25H340" fill="none" stroke="white" stroke-width="2" stroke-dasharray="10 8"/><path d="M205 111H245" stroke="#f4c542" stroke-width="5"/><path d="M235 101L247 111L235 121" fill="none" stroke="#f4c542" stroke-width="5"/>${car(165,111)}<text x="165" y="166" text-anchor="middle" font-size="12" fill="#243342" font-weight="700">Signal at least 3 seconds before turn</text><text x="286" y="42" font-size="10" fill="#243342">Your turn</text>`;
 if(kind==='roundabout-straight') art=`<circle cx="170" cy="111" r="54" fill="#59636c"/><circle cx="170" cy="111" r="24" fill="#91b77e" stroke="white" stroke-width="2"/><path d="M170 210V166Q170 165 170 160" stroke="#59636c" stroke-width="46" fill="none"/><path d="M170 57V0" stroke="#59636c" stroke-width="46"/><path d="M170 210V166C140 151 116 132 116 112C116 81 140 58 170 58V0" fill="none" stroke="#f4c542" stroke-width="5" stroke-dasharray="7 5"/><path d="M160 18L170 4L180 18" fill="none" stroke="#f4c542" stroke-width="4"/><text x="245" y="112" font-size="10" fill="#263746">Exit before</text><text x="245" y="125" font-size="10" fill="#263746">your exit</text><text x="170" y="199" text-anchor="middle" font-size="10" fill="white">Approach</text><text x="170" y="145" text-anchor="middle" font-size="9" fill="white">CLOCKWISE</text>`;
 if(kind==='roundabout-left') art=`<circle cx="170" cy="112" r="54" fill="#59636c"/><circle cx="170" cy="112" r="24" fill="#91b77e" stroke="white" stroke-width="2"/><path d="M170 210V166Q170 145 150 130Q132 112 116 112H0" stroke="#59636c" stroke-width="46" fill="none"/><path d="M170 210V166Q170 145 150 130Q132 112 116 112H0" stroke="#f4c542" stroke-width="5" fill="none" stroke-dasharray="7 5"/><path d="M18 102L0 112L18 122" stroke="#f4c542" stroke-width="4" fill="none"/><text x="170" y="199" text-anchor="middle" font-size="10" fill="white">Signal left before entering</text><text x="75" y="76" font-size="10" fill="#263746">First exit</text>`;
 if(kind==='roundabout-right') art=`<circle cx="170" cy="112" r="54" fill="#59636c"/><circle cx="170" cy="112" r="24" fill="#91b77e" stroke="white" stroke-width="2"/><path d="M170 210V166Q170 165 170 160" stroke="#59636c" stroke-width="46" fill="none"/><path d="M224 112H340" stroke="#59636c" stroke-width="46"/><path d="M170 210V166C140 151 116 132 116 112C116 81 140 58 170 58C201 58 224 81 224 112H340" fill="none" stroke="#f4c542" stroke-width="5" stroke-dasharray="7 5"/><path d="M325 102L340 112L325 122" fill="none" stroke="#f4c542" stroke-width="4"/><text x="170" y="199" text-anchor="middle" font-size="10" fill="white">Signal right on approach</text><text x="270" y="76" font-size="10" fill="#263746">Signal left before exit</text><text x="170" y="145" text-anchor="middle" font-size="9" fill="white">CLOCKWISE</text>`;
 if(kind==='merge') art=`<path d="M0 82H340M0 140H340" stroke="#59636c" stroke-width="48"/><path d="M0 111H340" stroke="white" stroke-width="2" stroke-dasharray="12 9"/><path d="M0 192L160 140" stroke="#59636c" stroke-width="42" fill="none"/><path d="M0 192L160 140" stroke="white" stroke-width="2" stroke-dasharray="10 8" fill="none"/><path d="M90 165L170 137L245 111" stroke="#f4c542" stroke-width="4" fill="none" stroke-dasharray="7 5"/><path d="M230 104L247 110L234 122" stroke="#f4c542" stroke-width="4" fill="none"/>${car(115,111)}${car(190,111,"#d78a32")}<text x="170" y="25" text-anchor="middle" font-size="12" fill="#263746" font-weight="700">ZIP MERGE: one from each lane</text>`;
 if(kind==='onramp') art=`${road(0,55,340,105)}<path d="M0 200L170 160L225 160" stroke="#59636c" stroke-width="42" fill="none"/><path d="M0 200L170 160L225 160" stroke="white" stroke-width="2" stroke-dasharray="10 8" fill="none"/><path d="M40 188L155 161L235 110" stroke="#f4c542" stroke-width="5" fill="none" stroke-dasharray="8 5"/><path d="M222 103L239 106L232 122" stroke="#f4c542" stroke-width="4" fill="none"/>${car(110,111)}${car(260,111,"#d78a32")}<text x="170" y="25" text-anchor="middle" font-size="12" fill="#263746" font-weight="700">MATCH SPEED • SIGNAL • GAP</text>`;
 if(kind==='offramp') art=`${road(0,55,340,105)}<path d="M210 160Q235 175 270 205" stroke="#59636c" stroke-width="42" fill="none"/><path d="M210 160Q235 175 270 205" stroke="white" stroke-width="2" stroke-dasharray="10 8" fill="none"/><path d="M170 111H220Q244 111 260 145L282 184" stroke="#f4c542" stroke-width="5" fill="none" stroke-dasharray="8 5"/><path d="M273 170L284 188L265 184" stroke="#f4c542" stroke-width="4" fill="none"/>${car(170,111)}<text x="170" y="25" text-anchor="middle" font-size="12" fill="#263746" font-weight="700">SIGNAL LEFT • TAKE EXIT LANE</text>`;
 if(kind==='lanechange') art=`${road(0,58,340,100)}<path d="M0 108H340" stroke="white" stroke-width="2" stroke-dasharray="12 9"/><path d="M145 132Q175 102 215 82" stroke="#f4c542" stroke-width="5" fill="none" stroke-dasharray="7 5"/><path d="M202 82L220 79L214 97" stroke="#f4c542" stroke-width="4" fill="none"/>${car(145,132)}${car(220,80,"#d78a32")}<text x="170" y="25" text-anchor="middle" font-size="12" fill="#263746" font-weight="700">MIRRORS • SIGNAL 3 SEC • HEAD CHECK</text>`;
 if(kind==='blindspot') art=`<rect x="0" y="45" width="340" height="120" fill="#59636c"/><path d="M0 105H340" stroke="white" stroke-width="2" stroke-dasharray="12 9"/><path d="M110 70L70 45L35 75L95 120Z M230 70L270 45L305 75L245 120Z" fill="#e45b5b" opacity=".65"/><path d="M110 70L70 45L35 75L95 120Z M230 70L270 45L305 75L245 120Z" stroke="#a52626" stroke-width="2"/>${car(170,105)}${car(72,70,"#d78a32")}<text x="170" y="25" text-anchor="middle" font-size="12" fill="#263746" font-weight="700">RED AREAS = BLIND ZONES</text><text x="170" y="188" text-anchor="middle" font-size="11" fill="#263746">Look over shoulder before moving across</text>`;
 if(kind==='headcheck') art=`${road(0,60,340,110)}${car(120,112)}${car(235,112,"#d78a32")}<path d="M145 86Q180 48 216 78" fill="none" stroke="#f4c542" stroke-width="4" stroke-dasharray="6 4"/><path d="M205 67L220 80L202 84" fill="none" stroke="#f4c542" stroke-width="4"/><text x="170" y="25" text-anchor="middle" font-size="12" fill="#263746" font-weight="700">CHECK THE SIDE YOU'RE MOVING TOWARDS</text><text x="170" y="193" text-anchor="middle" font-size="11" fill="#263746">A quick shoulder check, then move only if clear</text>`;
 return `<svg viewBox="0 0 340 210" role="img" aria-label="${kind} road situation diagram">${common}${art}</svg>`;
}
const visualQuestions = [
 {topic:"Indicating",prompt:"You are approaching the street you intend to turn into. When should you indicate?",options:["At least 3 seconds before turning, when your intention is clear","Only as you start turning","After you have started turning","Indicate far in advance even before passing other possible turns"],answer:0,ex:"Signal for at least 3 seconds before turning. Choose a point where your signal clearly relates to the turn you intend to make; do not leave it until the manoeuvre has begun.",pa:"ਮੁੜਨ ਤੋਂ ਘੱਟੋ-ਘੱਟ 3 ਸਕਿੰਟ ਪਹਿਲਾਂ ਇੰਡੀਕੇਟਰ ਦਿਓ। ਅਜਿਹੇ ਸਮੇਂ ਦਿਓ ਜਦੋਂ ਦੂਜਿਆਂ ਨੂੰ ਸਪੱਸ਼ਟ ਹੋਵੇ ਕਿ ਤੁਸੀਂ ਕਿਹੜੀ ਗਲੀ ਵਿੱਚ ਮੁੜਨਾ ਚਾਹੁੰਦੇ ਹੋ।",diagram:"indicator"},
 {topic:"Roundabout — straight ahead",prompt:"You are going straight through a roundabout. What should you do?",options:["Indicate right before entering","Do not indicate on approach; indicate left as you pass the exit before yours","Indicate left before entering","Do not indicate at any time"],answer:1,ex:"For straight ahead, do not signal on approach. The dashed yellow line shows your route, not a road marking. Travel clockwise around the central island. Signal left as you pass the exit before the one you want. Give way to traffic that will cross your path from your right.",pa:"ਸਿੱਧਾ ਜਾਣ ਲਈ ਦਾਖਲ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਇੰਡੀਕੇਟਰ ਨਾ ਦਿਓ। ਆਪਣੇ ਨਿਕਾਸ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੇ ਨਿਕਾਸ ਨੂੰ ਪਾਰ ਕਰਦੇ ਸਮੇਂ ਖੱਬਾ ਇੰਡੀਕੇਟਰ ਦਿਓ। ਸੱਜੇ ਪਾਸੇ ਤੋਂ ਆਉਣ ਵਾਲੇ ਟ੍ਰੈਫਿਕ ਨੂੰ ਰਸਤਾ ਦਿਓ।",diagram:"roundabout-straight"},
 {topic:"Roundabout — first exit",prompt:"You are taking the first exit to the left at a roundabout. What should you do?",options:["Signal left as you approach, use the appropriate lane and give way as required","Signal right as you approach","Do not signal until after exiting","Stop inside the roundabout"],answer:0,ex:"For a left turn at the first exit, signal left on approach. Choose the lane indicated by signs or road markings and give way to traffic that will cross your path from the right.",pa:"ਪਹਿਲੇ ਨਿਕਾਸ ਤੋਂ ਖੱਬੇ ਮੁੜਨ ਲਈ ਨੇੜੇ ਆਉਂਦੇ ਸਮੇਂ ਖੱਬਾ ਇੰਡੀਕੇਟਰ ਦਿਓ। ਸੰਕੇਤਾਂ ਜਾਂ ਸੜਕ ਦੇ ਨਿਸ਼ਾਨਾਂ ਅਨੁਸਾਰ ਲੇਨ ਚੁਣੋ ਅਤੇ ਸੱਜੇ ਪਾਸੇ ਤੋਂ ਰਸਤਾ ਕੱਟਣ ਵਾਲੇ ਟ੍ਰੈਫਿਕ ਨੂੰ ਰਸਤਾ ਦਿਓ।",diagram:"roundabout-left"},
 {topic:"Roundabout — right turn",prompt:"You are travelling more than halfway around the roundabout. Which signal sequence is correct?",options:["Left on approach, then right","No signal at all","Right on approach, then left as you pass the exit before yours","Hazard lights throughout"],answer:2,ex:"Travel clockwise around the central island. Signal right on approach and while going around; signal left as you pass the exit before the one you intend to take. The dashed yellow line shows your route, not a road marking. Follow lane arrows and signs.",pa:"ਅੰਦਰ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਸੱਜਾ ਇੰਡੀਕੇਟਰ ਦਿਓ ਅਤੇ ਗੋਲ ਚੌਰਾਹੇ ਵਿੱਚ ਸੱਜਾ ਸੰਕੇਤ ਜਾਰੀ ਰੱਖੋ। ਆਪਣੇ ਨਿਕਾਸ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੇ ਨਿਕਾਸ ਨੂੰ ਪਾਰ ਕਰਦੇ ਸਮੇਂ ਖੱਬਾ ਇੰਡੀਕੇਟਰ ਦਿਓ।",diagram:"roundabout-right"},
 {topic:"Merging",prompt:"Two lanes are merging into one and there are no signs giving one lane priority. What is the best way to merge?",options:["The faster vehicle always goes first","Use a zip merge — one vehicle from each lane in turn","The left lane must stop and wait for all right-lane traffic","Race to the front"],answer:1,ex:"Merge like a zip: vehicles from each lane take turns. Leave enough space and avoid forcing your way in.",pa:"ਜ਼ਿਪ ਵਾਂਗ ਮਿਲੋ: ਦੋਵੇਂ ਲੇਨਾਂ ਤੋਂ ਵਾਰੀ-ਵਾਰੀ ਇੱਕ-ਇੱਕ ਵਾਹਨ ਅੱਗੇ ਜਾਵੇ। ਕਾਫ਼ੀ ਜਗ੍ਹਾ ਰੱਖੋ ਅਤੇ ਜ਼ਬਰਦਸਤੀ ਨਾ ਘੁਸੋ।",diagram:"merge"},
 {topic:"Motorway entry",prompt:"You are on a motorway on-ramp. What is the safest correct approach?",options:["Stop at the end of the ramp and wait for a complete gap","Accelerate to match motorway traffic, signal right for at least 3 seconds and enter a safe gap","Enter slowly without indicating","Force traffic in the left lane to brake"],answer:1,ex:"Use the length of the on-ramp to adjust speed to motorway traffic. Signal right for at least 3 seconds, choose a safe gap and merge without a sharp angle.",pa:"ਆਨ-ਰੈਂਪ ਦੀ ਪੂਰੀ ਲੰਬਾਈ ਵਰਤ ਕੇ ਆਪਣੀ ਗਤੀ ਹਾਈਵੇ ਦੇ ਟ੍ਰੈਫਿਕ ਨਾਲ ਮਿਲਾਓ। ਘੱਟੋ-ਘੱਟ 3 ਸਕਿੰਟ ਸੱਜਾ ਇੰਡੀਕੇਟਰ ਦਿਓ, ਸੁਰੱਖਿਅਤ ਖਾਲੀ ਥਾਂ ਚੁਣੋ ਅਤੇ ਆਰਾਮ ਨਾਲ ਮਿਲੋ।",diagram:"onramp"},
 {topic:"Motorway exit",prompt:"You want to leave the motorway at the next exit. What should you do?",options:["Brake hard in the motorway lane","Signal left for at least 3 seconds, move into the left lane in good time and follow the exit lane","Turn across lanes at the last moment","Slow to exit speed before reaching the off-ramp"],answer:1,ex:"Watch for exit signs. Signal left for at least 3 seconds, move into the left-hand lane as soon as possible, keep with traffic flow until on the off-ramp, then adjust speed.",pa:"ਨਿਕਾਸ ਦੇ ਸੰਕੇਤ ਪਹਿਲਾਂ ਦੇਖੋ। ਘੱਟੋ-ਘੱਟ 3 ਸਕਿੰਟ ਖੱਬਾ ਇੰਡੀਕੇਟਰ ਦਿਓ ਅਤੇ ਸਮੇਂ ਸਿਰ ਖੱਬੀ ਲੇਨ ਵਿੱਚ ਆਓ। ਆਫ਼-ਰੈਂਪ 'ਤੇ ਪਹੁੰਚਣ ਤੱਕ ਟ੍ਰੈਫਿਕ ਦੇ ਵਹਾਅ ਨਾਲ ਚੱਲੋ, ਫਿਰ ਗਤੀ ਘਟਾਓ।",diagram:"offramp"},
 {topic:"Changing lanes",prompt:"Before changing one lane to the right, what sequence should you follow?",options:["Signal and move immediately","Check mirrors, signal for at least 3 seconds, check the blind spot over your shoulder, then move only if safe","Only check the rear-view mirror","Turn the wheel first, then signal"],answer:1,ex:"Check mirrors, signal for at least 3 seconds before changing lanes, and look over your shoulder to check the blind spot. Never change lanes suddenly.",pa:"ਸ਼ੀਸ਼ੇ ਚੈੱਕ ਕਰੋ, ਲੇਨ ਬਦਲਣ ਤੋਂ ਘੱਟੋ-ਘੱਟ 3 ਸਕਿੰਟ ਪਹਿਲਾਂ ਇੰਡੀਕੇਟਰ ਦਿਓ, ਮੋਢੇ ਉੱਤੇ ਵੇਖ ਕੇ ਬਲਾਈਂਡ ਸਪਾਟ ਚੈੱਕ ਕਰੋ, ਫਿਰ ਸੁਰੱਖਿਅਤ ਹੋਵੇ ਤਾਂ ਹੀ ਲੇਨ ਬਦਲੋ।",diagram:"lanechange"},
 {topic:"Blind spots",prompt:"Your mirror looks clear, but a car may be beside you in the blind spot. What should you do?",options:["Trust the mirror and move","Sound the horn and move","Make a quick shoulder check on the side you intend to move towards","Speed up without checking"],answer:2,ex:"Mirrors do not show every area beside your vehicle. A quick shoulder check helps you see vehicles hidden in the blind spot before moving across.",pa:"ਸ਼ੀਸ਼ੇ ਗੱਡੀ ਦੇ ਨਾਲ ਵਾਲਾ ਹਰ ਹਿੱਸਾ ਨਹੀਂ ਦਿਖਾਉਂਦੇ। ਲੇਨ ਬਦਲਣ ਤੋਂ ਪਹਿਲਾਂ ਜਿਸ ਪਾਸੇ ਜਾਣਾ ਹੈ, ਉਸ ਮੋਢੇ ਉੱਤੇ ਜਲਦੀ ਨਾਲ ਪਿੱਛੇ ਵੇਖੋ।",diagram:"blindspot"},
 {topic:"Moving off",prompt:"You are parked at the kerb and want to move into the traffic lane. What should you do?",options:["Indicate and pull out immediately","Check mirrors and blind spot, signal for at least 3 seconds, then move when safe","Only check the rear-view mirror","Wait for another driver to flash headlights"],answer:1,ex:"Check for vehicles, cyclists and pedestrians. Signal for at least 3 seconds before moving out, and only move when there is a safe gap.",pa:"ਵਾਹਨਾਂ, ਸਾਈਕਲ ਸਵਾਰਾਂ ਅਤੇ ਪੈਦਲ ਯਾਤਰੀਆਂ ਨੂੰ ਚੈੱਕ ਕਰੋ। ਸੜਕ ਵਿੱਚ ਆਉਣ ਤੋਂ ਘੱਟੋ-ਘੱਟ 3 ਸਕਿੰਟ ਪਹਿਲਾਂ ਇੰਡੀਕੇਟਰ ਦਿਓ ਅਤੇ ਸੁਰੱਖਿਅਤ ਖਾਲੀ ਥਾਂ ਹੋਵੇ ਤਾਂ ਹੀ ਨਿਕਲੋ।",diagram:"headcheck"}
];

const extraVisuals = [
  {
    title:"Choosing a lane and keeping left", icon:"🛣️",
    svg:`<svg viewBox="0 0 320 190" role="img" aria-label="Two-way road with vehicles keeping to the left side"><rect width="320" height="190" rx="14" fill="#dcebdc"/><rect x="20" y="8" width="280" height="174" rx="8" fill="#59636c"/><path d="M160 8V182" stroke="white" stroke-width="3" stroke-dasharray="14 10"/><path d="M88 135V73m0 0-12 14m12-14 12 14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M232 55v62m0 0-12-14m12 14 12-14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="55" y="105" width="66" height="34" rx="8" fill="#2479bd" stroke="white" stroke-width="3"/><rect x="199" y="48" width="66" height="34" rx="8" fill="#e0a13b" stroke="white" stroke-width="3"/><text x="160" y="175" text-anchor="middle" fill="white" font-size="10">Keep left • pass only when safe and legal</text></svg>`,
    en:"New Zealand traffic keeps left. Stay in your lane and only cross the centre line to pass when the road markings and visibility allow it.",
    pa:"ਨਿਊਜ਼ੀਲੈਂਡ ਵਿੱਚ ਖੱਬੇ ਪਾਸੇ ਚਲੋ। ਆਪਣੀ ਲੇਨ ਵਿੱਚ ਰਹੋ ਅਤੇ ਸਿਰਫ਼ ਸੁਰੱਖਿਅਤ ਤੇ ਕਾਨੂੰਨੀ ਹੋਣ 'ਤੇ ਹੀ ਓਵਰਟੇਕ ਕਰੋ."
  },
  {
    title:"Roundabout approach and exit", icon:"🔄",
    svg:`<svg viewBox="0 0 320 190" role="img" aria-label="Top-down roundabout with circulating arrows and an exit"><rect width="320" height="190" rx="14" fill="#e3eee4"/><path d="M0 78H320M125 0V190" stroke="#59636c" stroke-width="48"/><circle cx="160" cy="95" r="47" fill="#59636c" stroke="#fff" stroke-width="3"/><circle cx="160" cy="95" r="20" fill="#83b77a"/><path d="M138 60a39 39 0 0 1 52 8m0 0-13-2m13 2-3-13M183 130a39 39 0 0 1-52-8m0 0 13 2m-13-2 3 13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M160 176V143" stroke="#f6c84b" stroke-width="5"/><text x="160" y="16" text-anchor="middle" fill="#1e2933" font-size="10" font-weight="bold">APPROACH SLOWLY</text><text x="250" y="65" fill="#1e2933" font-size="10">Exit</text></svg>`,
    en:"Reduce speed on approach. Read lane arrows and signs before entering. Give way as required and signal left when leaving the roundabout.",
    pa:"ਗੋਲ ਚੌਰਾਹੇ ਦੇ ਨੇੜੇ ਗਤੀ ਘਟਾਓ। ਦਾਖਲ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਲੇਨ ਦੇ ਤੀਰ ਅਤੇ ਸੰਕੇਤ ਪੜ੍ਹੋ। ਬਾਹਰ ਨਿਕਲਦੇ ਸਮੇਂ ਖੱਬਾ ਇੰਡੀਕੇਟਰ ਦਿਓ।"
  },
  {
    title:"Pedestrian crossing", icon:"🚶",
    svg:`<svg viewBox="0 0 320 190" role="img" aria-label="Pedestrian zebra crossing with a stopped vehicle"><rect width="320" height="190" rx="14" fill="#dcebdc"/><rect x="0" y="42" width="320" height="106" fill="#59636c"/><path d="M0 95H320" stroke="#fff" stroke-width="2" stroke-dasharray="12 10"/><g fill="white"><rect x="120" y="44" width="12" height="102"/><rect x="143" y="44" width="12" height="102"/><rect x="166" y="44" width="12" height="102"/><rect x="189" y="44" width="12" height="102"/></g><rect x="34" y="70" width="66" height="32" rx="8" fill="#2479bd" stroke="white" stroke-width="3"/><circle cx="252" cy="77" r="8" fill="#222"/><path d="M252 86v24m0-16-10 10m10-10 10 10m-10 6-9 15m9-15 9 15" stroke="#222" stroke-width="5" stroke-linecap="round"/><text x="160" y="174" text-anchor="middle" fill="#26323c" font-size="11">Look for people waiting to cross</text></svg>`,
    en:"Approach crossings carefully. Stop and give way to pedestrians on the crossing. Check for people waiting and obey any school patrol instructions.",
    pa:"ਪੈਦਲ ਕ੍ਰਾਸਿੰਗ ਕੋਲ ਧਿਆਨ ਨਾਲ ਪਹੁੰਚੋ। ਕ੍ਰਾਸਿੰਗ 'ਤੇ ਪੈਦਲ ਯਾਤਰੀਆਂ ਨੂੰ ਰਸਤਾ ਦਿਓ। ਉਡੀਕ ਕਰ ਰਹੇ ਲੋਕਾਂ ਅਤੇ ਸਕੂਲ ਪੈਟਰੋਲ ਦੇ ਨਿਰਦੇਸ਼ਾਂ 'ਤੇ ਧਿਆਨ ਦਿਓ।"
  },
  {
    title:"Road markings", icon:"〰️",
    svg:`<svg viewBox="0 0 320 190" role="img" aria-label="Road surface showing dashed centre line, solid edge line and double yellow no stopping lines"><rect width="320" height="190" rx="14" fill="#59636c"/><path d="M160 0V190" stroke="white" stroke-width="4" stroke-dasharray="18 13"/><path d="M18 0V190M302 0V190" stroke="white" stroke-width="4"/><path d="M235 0V190M245 0V190" stroke="#f4d34e" stroke-width="4"/><text x="80" y="28" fill="white" font-size="11" text-anchor="middle">Centre marking</text><text x="240" y="28" fill="#ffe77a" font-size="11" text-anchor="middle">Yellow lines</text><text x="160" y="174" fill="white" font-size="10" text-anchor="middle">Read signs and line type before manoeuvring</text></svg>`,
    en:"Road lines communicate where you may position, cross or stop. Never assume a broken line gives permission if visibility, signs or other rules make the manoeuvre unsafe or prohibited.",
    pa:"ਸੜਕ ਦੀਆਂ ਲਾਈਨਾਂ ਦੱਸਦੀਆਂ ਹਨ ਕਿ ਕਿੱਥੇ ਚਲਣਾ, ਲਾਈਨ ਪਾਰ ਕਰਨੀ ਜਾਂ ਰੁਕਣਾ ਹੈ। ਸਿਰਫ਼ ਟੁੱਟੀ ਲਾਈਨ ਦੇਖ ਕੇ ਇਹ ਨਾ ਮੰਨੋ ਕਿ ਹਰ ਹਾਲਤ ਵਿੱਚ ਓਵਰਟੇਕ ਕਰਨਾ ਸੁਰੱਖਿਅਤ ਜਾਂ ਕਾਨੂੰਨੀ ਹੈ।"
  },
  {
    title:"Parking beside the kerb", icon:"🅿️",
    svg:`<svg viewBox="0 0 320 190" role="img" aria-label="Top-down parallel parked car beside a kerb with clearance"><rect width="320" height="190" rx="14" fill="#dcebdc"/><rect x="0" y="28" width="320" height="134" fill="#59636c"/><path d="M0 28H320" stroke="#eee" stroke-width="8"/><path d="M20 62H300" stroke="white" stroke-width="2" stroke-dasharray="10 8"/><rect x="98" y="73" width="124" height="52" rx="13" fill="#2479bd" stroke="white" stroke-width="3"/><rect x="112" y="80" width="38" height="38" rx="7" fill="#b9d9ea"/><rect x="170" y="80" width="38" height="38" rx="7" fill="#b9d9ea"/><text x="160" y="149" text-anchor="middle" fill="white" font-size="10">Park only where permitted</text></svg>`,
    en:"Check signs, road markings, driveways, crossings and visibility before parking. Do not obstruct access or create a hazard. Follow any time limits and restrictions.",
    pa:"ਪਾਰਕ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸੰਕੇਤ, ਸੜਕ ਦੀਆਂ ਲਾਈਨਾਂ, ਡਰਾਈਵਵੇਅ ਅਤੇ ਦਿੱਖ ਜਾਂਚੋ। ਰਸਤਾ ਨਾ ਰੋਕੋ ਅਤੇ ਪਾਰਕਿੰਗ ਦੀਆਂ ਪਾਬੰਦੀਆਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।"
  },
  {
    title:"Motorway merging", icon:"🚗",
    svg:`<svg viewBox="0 0 320 190" role="img" aria-label="Motorway with an entry lane joining the left lane"><rect width="320" height="190" rx="14" fill="#dcebdc"/><path d="M0 28H320V152H0Z" fill="#59636c"/><path d="M0 90H320" stroke="white" stroke-width="3" stroke-dasharray="16 12"/><path d="M0 28H320M0 152H320" stroke="white" stroke-width="4"/><path d="M0 180H115Q145 180 160 152" stroke="#59636c" stroke-width="34" fill="none"/><path d="M25 178Q105 178 151 146" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" fill="none"/><rect x="65" y="60" width="56" height="27" rx="7" fill="#e0a13b" stroke="white" stroke-width="2"/><rect x="205" y="104" width="56" height="27" rx="7" fill="#2479bd" stroke="white" stroke-width="2"/><path d="M80 164Q118 158 148 133" stroke="#f5cf4a" stroke-width="5" fill="none"/><text x="180" y="18" text-anchor="middle" fill="#26323c" font-size="10">Match traffic speed • find a safe gap</text></svg>`,
    en:"Use the entry lane to build an appropriate speed and look for a safe gap. Indicate, check mirrors and blind spots, and merge smoothly without forcing other drivers to brake sharply.",
    pa:"ਐਂਟਰੀ ਲੇਨ ਵਿੱਚ ਢੁੱਕਵੀਂ ਗਤੀ ਬਣਾਓ ਅਤੇ ਸੁਰੱਖਿਅਤ ਖਾਲੀ ਥਾਂ ਲੱਭੋ। ਇੰਡੀਕੇਟਰ ਦਿਓ, ਸ਼ੀਸ਼ੇ ਅਤੇ ਬਲਾਈਂਡ ਸਪਾਟ ਜਾਂਚੋ ਅਤੇ ਆਰਾਮ ਨਾਲ ਮਿਲੋ।"
  },
  {
    title:"Wet-road stopping distance", icon:"🌧️",
    svg:`<svg viewBox="0 0 320 190" role="img" aria-label="Wet road with rain, car and longer stopping distance illustration"><rect width="320" height="190" rx="14" fill="#d8e7f0"/><path d="M0 78H320V190H0Z" fill="#59636c"/><path d="M0 132H320" stroke="white" stroke-width="3" stroke-dasharray="16 12"/><g stroke="#3c88b8" stroke-width="3" stroke-linecap="round"><path d="M40 22l-8 17m40-17-8 17m40-17-8 17m40-17-8 17m40-17-8 17m40-17-8 17m40-17-8 17/></g><rect x="58" y="91" width="64" height="32" rx="8" fill="#2479bd" stroke="white" stroke-width="3"/><path d="M130 107H270m-12-10 12 10-12 10" stroke="#f5cf4a" stroke-width="5" fill="none" stroke-linecap="round"/><text x="200" y="91" fill="white" font-size="11" text-anchor="middle">More space needed</text><text x="160" y="174" fill="white" font-size="10" text-anchor="middle">Slow down • increase following gap</text></svg>`,
    en:"Rain and slippery surfaces reduce grip and can increase stopping distance. Slow down, increase your following gap and brake gently. Avoid sudden steering or braking.",
    pa:"ਮੀਂਹ ਅਤੇ ਤਿਲਕਣ ਵਾਲੀ ਸੜਕ ਪਕੜ ਘਟਾਉਂਦੀ ਹੈ ਅਤੇ ਰੁਕਣ ਲਈ ਵਧੇਰੇ ਦੂਰੀ ਲੱਗ ਸਕਦੀ ਹੈ। ਹੌਲੀ ਚਲੋ, ਫਾਸਲਾ ਵਧਾਓ ਅਤੇ ਨਰਮੀ ਨਾਲ ਬ੍ਰੇਕ ਲਗਾਓ।"
  },
  {
    title:"Blind spots and mirrors", icon:"👀",
    svg:`<svg viewBox="0 0 320 190" role="img" aria-label="Car viewed from above with shaded blind spot areas on both sides"><rect width="320" height="190" rx="14" fill="#e8eef2"/><path d="M160 15L45 48V150L160 175 275 150V48Z" fill="#d4e4ef"/><rect x="117" y="54" width="86" height="82" rx="22" fill="#2479bd" stroke="white" stroke-width="4"/><rect x="130" y="65" width="60" height="26" rx="8" fill="#b9d9ea"/><path d="M117 73L60 45 43 63 105 96Z M203 73L260 45 277 63 215 96Z" fill="#e9a83e" opacity=".85"/><path d="M45 105L12 132 25 160 93 125Z M275 105L308 132 295 160 227 125Z" fill="#dc7777" opacity=".85"/><text x="160" y="20" text-anchor="middle" fill="#26323c" font-size="11">Check mirrors + shoulder check</text><text x="160" y="184" text-anchor="middle" fill="#26323c" font-size="10">Illustrative blind-zone areas</text></svg>`,
    en:"Mirrors do not show every area beside and behind your vehicle. Before changing lanes or moving off, check mirrors and look over your shoulder where appropriate.",
    pa:"ਸ਼ੀਸ਼ੇ ਗੱਡੀ ਦੇ ਨਾਲ ਅਤੇ ਪਿੱਛੇ ਹਰ ਥਾਂ ਨਹੀਂ ਦਿਖਾਉਂਦੇ। ਲੇਨ ਬਦਲਣ ਜਾਂ ਚੱਲਣ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੀਸ਼ੇ ਦੇਖੋ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਮੋਢੇ ਉੱਤੇ ਪਿੱਛੇ ਵੇਖੋ।"
  }
];

function renderExtraVisuals(){
  const host=document.getElementById("expandedVisuals");
  if(!host)return;
  host.innerHTML=extraVisuals.map((v,i)=>`<article class="card expanded-visual-card"><div class="expanded-visual-art">${v.svg}</div><div class="expanded-visual-copy"><p class="eyebrow">VISUAL GUIDE ${i+1}</p><h3>${v.icon} ${v.title}</h3><p>${v.en}</p><p class="punjabi" lang="pa">${v.pa}</p></div></article>`).join("");
}

let state = loadState();
let activeQuiz = null;
let deferredInstall = null;

function loadState(){
  try{return JSON.parse(localStorage.getItem("nzrc-progress")) || {completedLessons:[],tests:[]};}
  catch(e){return {completedLessons:[],tests:[]};}
}
function saveState(){localStorage.setItem("nzrc-progress",JSON.stringify(state));updateStats();}
function updateStats(){
  const done=state.completedLessons.length, tests=state.tests.length;
  const mocks=state.tests.filter(t=>t.type==="Full mock");
  const best=mocks.length?Math.max(...mocks.map(t=>t.score)):"—";
  $("#statLessons").textContent=`${done}/${lessons.length}`;
  $("#statTests").textContent=tests;
  $("#statBest").textContent=best==="—"?"—":`${best}/35`;
  $("#lessonCount").textContent=`${done}/${lessons.length} complete`;
  $("#progressLessonText").textContent=`${done}/${lessons.length}`;
  $("#progressTestsText").textContent=tests;
  $("#progressBestText").textContent=best==="—"?"Not attempted":`${best}/35`;
  $("#lessonBar").style.width=`${done/lessons.length*100}%`;
  $("#historyList").innerHTML=state.tests.slice().reverse().slice(0,8).map(t=>`<div class="history-item"><strong>${escapeHTML(t.type)}</strong> — ${t.score}/${t.total} (${Math.round(t.score/t.total*100)}%)<br><small>${new Date(t.date).toLocaleString()}</small></div>`).join("") || "<p class='muted'>No tests completed yet.</p>";
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showView(name){
  $$(".view").forEach(v=>v.hidden=true);
  const target=document.getElementById(name+"View");
  if(target)target.hidden=false;
  $$(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===name));
  if(name==="lessons")renderLessons();
  if(name==="progress")updateStats();
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderLessons(){
  $("#lessonList").innerHTML=lessons.map((l,i)=>`<button class="lesson-row" data-lesson="${i}"><span class="lesson-num">${i+1}</span><span><strong>${escapeHTML(l[0])}</strong><small>English + ਪੰਜਾਬੀ</small></span><span class="lesson-check">${state.completedLessons.includes(i)?"✓":""}</span></button>`).join("");
  $$("#lessonList [data-lesson]").forEach(b=>b.addEventListener("click",()=>openLesson(+b.dataset.lesson)));
}
function openLesson(i){
  const l=lessons[i], done=state.completedLessons.includes(i);
  $("#lessonDetail").hidden=false;
  $("#lessonDetail").innerHTML=`<p class="eyebrow">LESSON ${i+1} OF ${lessons.length}</p><h3>${escapeHTML(l[0])}</h3><p>${escapeHTML(l[1])}</p><p class="punjabi" lang="pa">${escapeHTML(l[2])}</p><div class="notice">${escapeHTML(l[3])}</div><button class="primary" id="completeLesson">${done?"Completed ✓":"Mark lesson complete"}</button> <button class="secondary" id="nextLesson">Next lesson</button>`;
  $("#completeLesson").addEventListener("click",()=>{if(!state.completedLessons.includes(i))state.completedLessons.push(i);saveState();renderLessons();openLesson(i);});
  $("#nextLesson").addEventListener("click",()=>openLesson((i+1)%lessons.length));
  $("#lessonDetail").scrollIntoView({behavior:"smooth",block:"start"});
}
function startQuiz(type){
  let count=type==="Visual driving questions"?visualQuestions.length:type==="Quick practice"?10:type==="Full mock"?35:25;
  let pool=type==="Visual driving questions"?[...visualQuestions].map(q=>[q.topic,q.prompt,q.options,q.answer,q.ex,q.pa,q.diagram]):[...questions];
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  activeQuiz={type,items:pool.slice(0,count),index:0,score:0,answered:false,wrong:[]};
  $("#quizArea").hidden=false;
  showView("practice");
  renderQuestion();
  $("#quizArea").scrollIntoView({behavior:"smooth"});
}
function renderQuestion(){
  const q=activeQuiz.items[activeQuiz.index], n=activeQuiz.index+1,total=activeQuiz.items.length;
  activeQuiz.answered=false;
  $("#quizArea").innerHTML=`<div class="quiz-top"><span>${escapeHTML(activeQuiz.type)}</span><strong>Question ${n} of ${total}</strong></div><div class="quiz-progress"><span style="width:${n/total*100}%"></span></div><p class="eyebrow">${escapeHTML(q[0])}</p><div class="quiz-question">${escapeHTML(q[1])}</div>${q[6]?`<div class="scenario-diagram">${scenarioSvg(q[6])}</div>`:""}<div class="answer-list">${q[2].map((a,i)=>`<button class="answer-btn" data-answer="${i}"><strong>${"ABCD"[i]}.</strong> ${escapeHTML(a)}</button>`).join("")}</div><div id="feedback"></div><div class="quiz-controls"><button class="secondary" id="quitQuiz">Exit test</button><button class="primary" id="nextQuestion" disabled>${n===total?"Finish test":"Next question"}</button></div>`;
  $$("#quizArea [data-answer]").forEach(b=>b.addEventListener("click",()=>answerQuestion(+b.dataset.answer)));
  $("#nextQuestion").addEventListener("click",()=>{if(activeQuiz.index<activeQuiz.items.length-1){activeQuiz.index++;renderQuestion();}else finishQuiz();});
  $("#quitQuiz").addEventListener("click",()=>{activeQuiz=null;$("#quizArea").hidden=true;});
}
function answerQuestion(choice){
  if(activeQuiz.answered)return;
  activeQuiz.answered=true;
  const q=activeQuiz.items[activeQuiz.index], correct=choice===q[3];
  if(correct)activeQuiz.score++;else activeQuiz.wrong.push(q);
  $$("#quizArea [data-answer]").forEach((b,i)=>{b.disabled=true;if(i===q[3])b.classList.add("correct");if(i===choice&&!correct)b.classList.add("incorrect");});
  $("#feedback").innerHTML=`<div class="feedback ${correct?"good":"bad"}"><strong>${correct?"Correct! ✓":"Not quite."}</strong><p>Correct answer: <strong>${"ABCD"[q[3]]}. ${escapeHTML(q[2][q[3]])}</strong></p><p>${escapeHTML(q[4])}</p>${q[5]?`<p class="punjabi" lang="pa">${escapeHTML(q[5])}</p>`:""}</div>`;
  $("#nextQuestion").disabled=false;
}
function finishQuiz(){
  const a=activeQuiz,total=a.items.length,pass=a.type==="Full mock"?32:null;
  state.tests.push({type:a.type,score:a.score,total,date:new Date().toISOString()});
  saveState();
  const wrong=a.wrong.map((q,i)=>`<div class="history-item"><strong>${i+1}. ${escapeHTML(q[1])}</strong><br>Correct: ${escapeHTML(q[2][q[3]])}<br><small>${escapeHTML(q[4])}</small></div>`).join("");
  $("#quizArea").innerHTML=`<p class="eyebrow">RESULT</p><h2>${a.type} completed</h2><div class="stat-number">${a.score}/${total}</div><p><strong>${Math.round(a.score/total*100)}%</strong> correct</p><div class="notice">${pass===null?"Practice completed. Review any mistakes below.":a.score>=pass?"PASS — you reached the 32/35 practice target.":"Not yet at the target. You need "+(pass-a.score)+" more correct answer(s) to reach 32/35."}</div><h3>Review your mistakes (${a.wrong.length})</h3>${wrong||"<p>Excellent — no incorrect answers.</p>"}<div class="quiz-controls"><button class="secondary" id="backPractice">Back to practice</button><button class="primary" id="retryQuiz">Try again</button></div>`;
  $("#backPractice").addEventListener("click",()=>{$("#quizArea").hidden=true;});
  $("#retryQuiz").addEventListener("click",()=>startQuiz(a.type));
  activeQuiz=null;
}
$$("[data-tab]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.tab)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>{const dest=b.dataset.go;if(dest==="mock")startQuiz("Full mock");else if(dest==="visuals")showView("visuals");else if(dest==="visual-practice")startQuiz("Visual driving questions");else showView(dest);}));
$("#visualPracticeBtn").addEventListener("click",()=>startQuiz("Visual driving questions"));
$("#quickBtn").addEventListener("click",()=>startQuiz("Quick practice"));
$("#allBtn").addEventListener("click",()=>startQuiz("Practice bank"));
$("#mockBtn").addEventListener("click",()=>startQuiz("Full mock"));
$("#resetProgress").addEventListener("click",()=>{if(confirm("Delete all saved lesson and test progress on this device?")){state={completedLessons:[],tests:[]};saveState();}});
updateStats();
renderLessons();
renderExtraVisuals();

if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(err=>console.log("Offline setup unavailable",err)));
}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#installBtn").hidden=false;});
$("#installBtn").addEventListener("click",async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("#installBtn").hidden=true;});
window.addEventListener("appinstalled",()=>{$("#installBtn").hidden=true;});
