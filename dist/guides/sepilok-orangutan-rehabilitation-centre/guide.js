const fieldHeader = document.querySelector('.field-guide-header')
if (fieldHeader) {
  const menu = fieldHeader.querySelector('.field-guide-menu')
  let previousScroll = Math.max(0, scrollY)
  let pending = false

  fieldHeader.classList.toggle('is-scrolled', previousScroll > 8)
  fieldHeader.classList.add('is-scroll-nav')
  const updateHeader = () => {
    pending = false
    const currentScroll = Math.max(0, scrollY)
    fieldHeader.classList.toggle('is-scrolled', currentScroll > 8)
    if (currentScroll <= 8) {
      fieldHeader.classList.remove('is-hidden')
    } else {
      if (Math.abs(currentScroll - previousScroll) < 6) return
      const scrollingDown = currentScroll > previousScroll
      if (scrollingDown && menu) menu.open = false
      fieldHeader.classList.toggle('is-hidden', scrollingDown)
    }
    previousScroll = currentScroll
  }
  window.addEventListener('scroll', () => {
    if (pending) return
    pending = true
    requestAnimationFrame(updateHeader)
  }, {passive:true})
}

const fieldMenu = document.querySelector('.field-guide-menu')
if (fieldMenu) {
  const closeOutside = event => {
    if (fieldMenu.open && !fieldMenu.contains(event.target)) fieldMenu.open = false
  }
  document.addEventListener('click', closeOutside)
  document.addEventListener('focusin', closeOutside)
  fieldMenu.querySelector('nav').addEventListener('click', event => {
    if (event.target.closest('a')) fieldMenu.open = false
  })
  fieldMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && fieldMenu.open) {
      fieldMenu.open = false
      fieldMenu.querySelector('summary').focus()
    }
  })
  matchMedia('(max-width: 1024px)').addEventListener('change', () => {
    fieldMenu.open = false
  })
}

