const sky=document.querySelector('.sky');
for(let n=0;n<70;n++){const i=document.createElement('i');i.textContent='✦';
i.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${6+Math.random()*14}px;opacity:${.2+Math.random()*.6}`;sky.append(i);}
