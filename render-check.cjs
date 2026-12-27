// Standalone visual regression smoke test. Uses the Chrome already on the runner.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),cp=require('node:child_process'),os=require('node:os');
const cases=[
 ['nave',.17,1.58,5.7,-.022,.158,1],
 ['altar',-.94,1.58,-9.6,.126,.31,1],
 ['choir',-.05,1.61,-12,3.141,.163,1],
 ['sacristy',-13.77,1.596,-21.51,2.1,0,1],
 ['seats',.81,1.56,8.94,.97,-.365,.93],
 ['garden',19.03,1.59,6,-1.94,.37,1],
 ['snow',19.03,1.59,6,-1.94,.37,1],
 ['keeper',0,1.54,8.85,0,0,1]
];
const lite=process.env.MOBILE==='1';
const pages=['index.html','sandbox.html'];
const mime={'.webp':'image/webp','.jpg':'image/jpeg','.js':'application/javascript','.mp3':'audio/mpeg','.woff2':'font/woff2'};
const root=fs.mkdtempSync(path.join(os.tmpdir(),'kostolnik-render-'));
const chrome=process.env.CHROME||'google-chrome';
let current=0,proc,timeout,done=false,received=0;
const startCheck=async function(){
 const send=(info)=>fetch('/result',{method:'POST',body:JSON.stringify(info)}).then(r=>r.text());
 try{
  if($('start').disabled)throw Error('button disabled');
  capture=()=>{};audio.fx=audio.start=audio.pause=()=>{};
  $('level').value='2';$('quality').value='native';$('cinema28').value=innerWidth<600?'off':'ultra';$('brightness').value=108;
  prefs();start();$('kitLayer').hidden=true;time=3.12;exposure=1.08;detailMode="native";factor=1;
  for(let [name,x,y,z,yaw,pitch,lamp] of checks){
   if(name==='snow')winter26=true;
   if(name==='keeper'){guard.x=x+.05;guard.z=z-1.47;guard.floor=0;guard.yaw=Math.PI;}
   player.floor=y>=4.3?1:0;player.x=x;player.z=z;player.yaw=yaw;player.pitch=pitch;
   const cam={x,y,z,yaw,pitch,lamp,fov:1.174};
   render(cam,threatGuard());
   const error=gl.getError();if(error!==0)throw Error(name+' WebGL '+error);
   const preview=document.createElement('canvas');preview.width=canvas.width;preview.height=canvas.height;
   preview.getContext('2d').drawImage(canvas,0,0);
   const img=preview.toDataURL("image/jpeg",.88).split(',')[1];
   if(img.length<3500)throw Error('unexpected empty image: '+name);
   await send({name,img});
  }
  await send({ok:true});
 }catch(e){await send({error:e.message+' '+e.stack})}
};
function page(){
 let patch='const checks='+JSON.stringify(current?[cases[0],cases[3]]:cases)+';boot().then('+startCheck.toString()+').catch(console.error)';
 return fs.readFileSync(pages[current],'utf8').replace('preserveDrawingBuffer:false','preserveDrawingBuffer:true')
  .replace('paintFront26();requestAnimationFrame(frame)','paintFront26()')
  .replace("}catch(e){console.error(e);$('error').hidden","}catch(e){throw e;$('error').hidden")
  .replace('boot();\n\n</script>',()=>patch+'\n</script>');
}
function finish(msg){
 if(done)return;done=true;clearTimeout(timeout);
 if(proc&&proc.exitCode===null)proc.kill();
 srv.closeAllConnections();srv.close();
 if(msg){console.error(msg);process.exitCode=1}
}
const srv=http.createServer((req,res)=>{
 let u=req.url.split('?')[0];res.setHeader("Cache-Control","no-store");
 if(u==='/'){res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});res.end(page());return}
 if(u==='/result'&&req.method==='POST'){
  let data='';req.on('data',d=>data+=d);req.on('end',()=>{
   const r=JSON.parse(data);res.end('ok');
   if(r.error){finish('Render error '+String(r.error).slice(0,800));return}
   if(r.ok){
    if(received!==(current?2:cases.length)){finish('frame count');return}
    console.log('passed',pages[current],received);
    if(++current>=pages.length)finish();
    else {proc.kill();launch()}
    return
   }
   if(!cases.some(a=>a[0]===r.name)||!/^[a-zA-Z0-9+\/=]+$/.test(r.img))return finish('unexpected input');
   received++;
   for(let j=0;j<r.img.length;j+=12000)console.log('IMG'+current+r.name+' '+r.img.slice(j,j+12000));
   console.log('RENDERED',current,r.name,r.img.length)
  });return
 }
 if(/^\/(?:(?:art13|art29|art30|sfx14)\/[\w.-]+|basilica24\.js)$/.test(u)&&mime[path.extname(u)]&&fs.existsSync('.'+u)){
  res.writeHead(200,{'Content-Type':mime[path.extname(u)]});res.end(fs.readFileSync('.'+u));return
 }
 res.writeHead(404);res.end()
});
function launch(){
 received=0;
 let p=proc=cp.spawn(chrome,['--headless=new','--no-default-browser-check','--no-first-run','--disable-sync','--disable-background-networking','--disable-extensions','--autoplay-policy=no-user-gesture-required','--force-device-scale-factor=1','--window-size='+(current?'460,860':'1040,654'),'--user-data-dir='+path.join(root,String(current)),'--enable-unsafe-swiftshader','--use-angle=swiftshader','http://127.0.0.1:'+srv.address().port+'/'],{stdio:['ignore','ignore','pipe']});
 p.stderr.on('data',d=>{if(/Shader Error|gpu crash|CONSOLE/i.test(d))console.log(d.toString().slice(-460))});
 p.on('error',e=>finish(String(e)));p.on('exit',c=>{if(!done&&p===proc)finish('browser closed '+c)})
}
srv.listen(0,'127.0.0.1',()=>{timeout=setTimeout(()=>finish('timeout'),350000);launch()})