const get = selector => document.querySelector(selector)
const discoveries = [...document.querySelectorAll('.discovery')]
const trail = get('#discoveries')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let step = 0
let answers = []
document.body.classList.add('enhanced')
const progress = get('.progress')
const markers = discoveries.map((_, i) => {
  const number = String(i + 1).padStart(2, '0')
  const marker = document.createElement('li')
  marker.innerHTML = '<span>' + number + '</span><span aria-hidden="true">' + number + '</span>'
  progress.querySelector('ol').append(marker)
  return marker
})
function updateProgress() {
  get('#count').textContent = answers.length + ' of ' + discoveries.length + ' discovered'
  markers.forEach((marker, i) => {
    marker.classList.toggle('complete', i < answers.length)
    if (i === step) marker.setAttribute('aria-current', 'step')
    else marker.removeAttribute('aria-current')
  })
}
function showStep(initial = false) {
  progress.hidden = false
  get('#cards').hidden = false
  get('#result').hidden = true
  discoveries.forEach((card, i) => {
    card.inert = i !== step
    card.classList.remove('turned')
    card.querySelector('.front').inert = false
    card.querySelector('.back').inert = true
  })
  updateProgress()
  if (initial) return
  const heading = discoveries[step].querySelector('h3')
  heading.tabIndex = -1
  heading.focus({preventScroll:true})
  trail.scrollIntoView({block:'start',behavior:'instant'})
}
function finish() {
  const score = answers.filter(Boolean).length
  get('#cards').hidden = true
  progress.hidden = true
  get('#result').hidden = false
  get('#score').textContent = score+'/5'
  const tier = score===5?0:score===4?1:score>=2?2:3
  get('#award').textContent = ['Guardian of the Forest','Rainforest Naturalist','Borneo Wildlife Explorer','Curious Forest Adventurer'][tier]
  get('#message').textContent = ['You recognised every clue. Take that eye for detail into the canopy.','Four familiar signs and one fresh discovery to carry onto the boardwalk.','Your field journal is filling with clues. Look for them on your walk through Sepilok.','You have five forest stories to take with you on your first walk.'][tier]
  get('#leaves').innerHTML = answers.map((yes,i)=>'<span role="img" class="'+(yes?'':'learned')+'" aria-label="Discovery '+(i+1)+': '+(yes?'correct answer':'newly learned fact')+'"></span>').join('')
  get('#award').focus({preventScroll:true})
  trail.scrollIntoView()
}
showStep(true)
discoveries.forEach((card,i)=>{
  card.querySelectorAll('.choice').forEach(button=>button.addEventListener('click',()=>{
    if(step!==i || answers.length!==i)return
    const correct = button.dataset.answer===card.dataset.correct
    answers.push(correct)
    updateProgress()
    card.querySelector('.feedback').style.visibility = correct ? 'visible' : 'hidden'
    card.querySelector('.back').inert=false
    card.classList.add('turned')
    card.querySelector('.back h3').focus({preventScroll:true})
    card.querySelector('.front').inert=true
  }))
  card.querySelector('.next').addEventListener('click',()=>{
    if(step!==i || answers.length!==i+1)return
    if(i===discoveries.length-1)finish()
    else{step++;showStep()}
  })
})
get('#restart').addEventListener('click',()=>{step=0;answers=[];showStep()})
const forest=get('.boardwalk')
if(forest){
 const scene=get('.scene'), hero=get('.hero'), rail=get('.rail')
 const adult=get('.adult'), young=get('.young')
 const clamp = value => Math.max(0,Math.min(1,value))
 // Points along the top of the left handrail, measured in the 800 × 450 painting.
 const path=[[182,370],[218,349],[254,331],[301,312],[345,300],[395,288],[449,276],[478,267],[486,262]]
 function railY(x){
   const i=path.findIndex(point=>point[0]>=x)
   if(i<=0)return path[0][1]
   const [a,b]=path[i-1], [c,d]=path[i]
   return b+(d-b)*(x-a)/(c-a)
 }
 function placeWalker(el,x,size,cycle){
   const phase=Math.floor(cycle*8)%8, frame=phase%4
   const flip=phase>=4?-1:1
   const hand=[.36,.33,.35,.41][frame]
   const h=size*(1+.012*Math.cos(cycle*4*Math.PI))
   const w=h/2
   el.style.backgroundPosition=(frame*100/3)+'% 0'
   el.style.transform='translate('+(x-flip*w*hand)+'px,'+(railY(x)-h*.96)+'px) scale('+(flip*w/100)+','+h/200+')'
 }
 let scheduled=false,t=0
 function move(){
   scheduled=false
   const h=scene.offsetHeight,w=scene.offsetWidth
   const distance=hero.offsetHeight-h
   const walk=Math.min(630,Math.max(420,h*.66))
   const opening=Math.max(1,distance-walk-36)
   const p=reduced.matches?0:clamp(scrollY/opening)
   scene.style.setProperty('--p',p)
   forest.classList.toggle('in-view',p>=.91)
   if(p<.7){t=0;return}
   const target=clamp((scrollY-opening)/walk)
   if(Math.abs(target-t)<.001 || scrollY>distance+h*.35 || scrollY<=opening)t=target
   else{t+=(target-t)*.18;schedule()}
   const scale=Math.max(w/800,h/450)*(1+.035*t)
   const view=w/scale
   const depth=t*(.52+.48*t)
   const x=432-244*depth
   const gap=Math.min(52+112*depth,view*.51)
   const center=Math.max(view/2,Math.min(800-view/2,x+gap*.46))
   const left=Math.max(w-800*scale,Math.min(0,w/2-center*scale))
   const top=(h-450*scale)*.74
   rail.style.transform='translate('+left+'px,'+top+'px) scale('+scale+')'
   const size=Math.min(56+164*depth,view*1.26,h/scale*.62)
   placeWalker(young,x+gap,size*.53,t*3.24+.16)
   placeWalker(adult,x,size,t*2.04)
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(move)}}
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 reduced.addEventListener('change',schedule)
 move()
}
