(function(){
  var fell=document.getElementById('fell');
  if(fell){
    var drop=function(){fell.classList.remove('go');void fell.offsetWidth;fell.classList.add('go');};
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){setTimeout(drop,450);io.disconnect();}},{threshold:.6});io.observe(fell);}
    var b=document.getElementById('fell-btn'); if(b) b.addEventListener('click',drop);
  }
  var form=document.getElementById('form');
  if(form){
    form.addEventListener('submit',function(e){
      var msg=document.getElementById('form-msg');
      var n=document.getElementById('f-name').value.trim(),p=document.getElementById('f-phone').value.trim();
      if(form.dataset.live&&n&&p){return;}
      e.preventDefault();
      msg.hidden=false;
      msg.textContent=(!n||!p)?'Add your name and phone so we can reach you.':'This is a preview, so nothing was sent. Once the site is live, this request goes straight to the Setareh Group office.';
    });
  }
  document.querySelectorAll('.menu nav a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').open=false;});});
  var lb=document.getElementById('lightbox');
  if(lb){
    var big=lb.querySelector('img'),last=null;
    var close=function(){lb.hidden=true;if(last)last.focus();};
    document.querySelectorAll('.masonry button').forEach(function(btn){btn.addEventListener('click',function(){last=btn;var im=btn.querySelector('img');big.src=im.src;big.alt=im.alt;lb.hidden=false;lb.querySelector('button').focus();});});
    lb.querySelector('button').addEventListener('click',close);
    lb.addEventListener('click',function(e){if(e.target===lb)close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close();});
  }
})();
