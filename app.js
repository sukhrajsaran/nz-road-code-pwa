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
  let count=type==="Quick practice"?10:type==="Full mock"?35:25;
  let pool=[...questions];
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
  $("#quizArea").innerHTML=`<div class="quiz-top"><span>${escapeHTML(activeQuiz.type)}</span><strong>Question ${n} of ${total}</strong></div><div class="quiz-progress"><span style="width:${n/total*100}%"></span></div><p class="eyebrow">${escapeHTML(q[0])}</p><div class="quiz-question">${escapeHTML(q[1])}</div><div class="answer-list">${q[2].map((a,i)=>`<button class="answer-btn" data-answer="${i}"><strong>${"ABCD"[i]}.</strong> ${escapeHTML(a)}</button>`).join("")}</div><div id="feedback"></div><div class="quiz-controls"><button class="secondary" id="quitQuiz">Exit test</button><button class="primary" id="nextQuestion" disabled>${n===total?"Finish test":"Next question"}</button></div>`;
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
  $("#feedback").innerHTML=`<div class="feedback ${correct?"good":"bad"}"><strong>${correct?"Correct! ✓":"Not quite."}</strong><p>Correct answer: <strong>${"ABCD"[q[3]]}. ${escapeHTML(q[2][q[3]])}</strong></p><p>${escapeHTML(q[4])}</p></div>`;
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
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>{const dest=b.dataset.go;if(dest==="mock")startQuiz("Full mock");else if(dest==="visuals")showView("visuals");else showView(dest);}));
$("#quickBtn").addEventListener("click",()=>startQuiz("Quick practice"));
$("#allBtn").addEventListener("click",()=>startQuiz("Practice bank"));
$("#mockBtn").addEventListener("click",()=>startQuiz("Full mock"));
$("#resetProgress").addEventListener("click",()=>{if(confirm("Delete all saved lesson and test progress on this device?")){state={completedLessons:[],tests:[]};saveState();}});
updateStats();
renderLessons();

if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(err=>console.log("Offline setup unavailable",err)));
}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#installBtn").hidden=false;});
$("#installBtn").addEventListener("click",async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("#installBtn").hidden=true;});
window.addEventListener("appinstalled",()=>{$("#installBtn").hidden=true;});
