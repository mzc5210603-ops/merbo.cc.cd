/* FORTIFY */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
document.querySelectorAll('.nav button').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.nav button').forEach(function(x){x.classList.remove('on')});
  document.querySelectorAll('.page').forEach(function(x){x.classList.remove('on')});
  b.classList.add('on');$('#p-'+b.getAttribute('data-p')).classList.add('on');
})});
function analyze(){
  var v=$('#pw').value,rules=[
    ['至少 8 位',v.length>=8],['至少 12 位',v.length>=12],['含大写字母',/[A-Z]/.test(v)],
    ['含小写字母',/[a-z]/.test(v)],['含数字',/[0-9]/.test(v)],['含特殊符号',/[^A-Za-z0-9]/.test(v)],
    ['无连续数字',!/012|123|234|345|456|567|678|789/.test(v)],['无重复字符',!/(.)\1\1/.test(v)]
  ];
  var score=0;rules.forEach(function(r){if(r[1])score++});
  var pct=score/rules.length;
  $('#checks').innerHTML=rules.map(function(r){return '<div class="chk '+(r[1]?'ok':'')+'"><i>'+(r[1]?'✓':'')+'</i>'+r[0]+'</div>'}).join('');
  $('#score').textContent=Math.round(pct*100);
  var arc=$('#gaugeArc');arc.style.strokeDashoffset=251*(1-pct);
  var color=pct<.4?'#e63946':pct<.7?'#f59f00':'#4ade80';
  arc.style.stroke=color;
  var lv=pct<.25?'非常弱':pct<.5?'较弱':pct<.7?'中等':pct<.85?'强':'非常强';
  $('#level').textContent=v?(lv):'等待输入';$('#level').style.color=color;
  var entropy=v.length*(rules.filter(function(r){return r[1]}).length/8)*3.3;
  $('#crack').textContent=v?('估算熵值 ≈ '+entropy.toFixed(1)+' bits · 暴力破解时间 '+(entropy>50?'极长':entropy>35?'数周到数月':entropy>25?'数小时':'几乎瞬间')):'';
}
$('#pw').addEventListener('input',analyze);analyze();
function genPass(){
  var s='';if($('#gu').checked)s+='ABCDEFGHJKLMNPQRSTUVWXYZ';if($('#gl').checked)s+='abcdefghijkmnopqrstuvwxyz';
  if($('#gd').checked)s+='23456789';if($('#gs').checked)s+='!@#$%^&*()-_=+[]{}?';
  if(!s){$('#genout').textContent='请至少选择一种字符';return}
  var len=parseInt($('#glenR').value),buf=new Uint32Array(len);crypto.getRandomValues(buf);
  var out='';for(var i=0;i<len;i++)out+=s[buf[i]%s.length];$('#genout').textContent=out;
}
$('#glenR').addEventListener('input',function(){$('#glen').textContent=this.value});
$('#gbtn').addEventListener('click',genPass);
$('#gcopy').addEventListener('click',function(){var t=$('#genout').textContent;if(t&&t!=='—')navigator.clipboard&&navigator.clipboard.writeText(t)});
genPass();
})();
