const header=document.querySelector('.header'),menu=document.querySelector('.menu-toggle');
if(menu){menu.addEventListener('click',()=>{const open=header.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open))});document.querySelectorAll('#navigation a').forEach(a=>a.addEventListener('click',()=>{header.classList.remove('nav-open');menu.setAttribute('aria-expanded','false')}))}
const dialog=document.querySelector('#image-dialog'),img=document.querySelector('#dialog-image'),cap=document.querySelector('#dialog-caption');
document.querySelectorAll('.zoomable').forEach(btn=>btn.addEventListener('click',()=>{img.src=btn.dataset.image;img.alt=btn.querySelector('img').alt;cap.textContent=btn.dataset.caption;dialog.showModal()}));
document.querySelector('#close-dialog')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
