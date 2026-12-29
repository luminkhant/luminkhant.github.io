const $ = selector => document.querySelector(selector)
const root = document.documentElement
function setTheme(light) {
  root.classList.toggle('light', light)
  document.querySelector('.portrait img').src = light ? 'portrait-light.jpg' : 'portrait.jpg'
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
document.addEventListener('keydown',e => {if(e.key==='Escape' && $('nav').classList.contains('open')) { toggleMenu(false); $('#menu').focus() }})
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
['May 2024 – Present','Thoughtworks','Senior Mobile Consultant',[
  'Led technical discovery workshops with product managers and client stakeholders to define feature scope, evaluate risks and agree on delivery priorities.',
  'Developed native iOS features and contributed to backend-for-frontend (BFF) services using Kotlin and Spring Boot for the Qantas mobile check-in journey.',
  'Helped adopt Server-Driven UI (SDUI) for seat selection, check-in management and digital boarding passes.',
  'Translated user behavior and product analytics into recommendations for product teams, balancing customer needs, business value and technical feasibility.',
  'Facilitated engineering discussions and shared implementation decisions to align mobile and backend teams on technical approaches and quality expectations.',
  'Used Claude, GitHub Copilot and reusable AI skills in daily development while retaining responsibility for technical decisions, code review and validation.'
],'Bangkok · Mobile & backend engineering · Technology consulting'],
['Oct 2022 – Apr 2024','NFQ Thailand','Senior iOS Engineer',[
  'Designed and delivered scalable mobile solutions using Flutter for a healthcare credential verification platform, enhancing the digital verification and onboarding experience for international healthcare professionals.',
  'Served as a technical consultant for international clients, facilitating requirements discovery workshops, evaluating technical feasibility, and translating evolving business needs into scalable technical solutions.',
  'Designed and implemented document scanning, Optical Character Recognition (OCR), identity verification, and data validation features, improving document processing efficiency by approximately <strong>50%</strong> while reducing manual input and enhancing user experience.',
  'Leveraged Server-Driven UI (SDUI) architecture to enable dynamic mobile experiences, improve application flexibility, and reduce dependency on client-side releases.',
  'Advised stakeholders on technical approaches and implementation trade-offs, balancing business objectives, customer experience, engineering complexity, and delivery timelines.',
  'Collaborated with cross-functional Engineering, Product, QA, and business teams to resolve complex technical challenges and deliver high-quality, customer-centric features.'
],'Bangkok · TrueProfile · Flutter'],
['Oct 2021 – Sep 2022','Kaidee','iOS Engineer',[
  'Designed, developed, and enhanced core e-commerce features, including product search, marketplace listings, real-time messaging, and user engagement capabilities, delivering a seamless mobile experience for buyers and sellers.',
  'Partnered with Product Managers to evaluate technical feasibility, prioritize customer-facing features, and align delivery strategies with business objectives, customer needs, and engineering constraints.',
  'Contributed to the development and evolution of a large-scale iOS application serving <strong>45,000+ daily active users</strong>, ensuring high performance, scalability, reliability, and a consistent user experience.'
],'Bangkok · E-commerce · iOS'],
['Oct 2019 – Sep 2021','Amity','iOS Engineer',[
  'Designed and developed enterprise collaboration features, including real-time messaging, task management, social feeds, and team collaboration tools, enhancing workplace productivity and user engagement.',
  'Contributed to the development and evolution of a <strong>multi-tenant architecture supporting 30+ enterprise clients</strong> through a shared codebase, enabling client-specific customization, improving code reusability, and minimizing maintenance overhead.',
  'Maintained and enhanced a large-scale iOS application serving <strong>150,000+ monthly active users</strong>, focusing on application performance, scalability, reliability, and a seamless user experience.',
  'Balanced client-specific business requirements with shared platform capabilities to deliver scalable and maintainable mobile solutions across multiple enterprise customers.'
],'Bangkok · Enterprise collaboration · iOS'],
['2016 – 2019','CarsDB / DevHouse','Mobile Engineer','I built and maintained mobile applications for e-commerce, media streaming, automotive and agricultural businesses in Myanmar.','Myanmar · Mobile engineering']
]
const projects=[
[0,'Qantas','Aviation','As a Mobile Consultant, I contribute to the evolution of the Qantas mobile check-in journey, combining product consulting, mobile and backend engineering, and Server-Driven UI architecture to deliver scalable, customer-centric experiences.','Thoughtworks · iOS · Kotlin · Server-Driven UI','<div class="art qantas"><img src="qantas-app.jpg" alt="Qantas app showing Brisbane trip details, boarding pass access and the Australian Travel Declaration"></div>','https://www.qantas.com/en-au/why-qantas/app','the Qantas app website'],
[2,'Kaidee','Marketplace','Product search, listings and real-time messaging for buyers and sellers.','45,000+ daily active users','<div class="art market"><img src="k0.jpg" alt=""><img src="k1.jpg" alt="Kaidee marketplace"><img src="k2.jpg" alt=""></div>','https://apps.apple.com/th/app/kaidee-buy-sell-online/id623734120','Kaidee on the App Store'],
[3,'Amity','Enterprise collaboration','Messaging, task management and social feeds on a shared iOS codebase.','150,000+ monthly active users','<div class="art chat"><img src="amity.webp" alt="Public example of team messaging from Amity"></div>','https://www.amitysolutions.com/eko/communication','Amity product illustration'],
[1,'TrueProfile','Healthcare verification','I developed document scanning and identity verification features for TrueProfile in Flutter, using OCR to simplify credential verification for healthcare professionals.','≈50% better document processing efficiency','<div class="art scan"><svg viewBox="0 0 360 180" aria-hidden="true"><g fill="none" stroke="#71e9ce" stroke-width="2"><path d="M90 60V25H125M235 25H270V60M270 120V155H235M125 155H90V120"/><rect x="108" y="43" width="144" height="94" rx="8" fill="#163543"/><circle cx="146" cy="79" r="12"/><path d="M125 114Q146 78 167 114M183 74H233M183 91H224M183 108H215"/><path d="M74 94H286" stroke-width="3"/></g></svg></div>']
]
const modal=$('dialog')
$('dialog button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target!==modal)return
 const box=modal.getBoundingClientRect()
 if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom)modal.close()}
