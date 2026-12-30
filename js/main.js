const before=`Patient <b>Margaret Chen</b>, MRN <b>8841-2207</b>, seen <b>March 3</b> at <b>Kingston clinic</b>. Follow-up with <b>Dr. Patel</b>; daughter <b>Li Wei</b> to be contacted at <b>613-555-0142</b>.`;
const after=`Patient <span class="bar">Margaret Chen</span>, MRN <span class="bar">8841-2207</span>, seen <span class="bar">March 3</span> at <span class="bar">Kingston clinic</span>. Follow-up with <span class="bar">Dr. Patel</span>; daughter <span class="bar">Li Wei</span> to be contacted at <span class="bar">613-555-0142</span>.`;
const doc=document.getElementById('doc'),bb=document.getElementById('bBefore'),ba=document.getElementById('bAfter');
function show(afterMode){doc.innerHTML=afterMode?after:before;ba.classList.toggle('on',afterMode);bb.classList.toggle('on',!afterMode)}
bb.onclick=()=>show(false);ba.onclick=()=>show(true);show(true);
