(function(){
  var jobs=[
    {t:"Junior Data Analyst",m:"Remote · Full-time · Fresher",s:"92% skill match",k:["SQL","Excel","Python"],w:"Your SQL test score is in the top group for this role."},
    {t:"Frontend Intern",m:"Lucknow · 6 months",s:"87% skill match",k:["HTML","CSS","React"],w:"Your portfolio projects match the stack they use."},
    {t:"Content and Social Associate",m:"Hybrid · Entry-level",s:"81% skill match",k:["Writing","Instagram","Canva"],w:"Your writing sample was verified in the skill test."}
  ];
  var i=0,stack=document.getElementById('stack');
  function card(j,behind){
    var d=document.createElement('div');d.className='card'+(behind?' behind':'');
    d.innerHTML='<span class="stamp m">MATCH</span><span class="stamp p">PASS</span><span class="score">'+j.s+'</span><h3>'+j.t+'</h3><div class="meta">'+j.m+'</div><ul class="chips">'+j.k.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><div class="why">'+j.w+'</div>';
    return d;
  }
  function render(){
    stack.innerHTML='';
    if(i>=jobs.length){
      var dn=document.createElement('div');dn.className='done show';
      dn.innerHTML='<h3>That’s the idea.</h3><p>Real roles, matched to your verified skills.</p><a class="btn" href="#join">Join the waitlist</a><button class="btn ghost" id="again" type="button">Try again</button>';
      stack.appendChild(dn);
      document.getElementById('again').onclick=function(){i=0;render()};
      return;
    }
    if(jobs[i+1])stack.appendChild(card(jobs[i+1],true));
    var top=card(jobs[i],false);stack.appendChild(top);attach(top);
  }
  function fling(el,dir){
    el.classList.remove('dragging');
    el.style.transform='translateX('+(dir*420)+'px) rotate('+(dir*18)+'deg)';el.style.opacity='0';
    setTimeout(function(){i++;render()},300);
  }
  function attach(el){
    var x0=null,dx=0,sm=el.querySelector('.stamp.m'),sp=el.querySelector('.stamp.p');
    el.addEventListener('pointerdown',function(e){x0=e.clientX;el.classList.add('dragging');el.setPointerCapture(e.pointerId)});
    el.addEventListener('pointermove',function(e){
      if(x0===null)return;dx=e.clientX-x0;
      el.style.transform='translateX('+dx+'px) rotate('+(dx/18)+'deg)';
      sm.style.opacity=Math.max(0,Math.min(1,dx/100));sp.style.opacity=Math.max(0,Math.min(1,-dx/100));
    });
    function end(){
      if(x0===null)return;var d=dx;x0=null;dx=0;
      if(Math.abs(d)>90){fling(el,d>0?1:-1)}
      else{el.classList.remove('dragging');el.style.transform='';sm.style.opacity=sp.style.opacity=0}
    }
    el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
  }
  function act(dir){var t=stack.querySelector('.card:not(.behind)');if(t){t.querySelector(dir>0?'.stamp.m':'.stamp.p').style.opacity=1;fling(t,dir)}}
  document.getElementById('match').onclick=function(){act(1)};
  document.getElementById('pass').onclick=function(){act(-1)};
  render();

  document.getElementById('wl').addEventListener('submit',function(e){
    e.preventDefault();
    var em=document.getElementById('em').value,role=document.getElementById('role').value;
    try{localStorage.setItem('hiresmart-waitlist',JSON.stringify({email:em,role:role}))}catch(err){}
    document.getElementById('msg').textContent='Thanks! You’re on the list.';
    e.target.reset();
  });
})();
