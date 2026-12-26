const b=document.getElementById('burger'),n=document.getElementById('nav');
b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
n.onclick=()=>n.classList.remove('open');
document.querySelectorAll('.slider[data-delay]').forEach(s=>{const t=s.firstElementChild;let i=0;
setInterval(()=>{const c=t.children,v=Math.round(t.clientWidth/c[0].offsetWidth);
i=i>=c.length-v?0:i+1;t.style.transform=`translateX(-${c[i].offsetLeft-c[0].offsetLeft}px)`},+s.dataset.delay)});
const track=document.querySelector('.manual .track');
if(track){
  let pos=0,timer;
  const move=dir=>{
    const total=track.children.length;
    pos=(pos+dir+total)%total;
    track.style.transform=`translateX(-${pos*100}%)`;
  };
  const start=()=>{
    clearInterval(timer);
    timer=setInterval(()=>move(1),3000);
  };
  document.querySelectorAll('.arrows button').forEach(btn=>btn.onclick=()=>{
    move(Number(btn.dataset.dir));
    start();
  });
  start();
}
