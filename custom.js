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
dialog.innerHTML=`<button type="button" class="drop-dialog-close" aria-label="Cerrar">×</button><small>DROP / PARTNERSHIPS</small><h2 id="drop-contact-title">Lo próximo<br>empieza contigo.</h2><p>Cuéntanos qué tienes en mente.</p><form><label>Tu nombre<input name="name" autocomplete="name" required maxlength="120"></label><label>Tu email<input name="email" type="email" autocomplete="email" required maxlength="200"></label><label>Tu proyecto<textarea name="project" rows="3" required maxlength="2000"></textarea></label><button type="submit">Preparar solicitud ↗</button><p style="font-size:11px">Formulario de demostración: no se envía información.</p></form><p role="status" hidden></p>`;
document.body.append(dialog);
document.addEventListener('click',event=>{
  const link=event.target.closest('[data-drop-contact]');
  if(!link)return;event.preventDefault();dialog.showModal();
});
dialog.querySelector('.drop-dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
dialog.querySelector('form').addEventListener('submit',event=>{
  event.preventDefault();const status=dialog.querySelector('[role=status]');status.hidden=false;
  status.textContent='Solicitud preparada. Esta demostración no envía datos; el formulario está listo para conectarse a tu servicio de contacto.';
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden) window.__engineFx?.stop();else window.__engineFx?.start();
});
