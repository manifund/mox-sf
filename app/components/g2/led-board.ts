// @ts-nocheck
/* The homepage "Upcoming events" LED board: draws each event row as orange
   dot-matrix text on a canvas, with a light flicker, and scrolls event names
   that are too long to fit, one at a time. Ported as-is from the G2 design's
   vanilla script; returns a cleanup function for when the page unmounts. */

export function setupLedBoard(root: ParentNode): () => void {

  var board=root.querySelector('.eb');if(!board)return function(){};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return function(){};
  // The canvas is part of the page markup (not inserted here) so React's
  // hydration never meets a node it didn't render. The "LED on" flag lives on
  // <html>, which is outside the hydrated tree.
  var rowsEl=board.querySelector('.rows'),cv=rowsEl&&rowsEl.querySelector('canvas.led');
  if(!cv||!cv.getContext)return function(){};var ctx=cv.getContext('2d');
  var rows=[].slice.call(rowsEl.querySelectorAll('.row'));
  document.documentElement.setAttribute('data-led','');
  var G={"A":[126,17,17,17,126],"B":[127,73,73,73,54],"C":[62,65,65,65,34],"D":[127,65,65,34,28],"E":[127,73,73,73,65],"F":[127,9,9,9,1],"G":[62,65,73,73,122],"H":[127,8,8,8,127],"I":[0,65,127,65,0],"J":[32,64,65,63,1],"K":[127,8,20,34,65],"L":[127,64,64,64,64],"M":[127,2,12,2,127],"N":[127,4,8,16,127],"O":[62,65,65,65,62],"P":[127,9,9,9,6],"Q":[62,65,81,33,94],"R":[127,9,25,41,70],"S":[70,73,73,73,49],"T":[1,1,127,1,1],"U":[63,64,64,64,63],"V":[31,32,64,32,31],"W":[63,64,56,64,63],"X":[99,20,8,20,99],"Y":[7,8,112,8,7],"Z":[97,81,73,69,67],"0":[62,81,73,69,62],"1":[0,66,127,64,0],"2":[66,97,81,73,70],"3":[33,65,69,75,49],"4":[24,20,18,127,16],"5":[39,69,69,69,57],"6":[60,74,73,73,48],"7":[1,113,9,5,3],"8":[54,73,73,73,54],"9":[6,73,73,41,30],"-":[8,8,8,8,8],"+":[8,8,62,8,8],"!":[95],".":[96,96],":":[54,54],",":[80,48],"'":[5,3],"&":[54,73,85,34,80],"/":[32,16,8,4,2]," ":[0,0,0]},ON='#FF8A2B',GAP=9;
  function cols(s){s=s.toUpperCase();var o=[];for(var i=0;i<s.length;i++){var g=G[s[i]]||G[' '];if(i)o.push(0);for(var c=0;c<g.length;c++)o.push(g[c])}return o}
  function hs(x,y){var n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
  var P,R,W,H,dpr,fields=[],longs=[],grid=document.createElement('canvas');
  function layout(){
    dpr=Math.min(window.devicePixelRatio||1,3);
    var r=rowsEl.getBoundingClientRect();W=r.width;H=r.height;
    var dp=Math.max(4,Math.round((innerWidth<480?2.3:2.6)*dpr));P=dp/dpr;R=P*.42;
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px';cv.style.height=H+'px';
    var nx=Math.floor(W/P),ny=Math.floor(H/P);
    grid.width=cv.width;grid.height=cv.height;var g=grid.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='rgba(255,138,43,.06)';g.beginPath();
    for(var y=0;y<ny;y++)for(var x=0;x<nx;x++){g.moveTo((x+.5)*P+R,(y+.5)*P);g.arc((x+.5)*P,(y+.5)*P,R,0,6.2832)}g.fill();
    // unlit dots fade out toward the panel edges so the grid has no hard border
    g.globalCompositeOperation='destination-in';var e=14,v=g.createLinearGradient(0,0,0,H);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(e/H,'#000');v.addColorStop(1-e/H,'#000');v.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=v;g.fillRect(0,0,W,H);
    var hz=g.createLinearGradient(0,0,W,0);hz.addColorStop(0,'rgba(0,0,0,0)');hz.addColorStop(e/W,'#000');hz.addColorStop(1-e/W,'#000');hz.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=hz;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
    var keep={};fields.forEach(function(f){keep[f.key]=f});fields=[];longs=[];
    rows.forEach(function(row,ri){var rr=row.getBoundingClientRect(),gy=Math.round((rr.top+rr.height/2-r.top)/P-3.5);
      [].forEach.call(row.children,function(sp,k){var sr=sp.getBoundingClientRect(),x0=Math.round((sr.left-r.left)/P),x1=k<2?x0+Math.floor(sr.width/P):nx-1;
        var f={key:ri+':'+k,ri:ri,gy:gy,x0:x0,vis:Math.max(1,x1-x0),c:cols(sp.textContent),off:0};f.long=f.c.length>f.vis;
        var old=keep[f.key];if(old&&f.long)f.off=Math.min(old.off,f.c.length+GAP-1);
        fields.push(f);if(f.long)longs.push(f)})});
    draw(performance.now(),false)}
  var start=-1,tick=0,glitch={},turn=0,hold=40,last=0,running=false;
  function spawn(ghost){for(var n=0;n<5;n++){var f=fields[Math.random()*fields.length|0],L=Math.min(f.vis,f.c.length),i=Math.random()*L|0,ci=f.long?(f.off+i)%(f.c.length+GAP):i,m=ci<f.c.length?f.c[ci]:0,r=Math.random()*7|0;
      if(!m&&!ghost)continue;var lit=(m>>r)&1;if(ghost===!!lit)continue;
      glitch[(f.x0+i)*1024+f.gy+r]={g:ghost,lv:ghost?.16+Math.random()*.14:.06+Math.random()*.22,end:tick+(ghost?3+Math.random()*6:2+Math.random()*6)|0};return}}
  function step(){tick++;
    for(var k in glitch)if(glitch[k].end<=tick)delete glitch[k];
    var n=Math.random()<.5?1:Math.random()<.6?2:3;while(n--)spawn(false);
    if(Math.random()<.18)spawn(true);
    if(longs.length&&tick*80>1600){var f=longs[turn%longs.length];if(hold>0)hold--;else{f.off++;if(f.off>=f.c.length+GAP){f.off=0;turn++;hold=22}}}}
  function draw(now,anim){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(grid,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);
    if(start<0)return;var t=now-start,b=[[],[],[]],sp=[],done=true;
    fields.forEach(function(f){var per=f.c.length+GAP,L=f.long?f.vis:Math.min(f.vis,f.c.length),d=f.ri*130;
      for(var i=0;i<L;i++){var ci=f.long?(f.off+i)%per:i;if(ci>=f.c.length)continue;var m=f.c[ci];if(!m)continue;var x=f.x0+i;
        for(var r=0;r<7;r++)if((m>>r)&1){var y=f.gy+r,h=hs(x,y);if(anim!==false&&t<d+h*720){done=false;continue}
          var q=glitch[x*1024+y];if(q&&!q.g){sp.push(x,y,q.lv);continue}b[(h*977|0)%3].push(x,y)}}});
    ctx.fillStyle=ON;[.86,.94,1].forEach(function(a,k){var p=b[k];if(!p.length)return;ctx.globalAlpha=a;ctx.beginPath();
      for(var j=0;j<p.length;j+=2){var cx=(p[j]+.5)*P,cy=(p[j+1]+.5)*P;ctx.moveTo(cx+R,cy);ctx.arc(cx,cy,R,0,6.2832)}ctx.fill()});
    for(var j=0;j<sp.length;j+=3){ctx.globalAlpha=sp[j+2];ctx.beginPath();ctx.arc((sp[j]+.5)*P,(sp[j+1]+.5)*P,R,0,6.2832);ctx.fill()}
    for(var k in glitch){var q=glitch[k];if(!q.g)continue;ctx.globalAlpha=q.lv;ctx.beginPath();ctx.arc(((k/1024|0)+.5)*P,(k%1024+.5)*P,R,0,6.2832);ctx.fill()}
    ctx.globalAlpha=1;return done}
  function loop(now){if(!running)return;requestAnimationFrame(loop);
    var intro=now-start<1400;if(now-last<(intro?40:80))return;last=now;if(!intro)step();draw(now)}
  var io=new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&start<0)start=performance.now();
    if(v&&!running){running=true;requestAnimationFrame(loop)}else if(!v)running=false},{threshold:.3});
  layout();io.observe(board);
  var rt;function onResize(){clearTimeout(rt);rt=setTimeout(layout,120)}addEventListener('resize',onResize);
  var alive=true;if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(alive)layout()});
  return function(){alive=false;running=false;io.disconnect();clearTimeout(rt);removeEventListener('resize',onResize);ctx.clearRect(0,0,cv.width,cv.height);document.documentElement.removeAttribute('data-led')};

}