projects.forEach(([job,name,domain,desc,metric,art,url,source],n)=>{
 const [date,company,role,body]=jobs[job]
 const card=document.createElement('article')
 const featured=name==='Qantas'
 card.className=featured ? 'project flagship' : 'project'
 if(featured){
   card.innerHTML=`<div><small>01 // Featured case study</small><h3>Qantas</h3><p>${desc}</p><code>${metric}</code><button class="cta" aria-label="Read Qantas case study">Read case study <span>↗</span></button></div>${art}`
 } else {
   card.innerHTML='<small>0'+(n+1)+' // '+domain+'</small><h3><button>'+name+'</button></h3><p>'+desc+'</p>'+art+'<code>'+metric+'</code>'
 }
 card.querySelector('button').onclick=()=>{
  const credit=url?'<p>Illustrative product image from <a href="'+url+'">'+source+' ↗</a>. The interface may differ from the version I worked on.</p>':''
  const content=$('.case-body')
  $('#case-title').textContent=name
  modal.classList.toggle('study',featured)
  $('.case-bar small').hidden=!featured
  if(featured){
    content.innerHTML=`<p class="study-role">${company} · ${role}</p>`
    content.append($('#qantas-study').content.cloneNode(true))
    const impact=content.querySelector('.impact')
    impact.append($('#qantas-results dl').cloneNode(true),$('#qantas-results p').cloneNode(true))
  } else {
    content.innerHTML=`<small>${domain}</small><code>${company} · ${role} · ${date}</code>`
    content.insertAdjacentHTML('beforeend',renderExperience(body)+'<b>'+metric+'</b>')
  }
  content.insertAdjacentHTML('beforeend',credit)
  modal.showModal()
  content.scrollTop=0
 }
 $('#work').append(card)
})
function renderExperience(body) {
  if (Array.isArray(body)) return '<ul>' + body.map(point => '<li>' + point + '</li>').join('') + '</ul>'
  return '<p>' + body + '</p>'
}
$('#timeline').innerHTML=jobs.map(([date,name,role,body,tech],i)=>'<details name="experience" '+(i?'':'open')+'><summary><small>'+date+'</small><b>'+name+'</b>'+role+'</summary>'+renderExperience(body)+'<code>'+tech+'</code></details>').join('')
const skills=[
  ['Mobile Engineering','Swift, SwiftUI, UIKit, Objective-C, Flutter, Dart, React Native, Apple Wallet and accessibility'],
  ['Backend & Architecture','Kotlin, Spring Boot, REST APIs, Backend-for-Frontend (BFF), Server-Driven UI (SDUI), SQL and Supabase'],
  ['Analytics & Observability','Adobe Analytics, Amplitude, Firebase, Datadog and Splunk'],
  ['Quality & Delivery','XCTest, Swift Testing, Mockito, MockK, unit and integration testing, CI/CD, GitHub Actions and Fastlane'],
  ['Consulting & Leadership','Technical discovery, product strategy, stakeholder alignment, mentoring and knowledge sharing'],
  ['AI-Driven Engineering','Claude, GitHub Copilot, AI agents, reusable skills, context engineering and workflow automation']
]
$('#stack').innerHTML=skills.map(([name,list],i)=>'<article><small>0'+(i+1)+'</small><h3>'+name+'</h3><p>'+list+'</p></article>').join('')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let frame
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
 if(!motion.matches) frame=requestAnimationFrame(draw)
}
function updateMotion(){
 cancelAnimationFrame(frame)
 if(scrollY<innerHeight || motion.matches) draw(0)
}
motion.addEventListener('change',updateMotion)
new IntersectionObserver(([entry])=>{
 cancelAnimationFrame(frame)
 if(entry.isIntersecting) draw(0)
}).observe(canvas)
draw(0)
