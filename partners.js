/* CORRA Founding Partners page. */
{
/* ---------- WHERE ENQUIRIES GO ----------
   FormSubmit emails each enquiry to MAIL (named in the privacy policy). If it can't, the visitor gets the same enquiry as a
   ready-written email instead. Partner enquiries never touch the two waitlist forms used in site.js. */
const MAIL="support@wearecorra.co.uk",ENDPOINT="https://formsubmit.co/ajax/"+MAIL;

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* the ideas on the page, offered as optional tick boxes in the form */
const WAYS=[["community","Events"],["challenges","Challenges"],["creative","Campaigns"],["education","Workshops"],["charity","Charity"],["content","Content"],["product","Product ideas"],["different","Something new"]];
const W=Object.fromEntries(WAYS.map(w=>[w[0],w[1]]));
const TYPES=["Gym","Pilates or yoga studio","Running club","Personal trainer or coach","Sports club","Wellness business","Adventure community","Health professional","Café or shop","Event organiser","Charity","Brand or business","Something else"];

/* header, same behaviour as the main site */
{const hd=$("#hd"),nav=$("#nav"),bg=$("#burg"),bar=$("#bar"),shut=()=>{nav.classList.remove("open");bg.setAttribute("aria-expanded","false");document.body.style.overflow=""};
 const roll=()=>{hd.classList.toggle("on",scrollY>40);const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?Math.min(1,scrollY/m):0})`};addEventListener("scroll",roll,{passive:true});addEventListener("resize",()=>{if(innerWidth>1180)shut();roll()});roll();
 bg.onclick=()=>{const o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""};$$("a",hd).forEach(a=>a.addEventListener("click",shut));addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){shut();bg.focus()}})}

/* form choices */
$("#p-type").innerHTML='<option value="">Choose one</option>'+TYPES.map(t=>`<option>${t}</option>`).join("");
$("#chk").innerHTML=WAYS.map(([k,t])=>`<label><input type="checkbox" id="c-${k}" name="interest"><span>${t}</span></label>`).join("");
const picks=()=>$$("#chk input:checked").map(c=>W[c.id.slice(2)]);

/* photo pile: the last one in the pile is on top. Tap sends it to the back */
{const p=$("#pile");let busy=0;p.onclick=()=>{if(busy)return;const t=p.lastElementChild;$(".tapm").classList.add("gone");navigator.vibrate?.(8);if(calm)return p.prepend(t);busy=1;t.classList.add("off");setTimeout(()=>{p.prepend(t);requestAnimationFrame(()=>requestAnimationFrame(()=>{t.classList.remove("off");busy=0}))},300)}}

/* enquiry */
{const f=$("#pf"),er=$("#pE"),D=$("#pD"),bt=$("#pS"),v=k=>f.elements.namedItem(k).value.trim();
 $("#pF").innerHTML='We’ll only use this to talk to you about working together. You won’t be added to our waitlist. <a href="https://wearecorra.co.uk/privacy" target="_blank" rel="noopener">Privacy policy</a>';
 const bad=(id,t)=>{er.textContent=t;const e=$(id);e.setAttribute("aria-invalid","true");e.focus()};
 f.addEventListener("input",e=>e.target.removeAttribute("aria-invalid"));
 const show=(title,text)=>{D.innerHTML="<h3></h3><p></p>";$("h3",D).textContent=title;$("p",D).textContent=text;f.hidden=true;D.hidden=false;$("#enquire").scrollIntoView();D.focus({preventScroll:true})};
 const byMail=(note)=>{const a={"Name":v("name"),"Business":v("business"),"Email":v("email"),"Website or Instagram":v("web"),"Location":v("location"),"What we do":v("type"),"Ideas that caught our eye":picks().join(", "),"What we’d love to make happen":v("goal"),"Anything else":v("ideas")},sub="Let’s build together: "+v("business"),body=Object.entries(a).filter(x=>x[1]).map(([k,t])=>k+": "+t).join("\n\n");
  const url="mailto:"+MAIL+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);
  show("One last step.",note+"Press send on the email we’ve written for you. If it didn’t open, copy it and send it to "+MAIL+".");
  const r=document.createElement("div");r.className="row1";r.innerHTML='<a class="btn">Open the email</a><button type="button" class="btn ln1">Copy it</button><button type="button" class="btn ln1">Change my answers</button>';const pre=document.createElement("pre");pre.textContent=sub+"\n\n"+body;D.append(r,pre);
  const [o,c,b]=r.children;o.href=url;c.onclick=async()=>{try{await navigator.clipboard.writeText(sub+"\n\n"+body);c.textContent="Copied"}catch{getSelection().selectAllChildren(pre);c.textContent="Selected, now copy"}};b.onclick=()=>{D.hidden=true;f.hidden=false;$("#p-name").focus()};location.href=url};
 f.onsubmit=async e=>{e.preventDefault();er.textContent="";$$("[aria-invalid]",f).forEach(x=>x.removeAttribute("aria-invalid"));
  if(!v("name"))return bad("#p-name","Add your name.");if(!v("business"))return bad("#p-biz","Add your business or community name.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email")))return bad("#p-mail","Enter a valid email address.");
  const d={"Name":v("name"),"Business name":v("business"),email:v("email"),"Website or Instagram":v("web"),"Location":v("location"),"What they do":v("type"),"Ideas that caught their eye":picks().join(", "),"What they’d love to make happen":v("goal"),"Anything else":v("ideas"),_subject:"Let’s build together: "+v("business"),_template:"table"};for(const k in d)if(!d[k])delete d[k];
  const t=bt.textContent;bt.disabled=true;bt.textContent="Sending…";
  try{const r=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d),signal:AbortSignal.timeout?.(20000)}),j=await r.json();if(!r.ok||String(j.success)!=="true")throw 0;f.reset();show("We’ve got it.","Thank you. One of us will read this and get back to you.")}catch{byMail("We couldn’t send that from here. ")}
  bt.disabled=false;bt.textContent=t}}

/* arriving with a link such as #enquire */
if(location.hash.length>1){try{$(location.hash)?.scrollIntoView({behavior:"instant"})}catch{}}
}
