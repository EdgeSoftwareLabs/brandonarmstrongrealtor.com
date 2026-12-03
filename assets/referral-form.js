(function(){
  var f=document.getElementById('referral-form'); if(!f) return;
  var st=document.getElementById('referral-status');
  function say(msg,ok){ if(!st) return; st.textContent=msg; st.className='form-status '+(ok?'ok':'err'); }
  f.addEventListener('submit',function(ev){
    var needs=f.querySelectorAll('input[name="need"]:checked');
    if(!needs.length){ ev.preventDefault(); say('Please check at least one thing you need help with.',false); return; }
    if(!f.checkValidity()){ return; } // let the browser show its own messages
    if(!window.fetch||!window.FormData){ return; } // plain form post fallback
    if(/REPLACE_WITH_FORM_ID/.test(f.action)){ ev.preventDefault(); say('This form is not connected yet. Please call or text 719-822-3544.',false); return; }
    ev.preventDefault();
    var fd=new FormData(f), list=[]; needs.forEach(function(n){list.push(n.value)});
    fd.delete('need'); fd.append('need',list.join('; '));
    var btn=f.querySelector('button[type="submit"]'); if(btn) btn.disabled=true; say('Sending...',true);
    fetch(f.action,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){
      if(r.ok){ f.reset(); say('Thank you. I got your request and will call or text you soon. If it is urgent, call or text 719-822-3544.',true); }
      else { say('Sorry, that did not go through. Please call or text 719-822-3544 or email brandon@thefrteam.com.',false); }
    }).catch(function(){ say('Sorry, that did not go through. Please call or text 719-822-3544 or email brandon@thefrteam.com.',false); })
    .then(function(){ if(btn) btn.disabled=false; });
  });
})();
