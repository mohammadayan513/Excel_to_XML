import {read,run} from './core.js';
import {validateXML} from '../lib/index-browser.mjs';
const $=id=>document.getElementById(id);
let selectedWorkbook=null,job=0;
const add=(tag,text,to=$('out'))=>to.appendChild(Object.assign(document.createElement(tag),{textContent:text}));
function choose(f){
  job++; $('out').textContent='';
  selectedWorkbook=f instanceof File && /\.xlsx$/i.test(f.name)?f:null;
  $('name').textContent=selectedWorkbook?`Selected: ${selectedWorkbook.name} (${Math.ceil(selectedWorkbook.size/1024)} KB)`:f?'Only .xlsx Excel workbooks are accepted.':'No file selected.';
  $('drop').classList.toggle('has-file',!!selectedWorkbook);
  $('go').disabled=!selectedWorkbook;
  $('go').setAttribute('aria-disabled',String(!selectedWorkbook));
}
const fileInput=$('file');
fileInput.addEventListener('change',()=>choose(fileInput.files?.[0]||null));
fileInput.addEventListener('input',()=>choose(fileInput.files?.[0]||null));
$('drop').addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';$('drop').classList.add('over');});
$('drop').addEventListener('dragleave',e=>{if(!$('drop').contains(e.relatedTarget))$('drop').classList.remove('over');});
$('drop').addEventListener('drop',e=>{
  e.preventDefault();e.stopPropagation();$('drop').classList.remove('over');
  const dropped=e.dataTransfer?.files?.[0];
  if(!dropped){choose(null);return;}
  if(!/\.xlsx$/i.test(dropped.name)){choose(dropped);return;}
  try{const dt=new DataTransfer();dt.items.add(dropped);fileInput.files=dt.files;}catch(err){/* The File object is still retained for processing below. */}
  choose(dropped);
});
$('xsd').addEventListener('change',()=>{job++;$('out').textContent='';});

$('go').onclick=async()=>{
  if(!selectedWorkbook)return;
  const mine=++job;
  $('go').disabled=true;
  $('out').textContent='Validating workbook and preparing XML…';
  try{
    const own=$('xsd').files[0];
    const bundledResponse=await fetch('resources/FMU_goAML_Schema_5.0.2.xml');
    if(!bundledResponse.ok)throw Error('Bundled FMU XSD resource could not be loaded.');
    const bundledText=await bundledResponse.text();
    const text=(own?await own.text():bundledText).replace(/^\uFEFF/,'');
    const doc=new DOMParser().parseFromString(text,'application/xml');
    const schemaElements=[...doc.getElementsByTagNameNS('http://www.w3.org/2001/XMLSchema','element')];
    if(doc.getElementsByTagName('parsererror').length || doc.documentElement.localName!=='schema' || !schemaElements.some(e=>e.getAttribute('name')==='report'))
      throw Error('Selected file is not a readable goAML XSD containing the report element.');
    const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
    const hash=await hex(text),bundledHash=await hex(bundledText);
    const S=read(XLSX.read(await selectedWorkbook.arrayBuffer(),{cellNF:true,cellDates:false}),XLSX);
    const {reports,errors,xsd,notes}=await run(S,doc,text,validateXML);
    if(mine!==job)return;
    $('out').textContent='';
    const schemaLabel=!own?'Bundled FMU goAML Schema 5.0.2':hash===bundledHash?own.name+' (same as bundled XSD)':own.name+' (user-supplied; authenticity not verified)';
    add('p',`Schema used: ${schemaLabel}. SHA-256: ${hash}`);
    const show=list=>{const ul=add('ul','');list.forEach(e=>add('li',`${e.sheet} | Row ${e.row} | ${e.field}: ${e.reason}`,ul));};
    add('h2',`Workbook Checks: ${errors.length?`Failed (${errors.length} error(s))`:'Passed'}`);
    if(errors.length)show(errors);
    add('h2',`XSD Validation: ${xsd.length?`Failed (${xsd.length} error(s))`:'Passed'}`);
    if(xsd.length)show(xsd);
    notes.forEach(n=>add('p',n));
    if(!reports.length || errors.length || xsd.length){
      add('p','XML download is disabled because workbook checks or supplied-XSD validation failed.');
      return;
    }
    add('p','The generated XML passed the selected XSD validation. This does not guarantee acceptance by the live FMU portal.');
    for(const r of reports){
      const a=add('a','Download STR-F XML');
      a.href=URL.createObjectURL(new Blob([r.xml],{type:'application/xml;charset=utf-8'}));
      a.download=`STRF_${String(r.id||'REPORT').replace(/[^\w-]/g,'_')}.xml`;
    }
  }catch(e){if(mine===job)$('out').textContent='Could not process the workbook: '+e.message;}
  finally{if(mine===job)$('go').disabled=!selectedWorkbook;}
};

// Lightweight accessible navigation between the three workspace tabs.
const tabButtons=[...document.querySelectorAll('[data-tab]')];
const tabPanels={converter:$('converter-panel'),resources:$('resources-panel'),faq:$('faq-panel')};
function activateTab(name){
  tabButtons.forEach(btn=>{const active=btn.dataset.tab===name;btn.classList.toggle('active',active);btn.setAttribute('aria-selected',String(active));});
  Object.entries(tabPanels).forEach(([key,panel])=>{const active=key===name;panel.hidden=!active;panel.classList.toggle('active',active);});
}
tabButtons.forEach(btn=>btn.addEventListener('click',()=>activateTab(btn.dataset.tab)));
