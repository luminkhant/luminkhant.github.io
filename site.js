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

const projects = [
['Professional','Qantas Mobile Application','From mobile check-in and seat selection to digital boarding passes.','iOS · Apple Wallet · Accessibility',
'Passengers need to move between check-in, seat selection and boarding without losing track of their next step.',
'As a mobile consultant, I contributed to the iOS experience, Apple Wallet integration, server-driven screens and backend services for the app.',
'A journey spans several screens and systems. My work included accessibility improvements and automated tests alongside the feature changes.',
'A boarding pass has to work in context. Finding it quickly and reading it with assistive technology matter as much as its visual layout.'],
['Professional','Server-Driven UI','Reusable mobile components arranged by a shared server contract.','SwiftUI · Kotlin · Spring Boot',
'Changing a screen layout can require separate mobile releases even when all the necessary components already exist.',
'I contributed to a migration spanning native rendering and backend development.',
'The server describes the components and their order. Each client maps that description to native views. The difficult part is keeping the contract useful across different app versions.',
'Supported layout changes can ship independently of a binary release. New component types still need client support, so backward compatibility is a design constraint.'],
['Personal project','PokerBank','Track player balances, deposits and settlements across poker sessions.','React Native · Supabase',
'A player can deposit money several times or borrow during a game. Reconstructing those changes at settlement is easy to get wrong.',
'I designed this personal project around the session, the players and their transactions.',
'Separate deposits from borrowing and tie each entry to a player and session. Use that history to calculate balances and settlements.',
'The useful check is whether someone can trace a final balance back to individual entries. A total alone cannot explain a discrepancy.'],
['Personal project','Personal Finance Automation','Turn Telegram messages into expense entries with an automated workflow.','n8n · Telegram · Supabase',
'Small expenses are easy to forget when recording them means opening a spreadsheet.',
'I designed a personal workflow for capturing an expense in a conversation.',
'Telegram provides the input, n8n coordinates processing and Supabase stores structured records. Ambiguous amounts need a clear review path.',
'Fast entry is only useful if the record still makes sense later. Keeping capture and validation separate makes the workflow easier to reason about.'],
['Experiment','Intelligent Receipt Scanner','Explore how an iPhone can turn printed receipts into structured data.','Swift · Apple Vision · OCR',
'Receipts mix item prices, subtotals, tax and final totals in many different layouts.',
'I’m exploring native text recognition on iOS with Apple Vision.',
'Recognize text first, then interpret labels and nearby amounts as candidate fields. A price appearing on the last line is not always the total.',
'Reading a number and understanding what it represents are different problems. They need separate checks.']
]
function artwork(n){
 const drawings=[
 '<g transform="rotate(-7 180 90)"><rect x="53" y="26" width="254" height="132" rx="10" fill="#e5edf6"/><path d="M53 65V36Q53 26 63 26H297Q307 26 307 36V65" fill="#c32734"/><text x="73" y="51" font-size="14" fill="white">✈   BOARDING PASS</text><g fill="#102033"><text x="73" y="110" font-size="28">SYD → MEL</text><text x="73" y="138" font-size="10">GATE  08    SEAT  12A</text></g><path stroke="#1a2538" stroke-width="53" stroke-dasharray="2 3 4 1 1 3" d="M263 78v65"/></g>',
 '<g fill="none" stroke="#6d91ff" stroke-width="2">'+[62,32,2].map((y,i)=>'<path transform="translate(0 '+y+')" fill="#14234d" d="M75 56 180 12 285 56 180 100Z"/>' ).join('')+'</g><text transform="translate(141 61) skewX(-22)" font-size="19" fill="#a6bfff">&lt; UI /&gt;</text>',
 '<g transform="rotate(-14 180 90)"><rect x="95" y="19" width="98" height="140" rx="9" fill="#d8f7ee"/><text x="109" y="55" fill="#10232a" font-size="27">A♠</text><g transform="rotate(30 210 93)"><rect x="166" y="19" width="98" height="140" rx="9" fill="#113b36" stroke="#64ebc1"/><text x="179" y="53" font-size="24" fill="#64ebc1">A</text><text x="190" y="120" font-size="77" fill="#64ebc1">♦</text></g></g>',
 '<path d="M48 120L100 78 142 97 211 35 249 67 309 26" fill="none" stroke="#64ebc1" stroke-width="4"/><text x="50" y="151" fill="#64ebc1">Telegram → n8n → Supabase</text>',
 '<rect x="120" y="14" width="120" height="152" rx="5" fill="#fafafa"/><path d="M136 39h88M136 55h88M136 71h88M136 87h88M136 103h88" stroke="#859499" stroke-width="4"/><text x="135" y="141">TOTAL</text><path d="M90 112h180" stroke="#10dbac" stroke-width="4"/>'
 ]
 return '<div class="art"><svg aria-hidden="true" viewBox="0 0 360 180" font-family="monospace">'+drawings[n]+'</svg></div>'
}
const modal=$('dialog')
$('dialog button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
projects.forEach(([type,title,desc,tech,...notes],n)=>{
 const card=document.createElement('article')
 card.className='project'
 card.hidden=n>2
 card.innerHTML='<small>0'+(n+1)+' // '+type+'</small><h3><button>'+title+'</button></h3><p>'+desc+'</p>'+artwork(n)+'<code>'+tech+'</code>'
 card.querySelector('button').onclick=()=>{
   $('dialog div').innerHTML='<small>'+type+'</small><h3 id="case-title">'+title+'</h3><code>'+tech+'</code>'+notes.map((s,i)=>'<small>'+['Problem','My role','Approach & challenges','Takeaway'][i]+'</small><p>'+s+'</p>').join('')
   modal.setAttribute('aria-labelledby','case-title')
   modal.showModal()
   modal.scrollTop=0
 }
 $('#work').append(card)
})
$('#more').onclick=e=>{
 const expand=e.target.getAttribute('aria-expanded')==='false'
 e.target.setAttribute('aria-expanded',expand)
 e.target.textContent=expand?'Show fewer −':'View all projects ＋'
 Array.from($('#work').children).slice(3).forEach(card=>card.hidden=!expand)
}
const jobs=[
['Jun 2024 – Present','Thoughtworks','Senior Mobile Consultant','I lead discovery workshops and advise product teams on delivery priorities. On the Qantas app I contribute to native iOS features, server-driven UI and backend services. I work with colleagues across platforms on accessibility, automated tests and sharing technical decisions.','SwiftUI · Kotlin · Spring Boot'],
['Oct 2022 – Jun 2024','NFQ Thailand','Senior iOS Engineer','I worked with product and QA teams on healthcare credential verification. I built reusable native components for document scanning, text recognition and identity checks, helping improve document processing efficiency by about 50%.','Native iOS · OCR · Mobile architecture'],
['Oct 2021 – Sep 2022','Kaidee','iOS Engineer','I developed search, listings and real-time messaging for an iOS marketplace serving over 45,000 daily active users. I helped product managers assess feasibility and plan releases.','iOS · Real-time messaging'],
['Oct 2019 – Sep 2021','Amity','iOS Engineer','I built messaging, tasks and feeds for more than 150,000 monthly active users and contributed to a shared codebase supporting over 30 enterprise clients.','iOS · Multi-tenant architecture'],
['2016 – 2019','CarsDB / DevHouse','Mobile Engineer','I built and maintained apps for automotive, agriculture, e-commerce and media streaming businesses in Myanmar.','Mobile applications · Media streaming']
]
$('#timeline').innerHTML=jobs.map(([date,name,role,body,tech],i)=>'<details '+(i?'':'open')+'><summary><small>'+date+'</small><b>'+name+'</b>'+role+'</summary><p>'+body+'</p><code>'+tech+'</code></details>').join('')
const skills=[
['swift','Mobile engineering','Build accessible native interfaces and share code across platforms where it helps.','Swift, SwiftUI, UIKit, Combine, Flutter, React Native, iOS SDK, Apple Wallet, Accessibility'],
['kotlin','Backend engineering','Shape APIs around the data a mobile screen needs.','Kotlin, Spring Boot, REST APIs, Backend-for-Frontend, SQL, Supabase'],
['graphql','Architecture','Define clear boundaries between screens, business rules and services.','Server-Driven UI, Clean Architecture, MVVM, Modular Architecture, Dependency Injection, SOLID Principles, Design Patterns'],
['testinglibrary','Quality engineering','Check individual rules and verify how services work together.','XCTest, Swift Testing, Mockito, MockK, Unit Testing, Integration Testing, Test Automation'],
['git','DevOps & productivity','Automate repeatable checks and release steps.','Git, GitHub Actions, Fastlane, Swift Package Manager, CI/CD, AI-assisted development, n8n']]
$('#stack').innerHTML=skills.map(([icon,name,body,list])=>'<details><summary><img src="'+icon+'.svg" alt="">'+name+'</summary><p>'+body+'</p><code>'+list+'</code></details>').join('')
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
