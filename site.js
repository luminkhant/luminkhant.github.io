const $ = selector => document.querySelector(selector)
const root = document.documentElement
function setTheme(light) {
  root.classList.toggle('light', light)
  $('#theme').textContent = light ? '☾' : '☼'
}
setTheme(localStorage.getItem('theme') === 'light')
$('#theme').onclick = () => {
  setTheme(!root.classList.contains('light'))
  localStorage.setItem('theme',root.className)
}
function toggleMenu(open) {
  $('nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
  $('#menu').textContent = open ? '×' : '☰'
}
$('#menu').onclick = () => toggleMenu(!$('nav').classList.contains('open'))
document.addEventListener('click',e => { if(!e.target.closest('#menu')) toggleMenu(false) })
document.addEventListener('keydown',e => {if(e.key==='Escape') toggleMenu(false)})
const links = [...document.querySelectorAll('nav a')].sort((a,b)=>$(a.hash).offsetTop-$(b.hash).offsetTop)
function indicate() {
  const active = scrollY + innerHeight >= root.scrollHeight-2 ? links.at(-1) : links.filter(a=>$(a.hash).getBoundingClientRect().top<140).at(-1)
  links.forEach(a=>{a.classList.toggle('active',a===active)
    if(a===active) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')})
}
addEventListener('scroll',indicate)
addEventListener('resize',indicate)
indicate()

const jobs=[
['May 2024 – Present','Thoughtworks','Senior Mobile Consultant','I lead technical discovery workshops with clients and product managers. During feature planning, I explain implementation trade-offs, advise on roadmap priorities and translate engineering decisions into recommendations for business stakeholders.','Bangkok · Technical consulting · Product strategy'],
['Oct 2022 – Apr 2024','NFQ Thailand','Senior iOS Engineer','I designed and built document scanning, optical character recognition (OCR), identity verification and validation features for international healthcare professionals. I also ran requirements workshops with international clients and worked with product, engineering and QA teams on delivery.','Bangkok · Healthcare verification · iOS'],
['Oct 2021 – Sep 2022','Kaidee','iOS Engineer','I built and enhanced product search, listings and real-time messaging. I worked with product managers to prioritize features, assess feasibility and plan releases, and helped maintain the performance and reliability of the iOS app.','Bangkok · E-commerce · iOS'],
['Oct 2019 – Sep 2021','Amity','iOS Engineer','I developed real-time messaging, task management and social feeds. I also contributed to a multi-tenant architecture that let more than 30 enterprise clients share one codebase while supporting client-specific customization.','Bangkok · Enterprise collaboration · iOS'],
['2016 – 2019','CarsDB / DevHouse','Mobile Engineer','I built and maintained mobile applications for e-commerce, media streaming, automotive and agricultural businesses in Myanmar.','Myanmar · Mobile engineering']
]
const projects=[
[2,'Marketplace','Product search, listings and real-time messaging for buyers and sellers.','45,000+ daily active users','<div class="art market"><img src="k0.jpg" alt=""><img src="k1.jpg" alt="Kaidee marketplace"><img src="k2.jpg" alt=""></div>','https://apps.apple.com/th/app/kaidee-buy-sell-online/id623734120','Kaidee on the App Store'],
[3,'Enterprise collaboration','Messaging, task management and social feeds on a shared iOS codebase.','150,000+ monthly active users','<div class="art chat"><img src="amity.webp" alt="Public example of team messaging from Amity"></div>','https://www.amitysolutions.com/eko/communication','Amity product illustration'],
[1,'Healthcare verification','Document scanning and identity checks for healthcare professionals.','≈50% better document processing efficiency','<div class="art scan"><svg viewBox="0 0 360 180" aria-hidden="true"><g fill="none" stroke="#71e9ce" stroke-width="2"><path d="M90 60V25H125M235 25H270V60M270 120V155H235M125 155H90V120"/><rect x="108" y="43" width="144" height="94" rx="8" fill="#163543"/><circle cx="146" cy="79" r="12"/><path d="M125 114Q146 78 167 114M183 74H233M183 91H224M183 108H215"/><path d="M74 94H286" stroke-width="3"/></g></svg></div>']
]
const modal=$('dialog')
$('dialog button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
projects.forEach(([job,domain,desc,metric,art,url,source],n)=>{
 const [date,name,role,body]=jobs[job]
 const card=document.createElement('article')
 card.className='project'
 card.innerHTML='<small>0'+(n+1)+' // '+domain+'</small><h3><button>'+name+'</button></h3><p>'+desc+'</p>'+art+'<code>'+metric+'</code>'
 card.querySelector('button').onclick=()=>{
  const credit=url?'<p>Illustrative product image from <a href="'+url+'">'+source+' ↗</a>. The interface may differ from the version I worked on.</p>':''
  $('dialog div').innerHTML='<small>'+domain+'</small><h3 id="case-title">'+name+'</h3><code>'+role+' · '+date+'</code><p>'+body+'</p><b>'+metric+'</b>'+credit
  modal.setAttribute('aria-labelledby','case-title')
  modal.showModal()
  modal.scrollTop=0
 }
 $('#work').append(card)
})
$('#timeline').innerHTML=jobs.map(([date,name,role,body,tech],i)=>'<details '+(i?'':'open')+'><summary><small>'+date+'</small><b>'+name+'</b>'+role+'</summary><p>'+body+'</p><code>'+tech+'</code></details>').join('')
const skills=[
['Languages & frameworks','Swift, SwiftUI, Objective-C, Kotlin, Java, Dart, JavaScript, SQL'],
['Tools','Firebase, Datadog, Splunk, Adobe Analytics, Amplitude'],
['Professional skills','Stakeholder management, client consulting, project management, requirements gathering']]
$('#stack').innerHTML=skills.map(([name,list],i)=>'<article><small>0'+(i+1)+'</small><h3>'+name+'</h3><p>'+list+'</p></article>').join('')
const canvas=$('canvas'), ctx=canvas.getContext('2d')
canvas.width=400
canvas.height=520
function draw(t){
 ctx.clearRect(0,0,400,520)
 ctx.strokeStyle='#6bffcd36'
 ctx.fillStyle='#6bffcd99'
 for(let i=0;i<44;i++){
   const x=(i%2?320:0)+40+34*Math.sin(i*47+t/7000), y=(i*83)%520
   ctx.beginPath();ctx.arc(x,y,1.4,0,7);ctx.fill()
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+24*Math.sin(i),y+32);ctx.lineTo(x+14,y+62);ctx.stroke()
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches && scrollY<innerHeight) requestAnimationFrame(draw)
}
draw(0)
