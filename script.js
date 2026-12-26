const b=document.getElementById('burger'),n=document.getElementById('nav');
b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
n.onclick=()=>n.classList.remove('open');
document.querySelectorAll('.slider').forEach(s=>{const t=s.firstElementChild;let i=0;
setInterval(()=>{const c=t.children,v=Math.round(t.clientWidth/c[0].offsetWidth);
i=i>=c.length-v?0:i+1;t.style.transform=`translateX(-${c[i].offsetLeft-c[0].offsetLeft}px)`},+s.dataset.delay)});
