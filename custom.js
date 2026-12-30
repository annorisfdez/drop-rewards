// Local brand and Spanish copy, including text rendered after interaction.
const translations = await fetch('/translations.json').then(r => r.json());
function translate(root) {
  if (!root) return;
  const nodes = root.nodeType===Node.TEXT_NODE ? [root] : (() => {
    const items=[];const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) items.push(walker.currentNode);return items;
  })();
  for(const node of nodes){
    if(node.parentElement?.closest('script,style,textarea')) continue;
    const key=node.textContent.trim().replace(/\s+/g,' ');
    if(translations[key]) node.textContent=node.textContent.replace(node.textContent.trim(),translations[key]);
  }
}
translate(document.body);
let queued=false;
const pending=new Set();
new MutationObserver(records=>{
  for(const record of records){
    if(record.type==='characterData') pending.add(record.target);
    else for(const node of record.addedNodes) pending.add(node);
  }
  if(queued||!pending.size) return;queued=true;
  queueMicrotask(()=>{queued=false;for(const node of pending) if(node.isConnected) translate(node);pending.clear();});
}).observe(document.body,{subtree:true,childList:true,characterData:true});
const dialog=document.createElement('dialog');
dialog.className='drop-dialog';dialog.setAttribute('aria-labelledby','drop-contact-title');
dialog.innerHTML=`<button type="button" class="drop-dialog-close" aria-label="Cerrar">×</button><small>DROP / PARTNERSHIPS</small><h2 id="drop-contact-title">Lo próximo<br>empieza contigo.</h2><p>Esta vista previa interactiva no recopila datos personales ni envía información externa.</p><button type="button" class="drop-dialog-ack">Entendido ↗</button><p role="status" hidden></p>`;
document.body.append(dialog);
document.addEventListener('click',event=>{
  const link=event.target.closest('[data-drop-contact]');
  if(!link)return;event.preventDefault();dialog.showModal();
});
dialog.querySelector('.drop-dialog-close').addEventListener('click',()=>dialog.close());
dialog.querySelector('.drop-dialog-ack').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden) window.__engineFx?.stop();else window.__engineFx?.start();
});
