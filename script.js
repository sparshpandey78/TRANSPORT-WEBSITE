const $=s=>document.querySelector(s);
// Feature 1: dark mode (saved)
if(localStorage.theme==='dark')document.body.classList.add('dark');
$('#themeBtn').addEventListener('click',()=>{document.body.classList.toggle('dark');
 localStorage.theme=document.body.classList.contains('dark')?'dark':'light';});
// Feature 2: mobile menu toggle
$('#menuBtn').addEventListener('click',()=>$('nav ul').classList.toggle('open'));
// Feature 3: live clock (home)
const clock=$('#clock');
if(clock){const tick=()=>clock.textContent=new Date().toLocaleString();tick();setInterval(tick,1000);}
// Feature 4: fare calculator with validation
const ff=$('#fareForm');
if(ff){ff.addEventListener('submit',e=>{e.preventDefault();
 const rates={Bus:[2.5,10],Metro:[3,10],Train:[1.2,5]};
 const type=$('#mode').value,d=parseFloat($('#dist').value),p=parseInt($('#pax').value);
 let ok=true;
 $('#distErr').textContent=(isNaN(d)||d<1||d>100)?(ok=false,'Distance must be 1-100 km'):'';
 $('#paxErr').textContent=(isNaN(p)||p<1||p>10)?(ok=false,'Passengers must be 1-10'):'';
 if(!ok)return;
 let fare=Math.max(rates[type][1],rates[type][0]*d)*p;
 if($('#student').checked)fare*=0.5;
 $('#fareOut').textContent=`Estimated fare for ${p} passenger(s) by ${type}: Rs. ${fare.toFixed(2)}`;});}
// Feature 5: route search from XML (DOM manipulation)
const body=$('#routeBody');
if(body){let routes=[];
 const show=()=>{const q=$('#search').value.toLowerCase(),t=$('#typeFilter').value;
  body.innerHTML='';
  const list=routes.filter(r=>(t==='All'||r.type===t)&&(r.name+r.from+r.to+r.stops).toLowerCase().includes(q));
  if(!list.length){body.innerHTML='<tr><td colspan="6">No routes found.</td></tr>';return;}
  list.forEach(r=>{const tr=document.createElement('tr');
   [r.name,r.type,r.from+' → '+r.to,r.first,r.freq,r.stops].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});
   body.appendChild(tr);});};
 fetch('routes.xml').then(r=>r.text()).then(x=>{
  const doc=new DOMParser().parseFromString(x,'text/xml');
  const g=(n,t)=>n.getElementsByTagName(t)[0].textContent;
  routes=[...doc.getElementsByTagName('route')].map(n=>({name:g(n,'name'),type:g(n,'type'),from:g(n,'from'),to:g(n,'to'),first:g(n,'firstDeparture'),freq:g(n,'frequency'),stops:g(n,'stops')}));
  show();}).catch(()=>body.innerHTML='<tr><td colspan="6">Run with a local server (VS Code Live Server) to load routes.xml.</td></tr>');
 $('#search').addEventListener('input',show);$('#typeFilter').addEventListener('change',show);}
// Feature 6: accordion for guidelines
document.querySelectorAll('.acc button').forEach(b=>b.addEventListener('click',()=>b.nextElementSibling.classList.toggle('show')));
// Feature 7: feedback form validation
const cf=$('#contactForm');
if(cf){cf.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 const chk=(id,test,msg)=>{const bad=!test($('#'+id).value.trim());$('#'+id+'Err').textContent=bad?msg:'';if(bad)ok=false;};
 chk('name',v=>v.length>=3,'Name needs at least 3 characters');
 chk('email',v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),'Enter a valid email');
 chk('phone',v=>/^[6-9]\d{9}$/.test(v),'Enter a valid 10-digit mobile number');
 chk('msg',v=>v.length>=10,'Message needs at least 10 characters');
 $('#thanks').textContent=ok?'Thank you! Your feedback has been submitted.':'';
 if(ok)cf.reset();});}
