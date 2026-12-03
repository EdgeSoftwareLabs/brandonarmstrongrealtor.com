(function(){
  var f=document.getElementById('referral-form'); if(!f) return;
  var st=document.getElementById('referral-status');
  function say(msg,ok){ if(!st) return; st.textContent=msg; st.className='form-status '+(ok?'ok':'err'); }
  f.addEventListener('submit',function(ev){
    var needs=f.querySelectorAll('input[name="need"]:checked');
    if(!needs.length){ ev.preventDefault(); say('Please check at least one thing you need help with.',false); return; }
    if(!f.checkValidity()){ return; }
    if(!window.fetch||!window.FormData){ return; } // no-JS / old-browser: regular POST to Formspree
    ev.preventDefault();
    var fd=new FormData(f), list=[];
    needs.forEach(function(n){list.push(n.value)});
    fd.delete('need'); fd.append('need',list.join('; '));
    var btn=f.querySelector('button[type="submit"]'); if(btn) btn.disabled=true; say('Sending...',true);
    fetch(f.action,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){
      if(r.ok){ f.reset(); say('Thanks, I got it and will reach out soon.',true); }
      else { say('Sorry, that did not go through. Please call or text 719-822-3544.',false); }
    }).catch(function(){ say('Sorry, that did not go through. Please call or text 719-822-3544.',false); })
    .then(function(){ if(btn) btn.disabled=false; });
  });
})();
