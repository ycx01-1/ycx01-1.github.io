---
title: 健身数据
layout: page
---

我的训练记录，数据来自自己的健身记录表，不定期同步。最近同步：2026-12-11。

<div id="fitness-dashboard"></div>
<style>
#fitness-dashboard{margin-top:1.2rem}
.fit-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.8rem;margin-bottom:1.6rem}
.fit-card{border:1px solid rgba(76,201,240,.35);border-radius:.7rem;padding:1rem;text-align:center}
.fit-card b{display:block;font-size:1.7em;color:#4cc9f0}
.fit-card span{opacity:.7;font-size:.9em}
.fit-section{margin:1.8rem 0}
.fit-section h3{margin-bottom:.7rem}
.fit-pr{display:flex;align-items:center;gap:.8rem;padding:.45rem 0;border-bottom:1px solid rgba(128,128,128,.18)}.fit-pr>span:first-child{min-width:7.5em}.fit-pr-bar{flex:1;height:.55rem;background:rgba(128,128,128,.18);border-radius:999px;overflow:hidden}.fit-pr-bar i{display:block;height:100%;background:#4cc9f0;border-radius:999px}
.fit-pr b{color:#4cc9f0}
.fit-day{margin-bottom:1.2rem}
.fit-day h4{margin:.4rem 0}
.fit-day table{width:100%;border-collapse:collapse;font-size:.95em}
.fit-day td{padding:.3rem .4rem;border-bottom:1px solid rgba(128,128,128,.14)}
.fit-day td:last-child{text-align:right;opacity:.85}
#fit-chart{width:100%;height:180px}
</style>
<script>
(function(){
var workouts = [{"date": "2026-12-10", "note": "背加三头（减载）", "exercises": [{"name": "反手高位下拉", "sets": [[61, 17], [68, 12], [75, 12], [68, 12]]}, {"name": "对握T杆划船", "sets": [[45, 12], [45, 12], [45, 12]]}, {"name": "低位反手器械下拉", "sets": [[30, 20], [40, 12], [40, 12]]}, {"name": "鹦鹉螺", "sets": [[40, 12], [60, 10], [50, 12]]}, {"name": "杠铃划船", "sets": [[40, 17], [60, 15], [50, 17]]}, {"name": "哑铃对握碎颅者", "sets": [[10, 14], [10, 15], [10, 11]]}, {"name": "三头单臂绳索下拉", "sets": [[12, 13], [19, 10], [12, 12]]}, {"name": "三头下压", "sets": [[47, 12], [40, 14]]}]}, {"date": "2026-12-12", "note": "肩加腿（减载）", "exercises": [{"name": "实力推", "sets": [[40, 12], [40, 12], [30, 12]]}, {"name": "w杆提拉", "sets": [[20, 20], [30, 17], [40, 14], [50, 12]]}, {"name": "哑铃飞鸟", "sets": [[12.5, 16], [12.5, 13], [15, 13], [17.5, 7]]}, {"name": "插片固定推肩", "sets": [[80, 16], [95, 17], [105, 11]]}, {"name": "蝴蝶机反向飞鸟", "sets": [[50, 14], [50, 14], [55, 10]]}, {"name": "倒蹬", "sets": [[100, 20], [120, 12], [120, 12]]}, {"name": "颈前深蹲", "sets": [[40, 9], [50, 10]]}, {"name": "泽奇深蹲", "sets": [[50, 10]]}, {"name": "俯身腿弯举（内收和外八）", "sets": [[45, 14], [50, 14]]}, {"name": "器械悬垂举腿（风车式）", "sets": [[0, 18], [0, 18]]}, {"name": "器械悬垂举腿（正常）", "sets": [[5, 12], [5, 12]]}]}];
var totalSets=0,totalVolume=0,exerciseSet={},prs={};
workouts.forEach(function(w){
  w.volume=0;
  w.exercises.forEach(function(ex){
    exerciseSet[ex.name]=1;
    ex.sets.forEach(function(s){
      totalSets++; var v=s[0]*s[1]; totalVolume+=v; w.volume+=v;
      if(!prs[ex.name]||s[0]>prs[ex.name]) prs[ex.name]=s[0];
    });
  });
});
var html='<div class="fit-stats">'
+'<div class="fit-card"><b>'+workouts.length+'</b><span>训练次数</span></div>'
+'<div class="fit-card"><b>'+totalVolume.toLocaleString()+' kg</b><span>总容量</span></div>'
+'<div class="fit-card"><b>'+totalSets+'</b><span>总组数</span></div>'
+'<div class="fit-card"><b>'+Object.keys(exerciseSet).length+'</b><span>动作种类</span></div>'
+'</div>';
html+='<div class="fit-section"><h3>每次训练容量</h3><canvas id="fit-chart"></canvas></div>';
html+='<div class="fit-section"><h3>各动作最大重量</h3>';
var maxPr=Math.max.apply(null,Object.keys(prs).map(function(k){return prs[k];}));
Object.keys(prs).sort(function(a,b){return prs[b]-prs[a];}).forEach(function(name){
  var pct=Math.round(prs[name]/maxPr*100);
  html+='<div class="fit-pr"><span>'+name+'</span><span class="fit-pr-bar"><i style="width:'+pct+'%"></i></span><b>'+prs[name]+' kg</b></div>';
});
html+='</div><div class="fit-section"><h3>最近训练</h3>';
workouts.slice().reverse().slice(0,5).forEach(function(w){
  html+='<div class="fit-day"><h4>'+w.date+(w.note?' · '+w.note:'')+'（容量 '+w.volume.toLocaleString()+' kg）</h4><table>';
  w.exercises.forEach(function(ex){
    var sets=ex.sets.map(function(s){return s[0]+'kg×'+s[1];}).join('，');
    html+='<tr><td>'+ex.name+'</td><td>'+sets+'</td></tr>';
  });
  html+='</table></div>';
});
html+='</div>';
document.getElementById('fitness-dashboard').innerHTML=html;
var canvas=document.getElementById('fit-chart');
var dpr=window.devicePixelRatio||1;
var W=canvas.clientWidth,H=180;
canvas.width=W*dpr;canvas.height=H*dpr;
var ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
var maxV=Math.max.apply(null,workouts.map(function(w){return w.volume;}));
var bw=Math.min(56,(W-40)/workouts.length*0.6);
workouts.forEach(function(w,i){
  var x=20+(W-40)*(workouts.length===1?0.5:i/(workouts.length-1||1))-bw/2;
  if(workouts.length===1)x=W/2-bw/2;
  var h=(H-46)*(w.volume/maxV);
  ctx.fillStyle='#4cc9f0';
  ctx.fillRect(x,H-26-h,bw,h);
  ctx.fillStyle='rgba(160,180,200,.9)';
  ctx.font='12px sans-serif';ctx.textAlign='center';
  ctx.fillText(w.volume.toLocaleString(),x+bw/2,H-32-h);
  ctx.fillText(w.date.slice(5),x+bw/2,H-8);
});
})();
</script>

<script>
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function animate(el) {
    var text = el.textContent;
    var match = text.match(/([\d,]+)/);
    if (!match) return;
    var target = parseInt(match[1].replace(/,/g, ''), 10);
    var suffix = text.slice(match.index + match[1].length);
    var start = null, duration = 1100;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cards = document.querySelectorAll('.fit-card b');
  if (!cards.length) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { animate(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.4 });
  cards.forEach(function (el) { el.setAttribute('data-count-up', '1'); observer.observe(el); });
})();
</script>
