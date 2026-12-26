(() => {
  const trigger=document.getElementById('ayan-signature-trigger');
  const panel=document.getElementById('ayan-signature-panel');
  const close=document.getElementById('ayan-signature-close');
  if(!trigger||!panel||!close)return;
  const label=document.getElementById('ayan-signature-label');
  const name=document.getElementById('ayan-signature-name');
  const tagline=document.getElementById('ayan-signature-tagline');
  const email=document.getElementById('ayan-signature-email');
  const line=panel.querySelector('.signature-line');
  let animationId=0;
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  async function typewriter(element,text,speed,id){element.textContent='';element.classList.add('typing');for(const character of text){if(id!==animationId)return;element.textContent+=character;await wait(speed)}if(id===animationId)element.classList.remove('typing')}
  async function openSignature(){const id=++animationId;[label,name,tagline].forEach(el=>{el.textContent='';el.classList.remove('typing')});line.style.opacity='0';email.style.opacity='0';email.style.visibility='hidden';panel.inert=false;panel.classList.add('is-open');panel.setAttribute('aria-hidden','false');trigger.setAttribute('aria-expanded','true');close.focus();if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){label.textContent='A DIGITAL ORIGINAL BY';name.textContent='Mohammad Ayan.';tagline.textContent='An imprint of imagination.';line.style.opacity='1';email.style.visibility='visible';email.style.opacity='1';return}await wait(600);if(id!==animationId)return;await typewriter(label,'A DIGITAL ORIGINAL BY',35,id);if(id!==animationId)return;await wait(250);if(id!==animationId)return;await typewriter(name,'Mohammad Ayan.',90,id);if(id!==animationId)return;line.style.opacity='1';await wait(600);if(id!==animationId)return;await typewriter(tagline,'An imprint of imagination.',55,id);if(id!==animationId)return;await wait(400);if(id===animationId){email.style.visibility='visible';email.style.opacity='1'}}
  function closeSignature(){animationId++;panel.classList.remove('is-open');panel.setAttribute('aria-hidden','true');panel.inert=true;trigger.setAttribute('aria-expanded','false');[label,name,tagline].forEach(el=>el.classList.remove('typing'));trigger.focus()}
  trigger.addEventListener('click',()=>panel.classList.contains('is-open')?closeSignature():openSignature());
  close.addEventListener('click',closeSignature);
  document.addEventListener('click',event=>{if(panel.classList.contains('is-open')&&!panel.contains(event.target)&&!trigger.contains(event.target))closeSignature()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&panel.classList.contains('is-open'))closeSignature()});
})();
