
'use strict';
function shutBetween(x,z,u,v,f=0){
 if(!f&&sealed31()&&(z-18.68)*(v-18.68)<=0&&abs(v-z)>.00001&&abs(mix(x,u,(18.68-z)/(v-z))+4.62)<.83)return true;
 for(let d of passages){
  if(d.f!==f||d.angle>.64)continue;
  const side=d.axis==='z',a=side?x-d.x:z-d.z,b=side?u-d.x:v-d.z;
  if(a*b>0||abs(a-b)<.00001)continue;
  const at=side?mix(z,v,a/(a-b))-d.z:mix(x,u,a/(a-b))-d.x;
  if(abs(at)<d.w*.5)return true
 }
 return false
}
function doorInWay(x,z,f,r){
 if(!f&&sealed31()&&abs(x+4.62)<.82+r&&abs(z-18.76)<.12+r)return true;
 for(let d of passages)if(f===d.f&&d.angle<.64){
  let a=abs(x-d.x),b=abs(z-d.z);
  if(d.axis==='z'?(a<r+.084&&b<r+d.w*.5):(b<r+.084&&a<r+d.w*.5))return true
 }
 return false
}
function openPassage(d,manual=false){
 if(d.type==='arch'||d.braced||d.tagLocked||d.busted)return;
 if(manual&&d.open){
  if(teamPlayers().some(p=>p.floor===d.f&&hypot(p.x-d.x,p.z-d.z)<1.07)||keeperVisible&&squad42.some(a=>d.f===a.floor&&a._distance(d.x,d.z)<1.04)||tech46&&d.f===tech46.floor&&tech46._distance(d.x,d.z)<.87){notice('Odstúp od dverí.',1);return}
  d.open=false;d.gripDelay=.64
 }else if(!d.open)d.open=true;
 else return;
 // The moving leaf triggers the hinge cue on all clients.
 if(manual&&keeperVisible)disturb(d.x,d.z,6.6,d.f)
}
function animatePassages(dt){
 for(let d of passages){
  if(d.type==='arch')continue;
  if(!guest())doorPressure(d,dt);
  d.judder=max(0,(d.judder||0)-dt);
  if((d.open&&d.angle===0||!d.open&&d.angle===1)&&!d.busted)hingeCue26(d,false);
  const before28=d.angle;
  d.angle=clamp(d.angle+(d.open?1:-1)*dt*(d.busted?5.8:2.15));
  if(before28!==d.angle&&!d.busted&&d.angle===+d.open&&typeof settle28==='function')settle28(d,false)
 }
}
function drawPassages(cam=player){
 for(let d of passages){
  if(d.type==='arch')continue;
  const dx=cam.x-d.x,dz=cam.z-d.z;
  if(dx*dx+dz*dz>38*38||abs(cam.y-storeys[d.f]-1.4)>8.5)continue;
  if(!visibleSphere(d.x,storeys[d.f]+1.4,d.z,d.type==='quiet'?2.35:2.08))continue;
  // Keep the sacristy and chapel sightlines through the sanctuary openings.
  if(cam.x>=-5.22&&cam.z<19.39&&d.x< -7.01&&d.z> -6)continue;
  cacheScenePart(d.display??={},d.angle+(d.judder||0),doorGeometry,d)
 }
}

// Polished joinery. The mitres share a profile so all four sides meet cleanly.
// Profile stations specify inset, projection from the timber and wood stain.
function mitre19(x,b,z,w,h,face,profile,mat='wood',light=.052){
 let outer;
 for(const [a,d,col] of profile){
  const u=w*.5-a,y=b+a,t=b+h-a,p=z+face*d;
  const inner=[[x-u,y,p],[x+u,y,p],[x+u,t,p],[x-u,t,p]];
  if(outer)for(let k=0;k<4;k++){
   const j=(k+1)%4,v=.22+.14*k,L=(k%2?h:w)*.6;
   // Sample only a sliver across the grain on the narrow fillets.
   quad(outer[k],outer[j],inner[j],inner[k],mat,col,light,L,v+.035,0,v)
  }
  outer=inner
 }
}
function field19(x,b,z,w,h,face,depth,tint,mat='wood'){
 // A dark quirk, a rounded bead, a recessed channel and a bevel into the field.
 const a=min(.045,w*.15,h*.132);
 mitre19(x,b,z,w,h,face,h<.28?[
  [0,.0007],[a*.33,.0016,0x684431],[a,depth,0xe4c7a6]
 ]:[
  [0,.0007],[a*.16,depth*.31,0x684431],[a*.36,depth*.98,0xe1b98e],
  [a*.52,depth*.99,0xf6d8b8],[a*.63,depth*.32,0x78523e],[a,depth,tint]
 ],mat);
 const k=z+face*depth,l=x-w*.5+a,r=x+w*.5-a,t=b+h-a;
 quad([l,t,k],[r,t,k],[r,b+a,k],[l,b+a,k],mat,tint,.061,w*.67,h*.58)
}
function lever19(x,y,z,dir,face){
 // Forged backplate, keyhole, brass hub and curved return on the lever.
 const Z=d=>z+face*d,P=(u,v,d)=>[x+dir*u,y+v,Z(d)];
 box(x,y-.154,Z(.006),.057,.211,.014,'plain',0x56331e,.089);
 box(x,y-.148,Z(.014),.049,.199,.006,'plain',0xae793c,.119);
 for(let v of [-.138,.041])wall(x,y+v-.002,Z(.018),.009,.004,'plain',0xffdf96,.128);
 wall(x,y-.091,Z(.018),.015,.014,'plain',0x170e09);
 wall(x,y-.108,Z(.018),.008,.018,'plain',0x170e09);
 rod(P(0,0,.017),P(0,0,.029),.025,.018,'plain',gold,.156,7);
 rod(P(0,0,.029),P(0,0,.066),.018,.014,'plain',bronze,.133,6);
 rod(P(-.014,0,.066),P(-.007,0,.066),.0002,.014,'plain',bronze,.16,6);
 rod(P(-.007,0,.066),P(.077,-.009,.076),.014,.012,'plain',gold,.17,6);
 rod(P(.077,-.009,.076),P(.139,-.004,.074),.012,.016,'plain',0xd39d51,.17,6);
 rod(P(.139,-.004,.074),P(.151,.001,.071),.016,.001,'plain',gold,.17,6)
}
function pressKnob19(x,y,z){
 rod([x,y,z],[x,y,z+.01],.026,.018,'plain',bronze,.093,8);
 rod([x,y,z+.01],[x,y,z+.039],.018,.012,'plain',0xc18a46,.105,8);
 oval(x,y,z+.047,.028,.028,.021,'plain',gold,.164,6)
}
function pull19(x,y,z,vertical=false){
 // Standoff feet anchor both ends of a pull to the leaf.
 const L=vertical?.073:.056,P=(a,d)=>[x+(vertical?0:a),y+(vertical?a:0),z+d];
 for(let s of [-L,L]){
  rod(P(s,0),P(s,.042),.015,.009,'plain',bronze,.133,5)
 }
 if(vertical)box(x,y-L-.009,z+.04,.018,L*2+.018,.018,'plain',gold,.146);
 else box(x,y-.009,z+.04,L*2+.018,.018,.018,'plain',gold,.146)
}
function doorCase41(w,h,rich){
 const g=w*.5,stain=0xa48671;
 for(const i of [-1,1]){
  const X=i*(g+.047);
  // A stopped, bevelled lining. The central recess catches the closing leaf.
  eased29(X,0,0,.112,h+.011,.31,'carvedOak',stain,.024,.004);
  for(const j of [-1,1]){
   if(!rich)upright41(g,i,j,h,[[.036,.15],[.043,.168,0xa27b56],[.056,.174,0xd7b28e],[.073,.161,0xb3987f],[.081,.16,0x71533d],[.12,.177,0xc0a389],[.15,.175,0xaf896d],[.162,.097,0x694833]]);
   // Dark pencil line and rounded bead on the frame's inner arris.
   const bead=[[.004,.154],[.008,.16,0x583826],[.012,.164,0xc3915d],[.019,.164,0xdeb388],[.024,.157,0x966541],[.029,.154,0x6a4832]];
   upright41(g,i,j,h,bead);
  }
  box(i*(g-.019),.025,-.054,.031,h-.027,.025,'carvedOak',0x886650,.017);
  // The fixed hinge knuckles line up with the two leaf-mounted straps.
  for(const b of [.255,2.127]){
   const x=i*(g-.013),z=.055;
   for(const [a,rad,L,c] of [[-.01,.014,.026,0xc89b69],[.015,.012,.107,0x91623d],[.122,.013,.021,0xc49b70]]){
    cyl(x,b+a,z,rad,L,'brass',c,.046,8)
   }
   box(i*(g-.012),b+.007,z,.006,.124,.068,'brass',0x947253,.044)
  }
  eased29(i*(g+.078),.001,0,.202,.259,.36,'stone',0xbdad94,.019,.008)
 }
}
function doorPlate41(ctx,name){
 const g=ctx.createLinearGradient(0,0,16,106);
 for(const [p,c] of [[0,'#34251c'],[.11,'#64503a'],[.37,'#463427'],[.64,'#36261e'],[.89,'#291d17'],[1,'#674c35']])g.addColorStop(p,c);
 ctx.fillStyle=g;ctx.fillRect(0,0,512,106);
 for(let i=0;i<134;i++){
  ctx.fillStyle=i%3?'#1e120911':'#ebd7b518';ctx.fillRect(i*167%512,i*61%106,9+i*13%65,.75)
 }
 const gilt=ctx.createLinearGradient(0,0,0,106);
 for(const [p,c] of [[0,'#b88851'],[.32,'#fff0c5'],[.67,'#ebc792'],[1,'#b88750']])gilt.addColorStop(p,c);
 ctx.strokeStyle=gilt;ctx.lineWidth=1.6;ctx.strokeRect(7,7,498,92);
 ctx.lineWidth=.85;ctx.strokeRect(11,11,490,84);
 for(const x of [25,487]){
  ctx.beginPath();ctx.arc(x,53,5,0,TAU);ctx.fillStyle=gilt;ctx.fill();
  ctx.fillStyle='#452e18';ctx.fillRect(x-4,52,8,2)
 }
 ctx.font='bold 54px Georgia,serif';ctx.textBaseline='middle';ctx.textAlign='center';
 ctx.fillStyle='#100c09';ctx.fillText(name,257,57,418);
 ctx.fillStyle=gilt;ctx.fillText(name,256,55,418)
}
function doorGeometry(d){
 if(d.kkd)return kkdLeaf46(d);
  const a=d.angle*d.angle*(3-2*d.angle)*1.555+(d.judder||0)*.24*abs(sin(time*47)),k=cos(a),l=sin(a),B=d.axis==='z'?PI/2:0,
    base=groundAt(d.x,d.z,d.f),h=d.type==='existing'?2.409:2.464,w=d.w*.5-.026;
  if(d.type==='landing44'){swingLanding44(d,a);return}
  if(d.type==='quiet'){quietDoor(d,a);return}
  if(d.type==='grille'){stairGate(d,a);return}
  for(let i of [-1,1]){
   const off=i*(w+.014-w*.5*k),s=w*.5*l,ang=B-i*a;
   model=[d.x+off*cos(B)-s*sin(B),base,d.z+off*sin(B)+s*cos(B),cos(ang),sin(ang)];
   scarPanel14(d,i);if(cellDoor44(d)){enamelLeaf44(w,h,i,false);continue}
   if(d.type==='existing'){choirDoor33(i,w,h);continue}
   box(0,.026,0,w,h,.078,'wood',0x88624c);
   if(i===1)box(-w*.5-.011,.027,0,.048,h-.002,.041,'wood',0x614131);
   for(let j of [-1,1]){
    let t=j*.044,u=i<0?.001:.5;
    quad([-w*.5,h+.024,t],[w*.5,h+.024,t],[w*.5,.027,t],[-w*.5,.027,t],'leaf',white,.095,u+.498,1,u,0);
    // Follow the four floral carvings on each half of the original door photograph.
    for(let [top,bottom] of [[.035,.217],[.254,.454],[.495,.701],[.735,.96]]){
     mitre19(0,.026+h*(1-bottom),t,w*.8,h*(bottom-top),j,
       [[0,.0008],[.014,.011,0xd4a57b],[.025,.001,0x71503b]])
    }
    lever19(-i*w*.45,1.103,t,i,j)
    for(let b of [.255,2.127])box(i*(w/2-.035),b,.055*j,.054,.149,.034,'plain',bronze,.066)
   }
  }
  model=null
}
function specialAction(p){
 if(bellLanded14&&((p.floor===1&&abs(p.x)<1.07&&p.z>=18.06&&p.z<19.45&&cos(p.yaw)<-.4)||(sealed15&&p.floor===5&&abs(p.z-20.54)<.58&&p.x< -3.08&&p.x> -4.25&&sin(p.yaw)>.4)))return {kind:'rubble',label:'Zavalený vstup do veže'};
 if(p.floor===1&&abs(p.z+16.37)<.989&&p.x>-7.54&&p.x<-5.1)return {kind:'peek',label:p.peeking?'Odstúpiť od okna':'Pozrieť sa do kostola'};
 let choice=null,nearest=2;
 if(!p.floor&&p.x< -6.68&&p.x>-8.65&&abs(p.z+20.42)<1.76&&sin(p.yaw)>.2)return {kind:'camera',label:cut39?'Počítač bez prúdu':cctv.on?'Sledovať kamery':'Počítač je vypnutý'};
 if(!p.floor&&distance(gate.x,gate.z)<2.36)return {kind:'gate',label:'Skontrolovať mrežu'};
 if(!p.floor&&sealed.some(([x,z])=>distance(x,z)<1.76&&(x-p.x)*sin(p.yaw)-(z-p.z)*cos(p.yaw)>.13))return {kind:'locked',label:'Skontrolovať dvere'};
 for(let [x,z,yaw,f] of closets)if(f===p.floor){
   let u=sin(yaw),v=-cos(yaw),ds=(p.x-x)*u+(p.z-z)*v;
   if(ds>.42&&ds<1.82&&abs((p.x-x)*v-(p.z-z)*u)<.938)return {label:'Ukryť sa v skrini',kind:'in',closet:true,cx:x,cz:z,x:x+.57*u,z:z+.57*v,yaw}
 }
 for(let d of passages){
  if(d.busted||d.tagLocked||d.type==='arch'||d.f!==p.floor)continue;
  let a=d.axis==='x',r=distance(d.x,d.z),dot=(d.x-p.x)*sin(p.yaw)-(d.z-p.z)*cos(p.yaw);
  let priority=r-.74*dot/max(.01,r);
  if(abs(a?p.x-d.x:p.z-d.z)>d.w*.5+.147||priority>=nearest||r>2.05)continue;
  if(d.open&&(r<1.09||dot<r*.8))continue;
  if(!d.open&&dot<-.45*r)continue;
  nearest=priority;choice={kind:'door',d,label:d.kkd?kkdLabel46(d,p):d.type==='grille'?(d.open?'Zavrieť mrežu':'Otvoriť mrežu'):d.open?'Zavrieť dvere':'Otvoriť dvere'}
 }
 if(choice)return choice;
 if(p.floor===13){
  if(p.lookout)return {kind:'lookout',label:'Odstúpiť od okna'};
  const X=p.x,Z=p.z-23.08;
  for(let [yaw,x,z,close] of [[PI,0,3.54,Z>2.02&&abs(X)<1.33],[PI/2,2.966,0,X>.4&&abs(Z)<1.92],[-PI/2,-2.966,0,X< -1.31&&abs(Z)<1.92],[0,0,-3.54,Z< -1.02&&abs(X)<1.66]]){
   if(close&&cos(p.yaw-yaw)>.58)return {kind:'lookout',label:'Pozrieť sa na mesto',yaw,x,z:z+23.08}
  }
 }
 if(!bellDown14&&p.floor===13&&distance(0,24.27)<1.62)return {kind:'peal',label:'Zazvoniť na zvon'};
 if(p.floor===1&&distance(0,16.42)<1.48&&p.z<17.78)return {kind:'organ',label:cut39?'Mechy bez prúdu':'Zahrať na organe'};
 if(p.floor&&p.z< -14.3&&p.x< -9){
  const i=p.z< -18.5?-1:1,across=abs(p.z+18.5);
  let k=Math.round((-p.x-13.10)/1.333);
  if(k>=0&&k<5){
   const x=-13.10-k*1.333,dx=x-p.x,dz=-18.5+i*clamp(across,.877,2.979)-p.z,r=hypot(dx,dz);
   if(r<.91&&(r<.65||p.crouch||dx*sin(p.yaw)-dz*cos(p.yaw)>r*.35))
    return {label:'Skryť sa pod lavicou',kind:'in',pew:true,x,z:-18.5+i*clamp(across,1.35,2.51),yaw:PI/2}
  }
 }
 return null
}
function grille(){
 const {x,z}=gate;
 solid(x,z,5,.152,3.8);model=[x,0,z,1,0];
 for(let i=-13;i<=13;i++){
  let a=i*.182;
  cyl(a,.028,0,i%13===0?.077:.028,3.48,'plain',0x373738,.099,7);
  for(let y of [.442,2.608,3.066])oval(a,y,0,.048,.073,.046,'plain',bronze,.133,6);
  cyl(a,3.49,0,.063,.17,'plain',bronze,.078,6,.007);
  if(i<13)hoop(a+.091,2.812,0,.088,.011,bronze,.134,10)
 }
 for(let y of [.056,.316,1.121,2.582,3.055,3.42])box(0,y,0,4.946,.069,.089,'plain',0x252629,.093);
 for(let a of [-.072,.072])box(a,.02,0,.095,3.51,.118,'plain',0x302a21,.078);
 hoop(0,1.137,-.123,.111,.022,gold,.188,14);
 box(0,.922,-.142,.201,.177,.083,'plain',gold,.198);box(0,.964,-.186,.027,.067,.017,'plain',0x27221d);
 model=null;exitVault()
}
function playOrgan(){
 if(cut39){if(!guest())notice('Dúchadlo organa je bez prúdu.');return}
 if(time<(player.nextChord||0))return;
 player.nextChord=time+3.1;
 audio.fx('organ');
 if(keeperVisible)for(const a of keepers42)a.noise(player.x,player.z,46,player.floor);
 notice('Tóny sa rozliehajú bazilikou.',2)
}


function stairGate(d,a){
 const width=d.w*.5-.027,iron=0x343032;
 for(let i of [-1,1]){
  model=[d.x+width*.5*sin(a),0,d.z+i*(width*.5*(2-cos(a))+.005),i*sin(a),cos(a)];
  scarPanel14(d,i);for(let j=-3;j<=3;j++){
   let x=j*width/6.2;
   cyl(x,.025,0,abs(j)===3?.031:.016,2.37,'plain',iron,.084,6);
   for(let h of [.48,1.78])cyl(x,h,0,.029,.045,'plain',bronze,.09,7);
   if(j<3)for(let y of [.298,2.096])hoop(x+width/12.4,y,0,.076,.011,bronze,.06,9)
  }
  for(let h of [.061,.18,.398,1.07,1.974,2.194,2.314])box(0,h,0,width,.048,.054,'plain',iron,.077);
  hoop(0,1.405,0,.229,.018,bronze,.11,16);
  box(0,1.239,-.019,.039,.334,.064,'plain',gold,.088);
  box(0,1.447,-.019,.208,.035,.065,'plain',gold,.088);
  box(-i*.372,.91,0,.169,.341,.088,'plain',iron,.09);
  for(let j of [-1,1]){box(-i*.351,1.117,.089*j,.201,.037,.039,'plain',gold,.14);box(-i*.379,1.09,.051*j,.053,.077,.081,'plain',bronze,.14)}
 }
 model=null
}

// Guard impacts play recorded effects. The host rolls once per impact and sends remaining integrity and the latest die face.
const impacts={},impactData={hit:'data:audio/mpeg;base64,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RNTU/Gs/n3NTF0rUlsNtP4qrjVFlT//qh9P9TvH9zyj3zXFYwhpj9riSXbOiTSu1Hp0QPepH6Ti0mmmrfx2osOHnsfA1Dg+aRioCYXq720bG1HhYGrTs1WmcLFJY7c5b5ut+FWrqznPjxCE1ykCOYaqmLYw8bpBKye51Uce00O1Wmt5W4H2hI6GY/Ht0iGzcl3LssJcmnC/bFqVA2CyISZbjlejKj5pYmETEgXr9QKm0Vzrjz1mlU59IJtjIao2912TykEyE5KfdZ2g21Y/TRvLxMoxFogQBLO5YwQS2amX/+2jE6QAU7ib8LZkFgk9E4Fm8IAAci9q6tLdfVQQUe+P9+HFEESJ8UUeWoeltgCEBB8qiIeiPAoFApH80dVXD6RKJzJHiG7IEKbE0KBtyiN2q4q22imSTbYI69MSY8bZy02UzPuNMvZvE7jOrQJuyF1aD8tNJbV2aXrosRZGOZGpxtaZxrErtNLopUttZ0NspsTqVolzDVkKJpDW1dQm9LWGqvPJadfINRKnmppNVtypLbj4utnWUNKmDTfXi1kpq/szizGVtrIraJWU8ereskR9zf6cJrPQG5qIoxizhEjTMmhSFhslXE7LJHZwTBpYGRAaFRWogDLRZ7OpuHH344tNct2Y9P1u5y3dm1c7W3lhhZt6wu/rWud3gLSGx1Kc3WMjyt5QzJnnl6zNqWTW7I82z7PzKD2lmq+wk+UyNrM9lYjitdwiYPEB5ZDXJ0Zz2I8jmtk/9xg5S+xlV+kUeM+T2ZNoYp2X/+2jE9IAWZicDLaDTwwzE3wm3pABcKM8penw1XMqMpSpqnMvt149hpgXdbNoVG2lkaYwKzNLmkBHAaBwKyICkBguDIWNik43slUnsyuoSjDfrJZhEuSpNK4ti02acS15UAgYzG2syakpMYVBVWrD6TU1KGTUgoIdegjC0TG1RgZqTXyihjWNf//4bUp+TEGMBBDgMPhlKTU6rGs5saxv9Yao1XWHf5tVZ1a6xqoIcBcBjVYcvlTFPJ2Vs5Tokily1eYSOtH1st5KWCmJEWc0oOAQKTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+2jE4oAS+ib6LA03wmBE3NiRmviqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=',kick:'data:audio/mpeg;base64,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',cup:'data:audio/mpeg;base64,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9W2l7U16XWfMxpnJuZXnKyIr3mw721s+tK4XOUWbCg5rw1tKXaar9Rv9MYyWSndPzY8IQuctxUnNEkkrNKRVEMyirTZHNyU6PrBVL5Q+kvVxJn0z5N4b5awytzvM/80ez27fbNN/GqR9eaFvWcSZ+1yrFCq75tFta8Su324u7Xe5iwG9fYUJmfRKRpM1bvnWvvdPWf7zW1K3hWiC6G0AZINT1zB3Bok0azz7/O1WoRuZ8Ruml9uIKipLeoUV4t5Xrtkef479le8vdy7MaGQ6WPDVhdTWR4pfvStSftvVbZf/+2jE7wAREOkQzQ3pyvRE4AHHmjg9U5K/euuYY8Hcq8RnINnjOiOuT9TgeGgAvnlAnB2fJl+Z2K4SiVZ29fzKxLuY1pDtjw5dQrx87+s3tvW66vNRfew09Nv5z7eLTf1/FzaNJPSI53jTQabzbc2qXiSazm33ebd82lxeHscwPOwjCcZoutUw810/kR/mQSUYVnbFo0x7fOoqWY7yV+bXQ2SlUyDRmRGnY1ZVOd9+U1fNY231y9rZLrrr/pNXaJaYzFI74adjPq3+JtTGXg5DbNbqtMgnr4W/5ak87YzgJRBCepy7C7Hpa/LXbl76SyPxutDlqMWJezyMkVniv3N48hv8RLvJrx8RMP4r/clNx6ajSavfFM3i7vCgXv5J4GNuWLVvjM9NbvubeovvabEPV701mHC1HdCupCNv1rul9Gv3nW0stNLdTIqQ6FpbIdHT030lJ4eW6em/kxXPJ6Wy9qSy9/eNGSn/+2jE9YPWFhsCDbzRyrVEYEG3mjnJopmnnHmdOQyB8DUnBOINamZKQNIaEF8SAI0mluHmmOUjUqqla9S6obcqTuzAsBP1Qv7SAFQMFCQCYAkwZYKNFBRZHDUTkjSLEtOWaick6MTlJOjFbWuiyTzJqJyUzztOSNROqzcmapyMMbGqs1VAEEKAUMv5rsdWrsarGjakxqtWMYUmFQU4CTCgomiUAnEkzRtSYUFE0TGqkzRuqzKtWMaqwqNVKNVqrBQUTAKATrsdWrG6saNV2aiQqJtFzKLL/6lVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2jE8AMUvhMGDTxxyqm/X0mTDflVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU='};
let impactShake=0;
function warmImpacts(){
 if(!audio.c||impacts.ready)return;
 impacts.ready=true;
 for(let [k,u] of Object.entries(impactData)){
  const bytes=Uint8Array.from(atob(u.split(',')[1]),b=>b.charCodeAt(0));
  audio.c.decodeAudioData(bytes.buffer).then(b=>impacts[k]=b).catch(()=>{})
 }
}
function impactSound(k,vol=1,rate=1,where=null){
 if(audio.muted||audio.paused||!audio.c||!impacts[k])return;
 const src=audio.c.createBufferSource(),amp=audio.c.createGain();
 src.buffer=impacts[k];src.playbackRate.value=rate;amp.gain.value=.79*vol;src.connect(amp);amp.connect(where?soundPoint26(where).input:audio.out);src.start()
}
function holdButton(id,down,up){
 const b=$(id);
 b.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);down()};
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=up;
 b.oncontextmenu=e=>e.preventDefault()
}
function setupBracing(){holdButton('brace',()=>held.KeyR=true,()=>held.KeyR=false)}
function resetBracing(){
 impactShake=0;
 for(const d of passages)Object.assign(d,{braced:false,busted:false,hp23:100,die23:0,striker23:null,timer:0,judder:0,gripDelay:0,approach:0})
}
function canBrace(d,p){
 if(!d||p.hidden||p.tied||d.f!==p.floor||d.type==='arch'||d.type==='grille'||d.tagLocked||d.busted||d.open)return false;
 const x=d.x-p.x,z=d.z-p.z,dist=hypot(x,z);
 return dist<=2.06&&abs(d.axis==='z'?z:x)<d.w*.5+.15&&x*sin(p.yaw)-z*cos(p.yaw)>dist*.32
}
function braceHUD(){
 const d=action?.kind==='door'?action.d:null,br=$('brace');
 br.hidden=!canBrace(d,player);
 if(!br.hidden){
  const n=passages.indexOf(d),on=player.brace===n;
  br.classList.toggle('pressed',on);
  const hp=d.hp23;
  br.classList.toggle('worn',hp<100);br.classList.toggle('fragile',hp<=30);
  br.style.setProperty('--timber',hp+'%');
  doText(br,(on?'Držíš dvere':touch?'Podrž dvere':'R  ·  Podrž dvere')+(on||hp<100?'  ·  '+hp+' %':''))
 }
}
function updateBrace(){
 const p=player;
 let d=held.KeyR&&action?.kind==='door'?action.d:null;
 if(held.KeyR&&!canBrace(d,p)&&!p.hidden){
  const next=specialAction(p);d=next?.kind==='door'?next.d:null
 }
 p.brace=feed<0&&held.KeyR&&canBrace(d,p)?passages.indexOf(d):-1
}
// One d6. The same roll drives damage, impact movement, pitch and loudness.
function force23(die){return [11,14,18,11][level]+[3,4,6,3][level]*die}
function strikeDoor(d){
 const force=force23(d.die23),u=force/54;
 d.judder=.118+.204*u;
 const dist=distance(d.x,d.z);
 if(player.floor!==d.f||dist>13)return;
 impactSound(d.busted?'kick':'hit',min(1.13,3/max(.2,dist))*(d.busted?1:.59+.5*u),1.11-.23*u,d);
 if(d.busted){
  const n=d.axis==='z',v=(n?player.x<d.x:player.z<d.z)?-1:1;
  chips14fx.push([time,d.x,groundAt(d.x,d.z,d.f)+1.08,d.z,n?v:0,0,n?0:v,1])
 }
 if(dist<2.8){
  impactShake=max(impactShake,time+(d.busted?.34:.084+.134*u));
  notice(d.busted?'Dvere povolili! Utekaj!':(d.die23>4?'Silný úder':d.die23>2?'Úder':'Slabý úder')+'  ·  −'+force+' %',d.busted?1.8:.61)
 }
}
function braceState(){
 let a=[];
 passages.forEach((d,i)=>{if(d.hp23<100||d.braced||d.busted)a.push([i,d.busted?0:d.hp23,+d.braced,d.die23])});
 return a
}
function acceptBracing(data){
 if(!Array.isArray(data))return;
 for(let d of passages)d.braced=false;
 for(const row of data){
  if(!Array.isArray(row)||row.length!==4||!row.every(Number.isInteger))continue;
  const [i,hp,held,die]=row,d=passages[i];
  if(!d||hp<0||hp>d.hp23||die<0||die>6)continue;
  const hit=hp<d.hp23&&die;
  d.hp23=hp;d.braced=hp>0&&!!held;d.busted=!hp;d.die23=die;
  if(!hp)d.open=true;
  if(hit&&!party?.arriving)strikeDoor(d)
 }
}
function doorPressure(d,dt){
 if(d.open||d.busted||d.tagLocked){d.braced=false;d.striker23=null;d.timer=d.approach=0;return}
 d.gripDelay=max(0,d.gripDelay-dt);
 let brace=null,nearby=false,attacker=null;
 for(const p of teamPlayers())if(p.brace>=0&&passages[p.brace]===d&&(p===player||time-p.lastPose<1)&&canBrace(d,p)){brace=p;break}
 d.braced=!!brace;
 if(!keeperVisible||d.open||d.tagLocked)return;
 for(const a of squad42){
  if(a.stunUntil>time||a.sleeping||a.sitting||a.floor!==d.f||a._distance(d.x,d.z)>=1.38||!a.owns(d.x,d.z,d.f))continue;
  nearby=true;
  if(!brace)continue;
  const opposite=d.axis==='z'?(brace.x-d.x)*(a.x-d.x)<0:(brace.z-d.z)*(a.z-d.z)<0;
  if(opposite&&(a.mode==='search'||a.mode==='chase'||d.striker23===a||blockedRelief44(a,d)))attacker=a
 }
 if(!attacker)d.striker23=null;
 if(!nearby||brace)d.approach=0;
 if(nearby&&!brace){
  d.approach+=dt;d.timer=0;
  if(d.approach>.33&&!d.gripDelay)openPassage(d);
  return
 }
 if(!attacker){d.timer=0;return}
 d.timer+=dt;
 if(d.timer<(d.hp23<100?.87-.072*level:.47))return;
 d.timer=0;d.striker23=attacker;d.die23=1+Math.floor(Math.random()*6);
 d.hp23=max(0,d.hp23-force23(d.die23));
 if(!d.hp23){
  d.braced=false;d.busted=true;d.open=true;
  attacker._search(brace.x,brace.z,brace.floor)
 }
 strikeDoor(d)
}


;

'use strict';

// Join successive turning profiles exactly, including the shoulders of footed pieces.
function lathe29(x,y,z,profile,m,col,e=.052,n=14){
 if(rich34&&(m==='wood'||m==='brass'||m==='carvedOak')&&n>=7){
   return turn36(x,y,z,profile,m,col,e,n,false,x*.28+z*.37+y*.115)
 }
 for(let i=1;i<profile.length;i++){
  const [a,r]=profile[i-1],[b,s,c,l]=profile[i];
  cyl(x,y+a,z,r,b-a,m,c??col,l??e,n,s);
  if(m==='opal29'&&!casting14&&quad===surfaceQuad29){
   const list=batch[m],buf=list.data||list;
   const tangent=t=>{
    const v=profile[max(0,t-1)],w=profile[min(profile.length-1,t+1)];
    const y=w[0]-v[0],x=v[1]-w[1],d=hypot(x,y)||1;return [y/d,x/d]
   };
   const head=tangent(i),base=tangent(i-1);
   for(let j=0;j<6*n;j++){
    const t=j%6===0||j%6===1||j%6===3?head:base;
    const k=list.length-n*72+j*12+3;
    const d=hypot(buf[k],buf[k+2])||1;
    buf[k]*=t[0]/d;buf[k+1]=t[1];buf[k+2]*=t[0]/d
   }
  }
 }
}
// Rolled edges on cushions and a shallow radius on veneered tabletops.
// A continuous UV around the section avoids stretching at the four returns.
function edge29(x,y,z,w,h,d,r,bevel,mat,col,lean=0,light=.036){
 r=min(r,w*.41,d*.41);
 const soft=mat==='friarLinen';
 const n=soft?4:3,b=min(bevel,h*.48,r*.87);
 const rings=soft?[[0,b],[b*.45,b*.19],[b,0],[h-b,0],[h-.3*b,b*.23],[h,b]]:
   [[0,b],[b,0],[h-b,0],[h,b]];
 const path=[];
 for(let k=0;k<4;k++)for(let i=0;i<=n;i++){
  const a=(k+i/n)*PI*.5;
  path.push([k===0||k===3?w*.5-r:r-w*.5,k<2?d*.5-r:r-d*.5,cos(a),sin(a)])
 }
 let prev,floor;
 for(let j=0;j<rings.length;j++){
  const [v,s]=rings[j],row=path.map(([u,t,a,k])=>[x+u+(r-s)*a,y+v,z+t+(r-s)*k+v*lean]);
  let l=0;
  for(let i=0;i<row.length;i++){
   const k=(i+1)%row.length,A=row[i],B=row[k],next=l+hypot(A[0]-B[0],A[2]-B[2])*.88;
   if(j)quad(A,B,prev[k],prev[i],mat,col,light,next,1-v*.9,l,1-rings[j-1][0]*.9);
   l=next
  }
  if(!j)floor=row;
  prev=row
 }
 // Cover the central rectangle, the sides and curved corners with uninterrupted grain.
 const a=w*.5-r,t=d*.5-r,W=w*.5-b,D=d*.5-b;
 const top=(u,v)=>[x+u,y+h,z+v+lean*h];
 const patch=(u,v,U,V)=>quad(top(u,v),top(U,v),top(U,V),top(u,V),mat,col,light,U*.8,V*.8,u*.8,v*.8);
 patch(-a,-D,a,D);patch(-W,-t,-a,t);patch(a,-t,W,t);
 for(let k=0;k<4;k++){
  const [u,v]=path[k*(n+1)],o=top(u,v);
  for(let i=0;i<n;i++){
   const j=k*(n+1)+i,A=prev[j],B=prev[j+1];
   // Tiny corner triangles carry the same material as the top.
   quad(A,B,o,o,mat,col,light,(B[0]-x)*.8,v*.8,(A[0]-x)*.8,(A[2]-z-lean*h)*.8)
  }
 }
 // The underside is visible when peeking out from low hiding spots.
 for(let i=0;i<floor.length;i++){
  const c=[x,y,z];
  quad(floor[i],floor[(i+1)%floor.length],c,c,mat,col,.013,w,d)
 }
}
function lampAt(x,z,f,drop=.88,light=true){
 const y=4.103+f*upperY,b=y-drop;
 cyl(x,b+.043,z,.009,drop-.043,'plain',!f&&(x===-21.68||z< -10)?0x362b26:bronze,.09,7);
 lathe29(x,y,z,[[-.097,.018],[-.077,.046],[-.041,.103],[-.021,.112],[0,.112]],'brass',0x886141,.068,12);
 lathe29(x,b,z,[[-.102,.132],[-.087,.142],[-.067,.14],[-.038,.079],[-.021,.046],[.017,.041],[.043,.021],[.055,.009]],'brass',0x8c643e,.061,14);
 // Opaque opaline shade, warm near the filament and cooler below the cap.
 if(rich34){
  for(let k=0;k<6;k++){
   const a=TAU*k/6,pt=(d,h)=>[x+d*cos(a),b+h,z+d*sin(a)];
   const profile=[[.102,-.377],[.16,-.308],[.176,-.229],[.163,-.14],[.136,-.096]];
   for(let j=1;j<profile.length;j++)rod(pt(...profile[j-1]),pt(...profile[j]),.0037,.0037,'brass',0x996c42,.205,4)
  }
  lathe29(x,b,z,[[-.111,.131],[-.103,.145],[-.094,.146],[-.087,.138]],'brass',0xd6ac6c,.238,16);
  lathe29(x,b,z,[[-.471,.001],[-.449,.019],[-.433,.022],[-.408,.024],[-.397,.076]],'brass',0xc18a51,.179,14)
 }
 const tint=light?0xffe6bc:0xb5a991;
 lathe29(x,b,z,[[-.395,.051],[-.376,.098],[-.349,.131,tint,light?.83:.052],[-.309,.157],[-.258,.172],[-.184,.174],[-.145,.162,tint,light?.91:.058],[-.099,.129,tint,light?.59:.054]],light?'opal29':'plain',tint,light?.883:.057,18);
 lathe29(x,b,z,[[-.455,.001],[-.443,.019],[-.412,.024],[-.398,.079],[-.38,.094]],'brass',0x96693d,.133,12);
 if(light){
  glints.push([x,b-.206,z,1.862,0xff983a,.44]);
  pools.push([x,z,f,5.23,200,0])
 }
}
function paintingAt(x,z,f,o,m,w,h){
 model=[x,upperY*f+1.568,z,cos(o),sin(o)];
 box(0,-.094,.144,w+.214,h+.188,.07,'wood',0x54351d);
 wall(0,0,.187,w,h,m,0xffecd4,.145);
 mitre19(0,-.074,.181,w+.149,h+.148,1,[[0,.003],[.021,.067,0x815b36],[.038,.064,0xffdda0],[.054,.031,0x5c4234],[.076,.05,0xffcd83]],'brass',.063);
 for(let i of [-1,1]){
  box(i*(w/2+.033),-.053,.191,.057,h+.106,.067,'plain',gold,.072);
  box(0,h*.5+i*(h*.5+.03)-.02,.191,w+.14,.042,.065,'plain',gold,.091)
 }
 model=null
}
function decorate(){
 for(const {f,axis,x,z,type,w,garden23} of passages){
  if(garden23||type==='tower'||type==='existing'||type==='quiet'||type==='landing44'||f===1&&(z===20||x===-41))continue;
  const c=axis==='x'?x:z;
  roomSurface21({f,axis,at:axis==='x'?z:x,a:c-w*.5,b:c+w*.5,lintel:type==='arch'||type==='grille'?3.282:2.584})
 }
 for(let [x,z,f,a,w,h] of [
  [-51,4,0,-PI/2,2.1],[-51,-5.45,0,-PI/2,2.14],[-39.5,-10,0,0,2.566],
  [-51,11.73,0,-PI/2],[-47.7,28,0,PI],[-40.5,28,0,PI],
  [-24.57,16,0,0],[-16.24,16,0,0],[-14,2,0,-PI/2],[-14,11,0,-PI/2],
  [-13.92,-23.8,0,0,1.5,1.98],[-8.71,-23.8,0,0,1.56,1.98],[-21.75,28,0,PI],[-16.25,28,0,PI,1.24,1.77],
  [-51,11.68,1,-PI/2],[-38.7,9,1,0],
  [-33.25,26.5,1,PI],[-27.75,26.5,1,PI],[-22.25,26.5,1,PI],[-16.75,26.5,1,PI],
  
  [-14,3.8,1,-PI/2],[-14,12.25,1,-PI/2],[-14,-8.95,1,-PI/2],
  [-11.9,-23,1,0],[-16.9,-23,1,0]
 ])nightPane(x,z,f,a,w,h);
 for(let [x,z,f,a,w,h,id] of [[-10.55,22.26,0,PI/2,1.31,1.34,'landscape'],[-26.44,20,0,PI,1.52,1.174,'landscape']])paintingAt(x,z,f,a,id,w,h);
 for(let [f,centres] of [
  [0,[[-47.5,3.94],[-47.5,-5.66],[-39.82,-4.75],[-39.82,5.82],[-39,18.84],[-46.1,11.6],[-46.1,20.56],[-47.66,25.1],[-40.4,25.1],[-31.71,18],[-23.64,17.92],[-21.68,24.38],[-12.26,18.23],[-12.27,9.23],[-12.22,-3.39],[-11.26,-10.65],[-11.23,-19.68]]],
  [1,[[-38.16,12.53],[-33.27,23.13],[-27.76,23.13],[-22.1,23.13],[-16.6,23.13],[-12.32,17.96],[-12.275,5.98],[-12.27,-10.81],[-12.68,-18.54],[-17.86,-18.54]]]
 ])for(let [x,z] of centres)lampAt(x,z,f,.678+.199*rnd());
}
function transom(w){
 for(let j=0;j<20;j++){
  const p=(j,d,k)=>[(w/2+d)*cos(j*PI/20),2.72+(1.116+d)*sin(j*PI/20),k];
  let a=p(j,0,.12),b=p(j+1,0,.12);
  quad(a,b,p(j+1,0,-.12),p(j,0,-.12),'plaster',0xdac6a9);
  for(let z of [-.117,.117]){
   quad(p(j,0,z),p(j+1,0,z),[b[0],4.12,z],[a[0],4.12,z],'plaster',0xeedbc1,.012,(j+1)*.137,.34,j*.137,0);
   const k=z*1.11;
   quad(p(j,0,k),p(j+1,0,k),p(j+1,.093,k),p(j,.093,k),'stone',0xf1dfc1,.022,(j+1)*.161,.089,j*.161,0);
   quad(p(j,.087,k),p(j+1,.087,k),p(j+1,.124,k*1.38),p(j,.124,k*1.38),'plaster',0xb99f88,.026,.13,.033);
   quad(p(j,.124,k*1.38),p(j+1,.124,k*1.38),p(j+1,.162,z),p(j,.162,z),'plaster',0xffe5c4,.026,.13,.033);
   if(j===9||j===10){
    const t=j=>p(j,.214,z*1.82),q=j=>p(j,.007,z*1.63);
    quad(q(j),q(j+1),t(j+1),t(j),'stone',0xffecd4,.046,.15,.125);
    for(let i of [j===9?9:11])quad(q(i),p(i,.007,z),p(i,.214,z),t(i),'plaster',0xc2a987,.02,.071,.074)
   }
  }
 }
}
function sacristies(){
 activeFloor=0;
 const both=[-1,1],ivory=0xfff0d7,ink=0x1e2025,steel=0x787777;
 const place=(x,z,sign,y=0)=>{model=[x,y,z,sign?0:1,sign]};
 const hit=(x,z,w,d,h)=>{
  const [u,,v]=xf([x,0,z]);solid(u,v,model[4]?d:w,model[4]?w:d,h)
 };
 paint('beech',rich34?824:512,rich34?824:512,(c,w,h)=>{
   c.fillStyle=rich34?'#dca877':'#edbd79';c.fillRect(0,0,w,h);c.globalAlpha=.46;
   c.drawImage(images.material17,9,636,609,605,0,0,w,h);
   if(rich34&&images.workshop){
     c.translate(w,0);c.rotate(.5*PI);
     c.globalAlpha=.56;c.drawImage(images.workshop,639,9,601,613,0,0,w,h);
     c.globalCompositeOperation='screen';c.globalAlpha=.19;
     c.drawImage(images.material17,9,636,609,605,0,0,w,h)
   }
  });mirror17();
 // The cloth texture carries the embroidery over each fold of the mesh.
 for(let [name,color,braid] of [['alb','#e4dfd1',false],['greenChasuble','#14553d',true],['redChasuble','#8d1c2b',true],['purpleChasuble','#4b3064',true]]){
  paint(name,256,512,(c,w,h)=>{
   c.fillStyle=color;c.fillRect(0,0,w,h);
   if(braid){
    c.fillStyle='#ffe4a511';c.strokeStyle='#ffe4a517';c.lineWidth=1.3;
    for(let j=0;j<=8;j++)for(let x=j%2?32:0;x<=w;x+=64){
     c.save();c.translate(x,j*64);
     for(let k=0;k<4;k++){
      c.rotate(Math.PI/2);c.beginPath();c.moveTo(0,-2);
      c.bezierCurveTo(10,-16,3,-16,0,-28);c.bezierCurveTo(-3,-16,-10,-16,0,-2);c.fill();
      c.beginPath();c.moveTo(3,-4);c.bezierCurveTo(28,-29,18,3,11,-11);c.stroke()
     }
     c.restore()
    }
   }
   const bar=(x,y,a,b)=>{c.fillStyle='#edc46f';c.fillRect(x,y,a,b)};
   if(braid){
    c.fillStyle='#0004';c.fillRect(99,0,58,h);
    for(let x of [98,103,151,156])bar(x,0,2,h);
    for(let y=58;y<480;y+=95){
     bar(126,y-22,4,50);bar(113,y-7,30,4);
     c.strokeStyle='#e8bd6d';c.lineWidth=2;c.beginPath();c.moveTo(128,y-40);c.lineTo(106,y);c.lineTo(128,y+40);c.lineTo(150,y);c.closePath();c.stroke();
     for(let q of both)for(let k of both){bar(127+q*8,y+k*12,3,3)}
    }
    bar(0,493,256,3);bar(0,500,256,4)
   }else{
    c.fillStyle='#a69980';c.fillRect(0,478,w,3);c.fillRect(0,506,w,3);
    for(let i=0;i<32;i++)c.fillRect(i*8,485,3,18)
   }
   // Brocaded orphrey with two-tone thread, Couching stitches and the
   // central Eucharistic motif. Draw it into the cloth once, before draping.
   if(braid){
    c.fillStyle='#280f10a8';c.fillRect(102,131,52,136);
    c.save();c.translate(128,197);
    c.strokeStyle='#e6b45e';c.lineWidth=1.6;
    for(let d of [-1,1]){
     c.beginPath();c.moveTo(d*3,51);c.quadraticCurveTo(d*36,9,d*10,-46);c.stroke();
     for(let i=0;i<8;i++){
      const y=30-i*9,x=d*(18-.005*y*y);
      c.fillStyle=i%2?'#eebe6b':'#c39250';
      c.beginPath();c.ellipse(x,y,1.8,5,d*.63,0,TAU);c.fill()
     }
    }
    const fill=(x,y,w,h,t='#f8d687')=>{c.fillStyle=t;c.fillRect(x,y,w,h)};
    c.fillStyle='#ffedbe';c.beginPath();c.arc(0,-18,8,0,TAU);c.fill();
    fill(-.7,-23,1.4,10,'#a8682c');fill(-3,-20,6,1.5,'#a8682c');
    c.fillStyle='#ebba5f';c.beginPath();c.arc(0,-3,10,0,PI);c.fill();
    fill(-1.5,6,3,14);fill(-3,10,6,3);fill(-8,20,16,2);fill(-5,18,10,2);
    c.restore();
    for(let x of [98,104,151,156]){
     c.fillStyle='#fff3c1';c.fillRect(x,0,1,h);
     c.fillStyle='#5e3820';for(let j=0;j<h;j+=5)c.fillRect(x,j,2,1)
    }
   }
   c.save();c.globalAlpha=.16;c.globalCompositeOperation='soft-light';
   c.drawImage(images.material17,8,10,599,608,0,0,w,h);
   c.restore();
   // Double-stitched hem and gathered folds, darker at the shoulders.
   let g=c.createLinearGradient(0,0,0,h);
   g.addColorStop(0,'#1d0c0777');g.addColorStop(.26,'#1d0c0700');g.addColorStop(.95,'#1d0c0711');g.addColorStop(1,'#1309025a');
   c.fillStyle=g;c.fillRect(0,0,w,h);
   c.fillStyle='#ffeed6a9';for(let i=0;i<w;i+=4)for(let y of [489,508])c.fillRect(i,y,2,1.2);
   c.fillStyle='#ffeecc0c';for(let i=0;i<h;i+=3)c.fillRect(0,i,w,1);
   for(let x=0;x<w;x++){
    let a=.08+.081*cos(x*.182)+.032*sin(.337*x);
    c.fillStyle='rgba(20,12,10,'+Math.max(0,a)+')';c.fillRect(x,0,1,h)
   }
  },false)
 }
 function vestment(x,y,z,mat,w=.7,h=1.575){
  const [xx24,,zz24]=xf([x,y,z+.055]);
  const dye24={alb:1,greenChasuble:2,purpleChasuble:3,redChasuble:4}[mat];
  if(dye24&&inVestry({x:xx24,z:zz24,floor:0}))robes24.push([xx24,zz24,dye24]);
  if(z>.45){rod([x,y+.082,.424],[x,y+.082,z+.017],.012,.011,'brass',gold,.12,7);box(x,y+.046,.431,.039,.074,.009,'plain',bronze,.09)}
  // Hook, broad hanger and gathered shoulders.
  hoop(x,y+.045,z,.046,.006,gold,.154,8);
  for(let i of both)rod([x,y+.011,z],[x+i*w*.452,y-.129,z],.018,.017,'wood',0xb8876a,.052,5);
  // Width, forward fall, and the sleeve-to-hem transition are independent
  // of the painted fabric so that every hanging piece takes its own shape.
  const alb=mat==='alb',phase=1.7*x-.9*z;
  const rows=[[0,.208,.056],[.026,.472,.074],[.064,.82,.078],
   [.096,.955,.082],[.14,.998,.086],[.265,1,.084],[.344,.96,.076],
   [.436,alb?.82:.933,.07],[.575,.867,.068],[.785,.89,.074],
   [.936,.947,.079],[1,.96,.081]];
  const N=touch?22:34;
  let last;
  for(let k=0;k<rows.length;k++){
   const [u,b,depth]=rows[k],row=[];
   const tail=u*u*u;
   for(let j=0;j<=N;j++){
    const r=j/N,t=2*r-1,l=t*t,edge=l*l;
    const ang=10.4*PI*r+.85*sin(5*r+1.6*u+phase*.47)+.4*u;
    const wave=sin(ang)+.33*sin(ang*1.93+phase);
    const depthFold=(.01+.022*u+.005*sin(4*u))*(1-.55*edge);
    const dz=wave*depthFold;
    const X=x+t*b*w*.5+u*.013*sin(u*4+phase);
    const Y=y-h*u-(1-u)*.014*l+.011*sin(17*r+2*u+phase)*(.4+u)+
      (alb?.047:.146)*l*tail-.047*(1-l)*(1-l)*max(0,1-u*9);
    const Z=z+depth+dz-.056*l;
    const slope=-(cos(ang)+.637*cos(ang*1.93+phase))*depthFold*31/(w*b)+.438*t;
    const shade=.96+dz*4.44-.199*edge-.14*(1-u)**5;
    row.push(normal21([X,Y,Z],slope,.225*(1-u)**6,1,shade));
    if(last&&j){
     quad(last[j-1],last[j],row[j],row[j-1],mat,white,.098,r,u,(j-1)/N,rows[k-1][0]);
     contour21(mat,last[j-1],last[j],row[j],row[j-1])
    }
   }
   if(last)for(let j of [0,N]){
    const back=v=>[v[0]+(j?.009:-.009),v[1],z-.016];
    quad(last[j],back(last[j]),back(row[j]),row[j],mat,0x927c66,.061,.16,u,0,rows[k-1][0])
   }
   if(k===0)for(let j=1;j<=N;j++){
    const back=v=>[v[0],y-.021,z-.016];
    quad(row[j-1],row[j],back(row[j]),back(row[j-1]),mat,0xc0ad8e,.04,j/N,.045,(j-1)/N,0)
   }
   last=row
  }
  for(const i of both){
   const seam=[[x+i*w*.105,y-.003,z+.017],[x+i*w*.07,y-.023,z+.053],[x,y-.044,z+.066]];
   for(let j=1;j<3;j++)rod(seam[j-1],seam[j],.009,.008,'plain',alb?ivory:gold,.112,6)
  }
 }
 function chalice(x,y,z){return captureProp15(x,y,z,0,()=>{
  if(rich34)return cupPlate36(x,y,z);
  const profile=[[0,.099],[.009,.099],[.019,.084],[.026,.082],[.055,.031],[.065,.017],[.09,.017],[.101,.039],[.11,.039],[.125,.017],[.16,.017],[.169,.028],[.194,.058],[.234,.075],[.302,.082],[.306,.085],[.31,.084],[.309,.079],[.233,.072],[.198,.055],[.18,.0001]];
  for(let j=1;j<profile.length;j++){
   let [a,r]=profile[j-1],[b,t]=profile[j],inside=j>17;
   cyl(x,y+a,z,r,b-a,'brass',inside?0x92683f:j%3===0?0xc58a42:0xffe6a1,inside?.044:.23,14,t)
  }
 })}
 // Keep rounded upholstery and laminated work surfaces consistent with the monastery.
 function turned29(x,y,z,w,h,d,r,b,m,c,e){
  if(typeof edge29==='function')edge29(x,y,z,w,h,d,r,b,m,c,0,e);
  else box(x,y,z,w,h,d,m,c,e)
 }
 function linen(x,y,z,s=.45){
  const stack=4+Number(s>.35&&x<0);for(let i=0;i<stack;i++){
   const dx=.015*sin(4*i+x),dz=.018*cos(i+x);
   if(rich34){folds36(x+dx,y+i*.031,z+dz,s,i,i===2?0xd4cab9:ivory);continue}
   box(x+dx,y+i*.031,z+dz,s,.03,.301,'friarLinen',i===2?0xd4cab9:ivory,.086);
   rod([x+dx-s*.49,y+i*.031+.015,z+dz+.15],[x+dx+s*.49,y+i*.031+.015,z+dz+.15],.015,.015,'friarLinen',ivory,.079,6);
  }
 }
 function missal(x,y,z){return captureProp15(x,y,z,2,()=>{
  for(let v of [0,.084])box(x,y+v,z,.314,.014,.379,'plain',0x7d2229,.065);
  box(x,y+.014,z,.306,.07,.372,'plain',ivory,.031);
  box(x-.15,y,z,.021,.097,.385,'plain',0x591722,.078);
  box(x,y+.099,z,.016,.004,.177,'plain',gold,.16);box(x,y+.1,z-.039,.108,.004,.016,'plain',gold,.16);
  for(let n of [-1,0,1])box(x+n*.042,y+.038,z+.215,.018,.004,.133,'plain',n?gold:0xb14545,.08)
 })}
 const maple=(x,y,z,w,h,d,c=white)=>box(x,y,z,w,h,d,'beech',c,.067);
 function press(x,w,h,style='closed',darken=false){
  const skin=darken?0xa58c75:0xfff6e3,body=darken?0x8c7557:0xf9d9a9;
  hit(x,0,w,.846,h);
  if(rich34){bevelPress36(x,w,h,body);if(!lower31&&h>2.2)pressCope37(x,w,h,darken)}
  box(x,.025,-.03,w-.093,.112,.731,'plain',0x453123);
  box(x,.12,-.358,w-.048,h-.16,.052,'plain',style==='closed'?0x744426:0x372522);
  for(let q of both)maple(x+q*(w/2-.022),.106,0,.043,h-.107,.792,body);
  for(let y of [.113,h-.047])maple(x,y,0,w,.047,.834,skin);
  if(style==='closed'){
   box(x,.02,.332,w-.07,.128,.04,'beech',darken?0x796049:0xc2a06f,.055);
   if(h>1.8)box(x,h-.063,.365,w-.046,.043,.047,'beech',body,.049);
   // Keep the hiding wardrobes intact and free the other leaves to swing.
   const [cx,,cz]=xf([x,0,0]);
   if(h>1.8&&!closets.some(([u,v,,f])=>!f&&hypot(u-cx,v-cz)<.12)&&!(cx<-24&&cz>23&&cz<25)){
    registerCabinet(x,.145,.404,w-.025,h-.199,skin,true);
    for(let y of [.544,.99])maple(x,y,0,w-.048,.033,.761,body);
    rod([x-w*.5,2.014,.204],[x+w*.5,2.014,.204],.013,.013,'brass',0xf3cb87,.174,8);
    
    missal(x+.23,.146,.114);chalice(x+.22,.577,.11);
    linen(x-.18,.577,.09,.353);
    return
   }
   for(let q of both){
    maple(x+q*w*.25,.145,.404,w*.5-.011,h-.199,.044,skin);
    if(rich34)pressLeaf36(x+q*w*.25,.145,.426,w*.5-.011,h-.199,q,darken);
    mitre19(x+q*w*.25,.145,.426,w*.5-.011,h-.199,1,
     [[0,.0006],[.005,.004,0xf7deba],[.01,.0008,0xa88059]],'beech');
    pressKnob19(x+q*.079,min(1.103,h-.145),.426)
   }
  }else if(style==='shelves'){
   if(rich34)maple(x,.145,-.113,w-.052,h-.19,.021,0x806752);
   linens32(x,w);
   for(let k=0;k<4;k++){
    let y=.543+.442*k;
    maple(x,y,0,w-.048,.033,.761,body);
    if(k%2===0){linen(x-.253,y+.033,.098);linen(x+.254,y+.033,.079)}
    else for(let j of [-1,0,1])chalice(x+j*.337,y+.033,.122)
   }
  }else{
   rod([x-w*.5,2.1,0],[x+w*.5,2.1,0],.02,.02,'plain',steel,.123,7);
   vestment(x-.185,2.04,-.069,'alb',.666,1.744);
   vestment(x+.23,2.009,.063,style,.64,1.502);
   // One leaf has been left open in the aisle.
   const old=model,[u,y,v]=xf([x+w*.49,0,.377]);
   const d=w*.463;model=[u,y,v,.988*old[4],-.157*old[4]];
   maple(-.5*d,.137,0,d,h-.173,.046,skin);
   if(rich34)pressLeaf36(-d*.5,.137,.023,d,h-.173,1,darken);
   pressKnob19(-d+.086,1.07,.023);
   model=old;hit(x+w*.49,.377+d*.5,.123,d,h)
  }
 }
 function stool(x,z,back=false){
  hit(x,z,.496,.478,back?.978:.473);
  if(back)return pewChairs33(x,z,.465,.449,.49,.963,0x972d46,0xca9a73);
  for(let i of both)for(let j of both)maple(x+.19*i,0,z+.184*j,.046,back&&j<0?.963:.411,.046,0xbc9974);
  maple(x,.392,z,.459,.037,.448,0xcca47c);turned29(x,.423,z,.438,.067,.43,.045,.02,'friarLinen',0xa13d49,.063);
  if(back)for(let j=0;j<2;j++)maple(x,.74+.142*j,z-.185,.407,.072,.036,0xe3bd98)
 }
 const crucifix=crucifix33;

 vestryFittings32();sacristyCharacter33();
 // Old sacristy. Leaving the sanctuary, the vestment presses are ahead.
 place(-16.38,-14.92,-1,.333);
 for(let [j,m] of [[-2,'closed'],[-1,'shelves'],[0,'closed'],[1,'greenChasuble'],[2,'closed'],[3,'shelves'],[4,'closed']])press(j*1.336,1.327,2.351,m,true);
 crucifix(-4.305,1.29,-.394);
 press(-4.329,1.961,.907,'closed',true);
 linen(-4.739,.909,.087); chalice(-4.298,.908,.089);missal(-3.92,.91,.016);
 place(-9.57,-7.684,0,.333);model[3]=-1;
 for(let i of both)stool(i*.584,0,true);

 const studioKeycaps33=[];
 // One atlas for console markings, radio rack, upholstery and speaker cones.
 paint('deskTrim19',1024,1024,(c,w,h)=>{
  const rect=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)};
  const disc=(x,y,r,t)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=t;c.fill()};
  const label=(x,y,n,t='#cfccbe',size=13)=>{
   c.font='bold '+size+'px Arial';c.fillStyle=t;c.textAlign='center';c.fillText(n,x,y)
  };
  const bevel=(x,y,w,h,a,b)=>{
   const grad=c.createLinearGradient(x,y,x,y+h);grad.addColorStop(0,a);grad.addColorStop(1,b);rect(x,y,w,h,grad)
  };
  rect(0,0,w,h,'#101114');
  // A low-profile Slovak keyboard, staggered key rows, inset on the desk.
  bevel(5,5,1014,343,'#3f4246','#111317');
  const rows=['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12','; 1 2 3 4 5 6 7 8 9 0 % ´ ←2',
   'Tab~1.45 Q W E R T Z U I O P ú ä ↵2','⇪1.7 A S D F G H J K L ô § ň ↵1.9',
   'Shift~2 Y X C V B N M , . - ↑ ⇧2','Ctrl~1.5 ⊞ Alt _6 AltGr~1.5 Ctrl ← ↓ →'];
  rows.forEach((v,j)=>{
   const cells=v.split(' ').map(g=>{
    if(g.includes('~'))return g.split('~');
    return g.length>1&&g[0]!=='F'&&!isNaN(+g[1])?[g[0],g.slice(1)]:[g,1]
   });
   const unit=981/cells.reduce((k,r)=>k+(+r[1]),0);
   let x=20;const y=12+j*54;
   for(const [a,b] of cells){
    const W=unit*b-4;studioKeycaps33.push([x,y,W]);rect(x,y+3,W,51,'#090a0d');
    bevel(x,y,W,48,'#60656a','#24272a');rect(x+3,y+1,W-6,43,'#393b41');
    if(a[0]!=='_')label(x+W*.46,y+26,a,'#f6efe5',a.length>1?16:21);
    x+=unit*b
   }
  });
  // Mixer scales, bus strips, VU marks and an anodized edge.
  bevel(0,358,1024,390,'#434951','#2b3038');
  for(let i=0;i<8;i++){
   const x=120+110*i;
   rect(x-48,370,1,365,'#11161b');label(x,390,'CH 0'+(i+1),'#d0d5df',15);
   rect(x-28,399,56,46,'#141921');
   for(let j=0;j<12;j++){
    rect(x-30,472+15*j,j%3?14:22,2,'#b7b7ad');
    rect(x+10,472+15*j,j%3?14:22,2,'#b7b7ad')
   }
   rect(x-7,475,14,174,'#0e1114');
   for(let j=0;j<8;j++)rect(x-25+6*j,676,4,11,j>6?'#fd6c37':j>4?'#d9b945':'#54c893');
   label(x,719,i===7?'MASTER':i===6?'AUX':'MIC '+(i+1))
  }
  // Fan grilles and a stitched, perforated leather panel.
  rect(0,753,504,267,'#263141');
  for(let y=766;y<1015;y+=9)for(let x=6;x<493;x+=11)disc(x+(y%2?5:0),y,3.8,'#080c0f');
  for(let y=818;y<995;y+=28)rect(72,y,352,2,'#424b54');
  for(let x=15;x<503;x+=63){disc(x,775,8,'#131416');rect(x-6,774,12,2,'#565658')}
  const cloth=c.createLinearGradient(512,0,768,0);
  for(const [p,col] of [[0,'#2d2b29'],[.065,'#4e4b47'],[.11,'#211f1e'],[.18,'#3c3a39'],[.48,'#333339'],[.88,'#2a2a2b'],[.92,'#1c1c1e'],[.965,'#464443'],[1,'#2a2723']])cloth.addColorStop(p,col);
  rect(512,752,256,272,cloth);
  for(let y=755;y<1019;y+=4)for(let x=513;x<766;x+=4)rect(x,y,1,1,'#0b0c0d');
  for(let x of [532,753])for(let y=759;y<1019;y+=6)rect(x,y,1,3,'#9b9589');
  // Cone, rubber roll, metallic dust cap.
  for(let [r,col] of [[126,'#181c24'],[118,'#656368'],[114,'#1c1e22'],[101,'#37393e'],[91,'#101317'],[84,'#4f5056'],[75,'#45464a'],[60,'#3e4144'],[49,'#303335'],[43,'#111315'],[32,'#25272a']])disc(897,887,r,col);
 },false);
 function face19(x,y,z,w,h,u,v,a,b,e=.12){
  quad([x-w/2,y+h,z],[x+w/2,y+h,z],[x+w/2,y,z],[x-w/2,y,z],'deskTrim19',white,e,(u+a)/1024,(v+b)/1024,u/1024,v/1024)
 }
 function top19(x,y,z,w,d,v,b){
  quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],'deskTrim19',white,.185,.998,b/1024,.002,v/1024)
 }
 // Mass streaming desk aligned with the old wall behind the tabernacle.
 place(-6.07,-20.3,1,.333);
 hit(0,0,3.98,1.123,.82);
 // Oiled oak desk. Rolled nosing, dark cable tray below, and a quiet
 // floor mat keep the sound engineer's chair off the polished marble.
 turned29(0,.747,0,3.976,.072,1.103,.046,.012,'wood',0x997655,.062);
 box(0,.667,-.321,3.68,.081,.21,'plain',0x202329,.038);
 box(0,.715,.49,3.686,.032,.057,'wood',0x684222,.052);
 box(-.286,.004,.801,3.19,.008,2.38,'friarLinen',0x4d4644,.031);
 quad([-1.85,.013,-.356],[1.278,.013,-.356],[1.278,.013,1.958],[-1.85,.013,1.958],'weave21',0x677a86,.074);
 for(let i of both){
  const x=i*1.906;
  box(x,.133,-.085,.024,.56,.787,'wood',0x704831,.041);
  for(let z of [-.395,.341])oval(x+i*.016,.62,z,.012,.014,.014,'plain',steel,.113,6)
 }
 box(0,.074,-.39,3.708,.69,.067,'wood',0x3c3937,.051);
 for(let i of both){
  box(1.863*i,.004,-.03,.095,.747,.953,'plain',ink,.078);
  box(1.864*i,.007,.002,.147,.033,.989,'plain',steel,.078)
 }
 function monitor(x,w,live){
  const y=1.042,h=w*9/16;
  box(x,.82,-.043,.433,.029,.279,'plain',ink,.08);
  box(x,.844,-.077,.066,.379,.052,'plain',ink,.104);
  box(x,y-.04,.008,w+.058,h+.075,.065,'plain',ink,.097);
  for(const v of [-1,1]){
   box(x+v*(w*.5+.013),y-.006,.042,.022,h+.018,.005,'plain',0x2d3034,.12);
   box(x,y+h*(.5+v*.5)+.013*v,.043,w+.047,.014,.004,'plain',v===1?0x43464f:0x303334,.118)
  }
  box(x,y-.022,.043,.059,.006,.003,'plain',steel,.13);
  screens(x,y,w,h,live);
  box(x+w*.5-.043,y-.023,.047,.018,.006,.003,'plain',0x79dba5,.97)
 }
 monitor(-.66,1.162,true);monitor(.435,.928,false);
 glints.push([...xf([-.66,1.318,.086]),1.71,0x6799e9,.165]);pools.push([-6.59,-20.96,0,4.118,0,153]);
 // Keyboard, mouse, switcher LEDs and two audio channels.
 box(-.668,.822,.324,.56,.035,.198,'plain',ink,.04);
 top19(-.668,.8577,.324,.554,.191,0,346);
 studioKeyboard33(studioKeycaps33);
 for(const j of [-1,1])box(-.668,.85,.324+.097*j,.558,.009,.005,'plain',0x48494d,.115);
 box(-.212,.820,.338,.259,.004,.293,'plain',0x33272a,.061);
 box(-.218,.874,.324,.009,.009,.031,'plain',0x121418,.081);
 // Cables stay on the desktop, behind the controls and monitor feet.
 for(const path of [[[-.218,.84,.283],[-.211,.833,.202],[-.148,.826,.113],[-.151,.826,-.207],[-.08,.827,-.421]],
  [[-.668,.845,.227],[-.669,.827,.16],[-.935,.827,.128],[-.953,.826,-.201],[-.74,.827,-.42]],
  [[.31,.864,.151],[.338,.829,.111],[.545,.825,.118],[.7,.825,.062],[.834,.825,-.372]]])
  for(let j=1;j<path.length;j++)rod(path[j-1],path[j],.004,.004,'plain',0x16161b,.086,4);
 oval(-.217,.842,.35,.049,.036,.076,'plain',0x25272a,.041,7);
 box(.408,.821,.299,.763,.07,.349,'plain',0x31343b,.062);
 top19(.408,.892,.299,.76,.345,361,747);
 for(let i=0;i<8;i++){
  const x=.116+.082*i;
  box(x,.893,.324,.011,.005,.16,'plain',0x111315);
  box(x,.888,.275+.087*sin(i*.88)*sin(i*.88),.042,.022,.038,'plain',0xe8dbc4,.067);
  box(x,.895,.183,.034,.007,.031,'plain',i===4?0xf9bd29:i===1?0xf63726:0x31564f,i===4||i===1?1.2:.17)
 }
 for(let x of [-1.46,1.116]){
  box(x,.82,-.038,.226,.398,.22,'plain',ink,.06);
  for(let y of [.953,1.114]){
   const w=y<1?.171:.127;
   face19(x,y-w*.5,.073,w,w,771,761,249,250,.071);
   oval(x,y,.074,w*.143,w*.143,.011,'plain',0x292a2d,.116,6)
  }
 }

 // Matte work lamp with a folded arm and a vented enamel shade. It is
 // switched off, reflecting the cool monitor light along the lower rim.
 cyl(1.737,.82,-.269,.139,.023,'plain',ink,.095,14,.126);
 rod([1.729,.84,-.269],[1.838,1.192,-.343],.013,.013,'plain',steel,.11,8);
 rod([1.838,1.192,-.343],[1.537,1.458,-.079],.014,.014,'plain',ink,.093,8);
 for(let pt of [[1.729,.848,-.269],[1.838,1.192,-.343],[1.537,1.458,-.079]])
  oval(...pt,.029,.026,.027,'plain',ink,.126,7);
 cyl(1.537,1.244,-.079,.141,.161,'plain',0x27463f,.126,18,.063);
 cyl(1.537,1.405,-.079,.063,.049,'brass',0x926b49,.134,14,.037);
 cyl(1.537,1.236,-.079,.141,.011,'brass',0xcda261,.152,18);
 cyl(1.537,1.233,-.079,.126,.005,'plain',0xccc8a7,.156,18);
 // A padded headset left beside the speaker. Leave the key site clear.
 for(let i=0;i<12;i++){
  const band=j=>[-1.779+.112*cos(j*PI/12),.849,-.036-.129*sin(j*PI/12)];
  rod(band(i),band(i+1),.012,.012,'plain',0x32353a,.124,5)
 }
 for(let i of both){
  const x=-1.779+.102*i;
  oval(x,.863,.008,.047,.045,.078,'plain',ink,.135,7);
  oval(x+.026*i,.862,.008,.028,.034,.064,'plain',steel,.093,7)
 }
 box(.923,.044,.026,.478,.648,.832,'plain',0x141418,.132);
 for(let y of [.026,.306])face19(.929,y,.444,.256,.256,17,764,238,238,.088);
 for(let y of [.153,.433]){
  hoop(.929,y,.448,.119,.009,steel,.134,11);
  oval(.928,y,.45,.048,.048,.016,'plain',ink,.142,7)
 }
 for(let i=0;i<3;i++)box(.777+.062*i,.618,.446,.031,.014,.01,'plain',i===1?0x4abde8:0x4e4240,.732);
 // High-backed swivel chair on casters, slightly pulled aside from the screen.
 const cx=.384,cz=1.155;
 hit(cx,cz,.667,.683,1.225);
 cyl(cx,.107,cz,.056,.354,'plain',steel,.11,8);
 for(let i=0;i<5;i++){
  const x=cx+.347*cos(i*TAU/5),z=cz+.347*sin(i*TAU/5);
  rod([cx,.166,cz],[x,.095,z],.043,.025,'plain',ink,.09,6);
  oval(x,.054,z,.052,.054,.041,'plain',ink,.092,6)
 }
 // Rounded bolster, curved side wings, stitched back and adjustment rail.
 oval(cx,.464,cz,.364,.088,.349,'friarLinen',0x343335,.095,9);
 const pads=[[.521,.216,.303],[.62,.283,.245],[.791,.254,.266],[1.023,.298,.324],[1.158,.287,.349],[1.255,.227,.363],[1.266,.18,.362]];
 const pt=(i,j,face)=>{
  const [y,w,z]=pads[j],t=i/5-1;
  return [cx+w*t,y-.032*t*t,cz+z+.023-.062*t*t+face*(.047-.024*t*t)]
 };
 for(let j=1;j<pads.length;j++){
  const v=k=>(761+251*(1-(pads[k][0]-.521)/.745))/1024,u=k=>(515+25*k)/1024;
  for(let i=1;i<=10;i++)for(let side of both)
    quad(pt(i-1,j,side),pt(i,j,side),pt(i,j-1,side),pt(i-1,j-1,side),'deskTrim19',white,.108,u(i),v(j-1),u(i-1),v(j));
  for(let i of [0,10])quad(pt(i,j-1,-1),pt(i,j-1,1),pt(i,j,1),pt(i,j,-1),'plain',0x312f30,.081)
 }
 for(let i=1;i<=10;i++)for(const j of [0,6])
   quad(pt(i-1,j,-1),pt(i,j,-1),pt(i,j,1),pt(i-1,j,1),'plain',0x49474a,.067);
 box(cx,.418,cz+.318,.088,.282,.076,'plain',ink,.12);
 box(cx,.515,cz+.359,.047,.165,.008,'plain',steel,.09);
 for(let i of both){
  box(cx+.318*i,.434,cz,.037,.254,.049,'plain',ink,.108);
  box(cx+.318*i,.68,cz,.075,.037,.356,'plain',ink,.09)
 }
 stool(-2.403,.002,true);
 // The rack stands beside the desk, with metal edge protection and a sound console.
 hit(2.459,.075,.743,.748,1.186);
 box(2.459,.035,.075,.703,1.052,.713,'plain',ink,.085);
 for(let i of both){
  box(2.459+i*.344,.036,.425,.031,1.064,.041,'plain',steel,.113);
  box(2.46,.57+i*.503,.424,.707,.046,.029,'plain',steel,.106)
 }
 for(let j=0;j<5;j++){
  box(2.46,.203+.161*j,.438,.61,.133,.023,'plain',0x373c43,.05);
  face19(2.46,.205+.161*j,.4497,.602,.124,5,760,493,253,.101);
  box(2.307,.275+.161*j,.45,.134,.037,.004,'plain',0x82a1a1,.377);
  for(let i=0;i<3;i++)oval(2.483+.074*i,.274+.161*j,.463,.027,.027,.023,'plain',0x141719,.074,5)
 }
 deskFinish32();sacristyStudio33();
 // Oak panel behind the crucifix, with a woven inset and mitred edge.
 place(-5.478,-16.925,1,.333);
 box(0,1.245,0,.837,1.246,.048,'wood',0x6e4533,.078);
 wall(0,1.292,.028,.731,1.15,'brocade21',0xb58a65,.069);
 mitre19(0,1.245,.025,.837,1.246,1,[[0,0],[.022,.025,0xad8754],[.056,.016,0x60402a],[.063,.024,0xe0b074]],'wood');
 crucifix(0,1.4,.077);
  // Sacristy entrance room. The desk sits in the dark below the far window.
 place(-16.25,27.18,0);model[3]=-1;
 hit(0,0,2.66,.814,.851);
 box(0,.775,0,2.66,.076,.812,'wood',0x563a2c,.024);
 box(0,.61,-.295,2.501,.183,.068,'wood',0x54352a,.016);
 for(let i of both)for(let j of both)
  box(1.216*i,0,j*.314,.084,.783,.08,'wood',0x58372a,.016);
 for(let i of both){
  box(.625*i,.61,.298,1.153,.154,.064,'wood',0x714832,.028);
  box(.625*i,.669,.349,.139,.026,.057,'plain',bronze,.071)
 }
 for(let j=0;j<4;j++)box(-.276+.009*j,.854+.006*j,.033,.258,.006,.357,'plain',0xa18e76,.015);
 missal(.834,.854,-.07);
 for(let i of both){
  const u=i*.721,v=i>0?.87:1.215;
  hit(u,v,.506,.48,.927);
  for(let a of both)for(let b of both)
   box(u+.217*a,0,v+.203*b,.046,b===1?.93:.422,.049,'wood',0x493733,.013);
  turned29(u,.406,v,.495,.084,.472,.053,.024,'friarLinen',0x702d42,.032);
  for(let y of [.688,.812])box(u,y,v+.206,.466,.079,.049,'wood',0x684639,.019)
 }
 place(-14.573,25.075,1);
 press(0,1.49,2.284,'closed',true);
 // Tall cupboards along the unbroken side walls of the first room.
 place(-14.573,22.645,1);
 press(0,1.114,2.284,'shelves',true);press(1.136,1.14,2.284,'closed',true);
 place(-14.573,21.41,1);press(0,1.32,2.284,'closed',true);
 place(-17.935,24.741,-1);press(0,1.389,2.284,'closed',true);
 place(-17.935,26.108,-1);press(0,1.326,2.284,'closed',true);
 // Through the arch, the vesting counter stands between two beech presses.
 place(-19.12,25.89,1);
 press(-1.15,1.103,2.281);
 press(0,1.168,.93);
 press(1.15,1.103,2.281,'alb');
 vestment(-1.207,2.079,.508,'redChasuble',.69,1.424);
 linen(-.397,.932,.073,.318);missal(.397,.932,.131);
 crucifix(0,1.461,-.354);
 for(let i of both){
  const x=i*.4;
  box(x,1.597,-.371,.332,.507,.035,'wood',0x542a1b,.057);
  box(x,1.617,-.348,.286,.462,.011,'plain',ivory,.086);
  wall(x,1.653,-.339,.231,.393,i<0?'saint':'saint2',white,.208)
 }
 place(-24.38,26.8,-1);
 press(0,1.341,2.281);
 press(1.373,1.371,2.281,'purpleChasuble');
 press(2.755,1.359,2.281);
 for(let i of [-1,1])vestment(2.755+.38*i,2.054,.497,'alb',.581,1.693);
 vestment(2.755,2.014,.604,'greenChasuble',.703,1.585);
 // Return wall on the monastery side and the tall linen end panels.
 place(-24.38,22.649,-1);press(0,1.39,2.281,'shelves');
 place(-24.38,21.347,-1);press(0,1.186,2.281);
 place(-22.606,20.631,0);press(0,1.929,2.28);
 vestment(.23,2.043,.487,'greenChasuble',.698,1.591);
 vestment(-.49,2.02,.512,'alb',.627,1.734);
 place(-23.306,27.391,0);model[3]=-1;press(0,1.021,2.28,'shelves');
 place(-20.214,27.391,0);model[3]=-1;press(0,.944,2.28);
 place(-21.75,27.56,0);model[3]=-1;
 // Ribbed radiator and the two chairs under the recessed window.
 box(0,.162,0,1.839,.689,.143,'plain',0xcfc6b3,.044);
 for(let j=0;j<20;j++)box(-.871+j*.092,.181,.074,.05,.65,.063,'plain',0xe4ddca,.049);
 hit(0,0,1.862,.256,.862);
 for(let i of both)stool(.375*i,.512,true);
 model=null
}
function loft(){
 box(0,3.682,17.039,14,.609,5.25,'plaster');
 box(0,4.079,14.537,14,1.131,.267,'stone');
 solid(0,14.537,14,.31,.99);
 trim(0,5.205,14.537,14,.119,.369,'plaster',0xefdebd);
 trim(0,3.674,14.537,14,.131,.46,'plaster',0xf0dbbd);
 // Project the two stucco cartouches slightly beyond the balcony fascia.
 const n=96;
 const p=(j,k)=>{
  let u=j/n,b=Math.min(abs(u-.276),abs(u-.737)),h=(k-.5)*2;
  return [(0.5-u)*13.962,5.204-k*1.406,14.384-.097*clamp(1-(b*8.6)**2-h*h)]
 };
 for(let j=0;j<n;j++)for(let k=0;k<6;k++){
  const a=k/6,b=(k+1)/6;
  quad(p(j,a),p(j+1,a),p(j+1,b),p(j,b),'loftRail',0xfff0da,.14,(j+1)/n,b,j/n,a)
 }
 for(let [v,h,d,t] of [[3.842,.023,14.37,0xfcebd6],[5.139,.037,14.356,0x977f66],[5.177,.041,14.337,0xffebcc]]){
  box(0,v,d,13.98,h,.117,'plaster',t,.076)
 }
 for(let j=-10;j<=10;j++)box(j*.65,4.33,14.698,.049,.866,.067,'plaster',0xf9e4ca);
 wall(0,7.29,19.415,-13.85,5.74,'fresco',0xbd9774,.049);
 for(let i of [-1,1])wall(i*3.965,4.3,19.415,-5.95,2.99,'panel',0xe8cda4,.049);
 for(let i of [-1,1]){
  model=[i*6.831,4.32,16.895,0,i];
  
  if(i===1){
    const u=-.805,w=1.1,tint=0xf4e1b8;
    const edge=(a,b,y,h)=>wall((a+b)*.5,y,.035,b-a,h,'panel',white,.089);
    edge(-2.4305,u-w,0,4.38);edge(u+w,2.4305,0,4.38);
    edge(u-w,u+w,0,.76);edge(u-w,u+w,3.3,1.08);
    for(const dir of [-1,1]){
     box(u+dir*1.16,.644,-.049,.227,2.756,.231,'stone',tint,.071);
     box(u+dir*1.084,.728,-.214,.062,2.608,.676,'wood',0x785333,.052);
     box(u+dir*1.047,.756,-.056,.058,2.553,.093,'oak',0xc08c4b,.067);
     box(u+dir*1.252,.727,.092,.057,2.593,.107,'plaster',tint,.042);
     for(const y of [.943,2.651])box(u+dir*1.052,y,.016,.046,.183,.092,'brass',gold,.075);
    }
    for(const y of [.677,3.31]){
     box(u,y,-.235,2.512,.126,.92,'stone',0xd5c3a5,.081);
     box(u,y-.052,.094,2.649,.082,.211,'plaster',tint,.071);
    }

    for(const dir of [1]){
     // Two housed oak leaves. The small beads sit slightly proud of the glass.
     for(const m of [.045,1.008]){
      box(u+dir*m,.757,-.106,.084,1.978,.151,'wood',0x885738,.072);
      box(u+dir*m,.785,-.023,.053,1.91,.022,'oak',0xc49261,.079);
      const rim=u+dir*(m===.045?.097:.956);
      box(rim,.791,-.118,.024,1.916,.062,'wood',0xc89b6c,.071)
     }
     for(const m of [.772,2.724,3.257]){
      box(u+dir*.521,m,-.101,1.043,.072,.149,'wood',0x83532e,.069);
      box(u+dir*.521,m+.014,-.019,1.043,.016,.027,'oak',0xb68b66,.082)
     }
     box(u+dir*.523,1.845,-.122,.886,.033,.068,'wood',0xa16e41,.074);
     box(u+dir*.523,1.848,-.087,.886,.013,.014,'oak',0xd1a071,.065)
    }
    box(u-.521,3.257,-.101,1.043,.072,.149,'wood',0x83532e,.069);
    box(u-.521,3.271,-.019,1.043,.016,.027,'oak',0xb68b66,.082);
    const pane=[0,1,2,0,2,3].flatMap(n=>[6.971,n>=2?7.62:5.08,n===1||n===2?17.19:14.99]);
    surfaces14.push({ax:6.971,bx:6.971,ay:5.08,by:7.62,az:14.99,bz:17.19,
     m14:2,d14:new Int16Array(pane.map(v=>Math.round(v*500)))});
    box(u,2.732,-.081,2.212,.061,.123,'wood',0xaf8956,.061);
    for(let k=-2;k<=2;k++)box(u+.35*k,2.793,-.081,.042,.529,.11,'wood',0x9c7d54,.053);
    for(const sign of [-1,1]){
     const a=[u+sign*1.038,2.761,-.069],b=[u+sign*.504,3.32,-.069];
     rod(a,b,.029,.029,'wood',0x886542,.048,6);
    }
  }
  wall(0,4.307,.065,4.88,3.032,'apseVault',white,.061);model=null
 }
}


;

'use strict';
let organMesh,sharedBuilding,groundMesh,upperMesh,choirMesh,lastCapture=-2;
// Plaster bays and the linen and timber rooms of the west wing.
// Scale is in metres. Only the faces bordering an occupied room are dressed.
function interiorFinishes21(){
 const plate=images.cloister18;
 const res=touch?448:612;
 function surface(name,n,make,mirror=true){
  paint(name,res,res,(c,w,h)=>{
   c.drawImage(plate||images.material17,5+(n%2)*627,5+Math.floor(n/2)*627,616,616,0,0,w,h);
   if(make)make(c,w,h)
  },mirror);
  if(mirror)mirror17()
 }
 surface('weave21',1);
 surface('brocade21',2);
 surface('rose21',3,(c,w,h)=>{
  c.globalCompositeOperation='destination-in';c.beginPath();c.arc(w*.5,h*.5,w*.469,0,TAU);c.fill();
  c.globalCompositeOperation='source-over'
 },false);
 // Woven silk above the library panelling. The floral pattern is finer
 // than the fabric used in the curtains, and runs unbroken behind portraits.
 paint('damask21',res,768,(c,w,h)=>{
  c.drawImage(images.material17,5,5,615,616,0,0,w,h);
  c.globalAlpha=.29;
  for(let j=0;j<2;j++){
   c.save();if(j){c.translate(0,h);c.scale(1,-1)}
   c.drawImage(plate||images.material17,7,638,611,601,0,0,w,h/2);c.restore()
  }
  c.globalAlpha=1;
  let g=c.createLinearGradient(0,0,0,h);
  for(const [u,col] of [[0,'#2c1605bb'],[.084,'#37210810'],[.42,'#db986300'],[.88,'#2b0d0a00'],[1,'#291712ab']])g.addColorStop(u,col);
  c.fillStyle=g;c.fillRect(0,0,w,h)
 });mirror17();
 paint('faience21',512,512,(c,w,h)=>{
  c.fillStyle='#695b49';c.fillRect(0,0,w,h);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   let x=i*64,y=j*64;
   c.drawImage(images.material17,11+i*67,52+j*64,64,64,x+1,y+1,62,62);
   c.fillStyle='#a5c1c151';c.fillRect(x+1,y+1,62,62);
   c.fillStyle='#fffbef';c.fillRect(x+2,y+2,59,2);c.fillRect(x+2,y+2,1,59);
   c.fillStyle='#6b6045';c.fillRect(x+2,y+61,60,1)
  }
 });
}
function roomSurface21({f,axis,at,a,b,style,lintel=0}){
 const alongX=axis==='x',d=style==='church'?.14:.096;
 for(const r of rooms[f]){
  if(r.m==='park'||r.m==='church'||r.m==='tower'||f&&r.num===6||upperHall44(r))continue;
  const front=alongX?r.z0:r.x1,back=alongX?r.z1:r.x0;
  let side=at===front?1:at===back?-1:0;
  if(!side)continue;
  let l=max(a,alongX?r.x0:r.z0),u=min(b,alongX?r.x1:r.z1),w=u-l;
  if(w<.18)continue;
  const n=r.num,center=(l+u)/2;
  const vestry=!f&&(n===8||n===10),kitchen=!f&&n===2;
  const wing=!f?n===4&&r.x0===-36:f&&n===3&&r.z0===16;
  const hall=wing||(!f&&n===9||f&&n===4);
  const lodging=f?n===3&&!wing:n===5||n===6;
  const grand=f?n===5||n===1||n===2:n===4&&!wing||n===1;
  const stair=r.name==='Schodisko', gate=!f&&n===7;
  const old=!f&&n===10,base=old?.333:f*upperY;
  const X=alongX?center:at,Z=alongX?at:center;
  model=[X,base,Z,alongX?side:0,alongX?0:side];
  const flat=(x,y,W,H,mat,col,e=.044,depth=.009,repeat=1,repV=1)=>{
   quad([x-W/2,y+H,d+depth],[x+W/2,y+H,d+depth],[x+W/2,y,d+depth],[x-W/2,y,d+depth],mat,col,e,repeat,repV,0,0)
  };
  const lip=(y,h,col,extra=.036,m='plaster')=>{
   const n=Math.ceil(w/2.5);
   for(let j=0;j<n;j++)box(w*((j+.5)/n-.5),y,d+extra/2,w/n,h,extra,m,col,.037)
  };
  const count=max(1,Math.round(w/(hall?3.37:3.47))),bay=w/count;
  const baseCol=lodging?[0xebd2b7,0xaeccd1,0xd1dfba,0xecc699][Math.abs(Math.floor(r.x0))%4]:
    stair?0xb7c9cc:wing?0xc1cfce:hall?(f?0xe4c6a9:0xcfdfda):gate?0xffcd74:grand?0xffddbc:0xf0dec8;
  // Hall flooring is three steps lower than the adjoining sacristy.
  // Reference both returns to the height of the same doorway threshold.
  if(lintel)lintel+=(groundAt(X,Z,f)-base);
  if(vestry&&lintel){sacristyWall30(w,.109,lintel);continue}
  if(lintel){
   // The plaster and cornice continue across openings. A decorative wall seam
   // must never obscure a door label, jamb or curved stone return.
   const high=hall&&!stair?3.476:3.726,fabric=lodging||(!f&&n===3)||f&&n===2;
   const id=kitchen?'plaster':old||vestry||gate?'lime':fabric?'damask21':'lime';
   const col=kitchen?0xbbcdbd:old?0xe5e4d7:vestry?0xfff9ed:gate?0xffd184:baseCol;
   const t=d+.019;
   quad([-w/2,high,t],[w/2,high,t],[w/2,lintel,t],[-w/2,lintel,t],id,col,.054,w/(fabric?1.87:3),(high-lintel)/(high-1.054));
   if(!vestry&&!gate&&!kitchen){
    lip(high,.032,0xdbceb6,.041);lip(high+.031,.06,0xeee2ca,.021)
   }
   if(!vestry&&!gate){
    for(let [b,h,a,c] of [[3.795,.071,.0425,0xd1ad87],[3.886,.112,.078,0xffefdd],[4.014,.107,.1505,0xf3dfcf]])lip(b,h,c,a)
   }
   continue
  }
  if(vestry){
   sacristyWall30(w,d);if(rich34&&!lower31)vestryDado37(w,d);
  }else if(gate){
   flat(0,.1,w,1.08,'plaster',gate?0xd39b57:0xd9be92,.055,.011,w*.55,.6);
   lip(1.151,.075,gate?0xe6b973:0xd5b98c,.025);
   lip(1.221,.023,0xffe6bc,.036);
   if(gate)flat(0,1.25,w,2.38,'lime',0xffd184,.05,.009,w/3);
   if(vestry&&w>1){
    flat(0,1.246,w,1.95,'lime',old?0xe5e4d7:0xfff9ed,.066,.007,w/3);
    lip(2.59,.082,0xf5ebd0,.066);lip(2.556,.029,0xc3aa8b,.046)
   }
  }else if(kitchen){
   flat(0,1.041,w,1.035,'faience21',0xe8ffff,.056,.01,w/1.49,.72);
   lip(2.073,.056,0x366464,.051,'plain');
   lip(2.127,.021,0xd5bc88,.06,'plain');
   flat(0,2.15,w,1.646,'plaster',0xbbcdbd,.067,.008,w/2,.83)
  }else{
   const high=hall&&!stair?3.476:3.726,bottom=1.054;
   const fabric=lodging||(!f&&n===3)||f&&n===2;
   flat(0,bottom,w,high-bottom,fabric?'damask21':'lime',baseCol,.054,.008,w/(fabric?1.87:3));
   lip(high,.032,0xdbceb6,.041);
   lip(1.049,.025,0xbe9c74,.06,'wood');
   lip(high+.031,.06,0xeee2ca,.018)
  }
 }
 model=null
}


function passageVault21(f,x,z,sideways,length,w,stations,alt){
 const ceiling=4.096,rise=.612,spring=ceiling-rise;
 const setup=v=>model=[x-(sideways?v:0),f*upperY,z+(sideways?0:v),sideways?0:1,sideways?1:0];
 setup(0);
 const tone=alt?0xeed6aa:f?0xf9d9ba:0xd9e1d7;
 const point=(k,end)=>[w*.5*cos(k*PI/18),spring+rise*sin(k*PI/18),end];
 if(rich34)groins35(w,length,stations,tone);
 else for(let k=0;k<18;k++){
  const a=length*.5;
  quad(point(k,-a),point(k,a),point(k+1,a),point(k+1,-a),'plaster',tone,.052,length*.33,(k+1)/10,0,k/10)
 }
 for(const i of [-1,1]){
  const u=w*.5*i;
  box(u,3.396,0,.127,.072,length,'stone',0xd1a677,.042);
  box(u,3.466,0,.208,.057,length,'plaster',0xf3ddbb,.043)
 }
 if(!rich34)passageProfile33(w,stations,setup);
 for(const v of stations){
  setup(v);
  if(rich34){pier35(w,alt);if(!lower31)impost37(w);continue}
  transom(w);
  for(const i of [-1,1]){
   const u=(w/2-.022)*i,col=alt?0xae7560:0xc9a38b;
   box(u,.072,0,.157,2.638,.334,'stone',col,.058);
   box(u-i*.081,.255,0,.019,2.281,.228,'plaster',0xf6d8b8,.049);
   box(u-i*.096,.298,0,.018,2.193,.17,'stone',col,.05);
   for(const [b,h,W,D,c] of [[.013,.177,.31,.486,0x966d55],[.19,.088,.238,.415,0xf6dfbd],[2.508,.046,.202,.377,0xf0d4a9],[2.554,.097,.241,.413,0xca9f77],[2.65,.081,.345,.492,0xffe6be],[2.729,.052,.39,.538,0xeccba3]]){
    box(u,b,0,W,h,D,'plaster',c,.067)
   }
  }
 }
 model=null
}
function ceiling21(){
 // Elliptical ceilings stop at the springing of the landing arches.
 for(let f of [0,1]){
  passageVault21(f,-12.275,f?3.5:8.6,false,f?34.8:31,3.217,f?[-9.57,-4.76,4.76,11.02,16.33]:[-10,-2.61,5.53,12.41],false);
  if(f)corridorVault44();else passageVault21(f,-25,18,true,21.79,3.795,f?[9.95,3.76,-1.7,-7.26]:[9.95,3.76,-1.7,-6.34],true)
 }
 // Ceiling centres laid out to the actual pendant chains, clear of stair holes.
 for(let [x,z,f,w] of [[-47.5,3.94,0,2.09],[-47.5,-5.66,0,.96],[-39.82,-4.75,0,1.63],[-39.82,5.82,0,1.63],[-39,18.84,0,2.05],[-46.1,11.6,0,2.28],[-46.1,20.56,0,1.56],[-47.66,25.1,0,1.21],[-40.4,25.1,0,1.21],[-33.27,23.13,1,1.2],[-27.76,23.13,1,1.2],[-22.1,23.13,1,1.2],[-16.6,23.13,1,1.2],[-12.68,-18.54,1,2.85],[-17.86,-18.54,1,2.85]]){
  const y=4.074+f*upperY,s=w/2;
  lathe29(x,y,z,[[-.002,s*.467],[.009,s*.485],[.024,s*.487],[.039,s*.516]],'plaster',0xdfd5bd,.061,32);
  cyl(x,y-.002,z,.001,.001,'plaster',0xe8dbc5,.063,32,s*.468);
  quad([x-s,y-.004,z-s],[x+s,y-.004,z-s],[x+s,y-.004,z+s],[x-s,y-.004,z+s],'rose21',0xffeacd,.099)
 }
 for(const f of [0]){
  for(let z of [13,19.847]){
   box(-45,f*upperY+3.983,z,11.78,.139,.174,'wood',0xb79168,.053);
   box(-45,f*upperY+3.96,z,11.78,.028,.115,'wood',0xd7b276,.052)
  }
  for(const x of (f?[-48.57,-43.27,-39.67]:[-48.58,-43.59,-38.1])){
   for(const [z,len] of [[11.099,3.76],[20.887,1.878]])box(x,4.014+f*upperY,z,.127,.107,len,'wood',0xc2a47e,.042)
  }
 }
 for(const f of [0])for(const x of [-36.5,-50.5]){
  box(x,3.985+f*upperY,15.5,.165,.132,12.79,'plaster',0xffdcaf,.051)
 }
}


function passageDetails21(){
 if(rich34)roundel35();
 const sides=[-1,1], brass=0xaa8051,coal=0x59402a,cream=0xffe9bd;
 const at=(x,z,f,rot)=>{model=[x,f*upperY,z,cos(rot),sin(rot)]};
 const profile=(x,y,z,lo,hi,h,col,e=.076)=>cyl(x,y,z,lo,h,'plain',col,e,8,hi);
 const sconce=(x,z,f,a)=>{
  at(x,z,f,a);
  // A fluted opaline glass tulip on a cast swan-neck arm.
  const h=2.04;
  box(0,h-.238,.154,.118,.461,.095,'wood',0x773f22,.118);
  for(const s of sides){
   box(s*.068,h-.146,.177,.024,.293,.051,'plain',brass,.086);
   profile(0,h+s*.224-.032,.188,s>0?.065:.018,s>0?.021:.065,.081,brass)
  }
  let last;
  for(let j=0;j<=7;j++){
   const u=j/7,p=[0,h-.047-.094*sin(PI*u)+.014*u,.154+.295*u];
   if(last)rod(last,p,.0175,.018,'brass',0xb28b5b,.09,7);
   last=p
  }
  oval(0,h-.116,.395,.034,.031,.042,'brass',0xa07644,.061,8);
  profile(0,h-.123,.449,.024,.045,.099,coal);
  profile(0,h-.057,.449,.049,.142,.094,brass,.15);
  profile(0,h+.036,.449,.154,.15,.029,coal,.14);
  lathe29(0,h,.449,[[.061,.112],[.098,.131],[.164,.137],[.246,.112],[.317,.089],[.366,.091],[.394,.118],[.409,.119],[.402,.001,0xffedc4,.77]],'opal29',cream,.84,18);
  glints.push(Object.assign([...xf([0,h+.22,.45]),1.68,0xff9838,.367],{wallLamp21:true}));
  model=null
 };
 const east=-PI/2,west=PI/2;
 for(const args of [
 [-10.55,.18,0,west],[-10.55,4.27,0,west],[-14,8.35,0,east],[-14,14.95,0,east],[-14,21.19,0,east],
 [-10.55,-10.85,1,west],[-14,-3.9,1,east],[-14,1.36,1,east],[-10.55,12.41,1,west],[-14,15.26,1,east],
 [-27.77,16,0,0],[-21.74,16,0,0],[-35.36,20,0,PI],[-23.44,20,0,PI],
 
 [-45.99,22,0,PI],[-41.99,22,0,PI],
 [-36,2.4,0,west],[-44,1.55,0,east],[-51,.61,0,east],
 [-14.45,-14,1,PI],[-18.69,-14,1,PI],[-21,-20.71,1,east],
 [-7,6.12,1,west],[-10.55,-2.62,1,east]
 ])sconce(...args);
 // Recessed walnut panels set into the stringers below each flight.
 for (const {ax,az,bx,bz,dx,dz,w,len} of stairs){
   model=[ax,0,az,dx,dz];
   for(const side of sides){
    const t=side*(w*.5+.003),inc=len/12;
    box(len*.5,.027,t,len,.149,.046,'wood',0x896445,.05);
    for(let i=1;i<12;i++){
      const l=i*inc,v=l+inc,lo=i*upperY/12-.086,hi=lo+upperY/12;
      box(l,.173,t,.063,lo-.11,.082,'wood',0xc49460,.053);
      if(i>1){
       const gap=.091,pt=(u,h)=>[u,h,t+side*.014];
       quad(pt(l+gap,.243),pt(v-gap,.243),pt(v-gap,hi-.11),pt(l+gap,lo-.11),'carvedOak',0xc7af89,.05,1,max(1,Math.round(lo/1.32)));
       for(const y of [.191,.223])box(l+inc*.5,y,t+side*.018,inc,.021,.024,'wood',0xc99760,.074);
       rod(pt(l,lo-.068),pt(v,hi-.068),.021,.021,'wood',0xc79b61,.057,5);
      }
    }
    rod([0,.034,t],[len,upperY-.043,t],.073,.073,'wood',0xcc995e,.083,7);
   }
   model=null
 }
 const art=[
  [-9.02,-3.76,1,0,1.51,1.63,'gabriel17'],[-8.83,-7,0,0,1.25,1.57,'paul17'],
  [-7,1.91,1,west,1.68,1.46,'upperMarian'],
  [-10.55,2.22,0,west,1.42,1.61,'michael17'],[-14,-3.65,0,east,.987,1.346,'joseph17'],
  [-10.55,10.99,0,west,1.37,1.66,'gabriel17'],
  [-10.55,-8.39,1,west,1.26,1.49,'paul17'],[-14,-2.433,1,east,1.22,1.53,'gabriel17'],[-10.55,2.45,1,west,1.47,1.65,'joseph17'],
  [-12.28,21,1,PI,1.27,1.54,'upperMarian'],
  [-19.99,16,0,0,1.15,1.6,'paul17'],[-33.27,16,0,0,1.12,1.37,'gabriel17'],
  
  [-51,15.21,1,east,2.27,1.61,'landscape'],[-43.81,22,0,PI,1.31,1.58,'gabriel17'],
  
  [-51,15.21,0,east,2.28,1.65,'landscape'],[-9.02,7.88,1,PI,1.213,1.44,'joseph17'],
  [-36,-1.24,0,west,1.88,1.44,'landscape'],
 ];
 for(const [x,z,f,a,w,h,m] of art){
  // Hang by a pair of bronze wires. The little brass labels sit on
  // walnut blocks proud of the skirting, below each devotional picture.
  paintingAt(x,z,f,a,m,w,h);at(x,z,f,a);
  const mid=1.568+h;
  for(let i of sides)rod([.014*i,mid+.175,.13],[i*w*.286,mid+.059,.166],.004,.004,'plain',coal,.054,4);
  box(0,1.32,.132,.426,.094,.049,'wood',0x654130,.065);
  box(0,1.331,.16,.385,.07,.009,'brass',0xdbb378,.126);
  for(let i of sides)box(i*.168,1.358,.165,.014,.014,.007,'plain',coal,.135);
  model=null
 }
 // Baroque case clock with a brass pendulum and a two-hand porcelain dial.
 paint('dial21',384,384,(c,w,h)=>{
  c.translate(w/2,h/2);
  const g=c.createRadialGradient(0,0,31,0,0,191);
  g.addColorStop(0,'#fff2cb');g.addColorStop(.83,'#ceaf76');g.addColorStop(.97,'#2d1f17');
  c.fillStyle=g;c.fillRect(-192,-192,384,384);
  c.fillStyle='#2c2419';c.font='bold 33px Georgia';c.textAlign='center';
  for(let j=0;j<60;j++){
   if(j%5===0)c.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][j/5],0,-114);
   c.fillRect(-1.5,-161,3,j%5===0?14:7);c.rotate(PI/30)
  }

  c.fillStyle='#9e631a';c.beginPath();c.arc(0,0,12,0,TAU);c.fill()
 },false);
 for(const args of [[-14,4.71,0,east],[-18.5,18.02,0,east],[-38.49,22,0,PI]]){
  at(...args);
  box(0,1.285,.186,.506,1.154,.17,'carvedOak',0xbc9472,.061);
  box(0,1.414,.277,.298,.606,.022,'plain',0x291e17,.089);
  for(const i of sides){
   box(.20*i,1.411,.299,.043,.639,.069,'wood',0xd1a87b,.076);
   box(0,1.238+(i+1)*.344,.208,.612,.07,.262,'wood',0xe8c39c,.043)
  }

  box(0,1.95,.208,.666,.688,.226,'wood',0xae8b61,.072);
  wall(0,1.982,.326,.607,.607,'dial21',white,.177);
  hoop(0,2.284,.333,.295,.021,brass,.126,24);
  for(const [b,d,w] of [[2.613,.069,.76],[2.68,.041,.691],[2.72,.078,.592],[2.794,.054,.44]]){
   box(0,b,.197,w,d,.287,'wood',0xe7bd85,.077)
  }
  profile(0,2.84,.216,.054,.012,.122,brass);model=null
 }
}


function wingMaterials(){
 interiorFinishes21();
 swatch('leaf','details',2,630,622,622);swatch('landscape','details',630,630,622,622);
 for(let name of ['monitor','monitorB'])paint(name,512,288,c=>{c.fillStyle='#070808';c.fillRect(0,0,512,288)},false);
 conventMaterials()
}
// The common moon map is built after the garden and tower.
function bakeNaveLight(){
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,tex.leadglass);
 gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,tex.plaster);
 gl.activeTexture(gl.TEXTURE0)
}



// One-time floor contact bake from the final triangle positions, independent
// of the render camera. Map small feet and wall returns tightly, project the
// softer shadows of seats and beds through a wider kernel. The existing
// irradiance atlas has room in alpha, so this costs no extra texture reads.
let low29,mid37,high29,scaleGround37=16;
// Keep the shadow origin on the two different heights of the sanctuary.
function floorBase37(x,z,f){
 if(f)return 4.3;
 if(x< -17.11)return 0;
 return x< -6.99||x< -5.24&&z< -10?.333*clamp((-z-5.8)/1.2):ground(z)
}
function project29(){
 if(!low29)scaleGround37=rich34&&!light34()&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096?24:16;
 const rate=scaleGround37,W=60*rate,H=108*rate,half=54*rate;
 mid37??=new Uint8Array(W*H);
 low29??=new Uint8Array(W*H);high29??=new Uint8Array(W*H);
 for(const key in batch){
  if(key==='glow'||key==='rays'||key==='pavement29'||key==='weave21'||key==='floor'||key==='faience21'||key==='tile')continue;
  const p=batch[key];
  for(let i=0;i<p.length;i+=36){
   const f=p[i+1]>4.26&&p[i+13]>4.26&&p[i+25]>4.26?1:0;
   let y0=p[i+1]-floorBase37(p[i],p[i+2],f),y1=p[i+13]-floorBase37(p[i+12],p[i+14],f),y2=p[i+25]-floorBase37(p[i+24],p[i+26],f);
   const h=max(y0,y1,y2),l=min(y0,y1,y2);
   if(h<.032||l>1.18||h>2.8)continue;
   const x0=rate*(p[i]+52)-.5,z0=rate*(p[i+2]+25)+f*half-.5;
   const x1=rate*(p[i+12]+52)-.5,z1=rate*(p[i+14]+25)+f*half-.5;
   const x2=rate*(p[i+24]+52)-.5,z2=rate*(p[i+26]+25)+f*half-.5;
   const a=x1-x0,b=z1-z0,c=x2-x0,d=z2-z0,e=a*d-c*b;
   if(abs(e)<.001)continue;
   const L=max(0,Math.ceil(min(x0,x1,x2))),R=min(W-1,Math.floor(max(x0,x1,x2)));
   const A=max(f*half,Math.ceil(min(z0,z1,z2))),B=min((f+1)*half-1,Math.floor(max(z0,z1,z2)));
   if(L>R||A>B||R-L>rate*10||B-A>rate*10)continue;
   const u=d/e,v=-b/e,s=-c/e,t=a/e;
   for(let j=A;j<=B;j++){
    let b0=(L-x0)*u+(j-z0)*s,b1=(L-x0)*v+(j-z0)*t;
    for(let k=j*W+L,end=j*W+R;k<=end;k++,b0+=u,b1+=v){
     if(b0<-.00001||b1<-.00001||b0+b1>1.00001)continue;
     const h=y0+(y1-y0)*b0+(y2-y0)*b1;
     if(h<.032||h>1.18)continue;
     const layer=h<.177?low29:h<.532?mid37:high29;
     layer[k]=max(layer[k],h<.177?244-h*226:h<.532?239-h*129:212-h*91)
    }
   }
  }
 }
}
function lightField29(){
 if(!low29||!high29){texture('field',images.ground,false);return}
 const rate=scaleGround37;
 paint('field',60*rate,108*rate,(c,w,h)=>{
  c.drawImage(images.ground,0,0,w,h);
  const a=c.getImageData(0,0,w,h),p=a.data,N=w*h,work=new Uint8Array(N);
  // The baked light map still has a black patch from the old threshold.
  // Blend across it from two intact samples on the same axis.
  for(let i=0;i<w;i++){
    const dx=abs((i+.5)/rate-52+4.62);
    if(dx>=1.38)continue;
    const start=rate*43,end=Math.round(rate*44.125);for(let j=start;j<end;j++){
      const z=(j+.5)/rate-25,t=(j-start+1)/(end-start+1);
      const weight=clamp((1.38-dx)*2.65)*min(1,(z-17.97)*6,(19.15-z)*6);
      for(let k=0;k<3;k++){
        const n=(j*w+i)*4+k;
        const light=mix(p[((start-1)*w+i)*4+k],p[(end*w+i)*4+k],t);
        p[n]=max(p[n],mix(p[n],light*.91,weight))
      }
    }
  }
  function blur(s,r){
   const area=2*r+1;
   for(let i=0;i<N;i+=w){
    let val=0;
    for(let j=0;j<r;j++)val+=s[i+j];
    for(let j=0;j<w;j++){
     if(j+r<w)val+=s[i+j+r];
     if(j>r)val-=s[i+j-r-1];
     work[i+j]=val/area
    }
   }
   for(let i=0;i<w;i++){
    let val=0;
    for(let j=0;j<r;j++)val+=work[i+j*w];
    for(let j=0;j<h;j++){
     if(j+r<h)val+=work[i+(j+r)*w];
     if(j>r)val-=work[i+(j-r-1)*w];
     s[i+w*j]=val/area
    }
   }
  }
  // The contact core stays tight. Two soft penumbras fall away
  // with height, instead of spreading every chair foot out equally.
  blur(low29,1);
  const narrow=Math.round(rate*.111),wide=Math.round(rate*.222);
  blur(mid37,narrow);blur(mid37,narrow);
  blur(high29,wide);blur(high29,wide);
  for(let j=0;j<N;j++)p[j*4+3]=max(61,(255-.764*low29[j])*(1.-.00189*mid37[j])*(1.-.00176*high29[j]));
  c.putImageData(a,0,0)
 },false);
 low29=mid37=high29=null
}

// The notices, envelopes and thumbtacks share two small static atlases.
// Draw the letterpress at startup to let a player actually read the board.
function parishNotices45(){
 for(let kind=0;kind<2;kind++)paint('notices45'+kind,lower31?704:1152,lower31?416:680,(c,W,H)=>{
  c.scale(W/1152,H/680);
  const r=roll14(3317+kind),ink='#392622',red='#913a36',blue='#294754';
  c.fillStyle=kind?'#33473e':'#71513d';c.fillRect(0,0,1152,680);
  for(let i=0;i<24000;i++){
   c.fillStyle=i%3?'#1f120a32':'#f1ce982d';c.fillRect(r()*1152,r()*680,1+6*r(),1+r())
  }
  function text(m,x,y,size,color=ink,font='Georgia',align='center'){
   c.font=size+'px '+font;c.textAlign=align;c.fillStyle=color;c.fillText(m,x,y)
  }
  function page(x,y,w,h,ang,col,label){
   c.save();c.translate(x,y);c.rotate(ang);c.shadowBlur=9;c.shadowColor='#080708cc';c.shadowOffsetY=6;
   let a=c.createLinearGradient(0,0,w,h);
   a.addColorStop(0,col);a.addColorStop(.52,'#d7c6a9');a.addColorStop(.54,col);a.addColorStop(1,'#eee0ca');
   c.fillStyle=a;c.fillRect(0,0,w,h);c.shadowColor='transparent';
   c.strokeStyle='#71372475';c.lineWidth=1;c.strokeRect(12,13,w-24,h-26);
   if(label)text(label,w/2,47,24,red)
  }
  function pin(x,y){
   c.beginPath();c.arc(x+1,y+6,10,0,TAU);c.fillStyle='#280d046b';c.fill();
   let g=c.createRadialGradient(x-3,y-2,1,x,y,10);
   g.addColorStop(0,'#fff2bb');g.addColorStop(.4,'#c29b67');g.addColorStop(1,'#451819');
   c.beginPath();c.arc(x,y,9,0,TAU);c.fillStyle=g;c.fill()
  }
  function done(w){pin(w/2,11);c.restore()}
  page(29,62,329,459,-.046,'#f8f2d8');
  c.drawImage(images.devotional17,kind?631:4,kind?631:4,619,619,18,18,293,293);
  text(kind?'SVÄTÝ JOZEF':'AVE MARIA',165,365,31,blue);
  text(kind?'Patrón rodín a pracujúcich':'Modlitba posvätného ruženca',165,408,20);done(329);
  page(392,24,355,486,.034,'#f9f4e4',kind?'SCHOLA CANTORUM':'FARSKÉ OZNAMY');
  text(kind?'Nácvik speváckeho zboru':'Bazilika Narodenia Panny Márie',177,84,20);
  text('Vranov nad Topľou',177,111,17);
  let rows=kind?['Introitus','Kyrie','Gloria','Žalm','Sanctus','Agnus Dei','Communio']:['Pondelok','Utorok','Streda','Štvrtok','Piatok','Sobota','Nedeľa'];
  for(let i=0;i<7;i++){
   let y=166+35*i;
   c.fillStyle='#4228145a';c.fillRect(27,y-25,301,1);
   text(rows[i],32,y,20,i===6?red:ink,'Georgia','left');
   text(kind?['I','XVI','VIII','C','VIII','XVI','III'][i]:i===6?'7.00   9.00   11.00':'6.30     18.00',321,y,20,blue,'Georgia','right')
  }
  text(kind?'Piatok po svätej omši':'Adorácia vo štvrtok večer',177,439,20,red);done(355);
  page(789,58,306,321,-.074,'#f6ead1',kind?'LAUDATE':'KALENDÁR');
  if(kind){
   for(let j=0;j<3;j++){
    for(let i=0;i<5;i++){c.fillStyle='#37241d';c.fillRect(27,79+j*77+i*7,250,1)}
    for(let i=0;i<13;i++){let x=34+19*i,y=79+j*77+3.5*Math.floor(9*r());c.fillRect(x,y,8,7);if(i%3===0)c.fillRect(x+7,y-14,1,18)}
    text(['Lau - dá - te   Dó - mi - num','om - nes   gen - tes','Al - le - lú - ia'][j],152,130+j*77,16)
   }
  }else for(let i=0;i<=31;i++){
   let x=40+i%7*37,y=95+Math.floor(i/7)*41;
   if(i)text(''+i,x,y,19,i%7===6?red:ink);
   if(i===8||i===22){c.strokeStyle=red;c.lineWidth=2;c.beginPath();c.ellipse(x,y-7,18,15,-.14,0,TAU);c.stroke()}
  }
  done(306);
  page(808,405,294,204,.05,'#f3d996',kind?'Spoločná modlitba':'Miništranti');
  text(kind?'Ranné chvály':'Stretnutie v sobotu',147,97,22,blue,'Segoe Print');
  text(kind?'v kaplnke':'po rannej svätej omši',147,139,20,blue,'Segoe Print');done(294);
  page(197,538,444,117,-.026,'#e1ddc2');text(kind?'Cantate Domino canticum novum':'Ad maiorem Dei gloriam',222,73,23,blue,'Georgia');done(444)
 },false)
}
function furnishHalls45(f){
 if(!f)parishNotices45();
 const old=model,two=[-1,1],warm=0xd5ac7f,umber=0x9b6b46,br=0xdaac64;
 const set=(x,z,q=0)=>model=[x,f*upperY,z,Math.round(cos(q*PI/2)),Math.round(sin(q*PI/2))];
 const wood=(x,y,z,w,h,d,c=warm)=>box(x,y,z,w,h,d,'wood',c,.081);
 const block=(x,z,w,d,h)=>{
  const [u,,v]=xf([x,0,z]);solid(u,v,model[4]?d:w,model[4]?w:d,h)
 };
 function notices(k){
  wood(0,1.34,.154,1.841,1.104,.094,umber);
  wall(0,1.386,.205,1.748,1.011,'notices45'+k,white,.194);
  for(let a of two){
   wood(a*.905,1.314,.21,.062,1.161,.091);
   wood(a*.876,1.358,.229,.013,1.076,.071,0xf2c47d);
   wood(0,1.862+.546*a,.21,1.865,.069,.083);
   wood(0,1.886+.513*a,.239,1.765,.015,.04,0xf4c885)
  }
  // Leaflet trough and a row of devotional cards leaning against the wall.
  wood(0,.935,.229,1.742,.05,.255);
  for(let i=0;i<6;i++){
   const x=(i-2.5)*.274,h=1.177+.012*(i%3);
   wood(x,.981,.198,.231,h-.989,.071,0xeeeece);
   quad([x-.111,h,.228],[x+.111,h,.228],[x+.111,.99,.31],[x-.111,.99,.31],
      ['gabriel17','joseph17','michael17','paul17'][(i+k)%4],0xe8cda3,.177)
  }
  wood(0,.949,.34,1.761,.086,.036);
  box(0,1.024,.362,1.747,.008,.01,'brass',br,.142)
 }
 function heat(){
  // Enamel radiator fins, shut-off tap and two pipe runs.
  const cream=0xc4bda9;
  for(let i=0;i<15;i++){
   const x=(i-7)*.09;
   box(x,.213,.262,.074,.665,.137,'plain',cream,.095);
   box(x,.232,.329,.046,.621,.024,'plain',0xdddbc9,.089)
  }
  for(const a of two){
   const h=a===-1?.288:.794;
   rod([-.712,h,.258],[.715,h,.258],.029,.029,'plain',cream,.088,7);
   cyl(.776*a,0,.259,.017,h+.015,'brass',0x967964,.071,7);
   rod([a*.704,h,.259],[a*.781,h,.259],.024,.024,'brass',br,.108,8);
   cyl(.776*a,h-.03,.259,.038,.057,'brass',0x8c785a,.109,7)
  }
  cyl(.776,.819,.259,.042,.101,'plain',cream,.108,9);
  block(0,.237,1.44,.184,.871)
 }
 function stack(x,y,z,n){
  for(let i=0;i<n;i++){
   let w=.205-.017*(i%3),d=.293-i*.005;
   let color=[0x783732,0x584333,0x43514a,0x3c4047][i%4];
   for(let k of [0,.038])box(x,y+k,z,w,.005,d,'velvet',color,.119);
   box(x,y+.005,z,w-.009,.033,d-.011,'plain',0xe8d8ae,.131);
   box(x-w/2,y,z,.014,.042,d,'velvet',color,.133);
   box(x+.037,y+.018,z+d/2,.016,.008,.032,'velvet',0x9c2020,.121);
   if(i===n-1){
    box(x,y+.0438,z,.071,.001,.008,'brass',br,.174);
    box(x,y+.0438,z+.013,.008,.001,.1,'brass',br,.174)
   }
   x+=.013;y+=.043
  }
 }
 function palm(x,y,z,S,seed,cream=false){
 planter39(x,y,z,.224*S,.424*S,cream?0xd4c597:0xb46342,cream);
 leaves39(x,y+.394*S,z,S,seed,S<.9?2:seed%3);
 if(!y)block(x,z,.391*S,.396*S,.68*S)
}
 function seat(w,n,upholstered=false){
  const h=upholstered?.47:.441;
  if(rich34){
   for(let a of [-1,1]){
    const x=a*(w*.5-.062);
    edge29(x,.631,.416,.094,.055,.495,.026,.008,'carvedOak',0xe8c7a6,0,.117);
    lathe29(x,.448,.571,[[0,.039],[.021,.04],[.042,.026],[.097,.033],[.13,.027],[.145,.038],[.184,.033]],'wood',0xe6bf9a,.127,10);
   }
   for(let j of [-1,1])for(let i=0;i<3;i++){
    const z=.213-.019*i;
    rod([j*(w*.5-.139),.599+i*.123,z+.019],[j*(w*.5-.139),.599+i*.123,z+.029],.009,.008,'brass',0xe1b078,.148,7)
   }
  }
  wood(0,.321,.396,w-.11,.104,.38,umber);
  for(let i=0;i<4;i++)wood(0,.401,.225+i*.123,w,.04,.119);
  for(let i=0;i<3;i++)wood(0,.558+i*.123,.213-.019*i,w-.089,.09,.038);
  wood(0,.9,.16,w+.037,.054,.084);
  wood(0,.938,.16,w+.045,.022,.087,0xe6be8f);
  for(const a of two){
   const x=a*(w*.5-.062);
   for(let z of [.222,.582])lathe29(x,0,z,[[0,.046],[.057,.05],[.069,.037],[.19,.031],[.263,.046],[.295,.033],[.311,.046],[.402,.046]],'wood',warm,.093,7);
   rod([x,.351,.238],[x,.926,.16],.042,.037,'wood',warm,.088,7);
   wood(x,.45,.571,.048,.207,.061);wood(x,.634,.416,.083,.045,.491);
   box(x,.68,.622,.017,.002,.021,'brass',br,.123)
  }
  if(upholstered){
   box(0,.441,.412,w-.191,.029,.422,'velvet',0x9e3431,.11);
   box(0,.439,.62,w-.195,.009,.009,'velvet',0xe5a25e,.113)
  }
  if(n)stack(w*.24,h,.438,n);
  block(0,.407,w,.434,.85)
 }
 function consoleTable(w){
  for(let x of [-w*.44,w*.44])for(let z of [.221,.571])
   lathe29(x,0,z,[[0,.049],[.071,.052],[.117,.027],[.48,.038],[.51,.05],[.561,.028],[.621,.045],[.792,.049]],'wood',warm,.107,9);
  wood(0,.717,.392,w-.091,.108,.397,umber);
  wood(0,.798,.392,w,.056,.507);
  wood(0,.849,.392,w+.017,.019,.517,0xebc99b);
  box(0,.869,.395,.412,.006,.498,'cloth',0xeae3d9,.147);
  box(0,.715,.651,.412,.16,.009,'cloth',0xf3efe2,.142);
  block(0,.39,w,.483,.86)
 }
 function mail(){
  // Oak pigeonholes in the monastery, brass label pulls and invitation envelopes.
  wood(0,1.14,.161,1.641,.845,.035,0x705543);
  for(let j=0;j<=4;j++)wood((j-2)*.405,1.153,.291,.033,.848,.281);
  for(let j=0;j<=3;j++)wood(0,1.127+.278*j,.294,1.64,.036,.298);
  wood(0,1.995,.296,1.704,.032,.32);
  for(let i=0;i<12;i++){
   let x=(i%4-1.5)*.405,y=1.163+.278*Math.floor(i/4);
   wood(x,y,.435,.387,.085,.023,umber);
   box(x,y+.013,.452,.142,.054,.011,'brass',br,.132);
   box(x,y+.02,.459,.113,.039,.004,'plain',0xe2d6ad,.148);
   if(i%4===0||i===7)continue;
   for(let k=0;k<1+(i%3);k++){
    const u=x-.132+.017*k,v=y+.162+.021*k,b=.23+.042*k;
    const color=[0xe9d9b8,0xc0986e,0xece3d6][(i+k)%3];
    quad([u,v,b],[u+.266,v-.021,b],[u+.266,y,.398],[u,y,.398],'plain',color,.149);
    quad([u,v,b+.004],[u+.266,v-.021,b+.004],[u+.131,y+.065,b+.134],[u+.131,y+.065,b+.134],'plain',0xd1c4ac,.126)
   }
  }
  block(0,.245,1.64,.385,1.94)
 }
 if(!f){
  set(-14,.119,-1);notices(0);
  set(-10.55,2.246,1);seat(2.07,2);palm(-1.48,0,.51,1.067,538);
  set(-14,2,-1);heat();
  set(-14,6.53,-1);palm(0,0,.521,1.33,231,true);
  set(-10.55,10.75,1);seat(2.32,0,true);
  set(-14,11,-1);heat();
  set(-10.55,14.67,1);palm(.018,0,.508,1.239,993);
  set(-10.55,22.26,1);consoleTable(1.69);palm(0,.876,.389,.72,897,true);stack(-.579,.868,.386,3);
  set(-24.57,16);heat();
  set(-16.24,16);heat();
  set(-26.66,20,2);seat(2.041,2);
  set(-29.213,16);palm(0,0,.487,1.13,522,true);
  set(-33.15,16);seat(1.932,0,true);
  set(-51,15.148,-1);seat(2.239,3,true);
  set(-43.881,22,2);consoleTable(2.241);stack(.62,.868,.392,2);palm(0,.876,.39,.825,623,true);
  set(-36,13.55,1);mail();seat(1.687,1);
  set(-51,20.967,-1);palm(0,0,.57,1.43,246)
 }else{
  set(-14,-8.95,-1);heat();
  set(-10.55,-8.211,1);seat(1.953,3,true);
  set(-14,-5.013,-1);palm(0,0,.535,1.34,378);
  set(-14,3.8,-1);heat();
  set(-10.55,2.476,1);consoleTable(1.67);palm(0,.876,.397,.639,845,true);stack(-.49,.868,.415,2);
  set(-14,9.931,-1);notices(1);
  // Under the choir lamp, old music parts and a hinged rack for hymnals.
  set(-10.55,10.885,1);
  wood(0,1.453,.165,1.397,.934,.067,umber);
  mitre19(0,1.453,.199,1.397,.934,1,[[0,0],[.016,.03,br],[.043,.022,0x6e3920],[.061,.014,0xc88955]],'wood',.126);
  wall(0,1.505,.202,1.281,.83,'friarLinen',0x604836,.103);
  for(let i of [-1,0,1]){
   let u=.389*i,side=i===0?.752:.502,py=1.585+(i+1)*.025;
   quad([u-.174,py+.633,.214],[u+.174,py+.633,.214],[u+.174,py,.222],[u-.174,py,.222],'paper46',i===1?0xf9d894:white,.152,side+.245,.495,side,.006);
   box(u,py+.604,.216,.041,.046,.017,'brass',br,.142)
  }
  wood(0,.82,.253,1.442,.052,.281);
  for(let i=-5;i<=5;i++){
   let h=.243+.026*cos(i*4.8),u=.114*i;
   box(u,.872,.211,.105,h,.089,'velvet',[0x754432,0x303743,0x4c5136][(i+6)%3],.127);
   box(u,.872+h-.014,.215,.099,.009,.083,'plain',0xe8c294,.136);
   box(u,1.022,.259,.055,.009,.009,'brass',br,.158);
   box(u,.994,.26,.009,.052,.009,'brass',br,.151)
  }
  for(let i of [-1,1])wood(i*.685,.85,.247,.043,.194,.276);
  rod([-.69,.972,.331],[.69,.972,.331],.009,.009,'brass',br,.132,7);
  block(0,.248,1.437,.264,1.177);
  set(-14,12.25,-1);heat();
  set(-12.31,21,2);seat(1.985,0,true);palm(1.36,0,.506,1.08,467,true);
  set(-51,11.68,-1);heat();
  set(-16.9,-23);heat();set(-11.9,-23);heat();
  set(-20.1,-23);palm(0,0,.62,1.337,134,true);
  set(-8.98,-23);consoleTable(1.738);stack(-.55,.868,.431,2);
  lathe29(0,.874,.409,[[0,.09],[.026,.111],[.067,.079],[.194,.127],[.265,.087],[.289,.091]],'brass',br,.158,14);
  posy41(0,1.16,.41,1,1.11,3,5653);
  // Ruby votive glasses with a cream wax insert and scorched wick.
  for(let i=0;i<4;i++){
   const x=.322+.118*i,z=.409+(i%2?.088:-.07);
   cyl(x,.871,z,.057,.127,'plain',0x96201b,.174,11,.053);
   cyl(x,.997,z,.046,.001,'plain',0xffe6bc,.181,10);
   cyl(x,.999,z,.004,.022,'plain',0x32221b,.078,4);
  }
 }
 model=old
}

// A work table for setting out the linens in the old sacristy. The long
// dimension follows the aisle, with the doorway and the rescue row clear.
function preparation45(){
 const old=model,oak=0xd6ac7d,G=0xffdb94,cream=0xfff8e6;
 const width=2.522,z=-12.121,x=-8.728;
 model=[x,.333,z,0,1];
 solid(x,z,1.083,width,.944);
 for(const side of [-1,1]){
  const X=1.126*side;
  for(const k of [-1,1]){
   const Z=.41*k;
   lathe29(X,0,Z,[[0,.047],[.069,.058],[.084,.049],[.139,.05],[.158,.063],[.19,.059],[.211,.046],[.521,.061],[.599,.049],[.646,.066],[.661,.061],[.698,.069],[.734,.051],[.81,.062]],'wood',oak,.089,10);
   box(X,.72,Z,.13,.11,.13,'wood',oak,.084)
  }
  box(X,.18,0,.057,.086,.836,'wood',oak,.067);
  box(0,.714,.414*side,2.246,.118,.043,'wood',oak,.063);
  box(0,.709,.435*side,2.312,.022,.028,'wood',0xf3cb98,.082)
 }
 box(0,.174,0,2.233,.079,.084,'wood',oak,.077);
 edge29(0,.816,0,width,.072,1.047,.041,.016,'wood',oak,0,.106);
 // Table linen draped over the edges. Both the shape and the light break
 // along each fold so that the hem stays in relief as the torch moves.
 let last;
 for(let j=0;j<=42;j++){
  const t=j/42,a=1.495*(t-.5);
  const p=(b,k,h)=>[a+.008*k*sin(t*12),.89-h-.015*k*sin(t*14.46)-k*(.009*cos(t*25)+.0023*cos(32*t)),b*(.526+k*(.014+.018*sin(48*t)+.012*sin(t*79)))];
  const row=[p(-1,1,.225),p(-1,.98,.207),p(-1,.94,.197),p(-1,.26,.042),p(-1,0,0),p(1,0,0),p(1,.26,.042),p(1,.94,.197),p(1,.98,.207),p(1,1,.225)];
  if(last)for(let k=1;k<row.length;k++){
   let edge=k===2||k===8;
   quad(last[k-1],row[k-1],row[k],last[k],edge?'brocade21':'friarLinen',edge?0xcb9b53:cream,.107,t,k/9,t-1/42,(k-1)/9)
  }
  last=row
 }
 // Embroidered purificators and a green burse.
 for(let i=0;i<5;i++){
  const a=.46+sin(i*13.187)*.021,b=.89+.041*i;
  edge29(a,b,.148,.394,.041,.331,.017,.007,'friarLinen',cream,0,.136);
  for(const v of [-1,1])box(a+.125*v,b+.003,.314,.007,.034,.002,'plain',0x992c2e,.118)
 }
 box(.46,1.095,.148,.354,.048,.314,'greenChasuble',cream,.105);
 box(.46,1.144,.148,.014,.002,.131,'brass',G,.163);
 box(.46,1.144,.127,.098,.002,.012,'brass',G,.163);
 // Open Roman missal, brass page corners and ribbon bookmarks.
 for(const side of [-1,1]){
  const X=-.351;
  const P=(u,v,h)=>[X+side*u,.912+.069*(1-(1-u/.303)**2)+h,-.06+v];
  for(let i=0;i<10;i++){
   const j=i*.0303,k=j+.0303,uv=.5+.5*side*i/10;
   quad(P(j,-.209,0),P(k,-.209,0),P(k,.209,0),P(j,.209,0),'missale41',0xffeed9,.163,uv+.05*side,1,uv,0);
   for(const a of [-1,1])quad(P(j,a*.209,0),P(k,a*.209,0),P(k,a*.209,-.018),P(j,a*.209,-.018),'plain',0xd7b376,.11);
   quad(P(j,-.219,-.018),P(k,-.219,-.018),P(k,.219,-.018),P(j,.219,-.018),'velvet',0x7d2229,.104)
  }
  quad(P(.303,-.209,0),P(.303,.209,0),P(.303,.209,-.018),P(.303,-.209,-.018),'plain',0xd7b376,.135)
 }
 for(let i of [-1,0,1]){
  const a=-.351+i*.027,d=.243+i*.025;
  quad([a-.007,.923,.13],[a+.006,.923,.13],[a+.011,.894,d],[a-.006,.894,d],'velvet',[0xddad49,0x972939,0x44655c][i+1],.108)
 }
 // A tray for the two cruets, their handles and cork stoppers.
 lathe29(.962,.888,.125,[[0,.212],[.009,.231],[.027,.239],[.035,.231],[.011,.209],[.011,.001]],'brass',0xd6c6a9,.131,20);
 for(let i of [-1,1]){
  const a=.962+.095*i;
  lathe29(a,.9,.125,[[0,.049],[.019,.051],[.049,.066],[.102,.067],[.132,.061],[.174,.025],[.205,.023],[.212,.033],[.222,.027]],'brass',i>0?0xc0cde0:0xc1967b,.161,16);
  lathe29(a,1.11,.125,[[0,.02],[.025,.023],[.029,.017],[.038,.017],[.048,.025],[.065,.001]],'brass',G,.145,10);
  const Q=t=>[a+i*(.041+.069*sin(t*PI)),1.035+.055*cos(t*PI),.125];
  for(let j=0;j<10;j++)rod(Q(j/10),Q((j+1)/10),.006,.006,'brass',G,.155,6)
 }
 // Tall pivoting task lamp with a rolled metal shade and fabric-covered cord.
 const A=[-.99,.89,-.239],B=[-1.11,1.316,-.259],C=[-.824,1.581,-.156];
 lathe29(-.99,.888,-.239,[[0,.143],[.018,.143],[.044,.101],[.046,.072],[.088,.028]],'brass',0x998365,.095,16);
 for(let s of [-1,1]){
  const U=P=>[P[0],P[1],P[2]+s*.02];
  rod(U(A),U(B),.011,.011,'brass',G,.095,8);
  rod(U(B),U(C),.011,.011,'brass',G,.092,8)
 }
 for(const p of [A,B,C])oval(...p,.029,.026,.037,'brass',0x5c513e,.111,7);
 lathe29(C[0],1.385,C[2],[[0,.168],[.013,.167],[.139,.092],[.17,.041],[.199,.035],[.201,.001]],'plain',0x33564c,.106,20);
 lathe29(C[0],1.38,C[2],[[0,.165],[.013,.172],[.024,.171]],'brass',G,.179,20);
 cyl(C[0],1.384,C[2],.163,.006,'plain',cream,.52,16);
 oval(C[0],1.385,C[2],.055,.052,.055,'plain',0xffd69a,.865,10);
 glints.push([...xf([C[0],1.356,C[2]]),.571,0xfeba82,.22]);
 const T=t=>[-.99-.039*sin(t*6),.899-.878*t,-.521-.074*sin(t*2.9)];
 rod(A,T(0),.007,.007,'plain',0x242123,.089,5);
 for(let j=0;j<8;j++)rod(T(j/8),T((j+1)/8),.007,.007,'plain',0x28251f,.081,5);
 // Paper archive boxes beneath the far end of the shelf.
 for(const k of [-1,1]){
  edge29(k*.776,0,.241,.453,.299,.286,.009,.006,'friarLinen',0xca9e78,0,.086);
  box(k*.776,.295,.241,.468,.033,.297,'plain',0xdbc2a4,.104);
  wall(k*.776,.136,.385,.149,.061,'plain',0x6a4833,.088);
  wall(k*.776,.147,.387,.128,.045,'plain',cream,.109)
 }
 model=old
}
// Render the same sliding garments to other players and to the studio monitors.
function hanging45(a,list){
 model=[a.x,a.y,a.z,a.c,a.s];
 const maxW=a.w*.464;
 for(let i=0;i<3;i++){
  const it=list[i],spot=a.spots22[i],moved=spot!=null;
  const x=moved?(x22(spot)<500?-1:1)*(maxW*(.86-.089*i)):(i-1)*maxW*.58;
  const w=maxW*(moved?.275:.681),z=-.196+.043*i,mat=it.m===2?'alb':it.m===4?'greenChasuble':'redChasuble';
  const p=t=>[x-.021*cos(5.383*t),2.014+.023*sin(5.383*t),z];
  for(let j=0;j<7;j++)rod(p(j/7),p((j+1)/7),.003,.003,'brass',0xd0a76e,.15,4);
  for(const s of [-1,1])rod(p(1),[x+s*w*.452,1.899,z],.011,.011,'wood',0xc59563,.108,5);
  const point=(k,j)=>{
   const u=k/10,v=j/5,t=u*2-1;
   return [x+t*w*.5*(j===0?.369:j===1?.92:1),1.983-.88*v-.02*t*t*(1-v)+v*.025*sin(10*u+i),z+.025+.021*sin(u*PI*8+v+i)+.021*v]
  };
  for(let k=0;k<10;k++)for(let j=0;j<5;j++)
   quad(point(k,j),point(k+1,j),point(k+1,j+1),point(k,j+1),mat,white,.112,(k+1)/10,(j+1)/5,k/10,j/5)
 }
}


async function extension(){
 await progress34(44,'Svetlo a tiene');
 const volume32=visibility37=naveVolume32();volume32.scan();bakeNaveLight();
 // Opaque foreground first to reduce overdraw on the long aisle.
 const navePaving=batch.pavement29;
 delete batch.pavement29;
 batch.pavement29=navePaving;
 project29();staticMesh=flush({},false);
 // Opaque foreground first. Writing nearby depth early hides most of the
 // small triangles in the rows of benches behind the front row.
 const order32 = {wood:1,carvedOak:2,velvet:3,plain:4,serpentine32:5,stone:6,plaster:8};
 staticMesh=Object.fromEntries(Object.entries(staticMesh).sort(([a],[b])=>(order32[a]||12)-(order32[b]||12)));
 await progress34(57,'Kláštor');
 wingMaterials();milkTextures32();cloisterStone44();numberPlates();lensMounts();
 for(let f of [0,1])for(let r of rooms[f])floors(r);
 for(let s of sections){makeSection(s);roomSurface21(s)}
 for(let d of passages)makeFrame(d);
 for(let s of stairs)staircase(s);
 decorate();detailsIV();ceiling21();passageDetails21();buildVolumes22();
 volume32.scan();project29();sharedBuilding=flush({},false);
 await progress34(65,'Sakristia');
 activeFloor=0;grille();sacristies();furnishMonastery();model=null;furnishCapture();
 domestic21(0);preparation45();
 lampAt(-16.24,24.3,0,.7);lampAt(-31.5,23.5,0,.72);furnishHalls45(0);interior37(0);volume32.scan();project29();groundMesh=flush({},false);
 await progress34(72,'Chór a organ');
 activeFloor=1;loft();mountRecorder24();volume32.scan();project29();choirMesh=flush({},false);
 furnishUpper(volume32);interior37(1);model=null;
 volume32.scan();project29();organMesh=flush({},false);activeFloor=0;
 for(let f of [0,1])for(let r of rooms[f])if(r.m!=='park')for(let i=0;i<24;i++){
   let x=mix(r.x0,r.x1,rnd()),z=mix(r.z0,r.z1,rnd());
   dust.push([x,groundAt(x,z,f)+rnd()*3.8,z,rnd()*TAU])
 }
 lightMap();
 await progress34(81,'Zvonica a krypty');
 buildBelfry();
 await progress34(85,'Podzemie');
 buildAttic();buildCrypt();volume32.submit();
 buildKKD46();
 activeFloor=0;model=null;batch={};
 await progress34(89,'Záhrada');
 buildPark23();gardenPosts23();model=null;parkMesh23=flush({},false);parkLight32();belfryFacade24();
}
function lightMap(){
 // Irradiance baked against the actual triangle mesh. Both atlases use map metres.
 lightField29();
 texture('volume',images.volume,false)
}
function drawBuildings(cam,monitor){
 if(drawKKD46(cam))return;
 const {x,z,y}=cam;
 if(y<4.2&&inPark23(x,z)){
   const clip=[xmin,xmax,ymin,ymax,zmin,zmax];
   if(visibleSphere(7,6.36,16.09,1.86)){
      xmin=-7.65;xmax=7.6;zmin=13.95;zmax=19.59;ymin=4.05;ymax=9.35;
      draw(choirMesh);draw(organMesh);
      [xmin,xmax,ymin,ymax,zmin,zmax]=clip
   }
   for(const d of parkDoors23){
     const dist=hypot(d.x-x,d.z-z),nave=d.axis==='z';
     if(dist>1.8&&!visibleSphere(d.x,1.5,d.z,1.83))continue;
     if(nave){
       if(x<6.97||z< -8)continue;
     }else if(z> -23.73||x>4.8)continue;
     const ajar=d.angle>.002||d.open;
     ymin=-.15;ymax=ajar?(nave?16:4.7):3.34;
     xmin=nave?(ajar?-7.63:6.62):-17.36;xmax=nave?7.46:-5.17;
     zmin=nave?(ajar?-24.5:15.15):-24.72;zmax=nave?19.9:(ajar?-6.65:-23.16);
     if(ajar){
       if(nave){draw(staticMesh);draw(choirMesh);draw(organMesh)}
       else draw(groundMesh)
     }
     draw(sharedBuilding);
   }
   [xmin,xmax,ymin,ymax,zmin,zmax]=clip;return
 }
 if(cryptView(cam)){
  // Don't clip the adjacent rooms from oblique views of a junction.
  draw(cryptStairsMesh);draw(cryptPassagesMesh);draw(cryptMesh);
  if(x> -2.54||z<19.39)return;
 }else if(y<4.2&&x> -7.5&&visibleSphere(-4.62,1.22,18.64,2.1)){
   if(cryptState?.open30)draw(cryptStairsMesh);
   drawSeal31()
 }
 const loft=!monitor&&inAttic(x,z,player.floor);
 if(loft||y>4.27&&(x< -35&&z>7.5||x>-8&&z>12&&y<18.7))drawAttic();
 if(loft&&z>16.9){draw(towerMesh);return}
 if(!monitor&&x>-8&&z>12){
   if(y>18.6){drawBelfryTown(cam)}
   draw(towerMesh);
   if(y>13.3&&z>19.4)return
 }
 const church=x>-7.36||z< -8.7&&x>-21.1||z>12&&x>-14.45;
 if(church||monitor&&!cam.wing){draw(staticMesh);draw(choirMesh);draw(organMesh)}
 if(monitor){if(cam.wing){draw(sharedBuilding);draw(groundMesh);if(y>3.78||x< -35.9&&z>=9&&z<=22)draw(upperMesh)}return}
 // In the nave, the only ground floor sight line into the adjacent
 // rooms is the sacristy door. Upstairs there is a window and choir door.
 if(x>=-5.20&&z<19.42&&y<9.5&&!inPark23(x,z)){
  const door=passages.find(d=>d.type==='existing'),gallery=passages.find(d=>d.f===1&&d.x===-7&&d.z===17.1);
  const downstairs=(!door||door.open||door.angle>.0001)&&visibleSphere(-5.24,1.56,-14.92,1.75);
  const upstairs=visibleSphere(-5.24,6.21,-16.37,2.4)||(!gallery||gallery.open||gallery.angle>.0001)&&visibleSphere(-7,5.55,17.1,1.83);
  const before=xmin;
  if(!upstairs&&!downstairs)xmin=-7.55;
  draw(sharedBuilding);xmin=before;
  if(downstairs)draw(groundMesh);
  if(upstairs)draw(upperMesh);
  return
 }
 draw(sharedBuilding);
 const stair=onFlight(x,z,player.floor);
 if(y<4.48||stair||x< -35.9&&z>=9&&z<=22||x< -7&&x> -14&&z>=-8&&z<=8)draw(groundMesh);
 if(y>3.44||stair||x< -35.9&&z>=9&&z<=22||x< -7&&x> -14&&z>=-8&&z<=8||church&&xmax>0)draw(upperMesh)
}


;

'use strict';
// Ground floor furnishings. Each group uses its own centre and faces local +z.
// A piped, gathered pillow resting on the mattress. Loose corners, soft central depression.
function seat29(x,z,height,tint){
 const wood=0xb08a6d,base=height-.094;
 for(let k of [-1,1]){
  for(let j of [-1,1])rod([x+k*.201,.003,z+j*.203],[x+k*.18,base+.008,z+j*.174],.02,.03,'wood',wood,.031,7);
  rod([x+k*.18,base,z+.174],[x+k*.18,base+.526,z+.239],.029,.023,'wood',wood,.039,8);
  rod([x+k*.194,.133,z-.192],[x+k*.194,.133,z+.192],.012,.012,'wood',wood,.023,6)
 }
 edge29(x,base,z,.465,.038,.449,.039,.006,'wood',wood);
 edge29(x,base+.038,z,.447,.056,.431,.057,.024,'friarLinen',tint);
 // The bowed rails follow the lean of the rear stiles.
 for(let [h,H] of [[.286,.059],[.424,.108]]){
  const pt=(i,d,k)=>[x+i*.047,base+h+k+.021*(1-i*i/16),z+.174+(h+k)*.123+.042*(1-i*i/16)+d];
  for(let i=-4;i<4;i++){
   for(let d of [-.013,.013])quad(pt(i,d,H),pt(i+1,d,H),pt(i+1,d,0),pt(i,d,0),'wood',wood,.044,(i+5)/8,H,(i+4)/8,0);
   for(let k of [0,H])quad(pt(i,-.013,k),pt(i+1,-.013,k),pt(i+1,.013,k),pt(i,.013,k),'wood',wood,.044,(i+5)/8,.022,(i+4)/8,0);
  }
 }
}
function bedside29(x,y,z,on){
 const col=0xae8553;
 lathe29(x,y,z,[[0,.112],[.013,.111],[.026,.092],[.034,.058],[.046,.044],[.072,.022],[.208,.015],[.225,.028],[.251,.022],[.299,.016]],'brass',col,.068,16);
 for(let i=0;i<40;i++){
  const p=(i,t)=>[x+(.158-.063*t-.006*(i%2))*cos(i*PI/20),y+.235+.211*t,z+(.158-.063*t-.006*(i%2))*sin(i*PI/20)];
  quad(p(i,1),p(i+1,1),p(i+1,0),p(i,0),'friarLinen',i%2?0xf9dfbb:0xf5c997,on?.378:.084,(i+1)/40,.5,i/40,0)
 }
 cyl(x,y+.231,z,.158,.009,'brass',col,.053,24);
 cyl(x,y+.445,z,.096,.008,'brass',col,.054,20);
 cyl(x,y+.446,z,.096,.001,'plain',0xeed4b0,on?.282:.065,20,.001);
 oval(x,y+.299,z,.041,.057,.041,'plain',0xffe6bd,on?.844:.077,11);
}
function downPillow19(y,z,w,d){
 const us=[-1,-.925,-.8,-.52,-.26,.04,.32,.6,.81,.93,1],vs=[-1,-.83,-.61,-.14,.28,.62,.86,1];
 const point=(u,v)=>{
  let a=abs(u),b=abs(v),roll=sin(z*22),f=(1-u*u)*(1-v*v);
  const fullness=Math.pow(max(0,f),.48);
  const pinch=.014*sin(19*u+2*v)*b*b+.01*sin(13*v+3*u)*a*a;
  const dent=.045*Math.exp(-5*(u+.19*roll)**2-3*(v-.15)**2);
  return [u*w*(1-.042*b*b)+.018*v*roll,
    y+.061+.131*fullness+.024*a*b+pinch-dent,v*d*(1-.047*a*a)+z-.013*u*roll]
 };
 function edge(a,b){
  const fold=(p,v,r)=>[p[0]*r,v,z+(p[2]-z)*r];
  const A=fold(a,a[1]-.005,1.008),B=fold(b,b[1]-.005,1.008);
  quad(a,b,B,A,'friarLinen',0xffefdc,.073,1,.08);
  quad(A,B,fold(b,y-.002,.855),fold(a,y-.002,.855),'friarLinen',0xb7ab9e,.027,1,.15)
 }
 let prev;
 for(let j=0;j<vs.length;j++){
  const t=vs[j],p=us.map(u=>point(u,t)),end=us.length-1;
  for(let i=1;i<=end;i++){
   if(j)quad(prev[i-1],prev[i],p[i],p[i-1],'friarLinen',0xfff9ed,.051,1+us[i],(t+1)*.5,1+us[i-1],(vs[j-1]+1)*.5);
   if(!j||j===vs.length-1)edge(p[i-1],p[i])
  }
  if(j){edge(prev[0],p[0]);edge(prev[end],p[end])}
  prev=p
 }
}
function bedLinen16(w,y,head,tail,cloth){
 // Let the blanket round the mattress, hang low along the rails and gather at the foot.
 const width=w*.5,sign=tail>head?1:-1,phase=(cloth&15)*.71;
 const xs=[-1.11,-1.061,-1.025,-.981,-.879,-.74,-.55,-.29,-.16,.037,.24,.48,.67,.855,.976,1.025,1.061,1.111];
 const rows=[-.026,0,.052,.109,.126,.132,.146,.231,.352,.493,.601,.736,.831,.911,.962,.987,1.016,1.039,1.077];
 let prev;
 for(let j=0;j<rows.length;j++){
  const t=rows[j],lip=clamp(1.25-abs(t-.075)*10),end=clamp((t-.976)*9.4);
  const pts=xs.map(a=>{
   const u=abs(a),fall=clamp((u-.962)*6.67),side=fall*fall;
   const v=max(side,end*end);
   const p=sin(a*14.2+phase+sin(7*t)),q=sin(t*22+phase+a*3);
   const crease=.013*p+.007*cos(a*21-t*9)+.011*q;
   const edge=.013*v*sin(t*35+a*3+phase);
   const fold=.024*lip+(j===4?.016:j===5?-.013:0);
   const tuck=clamp((t-.85)*7)*clamp((u-.78)*5);
   const x=width*a*(1-.5*max(0,u-1.02))+edge+.008*a*tuck+.007*sin(phase+12*t);
   const h=max(y-.24,y+fold+crease*(.44+lip)+.013*sin(9*t+2*a+phase)-.17*v+.026*v*q-.023*u*u-.018*tuck+(j===0?-.048:0));
   const tFold=t>1?1+.03*(1-Math.exp(-40*(t-1))):t;
   const z=head+(tail-head)*tFold+.023*sin(a*5+phase)*(lip+.28)+.011*sign*end*p+sign*.009*tuck;
   return [x,h,z]
  });
  if(j){
   const c=j<5?0xeee4d5:j===5?0xb7a798:cloth;
   const uv=k=>clamp((rows[k]+.026)/1.103,.001,.999);
   for(let i=1;i<xs.length;i++)quad(prev[i-1],prev[i],pts[i],pts[i-1],
     j<=5?'friarLinen':'quilt19',c,.048,(xs[i]+1.12)/2.24,uv(j),(xs[i-1]+1.12)/2.24,uv(j-1))
  }
  prev=pts
 }
}
// Fixed room fittings, laid out clear of the movable props and search points.
// Coordinates on a local wall run left to right with positive depth toward us.
function furnish46(f){
 const saved=model,wood=0xc39a72,ink=0x392c28,bronze=0xd6ac6b,
        cream=0xf5ebd6,blue=0x365568,carmine=0x973b34;
 const set=(x,z,q=0,y=0)=>{model=[x,upperY*f+y,z,Math.round(cos(q*PI/2)),Math.round(sin(q*PI/2))]};
 const oak=(x,y,z,w,h,d,c=wood)=>box(x,y,z,w,h,d,'wood',c,.096);
 const trim=(x,y,z,w,h,d,c=bronze)=>box(x,y,z,w,h,d,'brass',c,.122);
 const rectangle=(x,y,z,w,h)=>[[x-w/2,y+h,z],[x+w/2,y+h,z],[x+w/2,y,z],[x-w/2,y,z]];
 const horizontal=(x,y,z,w,d)=>[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]];
 // The same small print atlas supplies the refectory, laundry and study.
 if(!f)paint('paper46',1024,1024,(c,W,H)=>{
  function text(t,x,y,size,fill='#38291f',font='Georgia'){
   c.fillStyle=fill;c.font=size+'px '+font;c.textAlign='center';c.fillText(t,x,y)
  }
  let seed=903;
  const rand=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296);
  const fill=(x,y,w,h,ink)=>{c.fillStyle=ink;c.fillRect(x,y,w,h)};
  const rim=(x,y,w,h,a,col)=>{c.strokeStyle=col;c.lineWidth=a;c.strokeRect(x,y,w,h)};
  const chalk='#eee7d4';
  fill(0,0,512,512,'#273d37');
  rim(16,16,480,480,2,'#acb5a1');rim(20,20,472,472,.7,'#eee1c8');
  text('Jedálny lístok',256,100,52,chalk,'cursive');
  text('✧     ─────     ✧',256,149,25,'#b59d65');
  for(const [i,t] of ['Šošovicová polievka','Pstruh na masle','Varené zemiaky','Jablková štrúdľa'].entries())
    text(t,256,207+i*52,32,chalk,'cursive');
  text('Dobrú chuť!',256,448,33,'#fbd08d','cursive');
  for(let n=0;n<24000;n++)fill(511*rand(),510*rand(),2,1,rand()<.5?'#ddd1a01a':'#20252131');
  // A set of printed music parts, with staves rather than a playable score.
  for(let i=0;i<2;i++){
   let x=512+256*i;
   fill(x,0,256,512,i?'#e7d8b8':'#f0e4ca');
   rim(x+9,10,238,490,1.3,'#81634e');
   text(i?'Liturgia hodín':'Spevácky zbor',x+128,53,26,'#842516');
   text(i?'V E Š P E R Y':'B A Z I L I K A',x+128,82,12);
   for(let j=0;j<7;j++){
    const y=114+j*53;
    if(!i)for(let k=0;k<5;k++)fill(x+21,y+6*k,213,1.5,'#433022');
    else for(let k=0;k<4;k++)fill(x+22,y+9*k,158+rand()*53,3.8,k===0?'#ab5839':'#553522');
    if(!i)for(let k=0;k<5;k++)fill(x+21+k*53,y,1,25,'#654437')
   }
  }
  fill(0,512,512,512,'#ebe2cc');
  for(let i=0;i<512;i+=32){
   fill(i,512,16,512,'#921e255e');fill(0,i+512,512,16,'#921e255e');
   fill(i+22,512,2,512,'#a22f2cb1');fill(0,i+534,512,2,'#a22f2cb1')
  }
  // Old astronomical print, nested circles, zodiac divisions, star groups.
  fill(512,512,512,512,'#243342');rim(527,527,482,482,2,'#ae894a');
  text('COELUM  BOREALE',768,584,28,'#edd19e');
  text('V R A N O V     •     N A D     T O P Ľ O U',768,975,12,'#edd19e');
  c.save();c.translate(768,773);c.strokeStyle='#c39860';
  for(let r of [45,90,135,172,184]){
   c.lineWidth=r>150?2:1;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()
  }
  for(let i=0;i<120;i++){
   c.rotate(Math.PI/60);fill(-.8,173,1.6,i%5?5:12,'#ceae78');
   if(!(i%10))fill(-.6,0,1.2,172,'#ae96688a');
   for(let j=0;j<4;j++){
    const s=1+rand()*2.5;
    fill(-s/2,170*Math.sqrt(rand()),s,s,chalk)
   }
  }
  c.restore()
 },false);
 const patch=(pts,id,col=white,e=.14)=>{
  const [x,y,w,h]=[[0,0,512,512],[512,0,256,512],[768,0,256,512],[0,512,512,512],[512,512,512,512]][id];
  quad(...pts,'paper46',col,e,(x+w-3)/1024,(y+h-3)/1024,(x+3)/1024,(y+3)/1024)
 };
 const frame=(x,y,z,w,h,mat,style=0)=>{
  oak(x,y,z-.017,w,h,.064,style?0x56372b:wood);
  mitre19(x,y,z+.016,w,h,1,[[0,0],[.016,.031,0xcdb27c],[.032,.021,0x714832],[.057,.012,0x4b3224],[.067,.023,0xd7b375],[.071,.009,0x6f5537]],'wood',.136);
  const p=rectangle(x,y+.068,z+.025,w-.136,h-.136);
  if(typeof mat==='number')patch(p,mat);else quad(...p,mat,white,.146)
 };
 const rug=(x,z,w,d,tint=white,y=.014,reps=1)=>{
  quad(...horizontal(x,y-.002,z,w+.023,d+.022),'friarLinen',0x2d1f1b,.036);
  quad(...horizontal(x,y,z,w,d),'weave21',tint,.105,1,reps)
 };
 const shelf=(x,y,z,w,d)=>{
  oak(x,y,z+d*.5,w,.045,d);trim(x,y+.008,z+d,w,.006,.007);
  for(let i of [-1,1]){
   const u=x+i*(w*.5-.122);
   oak(u,y-.19,z+.034,.05,.19,.068,0x895e42);
   rod([u,y-.16,z+.044],[u,y-.024,z+d*.86],.026,.03,'wood',wood,.091,6)
  }
 };
 // Soft fabric hanging by the upper seam. The pinched shoulders, winding
 // pleats and varying hem give a little thickness even from the side.
 function linen(x,y,z,w,h,col,kind=0){
  const n=kind?20:12;
  const p=(j,k)=>{
   const u=j/n-.5,v=[0,.087,.34,.91,.934,1][k],a=2*PI*u;
   const wave=sin(a*4+v*.63)*.078+sin(a*6.37-.2+v)*.019;
   return [x+w*(u*([.11,.94,1,.92,.92,.91][k])+sin(4*v)*u*.046),
    y-h*v-(k===1?.137*abs(u):0)+(k>1?.016*sin(14*u+v):0),
    z+.034+wave*w*Math.sqrt(v)+.051*v+.012*sin(4*v)]
  };
  for(let j=0;j<n;j++)for(let k=0;k<5;k++){
   const band=k===3||kind===1&&(j===9||j===10);
   quad(p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1),band?'brass':kind?'brocade21':'friarLinen',band?bronze:col,.105,(j+1)/n,(k+1)/5,j/n,k/5)
  }
  if(kind===1){
   trim(x,y-h*.336,z+.113,.172,.028,.018);
   trim(x,y-h*.336-.121,z+.116,.033,.212,.021)
  }
 }
 function rack(x,z,w,tone,vest=false){
  oak(x,2.026,z,w,.151,.078,0x86583f);
  trim(x,2.157,z+.043,w,.006,.007);
  for(let i of [-1,0,1]){
   const u=x+i*w*.38;
   rod([u,2.09,z],[u,2.113,z+.117],.022,.015,'brass',bronze,.14,8);
   oval(u,2.114,z+.121,.028,.028,.026,'brass',bronze,.15,6)
  }
  linen(x,2.11,z+.054,vest?.77:.574,vest?1.49:1.04,tone,vest?1:0);
  if(!vest)linen(x+w*.38,2.112,z+.064,.285,.799,cream)
 }
 function stack(x,y,z,col,n=3){
  for(let j=0;j<n;j++){
   let dx=x+.018*sin(j*13.9);
   edge29(dx,y+j*.082,z,.472,.082,.364,.033,.021,'friarLinen',j%3?cream:col,0,.127);
   for(let i of [-1,1])wall(dx+i*.143,y+.012+j*.082,z+.183,.013,.058,'brocade21',j%3?col:bronze,.15)
  }
 }
 function lamp(x,y,z,c){
  lathe29(x,y,z,[[0,.106],[.013,.11],[.026,.089],[.034,.03],[.071,.025],[.078,.014],[.31,.014]],'brass',bronze,.118,12);
  for(let i of [-1,1]){
   rod([x,y+.272,z+i*.008],[x+.169,y+.36,z+i*.037],.006,.006,'brass',bronze,.154,6)
  }
  const C=x+.177;
  lathe29(C,y,z,[[.237,.121],[.25,.126],[.345,.068],[.36,.039],[.373,.028],[.373,0]],'plain',c,.18,16);
  cyl(C,y+.234,z,.119,.012,'brass',bronze,.26,16);
  oval(C,y+.235,z,.056,.031,.056,'plain',0xffdfa4,.926,8);
  glints.push([...xf([C,y+.216,z]),.506,0xfeba82,.21])
 }
 function cup(x,y,z,col){
  if(col===0x334537||col===blue)warmMugs45.push(xf([x,y+.102,z]));
  lathe29(x,y,z,[[0,.034],[.008,.038],[.097,.0475],[.103,.046,cream],[.101,.042],[.083,.04,ink],[.083,0,0x472e22]],'plain',col,.157,12);
  const p=i=>[x-.038-.038*sin(i*PI/6),y+.052+.031*cos(i*PI/6),z];
  for(let i=0;i<6;i++)rod(p(i),p(i+1),.006,.006,'plain',col,.12,5)
 }
 if(!f){
  // Guest rooms. Pressed travel linen, coat pegs, writing sets, framed prints.
  for(let [x,s,col] of [[-47.6,-1,0x904339],[-40.5,1,0x48677f]]){
   set(s<0?-51:-37,25.79,s);
   frame(0,1.367,.178,1.816,1.174,s<0?'landscape':4);
   set(s<0?-51:-37,23.137,s);rack(0,.201,1.21,col);
   set(x,27.08,2);
   cup(.486,.804,.17,cream);
   set(s<0?-44.84:-43.16,24.14,-s);stack(0,2.234,0,col,2);
   set(x-s*2.03,22);frame(0,1.36,.174,.655,.86,s>0?'paul17':'saint');
  }
  // Old sacristy. Archival prints, wall-mounted processional crosses, storage.
  set(-11.36,-15.878,0,.333);
  rug(0,0,1.814,8.591,0xe6b69b,.017,3);
  set(-15.101,-7,2,.333);
  frame(0,1.281,.185,1.096,1.412,'joseph17',1);
  for(let i of [-1,1]){
   const x=i*.924;
   oak(x,.62,.298,.055,2.127,.059,0xb08a6b);
   oak(x,2.405,.295,.578,.055,.062,0xb08a6b);
   trim(x,1.938,.337,.019,.78,.024);trim(x,2.421,.337,.535,.019,.024);
   for(let h of [.73,1.73]){
    oak(x,h,.215,.146,.069,.168);trim(x,h,.324,.082,.069,.047)
   }
   for(let h of [.63,1.81,1.921,2.697])cyl(x,h,.297,.049,.051,'brass',bronze,.167,9)
  }
  set(-16.374,-18.755,-1,.333);
  stack(.32,2.351,.026,0x495c58);stack(-.223,2.351,.046,carmine,2);
  set(-7,-8.529,1,.333);rack(0,.2,1.54,0x385b43,true);
  // Binders on the old presses.
  set(-16.38,-16.77,-1,.333);
  for(let k=0;k<8;k++){
   let x=k*.106;
   box(x,2.351,0,.098,.353,.296,'friarLinen',k%3?0x506365:0x804d3d,.094);
   wall(x,2.491,.149,.071,.165,'plain',cream,.139);
   wall(x,2.616,.15,.051,.011,'plain',ink,.072);
   wall(x,2.601,.15,.051,.004,'plain',ink,.072);
   oval(x,2.418,.149,.016,.016,.005,'plain',ink,.077,6)
  }
  // Dressing room and desk in the anteroom.
  set(-21.819,24.777);
  rug(0,0,1.472,2.932,0xbfd2d7,.018);
  set(-24.377,24.656,-1);
  stack(-.567,2.28,0,carmine,2);stack(.074,2.28,0,blue);
  set(-16.25,27.18,2);
  lamp(-.995,.852,-.102,0x8e5732);cup(.075,.852,-.164,blue);
  set(-17.935,25.47,-1);stack(0,2.28,0,blue,3);
  // Breakfast. Copper-lit blue and white porcelain and checked linen.
  set(-44,3.951,1);shelf(0,1.612,.158,1.56,.198);
  shelf(0,2.047,.158,1.56,.198);
  for(let k=0;k<2;k++)for(let j=-1;j<2;j++){
   const x=j*.464,y=1.838+k*.435;
   const at=a=>[x,y,.216+a];
   let t=0,r=.005;
   for(let [a,n,col] of [[.002,.173,cream],[.021,.18,blue],[.025,.16,cream],[.023,.154,blue],[.004,.121,cream],[.004,.101,blue],[.004,0,cream]]){
    rod(at(t),at(a),r,n,'plain',col,.178,16);r=n;t=a
   }
   for(let i=0;i<8;i++){
    const a=PI*i/4;
    rod([x,y,.223],[x+.073*cos(a),y+.073*sin(a),.223],.015,.004,'plain',blue,.182,5)
   }
  }
  set(-47.6,4);
  for(let z of [-1.875,-.625,.625,1.875])for(let s of [-1,1]){
   let x=.496*s;
   box(x,.812,z,.112,.012,.154,'friarLinen',cream,.113);
   patch(horizontal(x,.825,z,.112,.154),3)
  }
  lathe29(0,.798,.818,[[0,.121],[.091,.179],[.105,.18],[.106,.167],[.027,.107]],'wood',wood,.127,16);
  for(let j=0;j<4;j++)oval(.094*cos(j*2.4),.894+.015*j,.818+.064*sin(j*2.4),.086,.059,.071,'friarLinen',j%2?0xcf8e50:0xe9b572,.133,8);
  // Kitchen wall. Chalk board and patterned cloth, pantry shelf.
  set(-44,-8.06,1);
  frame(0,1.29,.17,1.497,1.41,0,1);
  shelf(0,1.214,.159,1.554,.144);
  for(let j=0;j<3;j++)box(.302+j*.103,1.259,.25,.07,.012,.014,'plain',cream,.195);
  set(-45.554,-1,2);
  shelf(0,1.538,.154,1.669,.241);
  for(let j=-2;j<=2;j++){
   let x=j*.29;
   lathe29(x,1.583,.28,[[0,.073],[.216,.083],[.224,.1,blue],[.257,.093],[.268,.021],[.277,.026,blue],[.283,.021],[.283,0]],'plain',cream,.15,12);
   wall(x,1.645,.365,.071,.094,'plain',j%2?blue:carmine,.163)
  }
  set(-47.39,-10);
  patch(rectangle(.675,1.667,.342,.308,.762),3);
  for(let i=0;i<3;i++){
   let x=.551+i*.12;
   rod([x,2.43,.322],[x,2.43,.356],.021,.021,'brass',bronze,.183,6)
  }
  // Study. Astronomical print, programme and a coffee cup.
  set(-36,6.432,1);
  frame(0,1.31,.172,1.308,1.375,4,1);
  for(let s of [-1,1])frame(1.095*s,1.53,.168,.564,.87,s<0?1:2,1);
  set(-37.92,1.646,1);
  rug(0,0,3.477,2.742,0x96b4ba,.015);
  set(-39.716,-5.374);
  cup(1.108,.83,.297,0x334537);
 }else{
  // Private rooms. Distinguish the musician, preacher, stargazer and reader.
  for(let j=0;j<4;j++){
   let m=-33.25+j*5.5,s=j%2?-1:1;
   set(m+s*1.873,26.5,2);
   if(j===0||j===3){
    frame(0,1.262,.172,.84,1.258,j===0?1:2,1);
    shelf(0,1.149,.159,1.173,.206);
    box(.273,1.194,.259,.318,.074,.164,'friarLinen',0xe8c698,.13);
    trim(.273,1.267,.259,.33,.014,.172,0x72443b)
   }else if(j===1)rack(0,.19,1.094,0x6a2840,true);
   else frame(0,1.426,.174,1.152,1.176,4,1);
   set(m-s*.56,25.785,2);
   lamp(-.719,.83,-.21,[0x516353,0x863e30,0x35526b,0x86653b][j]);
   cup(.641,.831,.16,j%2?cream:blue);
   set(m-s*1.815,20);
   if(j!==1)rack(0,.189,1.215,[0x424548,cream,0x37534d,0x453544][j]);
   else frame(0,1.321,.187,.846,1.112,'paul17');
  }
 }
 model=saved
}
function domestic21(f){
 furnish46(f);
 const old=model,br=0xf2c57d,ink=0x382e2a,red=0xa4493f,oak=0xc48e66;
 const set=(x,z,q=0,y=0)=>{model=[x,upperY*f+y,z,Math.round(cos(q*PI/2)),Math.round(sin(q*PI/2))]};
 const timber=(x,y,z,w,h,d,c=oak)=>box(x,y,z,w,h,d,'wood',c,.072);
 const strip=(x,y,z,w,h,d,color=br)=>box(x,y,z,w,h,d,'brass',color,.116);
 const lev=(x,y,z,w,d,m,col=white,e=.085)=>quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],m,col,e);
 // The pinned notices, parish diary and clock share one little texture.
 if(!f)paint('parish21',768,512,c=>{
  c.fillStyle='#efe1c4';c.fillRect(0,0,768,512);
  for(let j=0;j<3;j++){
   c.save();c.translate(j*256,0);
   c.fillStyle=['#f1e8d4','#f3e7d2','#e1e4dc'][j];c.fillRect(0,0,256,316);
   c.strokeStyle='#bd9a74';c.lineWidth=1.5;c.strokeRect(9,8,238,298);
   c.fillStyle='#904031';c.textAlign='center';c.font='bold 20px Georgia';
   c.fillText(['Farské oznamy','Sväté omše','Rozpis služieb'][j],128,47);
   c.fillRect(124,56,4,19);c.fillRect(119,61,14,4);
   c.fillStyle='#503e34';c.textAlign='left';c.font='bold 13px Georgia';
   if(j===1){
    for(let i=0;i<7;i++){
     c.fillStyle=i===6?'#8f3629':'#543d33';
     c.fillText(['Pondelok','Utorok','Streda','Štvrtok','Piatok','Sobota','Nedeľa'][i],24,106+i*28);
     c.fillRect(115,103+i*28,109,1.3);c.fillRect(115,107+i*28,86,1.3)
    }
   }else{
    for(let i=0;i<(j?13:23);i++){
     const y=90+i*(j?16:9);
     if(j){c.strokeStyle='#918166';c.strokeRect(22,y,210,16);c.fillRect(92,y,1,16);c.fillRect(160,y,1,16)}
     else if(i%8===7)continue;
     c.fillStyle=i%8||j?'#655248':'#8d3122';
     for(let k=0;k<8;k++)c.fillRect(25+26*k,y+(j?7:0),10+(k*13+i*11)%14,j?1.8:2)
    }
   }
   c.restore()
  }
  c.save();c.translate(103,413);c.fillStyle='#efe8d0';c.fillRect(-103,-98,210,200);
  c.fillStyle='#43342c';c.font='bold 19px Georgia';c.textAlign='center';
  for(let i=1;i<=60;i++){
   c.rotate(PI/30);c.fillRect(-1,-93,2,i%5?4:9);
   if(i%5===0){c.save();c.translate(0,-71);c.rotate(-i*PI/30);c.fillText(String(i/5),0,6);c.restore()}
  }
  c.rotate(-.97);c.fillRect(-3,-54,6,69);c.rotate(3.35);c.fillRect(-2,-82,4,101);
  c.beginPath();c.arc(0,0,6,0,TAU);c.fill();c.restore();
  // Blue and ivory glazed tiles, little flower motifs in the border.
  for(let i=0;i<8;i++)for(let j=0;j<3;j++){
   c.save();c.translate(225+i*66,316+j*65);
   c.fillStyle='#8c8a83';c.fillRect(0,0,66,65);
   c.fillStyle='#f8eed5';c.fillRect(1,1,65,64);
   c.fillStyle=j===1?'#41697a':['#dfd5c6','#eedfcb','#e3ded3'][(j+i*5)%3];c.fillRect(3,3,61,60);
   c.translate(33,33);c.rotate(PI/4);
   if(j===1)for(let k=0;k<4;k++){
    c.rotate(PI/2);c.fillStyle='#e7d8b8';c.beginPath();c.ellipse(0,14,5,11,0,0,TAU);c.fill();
    c.fillStyle='#bd8959';c.fillRect(19,19,6,6)
   }
   c.restore()
  }
 },false);
 function paper(x,y,z,w,h,j,flat=false){
  const u=(j*256+3)/768,v=(j*256+253)/768;
  const b=flat?y:y+h,c=flat?z-h/2:z,d=flat?z+h/2:z;
  quad([x-w/2,b,c],[x+w/2,b,c],[x+w/2,y,d],[x-w/2,y,d],'parish21',white,.112,v,312/512,u,3/512)
 }
 function clock(x,y,z,r){
  const p=(j,d,t)=>[x+d*r*cos(j*TAU/24),y+d*r*sin(j*TAU/24),z+t*r];
  for(let j=0;j<24;j++){
   quad(p(j,1.05,0),p(j+1,1.05,0),p(j+1,1,.26),p(j,1,.26),'wood',0x83573c,.06);
   quad(p(j,1,.26),p(j+1,1,.26),p(j+1,.877,.23),p(j,.877,.23),'brass',br,.161)
  }
  // Circular dial sectors read directly from the shared stationery sheet.
  for(let j=0;j<24;j++){
   const pt=i=>p(i,.877,.23);
   const v=batch.parish21?.length||0;
   quad(pt(j),pt(j+1),p(0,0,.23),p(0,0,.23),'parish21',white,.137);
   // Deliberately target only this static material, after model transform.
   const a=batch.parish21;
   for(let k=0;k<6;k++){
    const i=[j,j+1,-1,j,-1,-1][k],angle=i*PI/12;
    a[v+12*k+6]=(103+(i<0?0:96*cos(angle)))/768;
    a[v+12*k+7]=(413-(i<0?0:96*sin(angle)))/512
   }
  }
 }
 function framed(x,y,z,w,h,id){
  timber(x,y,z,w,h,.064,0x854d38);
  mitre19(x,y,z+.032,w,h,1,[[0,0],[.018,.032,0xf5c681],[.032,.023,0x724636],[.052,.016,0xf9d694]],'brass',.127);
  wall(x,y+.051,z+.038,w-.1,h-.102,id,white,.119)
 }
 function board(w){
  timber(0,1.264,.152,w,1.054,.1,0x654028);
  mitre19(0,1.264,.202,w,1.054,1,[[0,0],[.037,.03,oak],[.054,.012,ink]],'wood');
  wall(0,1.319,.206,w-.109,.944,'friarLinen',0x896852,.057);
  for(let j=0;j<3;j++){
   const x=(j-1)*w*.29,y=1.48+.071*(j%2);
   paper(x,y,.214,w*.243,.568,j);
   strip(x,y+.533,.221,.029,.031,.013,j===1?red:br)
  }
  timber(0,1.254,.223,w+.039,.042,.163)
 }
 function drapes(x,z,tone){
  set(x,z,2);
  rod([-1.482,3.586,.397],[1.482,3.586,.397],.023,.023,'brass',br,.12,8);
  for(let s of [-1,1]){
   rod([s*1.35,3.586,.097],[s*1.35,3.586,.397],.017,.017,'brass',br,.111,5);
   rod([s*1.442,3.586,.397],[s*1.524,3.586,.397],.043,.014,'brass',br,.123,7);
   // A narrow knot gathers both the warp and the folds, then the hem flares.
   const rows=[[3.63,.65,.414],[3.525,.683,.424],[3.144,.66,.432],[2.43,.489,.445],[1.725,.217,.437],[1.666,.217,.437],[1.426,.368,.437],[1.16,.469,.443],[1.123,.463,.449]];
   const point=(k,i)=>{
    const [y,w,d]=rows[k],t=i/28,a=TAU*(3.74*t+.027*k+.073*s)+.17*sin(15*t+.7*k);
    return [s*(1.312-w*(1-t)),y+sin(PI*t)*(k===0?0:k<5?-.058:.033)+.012*cos(a),d+.055*sin(a)*w/.65]
   };
   for(let k=1;k<rows.length;k++)for(let i=1;i<=28;i++){
    const band=k===5||k===8;
    quad(point(k-1,i-1),point(k-1,i),point(k,i),point(k,i-1),band?'brass':'brocade21',band?br:tone,band?.106:.047,(i/28)*.78,(3.63-rows[k][0])*.65,((i-1)/28)*.78,(3.63-rows[k-1][0])*.65)
   }
   const u=1.211*s;
   rod([u,1.708,.459],[u-.04*s,1.49,.517],.01,.01,'brass',br,.126,5);
   cyl(u-.04*s,1.356,.517,.038,.139,'brass',br,.12,7,.009)
  }
 }
 function ledge(y,w,n,id){
  timber(0,y,.251,w,.052,.281);strip(0,y+.016,.394,w,.011,.007);
  for(let s of [-1,1])rod([s*(w*.5-.129),y-.164,.081],[s*(w*.5-.129),y,.338],.021,.027,'wood',oak,.064,5);
  for(let i=0;i<n;i++){
   const u=-w*.5+.139+.071*i,h=.247+.023*((i+id)%5),b=y+.052,d=.311+.009*cos(i*2);
   const col=[0x8a4439,0x475465,0x855840,0x9a8057,0x38494d,0x71303a][(3*i+id+i%5)%6];
   box(u,b,d-.087,.069,h,.174,'plain',col,.072);
   wall(u,b+.044,d+.001,.05,.009,'plain',br,.113);
   wall(u,b+h-.061,d+.001,.05,.027,'plain',br,.113)
  }
  if(w>1.17)framed(w*.5-.281,y+.052,.225,.338,.41,['gabriel17','michael17','paul17','joseph17'][id%4])
 }
 function glasses(x,y,z){
  const pt=(i,t)=>[x+.033*i+.029*cos(t),y+.005+.004*cos(t),z+.025*sin(t)];
  for(let i of [-1,1]){
   for(let j=0;j<10;j++)rod(pt(i,j*PI/5),pt(i,(j+1)*PI/5),.002,.002,'brass',br,.131,3);
   rod([x+.061*i,y+.006,z],[x+.038*i,y+.004,z-.121],.0025,.0025,'plain',ink,.065,4)
  }
  strip(x,y+.006,z,.013,.004,.004)
 }
 function pitcher(x,y,z,blue=false){
  const m=blue?0x5e919c:0xf7e4c4;
  lathe29(x,y,z,[[0,.079],[.012,.084],[.026,.092],[.076,.12],[.119,.127],[.158,.124],[.21,.107],[.248,.079],[.279,.061],[.318,.062],[.35,.067],[.362,.075,br],[.37,.071],[.368,.062],[.32,.052,0xb6a586],[.318,.001,ink]],'plain',m,.084,19);
  const p=t=>[x+.05+.132*sin(t),y+.219+.104*cos(t),z];
  for(let j=0;j<11;j++)rod(p(j*PI/11),p((j+1)*PI/11),.012,.012,'plain',m,.074,7)
 }
 function bouquet(x,y,z){
  const jade=0x5c8482;
  lathe29(x,y,z,[[0,.08],[.012,.093,br],[.027,.091],[.084,.124],[.131,.134],[.171,.131],[.216,.107],[.252,.071],[.276,.065],[.296,.078,br],[.305,.074],[.3055,.001,ink]],'plain',jade,.068,17);
  bouquet39(x,y,z,221+731*x)
 }
 if(!f){
  // Guest rooms, set back from the sill and its searchable writing table.
  for(let [x,s,col] of [[-47.6,-1,0xf1ba8c],[-40.5,1,0xaccce3]]){
   drapes(x-.05*(s<0),28,col);
   set(x+s*2.146,28,2);
   framed(0,1.43,.134,1.07,1.278,s<0?'joseph17':'michael17');
   set(x-s*2.071,28,2);ledge(1.47,1.263,s<0?5:3,s<0?0:3);
   set(x+s*2.073,25.718,2);
   for(let i of [-1,1]){
    timber(.594*i,.748,-1.099,.089,.42,.125,0x855437);
    strip(.594*i,1.148,-1.099,.113,.034,.141);
    cyl(.594*i,1.182,-1.099,.044,.094,'wood',oak,.098,7,.012)
   }
   timber(0,1.06,-1.103,1.362,.058,.158);
   mitre19(0,.692,-1.002,1.084,.321,1,[[0,0],[.016,.016,oak],[.034,.003,0xecc88a]],'wood');
   set(x,27.08,2);paper(.055,.807,-.19,.224,.28,s<0?0:1,true)
  }
  // Old sacristy, programme and clock above the audio desk. The computer,
  // pledge desk, monitors and every door keep their original interaction area.
  set(-5.369,-20.765,1,.844);board(1.92);
  set(-5.354,-19.23,1,.333);clock(0,2.214,.121,.317);
  set(-9.57,-7,2,.333);framed(0,1.377,.146,1.383,1.029,'landscape');
  set(-16.25,27.18,2);paper(-.249,.879,.04,.239,.333,0,true);glasses(-.277,.885,.113);
  set(-21.853,20);clock(2.648,1.937,.128,.215);
  // Labelled linen chests on the beech presses, visible from the dressing room.
  for(let [x,z,q,count,b] of [[-22.66,20.623,0,2,2.28],[-14.574,24.982,1,1,2.284],[-16.38,-13.761,-1,3,2.684]]){
   set(x,z,q);
   for(let i=0;i<count;i++){
    const u=(i-(count-1)*.5)*.618;
    const c=[0xb99469,0xb4a082,0x966f4b][i];
    box(u,b,.02,.56,.241,.455,'friarLinen',c,.076);
    box(u,b+.236,.02,.576,.052,.471,'friarLinen',0xe8c599,.078);
    strip(u,b+.088,.255,.172,.074,.012,0x785637);
    wall(u,b+.099,.263,.136,.051,'plain',0xf3dec9,.126);
    wall(u,b+.122,.265,.093,.008,'plain',ink,.057)
   }
  }
  // Kitchen glazed backsplash, copper vessels on hooks and china on the drainer.
  set(-47.39,-10);
  for(let i of [-1,0,1]){
   const x=i*1.436;
   quad([x-.718,1.516,.185],[x+.718,1.516,.185],[x+.718,.937,.185],[x-.718,.937,.185],'parish21',white,.094,753/768,510/512,226/768,317/512)
  }
  strip(0,1.513,.189,4.379,.039,.061,0x886141);
  timber(0,2.395,.2,4.327,.13,.166);
  for(let i of [-1,1])strip(i*2.04,2.385,.284,.045,.147,.038);
  rod([-2.131,2.426,.334],[2.131,2.426,.334],.022,.022,'brass',br,.12,8);
  for(let [x,r,h] of [[-1.602,.143,1.986],[-1.126,.21,1.842],[-.591,.176,1.944],[1.545,.146,1.918]]){
   const at=a=>[x,h,.272+a];
   rod([x,2.414,.335],[x,h+.064,.307],.027,.049,'wood',0xa8593b,.093,7);
   strip(x,2.356,.339,.058,.097,.057,0xc3894c);
   rod(at(-.013),at(.061),r*.836,r,'brass',0xcd895c,.147,24);
   rod(at(.061),at(.072),r,r,'brass',0xffce81,.204,24);
   rod(at(.072),at(.022),r*.984,r*.794,'brass',0x71442d,.109,24);
   rod(at(.028),at(.022),0,r*.807,'brass',0xd6ac8a,.134,24)
  }
  set(-47.39,-9.373);pitcher(-1.345,.94,0,true);
  for(let s of [-1,1])rod([1.066,.965,.011+s*.087],[1.582,.965,.011+s*.087],.009,.009,'plain',0x989d99,.044,6);
  for(let j=0;j<=5;j++){
   const u=1.093+.087*j;
   for(let s of [-1,1])rod([u,.952,.011+s*.087],[u,1.074,.011+s*.087],.005,.005,'plain',0x777e81,.05,5);
   if(j===5)continue;
   const x=u+.045,p=t=>[x+t,1.084,.011],hue=0xe6e1d1;
   rod(p(-.015),p(.009),.104,.126,'plain',hue,.068,20);
   rod(p(-.015),p(-.016),.104,.001,'plain',hue,.044,20);
   rod(p(.009),p(.014),.126,.123,'plain',0xeae3d8,.098,20);
   rod(p(.014),p(.012),.123,.111,'plain',0x5b7d85,.063,20);
   rod(p(.012),p(-.006),.111,.087,'plain',0xcecabf,.054,20);
   rod(p(-.006),p(-.007),.087,.001,'plain',hue,.084,20)
  }
  set(-47.6,4);bouquet(0,.798,.119);pitcher(-.036,.798,-.758);
  set(-47.68,9,2);for(let i of [-1,1])framed(1.22*i,1.491,.146,.891,1.131,i>0?'paul17':'joseph17');
  set(-45.488,-1);clock(0,2.19,.121,.359);
  set(-49.649,-1);framed(0,1.207,.13,1.375,1.744,'gabriel17');
  // Reading desk, letter tray, back wall devotional and new volumes projecting
  // from the heavier shelf texture.
  set(-39.716,-5.374);
  lev(0,.889,.091,.596,.399,'choirBook');
  glasses(.167,.894,.192);
  set(-44,-7.873,-1);board(1.727);

  set(-42.12,-10);framed(0,1.497,.151,1.524,1.122,'landscape');
  set(-37.45,-10);clock(0,2.178,.128,.355);
  set(-42.641,9,2);framed(0,1.507,.134,1.309,1.29,'michael17');
  set(-43.975,11.467);paper(-.506,1.078,-.044,.24,.31,2,true);
 }else{
  for(let j=0;j<4;j++){
   const m=-33.25+j*5.5,s=j%2?-1:1;
   drapes(m,26.5,[0xd2dccc,0xffd0b1,0xe2c699,0xbed0f9][j]);
   set(m+s*2.75,22.487,s);ledge(1.474,1.488,6+j,j);
   // Reading card and split nib on the desk, leaving space for the key.
   set(m-s*.56,25.785,2);paper(-.182,.852,.005,.213,.282,j%3,true);
   rod([-.038,.839,.113],[.051,.839,-.078],.009,.008,'plain',ink,.083,6);
   strip(.057,.834,-.091,.011,.01,.032);
   if(j===0||j===3)glasses(-.201,.858,.021);
   set(m-s*2.75,24.49,-s);
   framed(0,1.186,.143,.504,.656,j%2?'saint':'saint2');
   set(m-s*1.926,22.871,2);
   timber(0,.9,-1.042,1.195,.078,.117);
   strip(0,.951,-.98,1.176,.011,.01)
  }
  // Chapel. A textile frontal and open missal, paired flower vases, carved
  // crosses at the ends of the benches, and a quiet devotional triptych.
  set(-7.652,-18.50,1);
  lev(0,1.084,1.938,.56,.38,'choirBook');
  for(let i of [-1,1]){
   bouquet(i*.611,1.081,1.69);
  }
  set(-21,-18.5,-1);
  framed(0,1.397,.151,1.402,1.728,'joseph17');
  for(let i of [-1,1])framed(i*1.312,1.371,.144,.826,1.19,i<0?'gabriel17':'michael17');
  set(-15.114,-23);framed(0,1.427,.126,1.376,1.677,'paul17');
  set(-16.741,-14,2);framed(0,1.437,.151,2.639,1.473,'landscape')
 }
 model=old
}


// Acanthus and raised fillets. A local wall always looks towards +Z.
function flower37(x,y,z,r,stone=false,stretch=1){
 const M=stone?'plaster':'brass',pale=stone?0xffead1:0xeacd91,ochre=stone?0xb28765:0x9a6b3b;
 const P=(a,b,h)=>[x+r*b*cos(a),y+stretch*r*b*sin(a),z+r*h];
 for(let i=0;i<8;i++){
  const a=i*PI/4,p=P(a,.29,.12),q=P(a,1,.021),u=P(a,.71,.22);
  for(let k of [-1,1])quad(p,P(a+k*.342,.62,.053),q,u,M,k===1?pale:ochre,.064,.21,.23)
 }
 rod([x,y,z],[x,y,z+r*.39],r*.36,r*.12,M,pale,.067,8)
}

function impost37(w){
 // Small paired leaf brackets and an alternating bead centred on each keystone.
 for(const side of [-1,1]){
  for(const s of [-1,1]){
   const x=(w/2-.078)*s;
   const p=(u,v,t)=>[x+u*s,2.38+v,side*t];
   sweep35(1,[[0,.163],[.051,.174,0xbc926a],[.077,.203,0xe7bd85],[.122,.205,0xffdbac],[.151,.18,0xb49675]],
    (u,v,t)=>p((u-.5)*.136,v,t),'stone',.052,.114);
   for(let a of [-.04,0,.04])quad(p(a-.02,.088,.192),p(a,.188,.225),p(a+.02,.088,.192),p(a,.038,.181),'brass',a===0?0xd4ae71:0x967047,.07)
  }
  const z=side*.25;
  for(let u of [-1,1]){
   const q=(t,r,v)=>[(w*.5-.062+r)*cos(PI*(.497+u*.36*t)),2.72+(1.116+r)*sin(PI*(.497+u*.36*t)),side*v];
   sweep35(14,[[.036,.176],[.047,.186,0x956e4b],[.062,.187,0xd4af76],[.071,.175,0xa77b50]],q,'brass',.061,.12)
  }
  // Both faces stand proud of the keystone, entirely above the clear arch.
  const old=model,[x,y,Z]=xf([0,0,z]);model=[x,y,Z,old[3]*side,old[4]*side];
  flower37(0,3.892,0,.079,true,1.23);model=old
 }
}

function vestryDado37(w,d){
 // Restrained lime plaster and limestone panelling, flush with the room-side
 // wall face. Nothing spans the openings or projects past the window liners.
 const H=[[1.103,.011],[1.121,.032,0x8e8477],[1.133,.033,0xdfc79e],[1.156,.027,0xe9d5b9],[1.164,.051,0x957653],[1.18,.055,0xe8cda3],[1.201,.055,0xffe6c3],[1.212,.013,0xffecd4]];
 sweep35(1,H,(u,y,v)=>[(u-.5)*w,y,d+v],'stone',.037,w*.62);
 if(w<.7)return;
 let count=Math.max(1,Math.round(w/1.26)),step=(w-.096)/count;
 for(let i=0;i<count;i++){
  const x=(i+.5-count/2)*step;
  mitre19(x,.214,d+.012,step-.12,.821,1,[[0,0],[.012,.01,0xb69b77],[.034,.01,0xead8b8],[.047,.002,0xffedd7]],'milk32',.033);
 }
}

function pressCope37(x,w,h,dark){
 // The cope is fixed to the carcase above the hinges. The leaves retain
 // their full sweep, original handle positions and scripted contents.
 const c=dark?0xbc9b79:0xf3d7ab,t=dark?0x9e7858:0xd9b78c;
 const arr=[[-.074,.391],[-.062,.437,0x77553e],[-.05,.447,c],[-.035,.436,t],[-.016,.466,c],[-.004,.468,0xffddae],[0,.409,0xecd4b1]];
 sweep35(1,arr,(u,j,r)=>[x+(u-.5)*(w-.006),h+j,r],'beech',.034,w);
 const n=Math.floor(w/.072);
 for(let j=0;j<n;j++){
  const X=x+(j+.5-n/2)*(w-.041)/n;
  wall(X,h-.052,.449,.037,.021,'beech',j%3?t:c,.049)
 }
 for(let i of [-1,1])box(x+i*(w*.5-.012),h-.066,.426,.022,.063,.078,'beech',t,.036)
}

function bookGallery37(w){
 // Deep oak overcase. Fitted box files sit behind the raised fore-edge.
 // This uses a local sequence, separate from furniture and placement RNG.
 const roll=roll14(30721+Math.round(w*111)),plum=0xae8267,oak=0xd4ad88,ink=0x5d493b;
 const timber=(x,y,z,W,H,D,c=oak)=>box(x,y,z,W,H,D,'carvedOak',c,.04);
 const run=(y,arr)=>sweep35(1,arr,(u,h,d)=>[(u-.5)*(w+.081),y+h,d],'wood',.047,w*.69);
 timber(0,2.244,-.149,w,.583,.074,ink);
 timber(0,2.798,.01,w+.12,.105,.569,plum);
 run(2.847,[[0,.213],[.013,.301,ink],[.039,.306,oak],[.049,.276,0x614533],[.069,.274,plum],[.08,.329,0xf5cda2],[.101,.333,oak],[.133,.297,0xf6d9ba],[.137,-.22,oak]]);
 run(2.165,[[0,.269],[.019,.289,plum],[.037,.29,oak],[.044,.283,0xd5a968,'brass'],[.067,.28,plum],[.076,.3,oak],[.085,.271,0xf2bd80]]);
 for(let sign of [-1,1]){
  timber(sign*(w/2-.024),2.235,.004,.064,.583,.52,plum);
  timber(sign*(w/2-.052),1.99,.224,.128,.156,.121);
 }
 for(let j=-1;j<=1;j++){
  const x=(w*.5-.054)*j;
  timber(x,2.242,.039,.096,.596,.457);
  sweep35(1,[[0,.002],[.011,.023,0xbd9370],[.023,.036,oak],[.037,.035,0xad7551],[.044,.02,ink],[.065,.024,0xf0c491]],
    (t,u,d)=>[x+u-.032,2.238+.572*t,.27+d],'wood',.057,.51);
  for(let [y,h] of [[.025,.182],[1.999,.158],[2.731,.138]]){
    timber(x,y,.213,.143,h,.146,plum);
    flower37(x,y+h*.515,.289,.055)
  }
  // Long reeds and panelled end returns.
  for(let k of [-1,0,1]){
   const X=x+k*.023;
   sweep35(1,[[-.012,.24],[-.004,.259,plum],[.004,.259,oak],[.012,.24,ink]],
     (t,u,v)=>[X+u,.2+t*1.801,v],'wood',.036,1.21)
  }
 }
 for(let row=0;row<6;row++){
  let y=.128+row*.33;
  run(y,[[.002,.249],[.011,.27,0x7d563e],[.017,.273,oak],[.026,.274,0xcdab75,'brass'],[.031,.268,0x5f402d],[.041,.261,0xd7b390]])
 }
 const colors=[0x3e5855,0x6a483d,0x6c3840,0x807056,0x334651,0x634630];
 for(let side of [-1,1]){
  const count=Math.floor((w/2-.193)/.115),step=(w/2-.19)/count;
  for(let i=0;i<count;i++){
   const x=side*(.081+(i+.5)*step),c=colors[(Math.floor(i/4)+(side<0?2:0))%6];
   const y=2.245,h=.37+.049*sin(Math.floor(i/4)*3.94+side)+.013*roll(),z=.215-.052*roll();
   const W=.96*step;
   if(i===count-1||i===count-2)continue;
   box(x,y,z-.147,W,h,.294,'friarLinen',c,.054);
   const V=334+110*((i>>2)%4),p=(u,v)=>[x+W*.393*u,y+.138+.152*v,z+.0015];
   quad(p(-1,1),p(1,1),p(1,0),p(-1,0),'orders33',0xfff1de,.078,(V+99)/768,509/512,V/768,317/512);
   for(let k of [.029,.055,h-.028])wall(x,y+k,z+.0019,W*.939,.009,'brass',0xdbb788,.069)
  }
  const x=side*(w*.5-.217);
  for(let i=0;i<3;i++){
   box(x,2.247+i*.062,.031,.199,.06,.244,'friarLinen',colors[i],.052);
   wall(x,2.256+i*.062,.154,.177,.043,'plain',0xccb68b,.049)
  }
 }
 // A low segmental crown with a polished bronze finial above the centre.
 const R=w*.299,arc=(t,v,d)=>{let u=t*2-1;return [u*R,2.98+.285*(1-u*u)+v,d]};
 for(let j=0;j<20;j++){
  const a=arc(j/20,0,.182),b=arc((j+1)/20,0,.182);
  quad(a,b,[b[0],2.958,.182],[a[0],2.958,.182],'carvedOak',plum,.041,b[0],.27,a[0],0)
 }
 sweep35(20,[[-.034,.181],[-.019,.218,ink],[-.008,.224,0xd9ae74,'brass'],[.007,.226,plum],[.026,.268,oak],[.044,.269,0xe6bf94],[.057,.065,plum]],arc,'wood',.061,.082);
 flower37(0,3.109,.185,.126,false,.865);
 for(let s of [-1,1]){
  const x=s*(w/2-.12);
  lathe29(x,2.981,.101,[[0,.078],[.018,.076],[.051,.038],[.067,.045],[.125,.074],[.166,.061],[.214,.018],[.23,.002]],'wood',oak,.064,10);
 }
}

function bed37(w,h,side,shade){
 // A casually folded woven runner. The central third of the original
 // coverlet stays untouched for the independently placed search items.
 const rich=rich34&&!lower31,a=w/2,k=rich?48:12;
 const profile=rich?[0,.019,.045,.086,.093,.138,.191,.23,.296,.353,.4,.459,.504,.553,.618,.66,.724,.79,.824,.86,.898,.92,.962,.985,1]:[0,.05,.12,.43,.84,.94,1];
 const curve=(u,v)=>{
  const t=u*2-1,q=abs(t),fall=clamp((q-.775)*4.45),b=(shade&255)*.03423;
  const x=a*Math.sign(t)*(1.329*min(q,.775)+.117*(1-Math.exp(-7*fall))-.008*fall*fall)+.009*sin(19*v+t*b);
  const y=h+.043-.027*q*q-.245*fall**2+.009*cos(16*t+v*1.8)+.008*sin(v*9+4*t+b)+.011*cos(v*5+12*t)
        -.012*abs(v-.5)*2+.011*fall*sin(17*v+3*t)+.0023*cos(32*v+6*t+b)+.0065*(1-fall);
  const z=side*(.502+.402*v+.02*sin(t*4+b)+.017*cos(t*6+v*7)+.031*t);
  return [x,y,z]
 };
 // Turn over both edges, including the little shadow tucked below the fold.
 let last;
 for(let j=0;j<profile.length;j++){
  const v=profile[j],row=[];
  for(let i=0;i<=k;i++){
   let u=.5-.5*cos(PI*i/k),p=curve(u,v);
   if(rich){
    const A=curve(u+.001,v),B=curve(u,v+.001);
    const [dx,dy,dz]=A.map((a,i)=>a-p[i]),[vx,vy,vz]=B.map((a,i)=>a-p[i]);
    normal21(p,side*(vy*dz-vz*dy),side*(vz*dx-vx*dz),side*(vx*dy-vy*dx),.99-.11*(abs(u-.5)*2)**8)
   }
   if(i&&j){
    let b=profile[j-1],s=.5-.5*cos(PI*(i-1)/k);
    const trim=v<=.051||b>=.957||v===.093||v===.898;
    const tint=trim?shade:v===.138||v===.92?0xb69668:side===1?0xc1aa88:0xe3ceb1;
    quad(last[i-1],last[i],p,row[i-1],'friarLinen',tint,.051,u*2,v*.8,s*2,b*.8);
    if(rich)contour21('friarLinen',last[i-1],last[i],p,row[i-1])
   }
   if(i&&(j===0||j===profile.length-1)){
    const down=p=>[p[0],p[1]-.033,p[2]-.004*side];
    quad(row[i-1],p,down(p),down(row[i-1]),'quilt19',shade,.041,.09,.04)
   }
   if(j&&(i===0||i===k)){
    const pt=(p,y)=>[p[0]*.987,p[1]+y,p[2]];
    quad(last[i],pt(last[i],-.018),pt(p,-.018),p,'friarLinen',shade,.049)
   }
   row.push(p)
  }
  last=row
 }
 if(!rich)return;
 // Carved head panel, bowed crest and paired turned acorns on the posts.
 const u=-.986,base=side===1?.975:1.115,half=w*.46;
 const pt=(t,r,z)=>{let a=t*2-1;return [half*a,base+.174*(1-a*a)**2+r,(u+z)*side]};
 for(let i=0;i<16;i++){
  let a=pt(i/16,0,0),b=pt((i+1)/16,0,0);
  quad(a,b,[b[0],base-.068,b[2]],[a[0],base-.068,a[2]],'carvedOak',0xd6ac87,.035,b[0],.212,a[0],0)
 }
 sweep35(16,[[-.029,0],[-.02,.024,0x9c6a4b],[-.012,.027,0xd6a263,'brass'],[.002,.031,0xbd905b],[.019,.04,0xe6ba8b],[.038,.03,0xb38962],[.045,-.081,0xd8b18a]],pt,'wood',.041,.062);
 const old=model,[x,y,z]=xf([0,0,side*(u+.004)]);
 model=[x,y,z,side*old[3],side*old[4]];
 flower37(0,base+.064,0,.116,false,.663);
 for(let i of [-1,1]){
  const X=i*(w*.5-.066);
  box(X,.324,-.076,.075,base-.273,.089,'wood',0xb88358,.043);
  lathe29(X,base+.009,-.076,[[0,.055],[.029,.056],[.045,.04],[.088,.058],[.122,.036],[.146,.002]],'wood',0xd2a273,.056,9)
 }
 model=old
}

function interior37(f){
 const last=model,rich=rich34&&!lower31;
 const at=(x,z,q=0,y=0)=>model=[x,upperY*f+y,z,cos(q*PI/2),sin(q*PI/2)];
 const oak=0xdebe99,walnut=0xad7954,bronze=0xd4a468,cream=0xece1cb,ink=0x332c2c;
 const wood=(x,y,z,w,h,d,c=oak)=>box(x,y,z,w,h,d,'wood',c,.048);
 const gilt=(x,y,z,w,h,d,c=bronze)=>box(x,y,z,w,h,d,'brass',c,.072);
 const pair=[-1,1];

 // Cut marble bands in the floor around the old vesting aisle and between
 // the bases of the gallery piers. Distinct inlay stones, no new textures.
 function band(x,z,L,horizontal=false){
  const p=(u,v,k=0)=>horizontal?[x+v,.005+k,z+u]:[x+u,.005+k,z+v];
  const half=L*.5;
  for(let [v,w,c] of [[0,.096,0x535054],[-.059,.022,0xd3be96],[.059,.022,0xd3be96],[-.091,.041,0x6c4a3e],[.091,.041,0x6c4a3e]]){
    quad(p(v-w/2,-half),p(v+w/2,-half),p(v+w/2,half),p(v-w/2,half),'stone',c,.009,w*.84,L*.83)
  }
  if(!rich)return;
  const count=Math.floor(L/.216),step=L/count;
  for(let k=0;k<count;k++){
   const b=step*(k+.5)-half;
   quad(p(-.046,b,.002),p(0,b-step*.43,.002),p(.046,b,.002),p(0,b+step*.43,.002),'stone',k%2?0xcebc9c:0xb09269,.014,.091,.143);
  }
 }
 function marquetry(w,d,z=0){
  for(let i of pair){
   band(i*w/2,z,d+.222);
   band(0,z+i*d/2,w-.222,true)
  }
 }
 if(!f){
  at(-11.36,-15.878,0,.333);marquetry(2.464,9.45);
  at(-21.819,24.777);marquetry(2.095,3.55);
  at(-12.275,8.35);for(let i of pair)band(i*1.107,0,27.2);
  at(-27.244,18,1);for(let i of pair)band(i*1.243,0,16.96);
  // The brass cup and the knife can occupy these edges in the game. Keep
  // their authoritative coordinates and build the missing supports to fit.
  at(-39.716,-5.374);
  edge29(1.411,.784,.765,.528,.046,.386,.033,.007,'wood',oak);
  edge29(1.532,.786,.32,.298,.044,.69,.031,.006,'wood',oak);
  wood(1.444,.733,.516,.378,.051,.723,walnut);
  wood(1.343,.716,.333,.109,.032,.443);
  gilt(1.411,.791,.959,.462,.009,.006);
  at(-47.807,-5.486,-1);
  edge29(.094,.912,.792,.659,.043,.33,.041,.008,'wood',0xedd3a9);
  for(let i of pair){
   wood(.094+i*.25,.878,.696,.053,.041,.436,walnut);
   rod([.094+i*.25,.73,.604],[.094+i*.25,.9,.865],.013,.018,'brass',0x96846a,.056,5)
  }
 }
 if(!rich){model=last;return}

 function pilaster(x,h=3.754,wide=.245){
  const D=.146,bottom=1.069;
  wood(x,bottom,.128,wide,h-bottom,.044,walnut);
  for(let k=-2;k<=2;k++){
   const p=(t,u,v)=>[x+(k*.176+u)*wide,bottom+.127+t*(h-bottom-.35),D+v];
   sweep35(1,[[-.091,0],[-.062,.019,0xc79973],[-.043,.021,oak],[0,.008,0x845d42],[.045,.019,walnut],[.077,.021,oak],[.087,.004,0x926a47]],p,'carvedOak',.052,1.12)
  }
  for(let [y,n,d,c] of [[bottom,.119,.189,oak],[h-.247,.105,.177,walnut],[h-.149,.034,.193,oak],[h-.115,.053,.212,walnut],[h-.062,.06,.237,oak]]){
   wood(x,y,.131,wide+(d-.161)*1.57,n,2*(d-.131),c)
  }
  flower37(x,h-.194,.182,.047)
 }
 // Long rails tie the individual bays into the existing ceiling moulding.
 function pictureRail(w,bays,high=3.68){
  sweep35(1,[[-.083,.095],[-.075,.141,0x926949],[-.058,.151,oak],[-.043,.147,0xdeac70,'brass'],[-.019,.122,0xa07448],[.016,.138,0xca9e73],[.039,.14,0xd6ac82],[.054,.097,0x966347]],(t,h,z)=>[(t-.5)*w,high+h,z],'wood',.052,w*.64);
  for(let x of bays)pilaster(x,high-.036)
 }
 if(!f){
  at(-39.99,-10);pictureRail(7.74,[-3.687,-1.288,2.214,3.651]);
  at(-36,-.5,1);pictureRail(18.71,[-9.15,-7.664,-1.709,4.421,8.979]);
  at(-44,-.5,-1);pictureRail(18.71,[-8.964,3.079,6.108,9.093]);
  at(-39.97,9,2);pictureRail(7.746,[-3.649,1.056,3.647]);
  at(-47.5,9,2);pictureRail(6.72,[-3.026,-.843,1.236,3.008]);
  at(-51,4,-1);pictureRail(9.71,[-4.497,-1.679,1.669,4.466]);
  at(-44,4,1);pictureRail(9.71,[-4.53,-3.116,3.258,4.517]);
  // Tall engaged pilasters at each end of the refectory and study bookcases.
  for(let [x,z,q] of [[-47.6,28,2],[-40.5,28,2]]){
   at(x,z,q);pictureRail(6.61,[-3.094,3.133]);
  }
 }else{
  for(let j=0;j<4;j++){
   const x=-33.25+j*5.5;
   at(x,26.5,2);pictureRail(5.262,[-2.384,2.384])
  }
 }

 if(!f){
  // A shaped cornice and dressed soffit under the large dividing arch.
  at(-11.2,-15.427);
  const profile=[[-.014,.228],[0,.262,0x947453],[.036,.272,0xffebcc],[.047,.25,0xaa8764],[.056,.264,0xd1b28b],[.082,.271,0xffe6c6],[.103,.201,0xc2a47e]];
  for(let side of pair)for(let k=0;k<29;k++){
   const key=k===14;
   const q=(u,r,t)=>{
    const a=PI*(k+u)/29,h=r-(key?.048:0);
    return [-(5.689+h*.51)*cos(a),2.918+(.989+h)*sin(a),side*(t+(key?.042:0))]
   };
   sweep35(1,profile,q,'milk32',.05,.204);
  }
  // Corner returns on the two pairs of arched recesses.
  for(let [x,z,q,w,y] of [[-13.92,-23.8,0,1.50,.333],[-8.71,-23.8,0,1.56,.333],[-21.75,28,2,1.82,0],[-16.25,28,2,1.24,0]]){
   at(x,z,q,y);
   for(let side of pair){
    const u=side*(w*.5+.28);
    const relief=[[0,.46],[.022,.522,0xb69b77],[.04,.571,0xead6bd],[.067,.606,0xffe3bd],[.081,.596,0xbd9866],[.094,.572,0xe5ccac],[.113,.451,0x92745e]];
    sweep35(1,relief,(t,r,v)=>[u+side*r,.178+(.894*t),v],'stone',.038,.61);
    box(u+side*.046,.116,.417,.198,.119,.367,'stone',0xc4b49f,.038);
    box(u+side*.044,.228,.492,.162,.026,.228,'stone',0xddceb0,.043);
    box(u+side*.052,1.026,.472,.202,.069,.294,'stone',0xe8c9a8,.044)
   }
  }
 }
 // Additional hand-fitted furniture is installed without taking new
 // slots in the lock, pickup, visibility, navigation or network arrays.
 function letter(x,y,z,theta,style=0,sealed=false){
  const c=cos(theta),s=sin(theta),pt=(a,b,h=0)=>[x+a*c-b*s,y+h,z+a*s+b*c];
  const w=sealed?.111:.107,d=sealed?.065:.139;
  const A=pt(-w,-d),B=pt(w,-d),C=pt(w,d),D=pt(-w,d);
  if(!sealed){
   quad(A,B,C,D,'parish21',0xe8dec7,.078,(style*256+253)/768,312/512,(style*256+3)/768,3/512);return
  }
  quad(A,B,C,D,'friarLinen',0xe8d6b3,.062);
  const tip=pt(.003,.031,.005);
  quad(pt(-w,-d,.001),pt(w,-d,.001),tip,tip,'friarLinen',0xfff0d7,.055);
  for(let i of pair)rod(pt(w*i,-d,.001),tip,.0013,.0013,'plain',0x8c7663,.037,3);
  const [u,v,q]=pt(0,.019);
  lathe29(u,v+.004,q,[[0,.013],[.003,.016],[.005,.014],[.006,.002]],'plain',0x912f23,.097,9)
 }
 function caseFile(x,y,z,c){
  const d=.282,W=.388;
  edge29(x,y,z,W,.108,d,.015,.006,'friarLinen',c);
  edge29(x,y+.103,z,W+.01,.033,d+.013,.017,.007,'friarLinen',c);
  for(let i of pair){
   gilt(x+i*.172,y+.014,z+.141,.017,.09,.006,0x735540);
   gilt(x+i*.175,y+.104,z+.145,.022,.027,.009,bronze)
  }
  gilt(x,y+.037,z+.141,.119,.052,.016,0x92613d);
  wall(x,y+.043,z+.15,.107,.04,'plain',0xddd0b3,.066);
  wall(x,y+.055,z+.151,.071,.006,'plain',0x695846,.058)
 }
 function bottle(x,y,z,h,c){
  const sections=[[0,.152],[.046,.169],[.529,.176],[.633,.155],[.711,.088],[.745,.056],[.947,.054],[.951,.069],[.996,.072],[1,.001,0x4a2e25]];
  lathe29(x,y,z,sections.map(([a,b,m])=>[a*h,b*h,m]),'plain',c,.086,12);
  const wrap=(t,v)=>[x+h*.179*sin(t),y+h*v,z+h*.179*cos(t)];
  for(let j=0;j<7;j++){
   const a=j*.34-1.19,b=a+.34;
   quad(wrap(a,.5),wrap(b,.5),wrap(b,.166),wrap(a,.166),'orders33',0xffffde,.074,(334+99*(j+1)/7)/768,509/512,(334+99*j/7)/768,317/512)
  }
 }
 function cushion(x,y,z,width,height,col,tilt){
  // Piped linen throw cushion, with four tucked corners and an indentation
  // at the central button. The rear surface rests against the original sofa.
  const point=(u,v,k)=>{
   let dome=Math.sqrt(Math.max(0,(1-u*u)*(1-v*v))),seam=.012*sin(14*u+9*v)*abs(v)**5;
   const a=width*.5*u*(1-.09*v*v),b=height*.5*v*(1-.12*u*u);
   return [x+a*cos(tilt)-b*sin(tilt),y+a*sin(tilt)+b*cos(tilt),z-.133*v+k*(.013+.103*dome+seam-.045*Math.exp(-32*(u*u+v*v)))]
  };
  for(let k of pair){
   for(let j=0;j<8;j++)for(let i=0;i<8;i++){
    const u=i*.25-1,v=j*.25-1;
    const sample=(a,b)=>normal21(point(a,b,k),a*.45,b*.45+k*.36,k*.82,.97-.094*a*a-.085*b*b);
    const pts=[sample(u,v),sample(u+.25,v),sample(u+.25,v+.25),sample(u,v+.25)];
    quad(...pts,'quilt19',col,.047,(i+1)/8,(j+1)/8,i/8,j/8);
    contour21('quilt19',...pts)
   }
   for(let j=0;j<8;j++){
    const v=j*.25-1;
    for(let d of [false,true]){
     const q=(t,r)=>d?point(k,t,r):point(t,k,r);
     quad(q(v,-1),q(v+.25,-1),q(v+.25,1),q(v,1),'friarLinen',0xc6ad86,.047,.21,.03)
    }
   }
  }
  oval(...point(0,0,1),.018,.018,.009,'friarLinen',0xa4855d,.057,5)
 }
 function tray(x,y,z,n=2){
  for(let i=0;i<n;i++){
   let b=y+.107*i;
   wood(x,b,z,.349,.017,.399,walnut);
   for(let s of pair)wood(x+.162*s,b+.012,z,.019,.101,.395);
   wood(x,b+.013,z-.189,.319,.098,.021);
   wood(x,b+.012,z+.187,.319,.029,.021);
   box(x,b+.018,z,.258,.019,.311,'friarLinen',cream,.062);
   letter(x,b+.039,z,.071*i-.051,i);
   if(i===n-1)letter(x-.017,b+.041,z+.022,-.21,0,true)
  }
 }
 if(!f){
  // The parish administrator's desk. The ledger, lamp, glasses and all
  // possible interactions have an unencumbered space in front of them.
  at(-39.716,-5.374);
  for(let s of pair){
   wood(.983*s,.018,0,.739,.064,.984,walnut);
   wood(.983*s,.067,.486,.754,.015,.05);
   for(let k of pair){
    const x=.983*s+k*.354;
    wood(x,.086,.478,.032,.61,.038);
    wall(x,.123,.499,.012,.543,'brass',0xb88f5c,.066)
   }
   gilt(.813*s,.834,0,.004,.002,.82);
   gilt(0,.834,s*.404,1.607,.002,.004)
  }
  sweep35(1,[[.701,.523],[.733,.579,walnut],[.744,.581,oak],[.749,.576,bronze,'brass'],[.76,.563,walnut],[.772,.574,oak]],(u,h,d)=>[(u-.5)*2.77,h,d],'wood',.047,2.1);
  letter(-.518,.837,-.034,-.163,2);letter(-.551,.84,.088,.19,1,true);
  tray(-1.107,.831,-.316,1);
  // Ceramic inkpot and its turned cap.
  lathe29(.437,.836,-.186,[[0,.041],[.016,.047],[.054,.045],[.062,.026],[.08,.027],[.084,.034,bronze],[.099,.034,bronze],[.102,.003,bronze]],'plain',0x242729,.091,14);
  at(-39.815,-9.351);
  tray(.474,1.113,-.028,3);
  caseFile(-.732,1.113,-.067,0x52453a);
  caseFile(-.713,1.249,-.063,0x6a483d);
  at(-37.035,1.661,1);cushion(-1.043,.668,.089,.51,.493,0xc09874,.183);cushion(1.081,.659,.073,.521,.482,0x965348,-.17);
  
  at(-43.975,11.467);
  tray(-1.301,1.078,-.196,2);
  for(let i=-2;i<=2;i++)panel36(i*.809,.221,.523,.612,.631,.027,0xc49b76,i*.075);
  for(let i of pair)gilt(2.011*i,.147,.48,.015,.769,.027);

  // Monastery dining table. A pair of stoneware cruets sits off centre on
  // a shallow turned tray. Scattered napkin seams follow each place setting.
  at(-47.6,4);
  lathe29(-.041,.797,-1.993,[[0,.105],[.011,.133],[.023,.135],[.024,.121],[.014,.119],[.014,.001]],'wood',0xd3a87a,.055,16);
  bottle(-.109,.813,-1.981,.262,0x405441);bottle(.018,.813,-2.015,.219,0x924c2d);
  for(let s of pair)for(let z of [-1.875,-.625,.625,1.875]){
   for(let k of pair){
    box(.508*s+k*.169,.797,z,.007,.002,.531,'friarLinen',0x785048,.058);
    box(.508*s+k*.156,.797,z,.004,.002,.531,'friarLinen',0xad966e,.054)
   }
  }
  // Slatted extractor, stained breadboard, sealed preserves and herb bottles.
  at(-50.391,-5.515,-1);
  for(let i=-2;i<=2;i++)box(2.47,1.91+i*.013,.334,1.026,.006,.014,'plain',0x424648,.039);
  for(let k=0;k<2;k++)panel36(-1.528+3.084*k,1.566,.124,.335,.518,.019,0xc39873,.13*k);
  for(let i=0;i<4;i++)bottle(.604+i*.197,.939,-.152+.081*sin(i*1.21),[.28,.361,.244,.335][i],[0x2e4132,0x542a1c,0x39402e,0x875435][i]);
  at(-47.807,-5.486,-1);
  for(let s of pair)gilt(-.772+s*.247,.986,0,.006,.002,.328);
  // A timber mortar, pestle and a small crock beside the preparation board.
  lathe29(-1.18,.956,-.32,[[0,.079],[.025,.086],[.056,.128],[.135,.145],[.149,.135],[.141,.121],[.066,.089],[.034,.001]],'wood',0xdaaa73,.044,16);
  rod([-1.14,1.009,-.319],[-1.28,1.248,-.373],.027,.023,'wood',oak,.068,10);
  lathe29(-.849,.956,-.384,[[0,.062],[.121,.064],[.13,.052],[.144,.049],[.147,.056,walnut],[.167,.057,walnut],[.17,.003,walnut]],'plain',cream,.061,12);
  at(-47.39,-9.373);
  bottle(-.998,.941,-.087,.218,0x647d74);bottle(-.888,.941,-.09,.27,0xd1ad64);
  for(let [x,s] of [[-47.6,-1],[-40.5,1]]){
   at(x,27.08,2);
   letter(-.301,.805,-.207,.11,1,true);
   at(x+s*2.073,24.033,2);
   letter(-.052,.62,-.146,-.31,0,true)
  }
  // Bindery cartons along the two high banks of vestment presses.
  for(const [x,z,q,y] of [[-16.38,-11.99,-1,2.684],[-16.38,-19.52,-1,2.684],[-14.573,21.64,1,2.285],[-24.38,26.49,-1,2.282]]){
   at(x,z,q,y);caseFile(-.238,0,.043,0x9d8162);caseFile(.204,0,.002,0xb69571);
   if(z>0)caseFile(.137,.136,-.01,0x795b43)
  }
  // Shallow triptych behind the old sacristy's existing processional cross.
  // Gilded edges follow the three half-round heads of the frame.
  at(-16.38,-10.615,-1,.333);
  const rose=0xd6ac6f;
  for(let i of [-1,0,1]){
   const x=i*.651,b=1.236,w=i?.431:.772,h=i?.758:1.021,r=w*.5,top=b+h;
   wood(x,b,-.48,w,h,.067,0x966b4d);
   if(i){
    const u=r-.049;
    quad([x-u,top-.041,-.445],[x+u,top-.041,-.445],[x+u,b+.051,-.445],[x-u,b+.051,-.445],
        i===1?'paul17':'michael17',0xffeed9,.069,.874,.991,.126,.008)
   }else wall(x,b+.031,-.445,w-.063,h-.028,'friarLinen',0x662d2a,.035);
   const path=(t,u,d)=>[x+(r+u)*cos(t*PI),top+(r*.553+u)*sin(t*PI),d];
   for(let j=0;j<20;j++){
    const A=path(j/20,0,-.444),B=path((j+1)/20,0,-.444);
    quad(A,B,[B[0],top-.004,-.444],[A[0],top-.004,-.444],i?'wood':'friarLinen',i?0xd4ac84:0x662d2a,.038,B[0],.211,A[0],0)
   }
   const detail=[[-.044,-.45],[-.038,-.426,0x9e7846],[-.031,-.422,rose,'brass'],[-.027,-.435,0x775134],[-.016,-.416,oak],[.002,-.416,walnut],[.008,-.46,0x714833]];
   sweep35(20,detail,path,'wood',.05,.059);
   for(let s of pair)sweep35(1,detail,(t,u,d)=>[x+s*(r+u),b+t*h,d],'wood',.046,.749);
   wood(x,b,-.434,w,.051,.041,oak);
   if(i)flower37(x,top+.036,-.438,.066,false,.79)
  }
  for(let j=0;j<28;j++){
   const a=j*PI/14,c=cos(a),s=sin(a),v=j%2?.198:.271;
   const p=(u,d)=>[c*u-d*s,1.939+s*u+d*c,-.435];
   quad(p(.074,.006),p(v,0),p(.074,-.006),p(.094,0),'brass',0xdbb378,.077,.068,.074)
  }
  // A decorative strip down the centre of the preparation front.
  for(let i of pair){
   wood(.377*i,1.22,-.435,.068,1.049,.065);
   for(let h of [1.223,2.203])gilt(.377*i,h,-.434,.086,.038,.084)
  }
 }else{
  for(let j=0;j<4;j++){
   const x=-33.25+j*5.5,s=j%2?-1:1;
   at(x+s*1.72,20.7);caseFile(.358,2.266,.071,[0x625e4f,0x7e5332,0x874838,0x627171][j]);
   if(j===0||j===2)caseFile(.303,2.402,.029,0xb29778);
   at(x-s*.56,25.785,2);
   if(j!==1)letter(.156,.835,.082,.15*j-.091,j%3,true);
   for(let k of pair)wood(.837*k,.629,.366,.022,.108,.023,walnut)
  }
 }
 model=last
}

function furnishMonastery(){
 const oak=0xf3dbbc,walnut=0xa98774,ink=0x262524,brass=0xc39356,ivory=0xece3d3;
 const west=PI/2,east=-PI/2,north=PI;
 let state=236;
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const material=(x,y,z,w,h,d,m,c,e=.018)=>box(x,y,z,w,h,d,m,c,e);
 const wood=(x,y,z,w,h,d,c=oak)=>material(x,y,z,w,h,d,'wood',c);
 const plain=(x,y,z,w,h,d,c,e)=>material(x,y,z,w,h,d,'plain',c,e);
 function at(x,z,dir=0){model=[x,0,z,cos(dir),sin(dir)]}
 function bound(w,d,h,x=0,z=0){
  let [u,,v]=xf([x,0,z]),side=abs(model[4])>.5;
  solid(u,v,side?d:w,side?w:d,h)
 }
 function disc(x,y,z,r,col,n=12){
  let p=i=>[x+r*cos(i*TAU/n),y,z+r*sin(i*TAU/n)];
  for(let i=1;i<n-1;i+=2)quad(p(0),p(i),p(i+1),p(i+2),'plain',col,.028);
 }
 function round(x,y,z,r,h,col,top=r,n=12){
  cyl(x,y,z,r,h,'plain',col,.025,n,top);disc(x,y+h,z,top,col,n)
 }
 function flat(x,y,z,w,d,m,col=white){
  quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],m,col,.038)
 }
 function shadowLamp(x,y,z,w,col,intensity){
  glints.push([...xf([x,y,z]),w,col,intensity])
 }
 // Woven runners with diamonds, chevrons, and eight-pointed rosettes.
 paint('friarRunner',512,1024,(c,w,h)=>{
  const fill=(x,y,a,b,s)=>{c.fillStyle=s;c.fillRect(x,y,a,b)};
  const flower=(x,y,r,s)=>{
   c.beginPath();
   for(let j=0;j<16;j++){
    let a=j*PI/8,b=r*(j%2?.5:1);
    c.lineTo(x+b*cos(a),y+b*sin(a))
   }
   c.fillStyle=s;c.closePath();c.fill();
  };
  for(let [v,s] of [[0,'#2d2423'],[5,'#c29c62'],[10,'#773432'],[18,'#c29c62'],[22,'#1c3032'],[51,'#8e4b38'],[56,'#dac096'],[62,'#6a2826']])fill(v,v,w-2*v,h-2*v,s);
  for(let i=0;i<31;i++){
   for(let x of [36,476])flower(x,39+i*31.5,13,i%2?'#bc6a45':'#d6b271');
   if(i<13)for(let y of [36,988])flower(68+i*31.4,y,12,i%2?'#bc6a45':'#d6b271')
  }
  for(let j=0;j<3;j++){
   const y=224+j*288;
   for(let x of [106,406])for(let dy of [-92,92]){
    flower(x,y+dy,33,'#c39468');flower(x,y+dy,19,'#274044')
   }
   for(let [r,s] of [[143,'#c9aa75'],[134,'#223639'],[106,'#bbc4ab'],[95,'#83402f'],[69,'#d9b677'],[44,'#1f333c'],[20,'#d9b677']])flower(256,y,r,s);
  }
  for(let i=0;i<h;i+=3)fill(0,i,w,1,'#0e060536');
  for(let i=0;i<22000;i++)fill(random()*w,random()*h,random()*5,1,random()>.5?'#fff5cd23':'#03010533')
 },false);
 // Retain the original random stream for the rest of the wing.
 for(let j=0;j<3;j++)for(let x=0;x<1024;){x+=14+random()*26;random();random();random()}
 paint('friarLinen',256,256,(c,w,h)=>{
  let im=c.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   let a=(j*w+i)*4,v=213+random()*20+9*sin(i*TAU/32+1.5*sin(j*TAU/128))+5*cos(j*TAU/64)
    +7*sin((i+j)*TAU/128+sin(i*TAU/64));
   if((i+j)%3===0)v-=13;
   im.data[a]=v;im.data[a+1]=v;im.data[a+2]=v;im.data[a+3]=255
  }
  c.putImageData(im,0,0)
 });
 // Stitched diamond coverlet. Reserve the shared seeded generator for room placement.
 paint('quilt19',384,512,(c,w,h)=>{
  const data=c.createImageData(w,h);
  let seed=739;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const k=(i+j*w)*4;
   const x=i+.7*sin(.15*j)+1.2*sin(.059*i+.02*j),z=j+.63*sin(i*.112);
   let v=223+((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>26)*.29+5*sin(x*.13+z*.023)+4*sin(.33*z+.12*x);
   for(const a of [x+z,x-z]){
    const p=abs(a/58-Math.round(a/58));
    v+=6*p-39*max(0,1-p*9)**3;
    if(p<.017&&(x%5)<2.6)v+=48
   }
   if((i+j)%3===1)v-=9;
   if(abs(j-422)<8||abs(j-440)<1||abs(j-406)<1)v*=.79;
   if((abs(j-416)<1.4||abs(j-428)<1.4)&&i%4<3)v+=58;
   data.data[k]=data.data[k+1]=data.data[k+2]=v;data.data[k+3]=255
  }
  c.putImageData(data,0,0)
 },false);
 function plant(x,y,z,s=1){
 planter39(x,y,z,.195*s,.27*s,0x9f583f,false);
 const [X,,Z]=xf([x,y,z]),seed=Math.round(917*X+1621*Z);
 leaves39(x,y+.25*s,z,.77*s,seed,s<1?2:abs(seed)%3)
}
 function cross(x,y,z,s){
  wood(x,y,z,.095*s,s,.048*s,walnut);wood(x,y+.645*s,z,.64*s,.094*s,.052*s,walnut);
  plain(x,y+.036*s,z+.029*s,.033*s,.92*s,.011*s,brass,.086);plain(x,y+.673*s,z+.03*s,.56*s,.03*s,.015*s,brass,.086)
 }
 function portrait(x,y,z,w,h,name){
  wood(x,y,z,w,h,.072,walnut);plain(x,y+.041,z+.039,w-.084,h-.082,.012,brass);
  wall(x,y+.063,z+.05,w-.126,h-.126,name,0xeedcca,.067)
 }
 function book(x,y,z,w,col){return captureProp15(x,y,z,2,()=>{
  for(let v of [0,.063])plain(x,y+v,z,w,.008,w*1.29,col);
  plain(x,y+.008,z+.009,w-.014,.055,w*1.29-.007,ivory);
  plain(x-w*.47,y+.008,z,w*.06,.055,w*1.29,col);
  for(const sign of [-1,1])for(let t of [.38,.43])
   plain(x-w*.483,y+.007,z+w*t*sign,w*.034,.057,.003,brass,.085);
  plain(x,y+.071,z,w*.036,.004,w*.51,brass,.094);
  plain(x,y+.071,z-w*.11,w*.288,.003,w*.036,brass,.095);
  for(const i of [-1,1]){
   plain(x+i*.404*w,y+.071,z,.003,.0018,w*1.12,brass,.039);
   plain(x,y+.071,z+i*w*.56,.83*w,.0018,.003,brass,.039);
   for(let j=0;j<2;j++)plain(x,y+.023+j*.018,z+.009+i*(w*.645-.00375),w*.904,.0017,.0025,0xb29268,.031)
  }
  plain(x-w*.456,y+.071,z,.012,.002,w*1.22,walnut,.024);
 })}
 function lamp(x,y,z){
  bedside29(x,y,z,true);
  shadowLamp(x,y+.341,z,.887,0xffb372,.34)
 }
 function table(x,z,w,d,h=.786){
  edge29(x,h-.066,z,w,.066,d,.041,.009,'wood',oak);
  wood(x,h-.146,z,w-.121,.081,d-.117,walnut);
  for(let k of [-1,1])for(let j of [-1,1]){
   const u=x+k*(w/2-.117),v=z+j*(d/2-.115);
   lathe29(u,0,v,[[0,.033],[.04,.037],[h-.242,.046],[h-.231,.053],[h-.213,.053],[h-.196,.045],[h-.137,.051]],'wood',oak,.025,9)
  }
 }
 function chair(x,z,dir,shade=0x7c3830){
  const before=model,[X,Y,Z]=xf([x,0,z]);
  model=[X,Y,Z,before[4]*dir,-before[3]*dir];
  seat29(0,0,.49,shade);model=before
 }
 function drawers(x,y,z,w,h,panels,colour=oak,search=false){
  let b=h/panels;
  for(let i=0;i<panels;i++){
   if(search&&i===panels-1){registerCabinet(x,y+i*b+.008,z,w-.011,b-.016,colour,false);continue}
   wood(x,y+i*b+.008,z,w-.011,b-.016,.036,colour);
   field19(x,y+i*b+.017,z+.018,w-.029,b-.034,1,.0125,colour);
   pull19(x,y+(i+.54)*b,z+.0305)
  }
 }
 function storage(x,z,w,h=.886,d=.561,n=3){
  wood(x,.036,z,w-.094,.098,d-.103,walnut);wood(x,.119,z,w,h-.163,d,walnut);
  for(let i=0;i<n;i++)drawers(x-w/2+w/n*(i+.5),.131,z+d/2,w/n-.018,h-.184,3,oak,i===((n-1)>>1));
  wood(x,h-.049,z,w+.048,.049,d+.079)
 }
 function wardrobe(x,z,dir){
  at(x,z,dir);bound(1.65,.708,2.25);wood(0,.028,0,1.608,2.16,.644,walnut);
  for(let side of [-1,1]){
   let u=.389*side;
   wood(u,.137,.343,.765,1.975,.052);
   for(let [y,h] of [[.25,.384],[.734,1.27]]){
    field19(u,y,.369,.597,h,1,.034,oak,'oak')
   }
   pull19(side*.073,1.052,.369,true);
   for(let y of [.318,1.812])plain(side*.769,y,.366,.022,.114,.021,bronze)
  }
  wood(0,2.162,0,1.682,.072,.732);wood(0,.044,0,1.641,.09,.718);
  plain(0,2.154,.349,1.634,.014,.025,brass)
 }
 function bookcase(x,z,dir,w){
  at(x,z,dir);bound(w,.477,2.247);wood(0,.014,0,w,2.143,.371,walnut);
  for(let i of [-1,0,1])wood(i*(w/2-.032),.094,.181,.064,2.109,.117);
  libraryCase33(w);if(rich34&&!lower31)bookGallery37(w);
  for(let j=0;j<7;j++)wood(0,.128+j*.33,.197,w,.042,.118);
  wood(0,2.158,0,w+.089,.086,.546);wood(0,.015,0,w+.039,.102,.492);
  plain(0,2.118,.258,w,.017,.024,brass)
 }
 function sofa(x,z,dir,w,col){
  at(x,z,dir);bound(w,.883,.975);
  for(let i of [-1,1])for(let j of [-1,1])wood(i*(w/2-.092),0,j*.305,.12,.166,.127,walnut);
  const pad=(x,y,z,b,h,d,r,l=0)=>edge29(x,y,z,b,h,d,r,min(r*.79,.058),'friarLinen',col,l);
  pad(0,.112,0,w,.194,.801,.073);
  pad(0,.296,-.303,w,.657,.182,.087,-.056);
  for(let i of [-1,1])pad(i*(w/2-.086),.285,.023,.174,.342,.785,.078);
  const n=Math.round(w/.81),b=(w-.363)/n;
  for(let i=0;i<n;i++){
   let u=(i-(n-1)*.5)*b;
   pad(u,.29,.098,b-.006,.152,.656,.077);
   pad(u,.431,-.124,b-.012,.468+.009*cos(i),.171,.083,-.124-.021*sin(i));
  }
 }
 function cup(x,y,z,col=0xdedacc){return captureProp15(x,y,z,0,()=>{
  lathe29(x,y,z,[[0,.029],[.008,.031],[.023,.039],[.087,.045],[.092,.044],[.0925,.04],[.081,.039],[.08,.001,0x452619]],'plain',col,.041,14);
  hoop(x+.046,y+.051,z,.024,.006,col,.035,7)
 })}
 // 1. Refectory with eight place settings, a linen runner, porcelain and a serving sideboard.
 at(-47.6,4);bound(2.497,5.306,.979);table(0,0,1.476,5.26);
 for(const side of [-1,1]){
  const hem=(u,z,y,t=0)=>[u,y+t*.014*cos(21*u+side),side*(z+t*.013*sin(30*u-side))];
  const seams=[-.218,-.188,-.174,-.154,-.148,-.08,0,.08,.148,.154,.174,.188,.218];
  const fall=[[0,.791,0],[2.617,.791,0],[2.631,.786,0],[2.64,.772,.023],[2.637,.682,.462],[2.654,.454,1]];
  for(let i=1;i<seams.length;i++)for(let j=1;j<fall.length;j++){
    const a=seams[i-1],b=seams[i],lo=fall[j-1],hi=fall[j];
    quad(hem(a,...lo),hem(b,...lo),hem(b,...hi),hem(a,...hi),'friarLinen',[2,4,9,11].includes(i)?0x80483e:0xe9dfc5,.053,b*1.7,j*.86,a*1.7,(j-1)*.86)
  }
  for(let j=0;j<4;j++){
   let v=(j-1.5)*1.25,u=side*.508;
   chair(side*1.008,v,side);
   flat(u,.796,v,.384,.544,'friarLinen',0xe8dbc4);
   lathe29(u,.797,v,[[0,.083],[.011,.092],[.023,.121],[.025,.134],[.029,.134],[.0295,.123,0x586b75],[.028,.116],[.014,.09],[.013,.001]],'plain',ivory,.041,22);
   for(let t of [-1,1]){
    const p=(r,d=0)=>[u-side*r,.803,v+.193*t+side*d];
    rod(p(-.103),p(.058),.009,.005,'plain',0xc2bdb2,.094,6);
    if(t===side)oval(...p(.076),.038,.006,.02,'plain',0xaea995,.092,9);
    else{
     plain(p(.051)[0],.799,p(.051)[2],.024,.006,.026,0x979c99,.068);
     for(const m of [-1,0,1])rod(p(.059,m*.009),p(.107,m*.009),.003,.002,'plain',0xaea995,.081,4)
    }
   }
  }
  candle(0,.797,side*1.446,.26);cup(side*.336,.791,side*1.55)
 }
 at(-47.68,8.44,north);bound(3.28,.661,.94);storage(0,0,3.184,.942,.602,5);
 plant(-1.157,.943,0,.774);candle(.937,.945,0,.189);
 for(let i=0;i<5;i++)round(-.38,.946+.032*i,.053,.136,.031,0xe9ddd2,.17);
 cross(0,1.488,-.364,1.267);
 at(-44.229,2.274,west);portrait(0,1.107,0,.892,1.539,'saint');
 at(-50.25,.003);bound(.479,.462,1.314);plant(0,0,0,1.56);
 // 2. Kitchen, stainless worktops and wall units, range and cooker hood.
 at(-50.391,-5.515,east);bound(6.519,.86,2.15);
 storage(.703,0,4.963,.877,.705,7);
 material(.703,.877,0,5.026,.061,.776,'stone',0xd1dadf);
 for(let u of [-1.528,1.556]){
  wood(u,1.497,-.115,.512,.676,.418,walnut);wood(u,1.518,.103,.481,.625,.04);
  plain(u-Math.sign(u)*.18,1.564,.142,.019,.138,.028,0xcbc8b9,.085)
 }
 plain(-2.506,.042,0,1.294,2.066,.814,0x909a9d);
 for(let [y,h] of [[.071,.639],[.742,1.337]]){
  plain(-2.5,y,.416,1.232,h,.053,0xe2dfd8);
  rod([-2.943,y+.245,.5],[-2.943,y+.536,.5],.014,.014,'plain',0x8c8580,.042,10);
  for(let h of [.245,.536])rod([-2.943,y+h,.427],[-2.943,y+h,.5],.018,.015,'plain',0x8c8580,.053,10)
 }
 for(let j=0;j<3;j++){
  let x=-2.706+.198*j;
  plain(x,1.443+.066*j,.454,.157,.211,.005,0xe9e0ca);
  plain(x,1.624+.066*j,.459,.048,.037,.008,[0x962712,0x296846,0x34536d][j])
 }
 plain(2.482,.108,.397,1.079,.801,.081,0xaba7a0);
 plain(2.482,.171,.444,.94,.498,.017,ink);
 plain(2.482,.634,.485,.907,.032,.069,0xcac8c2);
 for(let i=0;i<5;i++)oval(2.086+i*.193,.804,.471,.042,.042,.027,'plain',ink,.032,6);
 plain(2.483,.94,0,1.093,.027,.67,0x282827);
 for(let i of [-1,1])for(let j of [-1,1])round(2.483+.267*i,.966,.162*j,.138,.012,0x44484a);
 lathe29(2.213,.979,.15,[[0,.131],[.019,.143],[.179,.147],[.19,.15],[.195,.145],[.205,.122],[.222,.063],[.224,.013],[.245,.025,ink],[.251,.001,ink]],'plain',0xb7bdbe,.097,21);
 for(let i of [-1,1]){
  const p=t=>[2.213+i*(.136+.061*sin(t*PI)),1.126,.15+.064*cos(t*PI)];
  for(let j=0;j<8;j++)rod(p(j/8),p((j+1)/8),.011,.011,'plain',ink,.063,6)
 }
 plain(2.47,1.855,-.015,1.178,.16,.693,0xa7adae);
 plain(2.47,2.016,-.11,.449,.76,.362,0xa7adae);
 plain(2.22,1.843,.113,.419,.015,.15,0xffe6be,.506);
 for(let u of [-1.22,-.945,-.68]){round(u,.94,0,.097,.225,ivory);round(u,1.166,0,.108,.038,walnut)}
 at(-47.39,-9.373);bound(4.29,.784,1.056);
 storage(0,0,4.129,.89,.655,6);plain(0,.891,0,4.215,.047,.759,0xacaead);
 plain(0,.942,.036,1.639,.01,.473,ink);
 for(let u of [-.389,.389])plain(u,.954,.049,.696,.007,.377,0x656963);
 for(let j=0;j<8;j++)plain(1.083+j*.087,.945,.032,.026,.008,.481,0xd7d8d6);
 lathe29(0,.94,-.233,[[0,.047],[.024,.045],[.045,.027],[.12,.025],[.14,.017],[.244,.017]],'plain',0xb2b1ad,.097,15);
 const neck=t=>[0,1.184+.147*sin(t*PI),-.099-.134*cos(t*PI)];
 for(let i=0;i<14;i++)rod(neck(i/14),neck((i+1)/14),.017,.017,'plain',0xb6b8bf,.085,10);
 round(0,1.152,.035,.021,.033,0x928e84);
 rod([0,1.028,-.233],[.127,1.066,-.233],.016,.01,'plain',0xa2a19d,.054,10);
 at(-47.807,-5.486,east);bound(2.965,1.326,.96);
 storage(0,0,2.877,.884,1.204,4);material(0,.886,0,2.979,.068,1.297,'stone',0xece5d2);
 wood(-.772,.959,0,.553,.027,.351,oak);plain(-.774,.988,-.049,.276,.014,.061,0xbdb7a5);plain(-.97,.991,-.049,.145,.024,.039,walnut);
 round(.949,.955,0,.121,.133,0x496777,.255);disc(.949,1.09,0,.23,0x324657);
 for(let i=0;i<6;i++)oval(.949+.141*cos(i*2.39),1.122+.036*(i%2),.122*sin(i*2.39),.067,.07,.07,'plain',i%2?0xa9a239:0xa93224,.059,6);
 at(-44.277,-2.61,west);wood(0,1.378,0,1.632,.045,.28,walnut);
 for(let i=-2;i<=2;i++){let x=i*.257;round(x,1.424,0,.074,.266,i%2?0xd4a056:0xc2ac90);round(x,1.686,0,.078,.044,ink)}
 // 3. Office: a desk with green glass lamp, open ledger and a small reading area.
 at(-39.716,-5.374);bound(2.843,1.84,1.091,0,-.256);
 flat(0,.016,-.057,4.361,4.449,'weave21',0xe8ecdb);table(0,0,2.786,1.175,.829);
 for(let i of [-1,1]){
  wood(.978*i,.049,0,.704,.728,.94,walnut);drawers(.978*i,.083,.469,.674,.631,4,oak,true)
 }
 flat(0,.832,0,1.674,.86,'friarLinen',0x37534c);book(-.95,.832,.189,.292,0x5b2b24);book(-.93,.904,.211,.246,0x8a6e43);
 for(let i of [-1,1]){
  plain(.147*i,.842,.091,.286,.043,.387,0xefe1ce);
  for(let j=0;j<12;j++)plain(.147*i,.886,-.056+j*.026,.214,.002,.003,0x7a736a)
 }
 plain(.441,.838,.21,.164,.015,.019,ink);round(.694,.836,-.186,.071,.153,0x936136);
 for(let i=-1;i<=1;i++)rod([.694,.918,-.186],[.694+i*.051,1.084,-.186+i*.033],.009,.008,'plain',i?ink:gold,.03,6);
 round(1.06,.83,-.177,.142,.049,brass,.107);round(1.06,.881,-.177,.021,.329,brass);
 for(const s of [-1,1]){
  const u=1.06+s*.181;
  rod([1.06,1.147,-.177],[u,1.16,-.177],.012,.011,'brass',brass,.077,8);
  rod([u,1.16,-.177],[u,1.231,-.139],.012,.011,'brass',brass,.079,8);
  rod([u,1.231,-.139],[u-.027*s,1.231,-.139],.017,.017,'brass',brass,.076,8);
 }
 const shade=(x,r,i)=>[1.06+x,1.194+r*sin(i*PI/14),-.139+r*cos(i*PI/14)];
 for(let i=0;i<14;i++){
   for(let [a,r,b,R] of [[-.168,.001,-.163,.086],[-.163,.086,-.14,.107],[-.14,.107,.14,.107],[.14,.107,.163,.086],[.163,.086,.168,.001]])
    quad(shade(a,r,i),shade(b,R,i),shade(b,R,i+1),shade(a,r,i+1),'plain',0x326450,.083+.077*sin(PI*i/14))
 }
 plain(1.06,1.184,-.139,.321,.011,.203,0xffdda3,.754);shadowLamp(1.06,1.166,-.123,.832,0xffb470,.31);
 at(-39.716,-6.215,west);chair(0,0,-1,0x75463b);
 bookcase(-43.559,-.761,east,3.633);bookcase(-36.438,-5.234,west,4.933);
 at(-36.238,.987,west);portrait(0,1.316,0,1.134,1.522,'saint2');
 sofa(-37.035,1.661,west,3.236,0x52736b);
 at(-38.468,1.668,west);bound(1.902,.818,.5);table(0,0,1.844,.779,.492);
 book(-.43,.492,.039,.249,0x814239);cup(.514,.495,-.068);candle(.087,.494,-.056,.197);
 at(-37.033,4.498);bound(.576,.576,1.257);plant(0,0,0,1.463);
 at(-42.629,8.324,north);bound(2.181,.675,.96);storage(0,0,2.139,.961,.632,3);lamp(0,.966,0);
 at(-39.815,-9.351);bound(4.349,.648,1.113);storage(0,0,4.268,1.11,.581,6);
 for(let i of [-1,1]){plant(i*1.705,1.113,.016,.627);book(1.089*i,1.116,0,.276,0x46534c)}
 // 4. Monastery hall. A transverse runner leads past the stairwell to reception.
 at(-43.492,18.733,east);quad([-1.144,.021,-6.315],[1.144,.021,-6.315],[1.144,.021,6.315],[-1.144,.021,6.315],'weave21',white,.082,1,5);
 at(-43.975,11.467);bound(4.286,1.121,1.086);
 wood(0,.048,0,4.182,.956,.924,walnut);wood(0,.993,0,4.284,.081,1.088);
 for(let i=-2;i<=2;i++){
  wood(i*.809,.158,.469,.762,.766,.046,oak);wood(i*.809,.207,.504,.67,.67,.03,walnut)
 }
 plain(0,.928,.504,4.147,.017,.04,brass);plain(0,.121,.5,4.147,.022,.04,brass);
 book(-.923,1.08,-.013,.32,0x723126);book(-.937,1.153,-.003,.292,0x924e32);
 candle(-1.635,1.08,.044,.208);lamp(1.686,1.081,-.13);
 round(.88,1.081,.162,.116,.032,0x554130);
 oval(.88,1.115,.162,.098,.098,.098,'plain',brass,.105,9);round(.88,1.205,.162,.017,.033,brass);
 at(-43.972,9.239);cross(0,1.356,0,1.553);
 for(let i of [-1,1])portrait(i*1.604,1.34,0,.838,1.312,i>0?'saint':'saint2');
 
 at(-50.137,11.31,east);bound(2.935,.738,.996);storage(0,0,2.872,.995,.649,4);plant(-.884,1.001,0,.815);candle(.791,1.001,0,.21);
 at(-36.787,10.049);bound(.647,.642,1.32);plant(0,0,0,1.652);
 at(-36.786,20.913);bound(.548,.525,1.168);plant(0,0,0,1.435);
 // 5 and 6. Guest rooms have opposite layouts and distinct coverlets.
 for(let [u,side,shade] of [[-47.6,-1,0x82423b],[-40.5,1,0x4d727c]]){
  at(u,25.342);flat(0,.017,0,1.659,2.448,'weave21',side<0?0xeed9b7:0x9ac4d4);
  const bx=u+side*2.073,bz=25.718;
  at(bx,bz);bound(1.41,2.334,1.091);
  for(let i of [-1,1])for(let j of [-1,1])wood(.591*i,0,1.028*j,.095,.35,.095,oak);
  wood(0,.334,0,1.326,.061,2.242,walnut);wood(0,.198,1.097,1.391,.893,.108,oak);
  wood(0,.283,1.026,1.282,.71,.041,walnut);
  edge29(0,.398,0,1.283,.206,2.126,.09,.04,'friarLinen',ivory);
  bedLinen16(1.323,.668,.546,-1.086,shade);bed37(1.323,.668,-1,shade);
  downPillow19(.604,.776,.503,.225);
  at(bx,24.033,north);bound(1.317,.648,.639);storage(0,0,1.283,.617,.572,2);
  lamp(.301,.622,0);book(-.278,.623,0,.237,0x6a2f28);
  const cupboard=side<0?-44.84:-43.16;
  wardrobe(cupboard,24.14,side<0?west:east);
  at(u,27.08,north);bound(1.784,.94,.829);table(0,0,1.718,.853,.804);
  book(-.494,.804,.032,.249,side<0?0x2d594d:0x732f24);candle(.558,.81,-.13,.168);
  at(cupboard,26.663,side<0?west:east);bound(1.186,.627,.803);storage(0,0,1.174,.793,.589,2);plant(0,.796,0,.675);
  at(side<0?-44.286:-43.714,26.663,side<0?west:east);cross(0,1.374,0,.814);
 }
 model=null
}


;

'use strict';
// Upper-storey furniture. All dimensions below are in metres above the gallery floor.
function furnishUpper(v45){
 const saved=model, F=4.3, both=[-1,1];
 function at(x,z,q=0){
  model=[x,F,z,Math.round(cos(q*PI/2)),Math.round(sin(q*PI/2))]
 }
 function hit(x,z,w,d,h){
  const [X,,Z]=xf([x,0,z]);solid(X,Z,model[3]?w:d,model[3]?d:w,h)
 }
 function oak(x,y,z,w,h,d,col=0xdab592){box(x,y,z,w,h,d,'wood',col,.044)}
 function gilt(x,y,z,w,h,d){box(x,y,z,w,h,d,'plain',gold,.135)}
 function ivory(x,y,z,w,h,d){box(x,y,z,w,h,d,'plain',0xf3e7d0,.078)}
 function cross(x,y,z,h,col=gold){
  box(x,y,z,h*.058,h,h*.044,'plain',col,.107);
  box(x,y+.649*h,z,h*.556,.062*h,.046*h,'plain',col,.118)
 }
 // Patterned wool carpets and an open book of chant.
 paint('upperRug',512,512,c=>{
  c.fillStyle='#75232a';c.fillRect(0,0,512,512);
  for(let bank=0;bank<2;bank++){
   c.save();if(bank){c.translate(512,0);c.scale(-1,1)}
   for(let [x,w,k] of [[0,71,'#a86845'],[4,63,'#321b20'],[10,50,'#5e3a32'],[14,42,'#1e2d38'],[20,30,'#8f613b'],[23,24,'#49231d'],[73,3,'#d1a96c'],[82,3,'#b67e53']]){
    c.fillStyle=k;c.fillRect(x,0,w,512)
   }
   for(let n=0;n<16;n++){c.save();c.translate(35,16+32*n);c.rotate(PI/4);c.fillStyle='#deb879';c.fillRect(-8,-8,16,16);c.fillStyle='#9f4f33';c.fillRect(-4,-4,8,8);c.restore()}
   c.restore()
  }
  for(let x of [126,256,386])for(let y of (x===256?[0,256,512]:[128,384])){
   c.save();c.translate(x,y);
   if(x!==256)c.scale(.41,.41);
   for(let k=0;k<8;k++){
    c.rotate(PI/4);c.strokeStyle='#b98155';c.lineWidth=4;c.fillStyle=k%2?'#4a1f22':'#293037';
    c.beginPath();c.moveTo(0,8);c.lineTo(31,59);c.lineTo(0,110);c.lineTo(-31,59);c.closePath();c.fill();c.stroke();
    c.fillStyle='#cf9b59';c.beginPath();c.ellipse(0,62,7,21,0,0,TAU);c.fill()
   }
   c.fillStyle='#d3b172';c.beginPath();c.arc(0,0,22,0,TAU);c.fill();c.restore()
  }
  for(let n=0;n<512;n+=2){c.fillStyle='rgba(50,27,19,.17)';c.fillRect(n,0,1,512);c.fillRect(0,n,512,1)}
 });
 organLettering32();
 swatch('upperMarian','surfaces',849,155,183,302);
 swatch('upperGilding','surfaces',656,128,39,269);
 swatch('upperAngel','surfaces',723,1,439,101);
 function rug(x,z,w,d,tint=white){
  let a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2;
  quad([a,.018,l],[b,.018,l],[b,.018,r],[a,.018,r],'weave21',tint,.092,1,max(1,Math.round(d/w*.76)));
  for(let v of [l,r]){box(x,.017,v,w,.004,.038,'plain',0xbca678);box(x,.017,v+.04*(v===l?1:-1),w,.005,.046,'plain',0x542324)}
 }
 function frame(x,y,z,w,h,mat){
  oak(x,y,z,w+.14,h+.14,.079,0x684939);
  if(mat.endsWith('17'))quad([x-w/2,y+h+.071,z+.043],[x+w/2,y+h+.071,z+.043],[x+w/2,y+.071,z+.043],[x-w/2,y+.071,z+.043],mat,white,.142,.871,.997,.129,.003);
  else wall(x,y+.071,z+.043,w,h,mat,white,.168);
  mitre19(x,y+.001,z+.041,w+.139,h+.139,1,[[0,0],[.017,.025,0xe2c188],[.035,.02,0x946843],[.061,.014,0x58372d],[.071,.029,0xe9c791]],'brass',.071);
  for(let i of both){gilt(x+i*(w*.5+.019),y+.034,z+.05,.031,h+.075,.041);gilt(x,y+.07+(i>0?h:0),z+.05,w+.06,.032,.041)}
 }
 function books(x,y,z,count,seed){
  const col=[0x6a3645,0x44503d,0x8c6437,0x314955,0x744132,0x483729];
  for(let n=0;n<count;n++){
   let u=x+n*.063,h=.206+.022*((n*3+seed)%5);
   captureProp15(u,y,z,2,()=>{box(u,y,z,.06,h,.192,'plain',col[(n+seed)%6],.034);
   gilt(u,y+h-.061,z+.098,.051,.009,.006)})
  }
 }
 function flowers(x,y,z){
  cyl(x,y,z,.075,.29,'plain',0x3e6872,.112,10,.123);
  cyl(x,y+.287,z,.128,.018,'plain',gold,.134,10);
  bouquet39(x,y,z,145)
 }
 function chest(){
  hit(0,0,2.38,.71,.9);
  oak(0,.085,0,2.273,.714,.604,0x846248);
  for(let i of [-1,0,1]){
   let x=.745*i;
   if(!i){
    oak(0,.146,.304,.705,.31,.047);
    field19(0,.176,.3275,.592,.244,1,.0185,0xb08765);pull19(0,.298,.346);
    registerCabinet(x,.469,.304,.705,.246,0xdab592,false);
    continue
   }
   oak(x,.146,.304,.705,.57,.047);field19(x,.203,.3275,.592,.438,1,.0185,0xaa7d58,'oak');
   pressKnob19(x+.222,.451,.346)
  }
  oak(0,0,0,2.326,.105,.647);gilt(0,.761,0,2.347,.029,.681);
  oak(0,.79,0,2.382,.089,.709,0xf5dbc1);
  books(-.917,.881,-.05,5,1);candle(.898,.884,.04,.205)
 }
 // Stair landing, connecting corridor and upper church hallway.
 at(-46,9.643);chest();frame(0,1.3,-.444,1.266,1.56,'upperMarian');
 
 at(-39.25,9.68);chest();flowers(.354,.888,-.029);
 
 at(-11.177,8.85,1);chest();
 at(-12.275,12);rug(0,0,1.374,12.25,0xf1dfbc);
 // Four modest cells with individual covers, bedside tables and writing desks.
 for(let j=0;j<4;j++){
  const m=-33.25+j*5.5,s=j%2?-1:1;
  at(m+s*1.72,20.70);
  hit(0,0,1.526,.835,2.265);
  oak(0,.08,0,1.412,2.096,.726,0x745240);
  oak(0,0,0,1.458,.155,.789);oak(0,2.156,0,1.526,.109,.842);
  for(let i of both){
   oak(i*.348,.182,.371,.676,1.919,.066);
   for(let [y,h] of [[.257,.557],[.896,1.1]])field19(i*.348,y,.404,.543,h,1,.0195,0xb38b66,'oak');
   pull19(i*.07,1.101,.404,true);
   for(let n=0;n<6;n++)oak(i*.348,1.542+n*.058,.434,.45,.033,.027,0x5f4636)
  }
  at(m-s*1.926,22.871,2);
  hit(0,0,1.166,2.18,.87);
  for(let i of both)for(let k of both)oak(i*.466,0,k*.904,.088,.342,.085);
  oak(0,.31,0,1.114,.084,2.07);oak(0,.285,-1.041,1.166,.651,.08);
  edge29(0,.384,0,1.077,.158,2.028,.082,.038,'friarLinen',0xefe9d8);
  let color=[0x476267,0x7e493e,0x746349,0x435267][j];
  let foot=.393-.033*j;
  bedLinen16(1.108,.58,foot-.807,1.012,color);bed37(1.108,.58,1,color);
  downPillow19(.542,-.75,.459,.229);
  at(m-s*1.926,24.49,-s);
  hit(0,0,.662,.625,.692);
  oak(0,.05,0,.598,.526,.556);oak(0,.566,0,.665,.072,.624,0xf8ddc0);
  oak(0,.09,.294,.512,.19,.04,0xa27b61);field19(0,.099,.314,.494,.172,1,.0125,0xac8669);pull19(0,.185,.3265);
  registerCabinet(0,.328,.294,.512,.19,0xa27b61,false);
  bedside29(0,.639,0,j===2);
  at(m-s*.56,25.785,2);
  hit(0,.271,1.824,1.34,1.08);
  edge29(0,.753,0,1.825,.077,.805,.045,.009,'wood',0xe8cda8);oak(0,.614,0,1.715,.141,.724);
  for(const i of both)for(const k of both)lathe29(i*.804,.002,k*.304,[[0,.029],[.033,.037],[.482,.044],[.508,.049],[.532,.039],[.632,.045]],'wood',0xb89272,.033,9);
  books(.277,.832,-.197,8,j);
  ivory(-.182,.832,.002,.221,.018,.291);
  seat29(0,.666,.51,j%2?0x755446:0x555f4a);
  at(m+s*2.554,23.939,s);frame(0,1.206,0,.682,.96,['gabriel17','michael17','paul17','joseph17'][j]);
  at(m-s*2.55,22.804,-s);cross(0,1.57,0,.71);
  at(m+.371*s,23.313);rug(0,0,1.324,2.854,[0xd2ccb0,0xb7d2ef,0xe6ddac,white][j])
 }

 // The chapel looks across the sanctuary. A low altar leaves a passage
 // behind it, keeping the large window clear of the wall decoration.
 at(-20.339,-18.5,-1);chest();
 at(-7.225,-21.89,1);
 frame(.02,1.032,0,1.114,1.899,'upperMarian');
 frame(3.246,1.032,0,1.071,1.899,'saint');
 oak(1.82,.991,.04,.143,2.173,.096,0x976346);
 oak(1.82,2.408,.04,1.058,.151,.093,0x976346);
 cross(1.82,1.055,.097,2.06);
 for(let n=0;n<28;n++){
  let a=n*PI/14,r=.535+.104*(n%2);
  rod([1.82+.198*sin(a),2.477+.198*cos(a),.107],[1.82+r*sin(a),2.477+r*cos(a),.09],.016,.005,'plain',gold,.181,4)
 }
 hoop(1.82,2.477,.108,.216,.012,gold,.222,24);
 // Small cabinet and sanctuary lamp beside the glass.
 hit(1.82,.271,1.145,.53,1.487);
 oak(1.82,.04,.252,1.011,.777,.445);oak(1.82,0,.252,1.075,.076,.476);
 oak(1.82,.81,.252,1.14,.083,.526,0xf4c799);
 gilt(1.82,.779,.252,1.113,.036,.513);
 for(let i of both){
  oak(1.82+i*.245,.107,.497,.455,.635,.045,0x916745);
  gilt(1.82+i*.061,.388,.523,.02,.094,.035)
 }
 oak(1.82,.89,.23,.49,.462,.304,0x714626);
 box(1.82,.931,.389,.405,.365,.027,'plain',0x584632,.096);
 for(let i of both){
  gilt(1.82+i*.207,.907,.401,.03,.403,.043);
  gilt(1.82,1.088+i*.194,.401,.438,.03,.043)
 }
 cross(1.82,.981,.418,.259);
 cyl(1.82,1.333,.23,.247,.111,'plain',gold,.108,14,.034);
 for(let y of [.892,1.313])gilt(1.82,y,.231,.525,.042,.335);
 cyl(1.436,.902,.329,.062,.141,'plain',0x90231d,.98,9,.059);
 glints.push([...xf([1.436,1.001,.329]),.699,0xff4b2c,.312]);
 pools.push([-7.62,-20.07,1,3.47,90,0]);
 at(-7.652,-18.50,1);
 // Runners, prayer benches and matching kneelers.
 rug(0,6.933,1.222,11.917);
 for(let i of both)for(let k=0;k<5;k++){
  let x=1.928*i,z=5.448+1.333*k;
  hit(x,z,2.102,.743,1.041);
  oak(x,.41,z,2.105,.075,.445);
  eased29(x,.485,z,1.96,.058,.401,'velvet',0xae998e,.024,.021);
  oak(x,.412,z+.206,2.03,.496,.065,0x966d50);
  eased29(x,.902,z+.22,2.115,.076,.163,'wood',0xd6ac87,.031,.021);
  eased29(x,.095,z-.31,2.035,.059,.139,'wood',0xbb9676,.029,.012);
  for(let q of both){
   const xx=x+q*.987;
   eased29(xx,.361,z,.109,.41,.511,'carvedOak',0xb99173,.025,.014);
   for(let p of [-1,1]){
    let Z=z+p*.194;
    lathe29(xx,.021,Z,[[0,.054],[.053,.052],[.148,.033],[.276,.041],[.302,.055],[.351,.054]],'wood',0xb88e6b,.021,8)
   }
   eased29(xx,.002,z,.137,.049,.551,'wood',0x967558,.015,.011);
   eased29(xx,.755,z,.144,.072,.571,'wood',0xcda683,.022,.021)
  }
 }
 hit(0,1.918,2.396,1.012,1.122);
 for(let i of both){
  eased29(i*.713,0,1.918,.39,.922,.608,'stone',0xf3dbbc,.093,.027);
  for(let y of [.008,.823])box(i*.713,y,1.918,.482,.105,.7,'stone',0xf3d8ad,.1);
  candle(i*.956,1.079,1.794,.239)
 }
 oak(0,.181,1.918,1.437,.646,.247,0xa9876a);
 cross(0,.275,2.067,.517);
 eased29(0,.93,1.918,2.38,.127,.994,'stone',0xffe6bd,.112,.021);
 ivory(0,1.057,1.918,2.39,.022,.981);
 wall(0,.892,2.418,2.388,.184,'cloth',white,.154);
 domestic21(1);
 furnishHalls45(1);model=null;activeFloor=1;stairLanding44();dressHall44();model=null;v45.scan();project29();upperMesh=flush({},false);
 // Raised choir instrument. Only the supports and the player console touch
 // the deck. Looking toward the nave, one sees under the full wind chest.
 at(0,16.365,2);
 for(let i of both)for(let k of both){
  let x=1.89*i,z=1.205*k;
  hit(x,z,.429,.435,2.344);
  oak(x,.088,z,.297,2.289,.303,0x89614a);
  for(let n of both){
   oak(x,.361,z+n*.156,.216,1.434,.034,0xecc697);
   oak(x+n*.156,.361,z,.034,1.434,.216,0xecc697);
   gilt(x+n*.087,.442,z+k*.177,.012,1.258,.011)
  }
  for(let [y,h,w] of [[0,.106,.423],[.101,.175,.365],[.268,.065,.406],[1.806,.093,.376],[1.908,.228,.427],[2.12,.071,.51]]){
   oak(x,y,z,w,h,w,0xc69257);eased29(x,y+h-.022,z,w+.005,.026,w+.005,'brass',0xc59451,.042,.006)
  }
  // Wooden haunches beneath the bearer beams.
  for(let [dx,dz] of [[-i,0],[0,-k]]){
   rod([x,1.865,z],[x+.54*dx,2.255,z+.54*dz],.069,.102,'wood',0xd6a16c,.07,6);
   for(let j=0;j<5;j++){
    let a=j*PI*.1,b=(j+1)*PI*.1;
    const p=t=>[x+dx*(.598-.436*cos(t)),1.717+.465*sin(t),z+dz*(.598-.436*cos(t))];
    rod(p(a),p(b),.036,.036,'plain',bronze,.097,6)
   }
  }
 }
 // Paneled underside with recessed fields and gilded rails.
 oak(0,2.258,0,4.365,.218,3.342,0xd19c68);
 for(let i of both){
  oak(i*1.89,2.166,0,.32,.11,3.223);
  oak(0,2.166,i*1.205,4.291,.11,.286);
  oak(0,2.203,i*1.616,4.396,.123,.082,0xc9894e);
  oak(i*2.155,2.203,0,.073,.123,3.232,0xc9894e);
  gilt(i*1.764,2.16,0,.028,.019,2.465);
  gilt(0,2.16,i*1.083,3.531,.019,.027)
 }
 for(let i of [-1,0,1]){
  oak(1.134*i,2.241,0,1.07,.049,1.974,0xb58560);
  for(let j of both){
   oak(1.134*i+j*.514,2.216,0,.046,.048,1.96);
   oak(1.134*i,2.216,j*.956,1.068,.048,.045)
  }
  for(let k=0;k<8;k++){
   let a=k*PI/4;
   rod([1.134*i,2.223,0],[1.134*i+.152*sin(a),2.223,.232*cos(a)],.015,.034,'plain',bronze,.133,5)
  }
  oval(1.134*i,2.215,0,.065,.043,.065,'plain',gold,.141,6)
 }
 for(let [y,h,w,d] of [[2.303,.086,4.494,3.462],[2.402,.256,4.311,3.326],[2.659,.094,4.49,3.46]]){
  oak(0,y,0,w,h,d,0xedc389);gilt(0,y+h-.017,0,w+.006,.029,d+.006)
 }
 // Rear access panels and louvers, visible on the way to the tower.
 oak(0,2.751,-.294,4.096,3.872,2.54,0x74523e);
 for(let i=-2;i<=2;i++){
  oak(.797*i,2.886,-1.577,.748,3.529,.041,0xc58a5b);
  oak(.797*i,2.99,-1.606,.623,3.32,.031,0x69402c);
  for(let j=0;j<11;j++)oak(.797*i,4.064+j*.195,-1.641,.564,.098,.092,0xc9a675);
  gilt(.797*i,3.835,-1.636,.617,.031,.034);
  gilt(.797*i+.219,3.302,-1.651,.034,.162,.062)
 }
 organSides32();
 for(let i of both){
  for(let j=-1;j<=1;j++){
   oak(2.064*i,2.891,.874*j-.242,.054,3.601,.82,0xdaaa7e);
   oak(2.098*i,2.999,.874*j-.242,.035,3.382,.693,0x92613c)
  }
 }
 oak(0,6.595,-.264,4.26,.105,2.687,0xedc18a);
 gilt(0,6.673,-.264,4.305,.051,2.722);
 // The curved show front projects over the nave rail.
 at(0,16.446,2);
 model[1]+=.8;
 oak(0,1.94,.634,4.159,3.89,1.24,0x49352f);
 wall(0,1.96,1.259,3.867,3.816,'wood',0x312422,.015);
  organCase32();
 // Two keyboards, stop tabs, foot pedals, an open hymnal and organ bench.
 at(0,13.42);
 hit(0,1.799,1.767,.985,1.363);
 hit(0,2.594,1.21,.432,.663);
 oak(0,.018,1.601,1.73,.114,.558);
 oak(0,.908,1.612,1.687,.35,.246);
 oak(0,1.229,1.611,1.736,.07,.27,0xebc692);
 gilt(0,1.287,1.612,1.751,.019,.286);
 oak(0,.104,1.579,1.693,.939,.506,0x866449);
 oak(0,.623,1.832,1.747,.075,.652);
 for(let n=0;n<22;n++){
  let x=(n-10.5)*.064;
  oak(x,.044,2.017,.041,.046,.638,0xf0cd91);
  if(![2,6].includes(n%7))oak(x+.032,.087,1.919,.025,.048,.41,0x362b26)
 }
 for(let j=0;j<2;j++){
  let y=.718+j*.116,z=2.084-j*.183;
  oak(0,y-.014,z,1.539,.073,.291,0x382928);box(0,y+.078,z-.093,1.444,.022,.021,'velvet',0xa13d30,.075);box(0,y+.021,z+.147,1.451,.006,.003,'brass',0xb48353,.05);
  for(let n=0;n<36;n++){
   let x=(n-17.5)*.04;
   eased29(x,y+.051,z,.038,.03,.203,'plain',n%5?0xefe1c9:0xe6d4ba,.087,.003);
   if(n<35&&![2,6].includes(n%7))eased29(x+.02,y+.082,z-.044,.021,.025,.113,'wood',0x44332f,.039,.004)
  }
  for(let i of both)oak(i*.765,y-.005,z,.069,.137,.279);
 }
 for(let i of both)for(let n=0;n<6;n++){
  let x=i*(.431+(n%3)*.116),y=1.037+.121*Math.floor(n/3);
  oak(x,y-.025,1.734,.098,.142,.19,0x754e3a);
  organStop32(x,y+.031,i<0?n:n+6)
 }
 oak(0,1.001,1.854,.743,.058,.191);
 organPages32();
 for(let i of both)oak(.474*i,0,2.594,.083,.585,.346);
 oak(0,.554,2.594,1.202,.059,.412);
 box(0,.613,2.594,1.152,.049,.374,'velvet',0xb6b8bf,.042);
 for(let i of both){
  oak(i*.815,.128,1.687,.052,.979,.686,0xecc088);
  gilt(i*.815,.941,1.689,.06,.021,.699)
 }
 // Brass reading lamp and its small pool of light below the case.
 cyl(-.536,1.307,1.628,.053,.025,'plain',bronze,.106,9);
 cyl(-.536,1.324,1.628,.013,.241,'plain',gold,.145,7);
 rod([-.536,1.563,1.626],[-.536,1.627,1.951],.013,.014,'plain',gold,.146,7);
 rod([-.724,1.597,1.961],[-.361,1.597,1.961],.047,.047,'brass',0xac7339,.051,14);for(const x of [-.725,-.361])oval(x,1.597,1.961,.018,.048,.048,'brass',0xb98442,.061,10);
 rod([-.699,1.564,1.963],[-.385,1.564,1.963],.023,.024,'plain',0xffda83,.926,7);
 glints.push([-.537,F+1.547,15.383,.549,0xffdc99,.23]);
 pools.push([0,15.385,1,2.316,133,0]);
 model=saved
}



// A permission sheet steals focus on several mobile browsers. Its result belongs
// to the room, not to the V-down event that requested it. Retain only muted input
// between presses. No stream is connected to the radio until an active press.
let input30=null;
function dropInput30(){
 const slot=input30;input30=null;stopTalking(true);clearReception39();
 if(party?.radio)party.radio.out.length=0;
 if(slot?.stream)for(const tr of slot.stream.getTracks()){tr.onended=null;tr.stop()}
}
function radioInput30(r){
 if(input30?.r===r){
  if(!input30.stream||input30.stream.getAudioTracks()[0]?.readyState==='live')return input30.request;
 }
 const previous=input30;
 if(previous?.stream)for(const t of previous.stream.getTracks()){t.onended=null;t.stop()}
 const slot=input30={r};
 slot.request=(async()=>{
  const stream=await navigator.mediaDevices.getUserMedia({video:false,audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false,channelCount:1}});
  for(const t of stream.getAudioTracks())t.enabled=false;
  const track=stream.getAudioTracks()[0];
  if(input30!==slot||party?.radio!==r||!track||track.readyState==='ended'){
   for(const t of stream.getTracks())t.stop();
   throw Error('Radio closed')
  }
  slot.stream=stream;
  track.onended=()=>{
   if(input30!==slot)return;
   if(micSession?.phone40)phoneAbort40('Mikrofón sa odpojil. Znova ho zapni v hovore.');
   else dropInput30()
  };
  if(!micSession&&mode==='play'&&!document.hidden&&!phoneJoined40())notice(touch?'Mikrofón je pripravený. Podrž vysielačku.':'Mikrofón je pripravený. Podrž V.',3);
  return stream
 })().catch(err=>{if(input30===slot)input30=null;throw err});
 return slot.request
}
// An independent title player: no suspended gameplay graphs, no overlapping scores.
let titlePlayer31,titleReady31=false,titleIntent31=true,titleTicket35=0,titlePending35=false;
// Keep one media element so the original playback permission, preference and
// browser-unlock listeners follow both scores. The previous request may still
// have a play() promise pending when the player switches weather.
function overture38(winter){
 return winter?'sfx14/winter38.mp3':'sfx14/storm38.mp3'
}
function weatherScore38(winter){
 const p=titlePlayer31;
 if(!p||p.dataset.season===String(+winter))return;
 ++titleTicket35;titlePending35=false;
 p.pause();p.dataset.season=String(+winter);
 p.src=overture38(winter);
 if(mode==='menu')titleSound31();
 icon45()
}
function titleSound31(enable=true){
 const p=titlePlayer31;
 if(!p)return;
 if(!enable||!titleIntent31||mode!=='menu'||document.hidden||audio.muted||vigil30.volume<=0){
   titleTicket35++;titlePending35=false;
   p.pause();
   if(!enable&&p.currentTime)try{p.currentTime=0}catch{}
   icon45();return
 }
 p.volume=.8*vigil30.volume;
 if(!p.paused||titlePending35)return;
 const request=++titleTicket35;
 titlePending35=true;
 const settle=()=>{if(request===titleTicket35){titlePending35=false;icon45()}};
 // Browsers without prior audio permission reject this until the first gesture.
 try{Promise.resolve(p.play()).then(settle,settle)}catch{settle()}
}
function icon45(){
 const b=$('title31'),yes=!!titlePlayer31&&!titlePlayer31.paused&&titleIntent31;
 b.setAttribute('aria-pressed',String(yes));
 b.title=yes?'Zastaviť hudbu v ponuke':'Prehrať hudbu v ponuke';
 b.setAttribute('aria-label',b.title)
}
function setupTitle31(){
 if(titleReady31||typeof Audio!=='function')return;
 titleReady31=true;
 const b=$('title31'),p=titlePlayer31=new Audio();
 p.preload='auto';p.loop=true;
 p.dataset.season=String(+winter26);p.src=overture38(winter26);
 p.onplaying=()=>{if(mode!=='menu'||audio.muted||!titleIntent31||document.hidden)p.pause();icon45()};
 p.onpause=icon45;
 p.onerror=()=>{titlePending35=false;icon45()};
 b.onclick=()=>{
   if(mode!=='menu')return;
   titleIntent31=p.paused||!titleIntent31;
   if(titleIntent31){
    if(audio.muted)$('audio').click();
    if(vigil30.volume===0){$('music30').value=45;$('music30').oninput()}
   }
   titleSound31();icon45()
 };
 const unlock=e=>{
   if(mode==='menu'&&p.paused&&titleIntent31&&!b.contains(e.target)&&!$('audio').contains(e.target))titleSound31()
 };
 for(const name of ['pointerdown','pointerup','keydown','touchend','click'])document.addEventListener(name,unlock,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>titleSound31());
 window.addEventListener('pagehide',()=>titleSound31(false));
 window.addEventListener('pageshow',()=>titleSound31());
 icon45();titleSound31()
}

function sealed31(){return !cryptState?.open30||time-cryptState.movedAt31<1.64}
function drawSeal31(){
 const u=cryptState?.open30?clamp((time-cryptState.movedAt31)/1.99):0;
 if(u>=1||!Number.isFinite(u))return;
 if(u>0){
  const t=clamp((u-.11)/.89),ease=t*t*(3-2*t);
  gl.uniform3f(loc.slide31,1.681*ease,.0022*sin(102*u)*sin(PI*u),.155*clamp(u*8))
 }
 draw(cryptPortal.mesh);
 if(u>0)gl.uniform3f(loc.slide31,0,0,0)
}
function moveStone31(){
 if(!player||distance(-4.62,18.55)>26||!readyAudio26())return;
 const bus=soundPoint26({x:-4.62,z:18.55,f:0}),ctx=audio.c;
 const socket=stage26.points.find(p=>p.bus===bus);
 if(socket)socket.until=time+3.69;
 const buf=rec14.stone31;
 if(buf){
   const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=buf;g.gain.value=.93;
   src.connect(g);g.connect(bus.input);src.start();src.onended=()=>{src.disconnect();g.disconnect()}
 }else{
   cue26(bus,'stone',.74,.69);cue26(bus,'stone',.85,.64,1.94)
 }
 const now=ctx.currentTime;
 audio._air(bus,now+.18,153,1.92,.37,.76,.26,83);
 audio._air(bus,now+.35,697,1.4,.109,.52,.36,324)
}

let vigil30={volume:.55};
function scoreControl30(){
 const el=$('music30');if(!el)return;
 try{const raw=localStorage.getItem('kostolnik.music30');if(raw!==null&&isFinite(+raw))vigil30.volume=clamp(+raw/100)}catch{}
 el.value=Math.round(100*vigil30.volume);
 setupTitle31();el.oninput=()=>{vigil30.volume=clamp(+el.value/100);titleSound31();try{localStorage.setItem('kostolnik.music30',String(el.value))}catch{}}
}
function beginScore30(){
 const c=audio.c;
 if(!c||!audio.out||typeof fetch!=='function')return;
 if(vigil30.c!==c)vigil30={c,volume:vigil30.volume};
 const mix=vigil30;mix.at=-1;mix.lastChase=-80;
 for(const id of ['advent','gale']){
  if(!winter26){
   // A previous winter round may have left two long, silent loops.
   if(typeof decodeClip52==='function'&&touch&&mix[id]){
    mix[id].src?.stop();mix[id].src?.disconnect();delete mix[id];
    if(id==='gale'&&rec14.glass45)delete rec14.glass45.gale
   }
   continue
  }
  if(mix[id])continue;
  const bus=mix[id]={};
  fetch(id==='advent'?'sfx14/advent31.mp3':'sfx14/gale30.mp3').then(r=>{if(!r.ok)throw Error(id);return r.arrayBuffer()})
  .then(buffer=>typeof decodeClip52==='function'?decodeClip52(c,buffer):c.decodeAudioData(buffer)).then(buf=>{
   if(vigil30!==mix||mix[id]!==bus)return;
   const n=Math.floor(buf.sampleRate*(id==='gale'?2.1:1.55)),end=buf.length-n;
   for(let j=0;j<buf.numberOfChannels;j++){
    const a=buf.getChannelData(j);
    for(let i=0;i<n;i++){const u=i*PI/(2*n);a[i]=a[i]*sin(u)+a[end+i]*cos(u)}
   }
   const src=c.createBufferSource(),gain=c.createGain(),low=c.createBiquadFilter();
   low.type='lowpass';low.frequency.value=id==='gale'?500:17500;low.Q.value=-3;
   src.buffer=buf;src.loop=true;src.loopEnd=end/buf.sampleRate;gain.gain.value=0;
   src.connect(low);low.connect(gain);if(id==='gale')outsideBus45(c,gain,'gale');else gain.connect(audio.out);
   Object.assign(bus,{level:gain.gain,cut:low.frequency,src});src.start(0,0)
  }).catch(()=>{if(mix[id]===bus)delete mix[id]})
 }
}
function soundscape30(silent){
 const m=vigil30;if(!m.c)return;
 const t=m.c.currentTime;
 if(!silent&&t-m.at<.092)return;
 m.at=t;
 const quiet=silent||mode!=='play'||!player,voice=radioActive||radioUntil>performance.now();
 const outside=!quiet&&winter26&&!inCrypt(player.x,player.z,player.floor);
 if(m.gale?.level){
  const wet=outside?rainLevel14:0,gust=.86+.19*sin(time*.8)+.09*sin(time*1.63);
  m.gale.level.setTargetAtTime((wet>0?.019+wet*(.532+.337*panes45.port):0)*gust*(voice?.75:1),t,quiet?.06:.32);
  m.gale.cut.setTargetAtTime(15600,t,.25)
 }
 if(m.advent?.level){
  const chased=!quiet&&(squad42.some(g=>g.mode==='chase'));
  if(chased)m.lastChase=time;
  const tension=clamp(1-(time-m.lastChase)/6),intro=clamp((21-time)/10);
  const target=quiet||!winter26||trackOn24()?0:m.volume*(voice?.19:1)*(player.hidden?.085:.19+.18*intro+.251*tension);
  m.advent.level.setTargetAtTime(target,t,!target?.062:voice?.13:chased?.48:1.04);
  m.advent.cut.setTargetAtTime(quiet?900:player.hidden?1470:4800+11900*max(intro,tension),t,.65)
 }
}


// Snow lying on stone is a low mesh with a feathered, scalloped edge.
// Keep it separate from floor collision and the old park atlas.
let drifts30,casements30={};
let snowPlot32;
function snowOutside30(warmOnly=false){
 if(!drifts30&&snowPlot32){
  const {trees,beds}=snowPlot32, before=batch,transform=model,swap=streaming;
  batch={};model=null;streaming=false;
  const skin='snowpack32';
  tex[skin]=tex.plain;sheen[skin]=-4;
  const mask=document.createElement('canvas'),W=mask.width=540,H=mask.height=644;
  const ctx=mask.getContext('2d',{willReadFrequently:true});
  ctx.scale(12,12);ctx.translate(18,33);
  winterPaths32(ctx);
  ctx.lineJoin=ctx.lineCap='round';
  for(let i=0;i<10;i++){
   ctx.lineWidth=2.84-.187*i;
   ctx.strokeStyle='rgb('+(15+i*26)+',0,0)';ctx.stroke()
  }
  const path=ctx.getImageData(0,0,W,H).data;
  mask.width=mask.height=1;
  const bell=x=>{x=max(0,1-x*x);return x*x};
  // Use one coherent field instead of intersecting strips. The UV channels
  // carry compaction and local shade. The snow texture runs in world space.
  const order=[0,1,2,0,2,3];
  // Sample the actual triangles once when the snow is baked, including
  // drifts on the benches. Never retain the terrain buffers to place keys.
  const outdoor42=keySites.filter(site=>site[0]===5);
  function support42(a,b,c,site){
   const u=b[0]-a[0],v=b[2]-a[2],p=c[0]-a[0],q=c[2]-a[2];
   const det=u*q-v*p;
   if(abs(det)<1e-10)return;
   const x=site[2]-a[0],z=site[4]-a[2],s=(x*q-z*p)/det,t=(z*u-x*v)/det;
   if(s>=-1e-6&&t>=-1e-6&&s+t<1.000001)
    site[6]=max(site[6]||site[3],a[1]+(b[1]-a[1])*s+(c[1]-a[1])*t)
  }
  const face=(a,b,c,d)=>{
   const A=xf(a),B=xf(b),C=xf(c),D=xf(d);
   const x0=Math.min(A[0],B[0],C[0],D[0]),x1=Math.max(A[0],B[0],C[0],D[0]);
   const z0=Math.min(A[2],B[2],C[2],D[2]),z1=Math.max(A[2],B[2],C[2],D[2]);
   for(const site of outdoor42)if(site[2]>=x0&&site[2]<=x1&&site[4]>=z0&&site[4]<=z1){
    support42(A,B,C,site);support42(A,C,D,site)
   }
   quad(a,b,c,d,skin,white,.017);
   normals29(skin,a.n,b.n,c.n,d.n);
   const list=batch[skin],parts=[a,b,c,d];
   let k=list.length-66;
   for(const i of order){
    list[k]=parts[i].pack;list[k+1]=parts[i].shade;k+=12
   }
  };
  function snow(x,z){
   const x0=x+.12*sin(z*2.35)+.052*sin(z*5.61+x*1.52);
   const z0=z+.091*sin(x*2.85)+.055*cos(x*5.23+z*2.16);
   const packed=path[4*(W*Math.round((z0+33)*12)+Math.round((x0+18)*12))]/249;
   const field=.042*sin(x*.93+z*1.37)+.021*cos(x*2.84-z*.71)+.011*sin(x*4.78+z*3.13);
   const gate=bell((z-16.5)/1.86)*bell((x-7)/2.23);
   const stair=bell((x+11.26)/2.22)*bell((z+23.8)/2.53);
   const wall=min(x-(z< -23.8?-17:z< -10?5.27:7.28),x<5?-23.92-z:99);
   const fence=min(25-x,z+31.4,18.85-z,abs(x-8.96)+(max(8-z,0)),abs(z-8)+max(0,8.96-x));
   const edge=bell((wall-.28)/1.62),pile=bell((fence-.49)/1.64);
   let h=.209+field+.045*cos(x*.61-z*.66)+(.248+field)*edge+(.304-field)*pile;
   let shade=1-.28*bell(wall/1.04)-.23*bell(fence/.86);
   h=mix(h,.042+field*.18+.019*(1-packed),packed);
   h+=.054*bell((packed-.34)/.32);
   for(const [a,b,size] of trees){
    const u=x-a,v=z-b;
    if(abs(u)>3||abs(v)>3)continue;
    const r=(u*u+v*v);
    const lee=bell(((u-.312)**2+(v+.19)**2)/2.41);
    h+=.022*size*lee*(1-.41*packed)+.064*bell(r/.5);
    shade*=1-.485*bell(r/.61)-.198*bell(r/4.44)
   }
   const contact=(u,v,w,d)=>{
    u=max(0,abs(u)-w*.5);v=max(0,abs(v)-d*.5);
    const r=u*u+v*v;
    if(r>1.3)return;
    h+=.098*bell(r/.74);
    shade*=1-.396*bell(r/.411)-.124*bell(r/1.3)
   };
   for(const [a,b,w,d] of beds)contact(x-a,z-b,w,d);
   for(const [a,b,dx] of parkSeats23)contact(x-a,z-b,dx?.58:1.9,dx?1.9:.58);
   contact(x-15,z+7,2.1,1.49);
   contact(x-11.59,z-12.16,.83,.97);
   contact(x-12.54,z-13.27,.91,.94);
   contact(x-calvary59[0],z-calvary59[1],1.38,1.4);
   // Grade the snow down at the foot of the kerb, and through the
   // breakable rail. Avoid a wall of snow in the lane through the turf.
   const entry=bell((z-8)/4.3)*bell((x-19.35)/4.9);
   h=mix(h,.079+.026*field,entry);
   h=mix(h,.146+field*.18,bell((25-x)/.74));
   h=mix(h,.12+field*.17,bell((18.85-z)/.79));
   h=mix(h,.025,max(stair,gate));h=min(.598,max(.022,h));
   const p=[x,h,z];p.pack=packed;p.shade=shade;
   return p
  }
  // Match row edges exactly across all three terraces, and cap the open
  // perimeter so neither the tower nor the windows see below the surface.
  let prev=null;
  const levels=[[-31.4,-23.8,23,0],[-23.8,-10,42,66],[-10,18.85,87,72]];
  const skirt=(a,b)=>{
   quad(a,b,[b[0],-.033,b[2]],[a[0],-.033,a[2]],skin,white,.01,0,.37,0,.85)
  };
  function join(r){
   const A=r.prev,B=r.next;
   for(let i=r.first;i<r.length;i++){
    const p=r[i],a=r[i-1]||p,b=r[i+1]||p,c=A&&A[i]||p,d=B&&B[i]||p;
    p.n=[(a[1]-b[1])/(b[0]-a[0]),1,(c[1]-d[1])/max(.001,d[2]-c[2])];
    if(i>r.first&&A)face(A[i-1],A[i],r[i],r[i-1]);
    if(i>r.first&&(!B||B.first>=i))skirt(r[i-1],p);
    if(i>r.first&&!A)skirt(r[i-1],p)
   }
   if(A){skirt(A[r.first],r[r.first]);skirt(A[126],r[126]);A.next=r.prev=null}
  }
  for(const [a,b,n,start] of levels){
   for(let j=prev?1:0;j<=n;j++){
    const z=a+(b-a)*j/n,row=[];row.first=start;
    for(let i=start;i<=126;i++)row[i]=snow(-17+i/3,z);
    if(prev){row.prev=prev;prev.next=row;join(prev)}
    prev=row
   }
  }
  join(prev);
  // Crusts curl over the back of each seat, thicker against the backrest.
  // A soft scallop replaces the knife-edge outline of a white rectangular box.
  function cap(x,y,z,w,d,h,phase=0){
   let prior;
   const n=max(5,Math.ceil(w/.207)),m=d>.4?7:4;
   for(let i=0;i<=n;i++){
    const row=[],u=i/n,k=phase+u*5.06;
    for(let j=0;j<=m;j++){
     const v=j/m,a=u*2-1,b=v*2-1;
     const f=(1-a**6)*(1-b**4);
     const ripple=.89+.12*sin(k*2.28+v*1.7)+.062*cos(k*4.1-v*4.84)-.098*b;
     const p=[x+w*.5*a*(1-.02*b**4),y-.01+h*sqrt(f)*ripple,z+d*.5*b*(1-.04*a**6)];
     p.n=[h*7*a**5/w,max(.088,sqrt(f)),h*5*b**3/d];
     p.pack=0;p.shade=.81+.18*f;
     row.push(p);
     if(i&&j)face(prior[j-1],row[j-1],p,prior[j])
    }
    prior=row
   }
  }
  for(const [x,z,dx,dz] of parkSeats23){
   model=[x,0,z,dz,-dx];
   cap(0,.506,.013,1.983,.562,.118,x);
   cap(0,.999,-.345,1.98,.094,.084,z);
   for(const j of [-.792,.792])cap(j,.719,-.014,.089,.485,.053,x+j);
  }
  model=null;
  for(const [x,z,w,d] of beds)cap(x,.288,z,w+.055,d+.056,.215,x);
  model=[12.16,0,12.76,.741,.671];
  cap(-.714,1.936,0,.648,.588,.232,5);
  cap(.714,2.211,0,.755,.665,.134,6);
  model=[calvary59[0],0,calvary59[1],.28,-.96];
  cap(0,1.448,0,1.084,.968,.083,3);
  cap(0,3.655,.012,1.683,.187,.075,6);
  cap(0,4.465,0,.179,.168,.061,7);
  model=null;
  drifts30=flush({},false);
  streaming=swap;model=transform;batch=before
 }
 if(drifts30&&!warmOnly)draw(drifts30)
}
function snowSills30(){
 const n=touch||light34()?14:32;
 for(const {x,y,z,c,s,w,h,sill} of nightWindows){
  model=[x,y+sill,z,c,s];
  for(let b of [0,.621]){
   let last,normals;
   const height=u=>{
    const p=.5-u,q=x*.79+z*1.103+b*2.11+u*5.26;
    const peak=.66+.15*sin(2*q)+.103*cos(q*5.79)+.055*sin(q*9.5)+p*p*1.39+p*(c*.39+s*.21);
    return Math.max(.028,peak*h*(b?.032:.063));
   };
   for(let i=0;i<=n;i++){
    const u=i/n,v=(.5-u)*(w-.094),k=height(u),g=h*b+.037;
    const slope=(height(u+.011)-height(u-.011))/((w-.094)*.022);
    const row=[[v,g+k,.1595],[v,g+k*.944,.179],[v,g+k*.734,.193],[v,g+k*.239,.206],[v,g,.213]];
    const ns=[[slope,1,.05],[slope*.87,.78,.62],[slope*.52,.48,.95],[slope*.16,.23,1],[0,-.29,.89]];
    if(last)for(let j=0;j<4;j++){
     quad(row[j],last[j],last[j+1],row[j+1],'plain',[0xd3dce6,0xc0cddb,0xaabdd0,0x8292ae][j],.10-j*.016);
     normals29('plain',ns[j],normals[j],normals[j+1],ns[j+1]);
    }
    last=row;normals=ns
   }
  }
 }
 model=null
}


// Local elevations are shared by player, co-op models and guards. Both
// the sloping route and the level landing belong to the ground storey.
function pulpitHeight30(x,z){
 if(z>=-6.64||z< -11.08||x< -5.34||x> -3.08)return 0;
 if(z> -9.1)return x< -4.5?2*clamp((-z-6.64)/2.46):0;
 return z> -9.79&&x< -3.3||hypot(x+3.843,z+10.24)<.85?2:0
}

function buildPulpit30(){
 // Close the eastern return of the sanctuary with real masonry. The
 // outdoor cornice alone disappears when the garden mesh is culled.
 box(6.059,-.012,-10.045,2.184,9.24,.284,'plaster',0xd7b99f,.044);
 for(const side of [-1,1]){
  model=[side*5.746,0,-9.873,1,0];
  const base=0xd4b89d;
  for(const [y,h,d,c] of [[0,.375,.223,0xb29679],[.37,.034,.185,0x765540],[.404,.06,.231,base],[.464,.038,.16,0xe8c5a1],[7.95,.104,.21,base],[8.045,.243,.253,0xe3c7b1]])
   box(0,y,-.04,1.215,h,d,'stone',c,.048);
  for(const i of [-1,1]){
   box(i*.458,.496,-.024,.071,7.46,.146,'plaster',base,.06);
   box(i*.422,.498,.024,.021,7.45,.063,'plaster',0xffe6be,.069)
  }
  for(const y of [.687,5.193]){
   const h=y>2?2.54:4.21;
   mitre19(0,y,.001,.773,h,1,[[0,0],[.018,.034,0xe6c79c],[.037,.021,0xb37752],[.046,.028,0xffe0b0],[.073,0,base]],'plaster',.049);
   wall(0,y+.045,.003,.661,h-.092,'plaster',0xffebcb,.047);
  }
  model=null
 }

 // A fitted marble basket with a timber floor, cut open onto an oak
 // landing. The scallops, ribs and turned candle-like posts have depth
 // on both faces, including when viewed from inside the pulpit.
 const X=-3.843,Z=-10.24,oak=0x9a663f,ebony=0x583622,br=0xf9cd82,old=0xbc864c,
      stone=0xb9c7bc,deep=0x8c9393,p=(i,r,y)=>[X+r*cos(i*PI/10),y,Z+r*sin(i*PI/10)];
 const metal=(a,b,r,s=r,c=br)=>rod(a,b,r,s,'brass',c,.105,7);
 const turned=(x,y,z,profile,m='brass',c=br,n=12)=>lathe29(x,y,z,profile,m,c,.083,n);
 const rim=(a,b,profile,m,col)=>{
  for(let k=a;k<b;k++){
   let [r,y]=profile[0];
   for(let j=1;j<profile.length;j++){
    const [R,Y,C]=profile[j];
    quad(p(k,r,y),p(k+1,r,y),p(k+1,R,Y),p(k,R,Y),m,C||col,.074,(k+1)/6,Y,k/6,y+.003*(y===Y));
    y=Y;r=R;
   }
  }
 };
 const P=[
  [.32,.005],[.327,.105],[.227,.146],[.24,.22],[.17,.339],[.152,.85],
  [.19,1.05],[.286,1.141],[.325,1.27],[.416,1.47],[.581,1.667],[.757,1.762],[.861,1.799],[.87,1.881],[.831,1.941],[0,1.941]
 ];
 rim(0,20,P,'serpentine32',stone);
 for(let [r,y,h] of [[.23,.207,.029],[.167,.835,.058],[.31,1.13,.061],[.855,1.783,.044],[.857,1.914,.033]])
  rim(0,20,[[r-.061,y],[r,y],[r+.015,y+h*.63,old],[r,y+h],[r-.06,y+h]],'brass',br);
 for(let i=0;i<20;i++){
  const face=[X,2,Z];
  quad(p(i,.841,2),p(i+1,.841,2),face,face,'wood',oak,.044,.27,1.3,0,.2);
  if(i%2===0){
   let last=p(i,.197,1.052);
   for(const [r,y] of P.slice(7,12)){const next=p(i,r+.026,y);metal(last,next,.024,.035);last=next}
  }
 }
 rim(0,20,[[.837,1.927],[.844,2]],'wood',ebony);
 rim(8,23,[[.676,2],[.774,1.982],[.778,2.78],[.679,2.794],[.676,2]],'serpentine32',stone);
 rim(8,23,[[.664,2.724],[.824,2.724],[.866,2.773],[.828,2.814],[.651,2.816],[.664,2.724]],'serpentine32',deep);
 rim(8,23,[[.651,2.806],[.829,2.806],[.848,2.85],[.824,2.878],[.652,2.878],[.631,2.85],[.651,2.806]],'wood',oak);
 for(let [r,y,h] of [[.806,1.987,.061],[.799,2.084,.025],[.8,2.664,.021],[.84,2.712,.035],[.854,2.805,.026]])
  rim(8,23,[[r-.055,y],[r,y],[r+.013,y+h*.47,old],[r-.004,y+h],[r-.07,y+h]],'brass',br);
 for(let i=9;i<=23;i+=2){
  const [a,y,b]=p(i,.778,2);
  turned(a,y,b,[[.012,.07],[.108,.073],[.161,.046],[.594,.041],[.627,.053],[.66,.08],[.709,.081]]);
  if(i===23){
   quad(p(i,.675,2),p(i,.825,2),p(i,.825,2.879),p(i,.675,2.879),'brass',old,.085);
   continue
  }
  const theta=(i+1)*PI/10;
  model=[X+.774*cos(theta),2.365,Z+.774*sin(theta),sin(theta),-cos(theta)];
  // Carved cartouches with a convex oval, a foil cross and paired leaves.
  const gem=(t,r,d)=>[.133*r*cos(t),.203*r*sin(t),d];
  for(let j=0;j<20;j++){
   const t=j*PI/10,T=t+PI/10;
   quad(gem(t,1.08,.005),gem(T,1.08,.005),gem(T,.916,.038),gem(t,.916,.038),'brass',j%3?br:old,.096);
   quad(gem(t,.917,.036),gem(T,.917,.036),gem(T,0,.054),gem(t,0,.054),'velvet',0x943031,.033)
  }
  metal([0,-.116,.061],[0,.124,.061],.013);
  metal([-.068,.036,.061],[.068,.036,.061],.013);
  for(const j of [-1,1]){
   const a=[j*.071,-.175,.028],b=[j*.176,-.116,.059],c=[j*.158,.014,.042];
   metal(a,b,.011,.029);metal(b,c,.03,.004);
   metal([j*.115,.105,.041],[j*.172,.208,.035],.034,.006)
  }
  model=null
 }
 // Canopy and its carved back stanchions, open to the nave.
 for(let i of [9,13]){
  const [a,y,b]=p(i,.71,2.85);
  turned(a,y,b,[[0,.087],[.185,.074],[.24,.048],[2.219,.044],[2.308,.094],[2.427,.105]],'serpentine32',deep);
  for(const h of [2.91,5.08])cyl(a,h,b,.081,.107,'brass',br,.105,10,.075)
 }
 rim(0,20,[[0,5.128],[.96,5.128],[.987,5.205],[.894,5.28],[.952,5.423],[1,5.467],[.96,5.527],[.82,5.539],[.64,5.616],[.29,5.892],[.078,6.12],[0,6.13]],'serpentine32',deep);
 for(let i=0;i<20;i++){
  metal(p(i,.066,5.11),p(i,.863,5.11),.014,.009);
  for(const [r,y] of [[.966,5.13],[.912,5.277],[1,5.485]])metal(p(i,r,y),p(i+1,r,y),.033,.033);
  if(!(i%2)){
   metal(p(i,.94,5.548),p(i,.295,5.923),.059,.024);
   oval(...p(i,.95,5.062),.041,.079,.041,'brass',br,.101,8)
  }
 }
 oval(X,5.116,Z,.151,.093,.151,'brass',br,.117,12);
 metal([X,6,Z],[X,6.628,Z],.034);
 metal([X-.178,6.456,Z],[X+.178,6.456,Z],.032); pulpitCarving32(X,Z);

 // Stock, handrail and tread nosings along the return stair.
 const cx=-4.921,H=2/12,D=2.46/12,
 step=(x,i,h=0)=>[x,H*i+h,-6.64-D*i];
 for(let i=0;i<12;i++){
  const z=-6.64-D*(i+.5),y=H*(i+1);
  box(cx,0,z,.81,y-.049,D+.004,'carvedOak',ebony,.047);
  eased29(cx,y-.053,z+.009,.858,.053,D+.023,'wood',oak,.052,.009);
  box(cx,y-.043,z+D*.5+.021,.716,.012,.007,'brass',br,.06)
 }
 box(-4.313,0,-9.448,2.013,1.89,.696,'wood',ebony,.039);
 eased29(-4.314,1.883,-9.444,2.047,.113,.72,'wood',oak,.061,.018);
 // Inset panels, a stringshelf and a scrolled end below the landing.
 for(const [x,z,c,t,w] of [[-3.307,-9.45,0,-1,.661],[-3.889,-9.098,1,0,1.142]]){
  model=[x,0,z,c,t];
  for(let y of [.185,.965]){
   const h=y>.25?.749:.661;
   mitre19(0,y,.003,w-.091,h,1,[[0,0],[.025,.028,0xcd9369],[.051,.011,0x563925],[.083,.014,0xc17a43]],'wood',.056);
   wall(0,y+.082,.013,w-.248,h-.164,'carvedOak',0x94613c,.043)
  }
  for(const [y,m] of [[.056,'wood'],[1.764,'wood'],[1.809,'brass']])box(0,y,.012,w,m==='wood'?.046:.014,.049,m,m==='wood'?oak:old,.045);
  model=null
 }
 function spindle(a,b,main){
  let [x,y,z]=a;
  const r=main?.055:.031;
  cyl(x,y,z,r,b-y,'wood',main?ebony:oak,.051,9,r*.89);
  for(let v of [y+.125,b-.134])cyl(x,v,z,r*1.21,.066,'brass',old,.083,8,r);
  if(main)oval(x,b+.043,z,.071,.088,.071,'brass',br,.11,9)
 }
 const A=-5.321,B=-4.522;
 for(let x of [A,B]){
  for(let i=0;i<=12;i++)spindle(step(x,i),H*i+.848,i%6===0);
  rod(step(x,0,.856),step(x,12,.856),.051,.051,'wood',oak,.068,10);
  metal(step(x,0,.814),step(x,12,.814),.019);
  solid(x,-7.87,.084,2.46,3.02)
 }
 rod([A,2.856,-9.1],[A,2.856,-9.779],.049,.049,'wood',oak,.066,10);
 rod([B,2.856,-9.1],[-3.315,2.856,-9.1],.049,.049,'wood',oak,.066,10);
 rod([-3.315,2.856,-9.1],p(23,.76,2.856),.049,.049,'wood',oak,.066,10);
 for(let i=1;i<=6;i++)spindle([B+i*(1.205/6),2,-9.1],2.855,i===6);
 for(let i=1;i<=3;i++)spindle([A,2,-9.1-i*.227],2.855,i===3);
 solid(A,-9.447,.08,.725,3.02);
 solid(-3.921,-9.1,1.257,.08,3.02);
 solid(-3.315,-9.407,.09,.665,3.02);
 // Short runs approximate the curved rail for the 2D collision grid.
 for(let i=8;i<23;i++){
  const [x,,z]=p(i,.705,2),[u,,v]=p(i+1,.705,2);
  solid((x+u)*.5,(z+v)*.5,abs(x-u)+.038,abs(z-v)+.038,3.02)
 }
}

// Continuous limewashed fields with a stone kick, a rounded fillet and
// an aged wash near the tiled floor. No interrupted horizontal trim.
function milkTextures32(){
 if(tex.milk32)return;
 vestrySurfaces33();
 sheen.milk32=61;
 sheen.vestryTile32=2;
 // Broad lime wash with a fine, optically separate tooth in the finish.
 paint('milk32',512,512,(c,w,h)=>{
  c.fillStyle='#efece5';c.fillRect(0,0,w,h);
  if(images.workshop){c.globalAlpha=.3;c.drawImage(images.workshop,27,17,556,556,0,0,w,h)}
  c.globalAlpha=1;wallAges33(c,w,h);
  const a=c.getImageData(0,0,w,h),p=a.data;
  let seed32=4913; const random=()=>((seed32=Math.imul(seed32,16807)>>>0)/4294967296);
  for(let i=0;i<p.length;i+=4){
   let d=(random()+random()-1)*12;
   if(random()<.007)d-=21;
   p[i]+=d;p[i+1]+=d;p[i+2]+=d
  }c.putImageData(a,0,0);
 });mirror17();
 // Kiln variations on a square ceramic floor. Hairline joints and chipped bevels.
 paint('vestryTile32',768,768,(c,w,h)=>{
  c.fillStyle='#534a42';c.fillRect(0,0,w,h);
  const p=192;
  for(let i=0;i<16;i++){
   c.save();c.translate((i%4+.5)*p,(Math.floor(i/4)+.5)*p);c.rotate((i%4)*PI/2);c.translate(-p*.5,-p*.5);
   c.fillStyle=['#e3d8c8','#d9cdbb','#e2d3bb','#d8cbbd','#d5cbbe','#e2d4c2','#ddd1be'][(i*3+i*i)%7];
   c.fillRect(1,1,p-2,p-2);c.globalAlpha=.43;c.drawImage(images.material17,636+(i%4)*137,633+Math.floor(i/4)*137,159,153,1,1,p-2,p-2);
   c.globalAlpha=.245;c.drawImage(images.material17,11+(i%3)*137,41+Math.floor(i/4)*85,278,266,1,1,p-2,p-2);
   c.globalAlpha=.6;c.fillStyle='#fff9ef';c.fillRect(1,1,1,p-2);c.fillRect(1,1,p-2,1);
   c.globalAlpha=.36;c.strokeStyle='#4b4039';c.strokeRect(1.7,1.7,p-3.4,p-3.4);
   c.restore()
  }
  if(rich34)walked36(c,p,4)
 })
}
function sacristyWall30(w,d,low=0){
 const X=w*.5+.002,t=d+.011;
 const bands=[[0,.61],[.143,.79],[.234,.946],[.61,.993],[1.182,1],[2.65,.994],[3.57,.96],[4.111-model[1],.87]];
 for(let j=1;j<bands.length;j++){
  const [a,c]=bands[j-1],[b,v]=bands[j];if(b<=low)continue;
  const pt=(x,y,n)=>normal21([x,max(low,y),t],0,0,1,n);
  const A=pt(-X,b,v),B=pt(X,b,v),C=pt(X,a,c),D=pt(-X,a,c);
  quad(A,B,C,D,'milk32',b<=1.182?0xe2cdaa:0xfffdfb,.029,X*.51,b*.48,-X*.51,max(low,a)*.48);
  contour21('milk32',A,B,C,D)
 }
 if(low===0){
  box(0,.001,d+.022,w,.116,.044,'stone',0xb7af9f,.048);
  box(0,.117,d+.016,w,.011,.032,'milk32',0xcebaa0,.048);
  // Lay each course directly on this solid wall segment. The applied
  // moulding and base, including their end returns, stop inside the jamb.
  if(!rich34||lower31){
   sweep35(1,[[1.136,.01],[1.149,.025,0x927c61],[1.165,.026,0xf4dbb8],[1.177,.036,0xb49b77],[1.195,.036,0xffedcc],[1.204,.01,0xfff1d8]],
    (u,y,v)=>[(u-.5)*w,y,d+v],'milk32',.033,w*.62);
  }
  box(0,.128,d+.024,w,.013,.047,'milk32',0xeadfc8,.034)
 }
}
function vestryBay32(x,z,w,d,y,r,cut=false){
 // Intersect two elliptical barrels, preserving a soft plaster arris along the groin.
 function roll(u,v){
   const a=u*u,b=v*v,t=.5*(a+b-sqrt((a-b)*(a-b)+.0023));
   return sqrt(max(0,1-max(0,t*.749+.1255*(a+b))))
 }
 const steps=n=>Array.from({length:n+1},(_,i)=>-cos(PI*i/n)),us=steps(28),vs=steps(28);
 const xedge=(-7.031-x)/w,zedge=(-10.035-z)/d;
 if(cut){us.push(xedge);vs.push(zedge);us.sort((a,b)=>a-b);vs.sort((a,b)=>a-b)}
 let prev;
 for(let v of vs){
  const row=[];
  for(let u of us){
   const c=roll(u,v),dx=(roll(u+.001,v)-roll(u-.001,v))*r*500/w,dz=(roll(u,v+.001)-roll(u,v-.001))*r*500/d;
   const q=1/hypot(dx,1,dz),shade=1-.18*(1-c)-.035*(1-c)*max(0,1-abs(u*u-v*v)*4);
   const p=[x+w*u,y+r*c,z+d*v,dx*q,-q,dz*q,shade],i=row.length;
   if(prev&&i&&!(cut&&u>xedge&&v>zedge)){
    const a=prev[i-1],b=prev[i],e=row[i-1];
    quad(a,b,p,e,'milk32',0xfff6eb,.026,b[0]*.39,e[2]*.39,a[0]*.39,a[2]*.39);
    contour21('milk32',a,b,p,e)
   }row.push(p)
  }prev=row
 }
 if(rich34)vestryRibs35(x,z,w,d,y,r,cut,roll);
}
function reveal32(w,h,s){
 const g=w/2, z=.549;
 // Roll the whitewashed reveal from deep sash pocket into the face of the room.
 const ribs=[[g+.035,.18,.51],[g+.039,.206,.84],[g+.132,.512,1],[g+.139,.532,1],[g+.153,.544,1.02],[g+.17,z,1.01],[g+.232,z,1],[g+.462,.506,1],[g+.624,.438,1],[g+.731,.305,1],[g+.815,.206,1],[g+.889,.125,1],[g+.96,.077,1]];
 const rim=(k,a)=>{
  const [x,t,shade]=ribs[k],expand=clamp((x-g-.034)/.129);
  return [x*cos(a),h+.032+.041*expand+(.158+.168*expand)*sin(a),t,shade]
 };
 for(let i=1;i<ribs.length;i++){
  const [x,t,v]=ribs[i-1],[X,T,V]=ribs[i];
  for(let j of [-1,1]){
   const pt=(k,b)=>{
    const [u,q,c]=ribs[k],m=ribs[max(0,k-1)],n=ribs[min(k+1,ribs.length-1)];
    return normal21([u*j,b,q],j*(m[1]-n[1]),0,n[0]-m[0],c)
   };
   const ledge=i>5?1.182-s:-.113;
   const a=pt(i-1,rim(i-1,0)[1]),b=pt(i,rim(i,0)[1]),c=pt(i,ledge),d=pt(i-1,ledge);
   quad(a,b,c,d,'milk32',0xfffcf6,.028,X*.55,h*.47,x*.55,0);
   contour21('milk32',a,b,c,d)
  }
  for(let n=0;n<16;n++){
   const a=n*PI/16,b=(n+1)*PI/16;
   quad(rim(i-1,a),rim(i-1,b),rim(i,b),rim(i,a),'milk32',i<3?0xe5e3dd:0xfffdfa,.031,b*.45,X*.65,a*.45,x*.65)
  }
 }
 // Continuous face spanning the window head above the arch curve.
 const top=4.11-model[1];
 function fill(A,B,k=5){if(abs(A[0]-B[0])<.00001)return;
  const normal=(a,i,y)=>{
   let m=ribs[max(5,i-1)],n=ribs[min(i+1,ribs.length-1)];
   return normal21([a[0],y,a[2]],Math.sign(a[0])*(m[1]-n[1]),0,n[0]-m[0],1)
  };
  const aa=normal(A,k===5?k:k-1,top),bb=normal(B,k,top),cc=normal(B,k,B[1]),dd=normal(A,k===5?k:k-1,A[1]);
  quad(aa,bb,cc,dd,'milk32',0xfffcf6,.028,B[0]*.55,top*.47,A[0]*.55,A[1]*.47);contour21('milk32',aa,bb,cc,dd)
 }
 for(let i=0;i<16;i++)fill(rim(5,PI*i/16),rim(5,PI*(i+1)/16));
 for(let k=6;k<ribs.length;k++)for(let a of [0,PI])fill(rim(k-1,a),rim(k,a),k);
 for(let i of [-1,1]){
  const X=g+.167;
  for(let k=6;k<ribs.length;k++){
   let [a,A]=ribs[k-1],[b,B]=ribs[k];
   const ledge=1.182-s;
   quad([i*a,ledge,A],[i*b,ledge,B],[i*b,-s,B],[i*a,-s,A],'milk32',0xe2cdaa,.029,b*.51,.51,a*.51,0)
   quad([i*a,-s+.12,A+.026],[i*b,-s+.12,B+.026],[i*b,-s,B+.026],[i*a,-s,A+.026],'stone',0xb7af9f,.038,b*.51,.065,a*.51,0)
   quad([i*a,-s+.12,A],[i*b,-s+.12,B],[i*b,-s+.12,B+.026],[i*a,-s+.12,A+.026],'stone',0xffead1,.028,b*.51,.038,a*.51,0)
  }
  box(i*X,-s,.349,.036,s-.105,.399,'milk32',0xbba78e,.041)
 }
 box(0,-s,.154,w+.347,s-.102,.041,'milk32',0xd9c2a6,.037);
 for(let i=0;i<16;i++){
  const a=rim(0,PI*i/16),b=rim(0,PI*(i+1)/16);
  quad(a,b,[b[0],h+.024,.18],[a[0],h+.024,.18],'milk32',0xd2c6af,.038)
 }
 // Brass cloth-pin casement catches, central drip rail and chamfered sill nosing.
 eased29(0,-.116,.544,w+.407,.047,.118,'wood',0xb48668,.05,.009);
 for(const side of [-1,1]){
  const x=(g-.142)*side;
  box(x,.049,.254,.071,.025,.01,'plain',bronze,.112);
  rod([x,.061,.256],[x,.061,.295],.011,.008,'brass',gold,.113,6);
  cyl(x,.055,.296,.009,.062,'plain',bronze,.087,6)
 }
}
function handle32(n,w){
 if(rich34)return pressPull36(n,w);
 const u=-n*(w*.5-.073);
 for(let y of [1.035,1.149]){
  rod([u,y,.023],[u,y,.063],.012,.009,'plain',0xa79784,.134,6);
  rod([n*-.019,y,.017],[n*-.019,y+.047,.017],.012,.012,'plain',0x967465,.093,6)
 }
 cyl(u,1.026,.061,.009,.132,'plain',0xe2d6c6,.194,8)
}
function linens32(x,w){
 // Lower cupboards hold missal cases and cloth cartons. The brass
 // drawer pull is free of the shelves, even in the narrower presses.
 const colors=[0x752d31,0x243b2b,0x403537,0x885d44,0x392937,0x533824];
 const start=x-w*.5+.082,phase=Math.floor(abs(model[2])*9);
 for(let i=0;i<5;i++){
  const u=start+.048*i,h=.261+.019*((phase+i*7)%4),z=.126+.009*sin(3*i);
  box(u,.146,z,.046,h,.211,'friarLinen',colors[(i+phase)%6],.103);
  for(let k of [.027,h-.05,h-.077])box(u,.146+k,z+.106,.042,.005,.003,'plain',gold,.185);
  box(u,.146+h*.5,z+.105,.025,.048,.004,'plain',0xc8ab82,.141)
 }
 const u=x+w*.5-.287;
 for(let k=0;k<2;k++){
  const y=.161+.148*k;
  box(u,y,.112,.392,.131,.301,'friarLinen',k?0xcfbfa3:0x9ca292,.084);
  box(u,y+.104,.112,.406,.043,.311,'friarLinen',k?0xdacfbb:0xc2b39e,.083);
  box(u,y+.031,.263,.102,.049,.008,'plain',bronze,.108);
  box(u,y+.038,.268,.086,.034,.002,'plain',0xe8dbc4,.105);
  box(u,y+.056,.27,.059,.006,.003,'plain',0x624f49,.133)
 }
}
function vestryFittings32(){
 // Leave the central aisle, doors and key sites clear. Cabinet runs are
 // tied into the actual return walls by the exposed under-ceiling services.
 const last=model;
 model=[-11.26,.333,-23.8,1,0];
 wall(0,2.567,.129,1.562,1.244,'milk32',0xfffdfa,.027);
 model=[-17,.333,-21.99,0,-1];
 for(let k of [-1,1]){
  let x=.622+k*.061;
  cyl(x,0,.184,.023,3.664,'plain',0xe8dfce,.029,9);
  for(let y of [.27,1.98,2.963]){
   box(x,y,.144,.046,.039,.079,'plain',0x867560,.058);
   cyl(x,y,.184,.03,.048,'plain',0x967f6b,.065,7)
  }
  for(let h of [.112,.701]){
   cyl(x,h,.184,.033,.049,'plain',0x928571,.086,7);
   rod([x,h+.024,.191],[x,h+.024,.233],.024,.018,'plain',0xaf9e89,.088,7)
  }
 }
 // Wall-mounted cast-iron coat hooks.
 eased29(-.476,1.754,.142,1.231,.151,.051,'wood',0xa07550,.05,.012);
 for(let i=0;i<5;i++){
  const u=-.953+i*.246;
  box(u,1.792,.171,.031,.072,.012,'plain',0x867269,.158);
  rod([u,1.81,.177],[u,1.793,.225],.011,.008,'plain',0xb7ae94,.199,5);
  rod([u,1.793,.225],[u,1.828,.244],.009,.008,'plain',0xa9a798,.142,5);
  oval(u,1.831,.244,.013,.013,.013,'plain',0xb9a68b,.187,6)
 }
 model=[-5.478,.333,-21.973,0,1];
 for(let [x,y] of [[-.654,1.106],[-.654,1.252],[-.508,1.106]]){
  eased29(x,y,.027,.134,.134,.029,'plain',0xd1cdc6,.099,.009);
  box(x,y+.017,.044,.094,.099,.012,'plain',0xf3ebde,.098);
  for(let s of [-1,1])box(x+.028*s,y+.059,.05,.009,.014,.006,'plain',0x474846)
 }
 for(let i of [0,1]){
  let x=-.654+.146*i;
  rod([x,1.175,.04],[x,1.175,.103],.034,.03,'plain',0x2d2927,.072,8);
  rod([x,1.175,.097],[x,.894,.116+.02*i],.006,.006,'plain',0x303133,.099,5);
  rod([x,.894,.116+.02*i],[-.297,.81,.21],.006,.006,'plain',0x303133,.099,5)
 }
 // Swept reveal between vestment rooms, with a lowered segmental arch
 // tangent to the side wall and its rounded lime return at both ends.
 model=[-18.5,0,22.48,0,1];
 const arch=(a,r,t)=>[(1.34+r)*cos(a),2.54+(.713+r)*sin(a),t];
 for(const j of [-1,1]){
  for(let i=0;i<32;i++){
   const a=PI*i/32,b=PI*(i+1)/32;
   const steps=[[-.014,0],[-.014,.147],[-.011,.168],[.002,.184],[.024,.189],[.137,.187],[.162,.184],[.19,.166],[.237,.119],[.26,.105]];
   const u=arch(a,.115,.116*j),v=arch(b,.115,.116*j);
   quad(u,v,[v[0],3.386,.116*j],[u[0],3.386,.116*j],'milk32',0xfffdfa,.027,b*.63,1.08,a*.63,.22);
   for(let q=1;q<steps.length;q++){
    const [r,t]=steps[q-1],[R,T]=steps[q];
    quad(arch(a,r,t*j),arch(b,r,t*j),arch(b,R,T*j),arch(a,R,T*j),'milk32',q===1?0xd4cbbd:0xfffdfb,.029,b*.63,R*.61,a*.63,r*.61)
   }
  }
 }
 model=last
}
function deskFinish32(){
 // Metal rack straps, recessed handles, screws and five differently set VU meters.
 const metal=0x9a9998;
 for(let n of [-1,1]){
  let x=2.46+n*.346;
  for(let y of [.037,1.016]){
   eased29(x,y,.421,.063,.071,.061,'plain',0xaba8a1,.17,.011);
   box(x,y,.087,.044,.036,.66,'plain',0x838991,.123)
  }
  for(let j=0;j<7;j++)box(x,.128+j*.141,.448,.012,.012,.007,'plain',0x353942,.18);
  const u=2.46+n*.285;
  for(let y of [.327,.799])rod([u,y,.451],[u,y,.53],.012,.013,'plain',metal,.166,6);
  cyl(u,.321,.53,.013,.49,'plain',metal,.164,7)
 }
 for(let j=0;j<5;j++){
  const y=.275+.161*j;
  box(2.315,y-.007,.453,.158,.053,.008,'plain',0x172025,.063);
  for(let k=0;k<2;k++){
   const w=.026+.008*((j*7+k*9)%11);
   box(2.252+w*.5,y+.008+.013*k,.459,w,.008,.003,'plain',j<2?0xa2c7ee:0x5ca699,.754-k*.098)
  }
  for(let k=0;k<3;k++){
   const a=j*7+k*2.15,x=2.483+.074*k;
   box(x+.015*cos(a),y+.015*sin(a),.482,.007,.008,.003,'plain',0xd6d0be,.228)
  }
  box(2.697,y+.019,.457,.011,.011,.008,'plain',j===3?0xff691e:0x49cb89,.565)
 }
 // Rubber ties around looped patch leads. Curves are evaluated once during assembly.
 const cable=(a,b,c,d,r,col=0x19191e)=>{
  let q=a;
  for(let i=1;i<=12;i++){
   const t=i/12,u=1-t,p=a.map((v,k)=>v*u*u*u+3*b[k]*u*u*t+3*c[k]*u*t*t+d[k]*t*t*t);
   rod(q,p,r,r,'plain',col,.07,5);q=p
  }
 };
 for(let i=0;i<4;i++){
  const x=.285*i-.753,k=i*.037;
  cable([x,1.025,-.017],[x,.69,-.27],[x+.131,1.202,-.328],[.924,1.14,-.502],.006);
  cable([.924,1.14,-.502],[1.66,1.16+i*.104,-.46],[1.907,.475,-.616],[2.43,.636+k,-.269],.005,i===2?0x583d28:0x181a1d);
  cable([1.414,.739,-.287],[1.126,-.108,-.127],[1.847,-.14,.216],[1.553+k,.691,-.131],.005)
 }
 // A desktop gooseneck talkback mic with windscreen and indicator.
 box(.902,.82,.313,.138,.039,.159,'plain',0x171820,.125);
 box(.902,.859,.36,.065,.006,.031,'plain',0x454349,.177);
 cyl(.902,.86,.27,.018,.048,'plain',metal,.14,9);
 cable([.902,.894,.27],[.902,1.071,.27],[.904,1.156,.309],[.911,1.206,.432],.008);
 rod([.911,1.206,.432],[.917,1.229,.499],.022,.025,'plain',0x23252b,.159,8);
 rod([.913,1.211,.448],[.917,1.213,.453],.024,.024,'plain',0xe14235,.46,8);
 oval(.917,1.237,.519,.031,.034,.052,'plain',0x393738,.17,7);
 for(let i=0;i<8;i++){
  const x=.116+.082*i;
  cyl(x,.89,.241,.015,.022,'plain',i===7?0xae3931:0x525059,.146,7);
  box(x,.912,.248,.006,.002,.013,'plain',0xbfb8ab,.203)
 }
}

function sacristyRoof30(){
 model=null;
 // The apse cuts a corner out of the L-shaped room. Build both bays
 // to the inside of the actual walls, including their plaster thickness.
 const X=-11.2,W=5.781,Z=-15.427,Y=2.918,R=1.176;
 for(let back of [false,true]){const e=back?-7.041:-23.784;vestryBay32(X,(Z+e)*.5,W,abs(Z-e)*.5,Y,R,back)}
 // The central arch has a broad soffit, with two narrow rounded arrises
 // where it springs from the walls. Carry both ends behind the door trim.
 const band=[[-.235,.242],[-.235,-.072],[-.216,-.099],[-.184,-.117],[-.13,-.119],[-.084,-.139],[.084,-.139],[.13,-.119],[.184,-.117],[.216,-.099],[.235,-.072],[.235,.242]];
 for(let i=0;i<48;i++){
  const at=(i,j)=>{
   const a=i/48*PI,[d,y]=band[j],r=R+(y<0?y-.061:y);
   return [X-(W+y*.46)*cos(a),Y+r*sin(a),Z+d]
  };
  for(let j=1;j<band.length;j++){
   quad(at(i,j-1),at(i+1,j-1),at(i+1,j),at(i,j),'milk32',j===3||j===9?0xf9eedd:0xe9dcc9,.055,(i+1)*.172,.125,i*.172,0)
  }
 }
 // Rounded springing pads and the low relief around the lamp anchors.
 for(let x of [-16.813,-5.57]){
  for(let [y,h,w,c] of [[2.924,.119,.45,0xcebba8],[3.041,.044,.51,0xffecd4],[3.085,.102,.573,0xe9ddcc]])
   eased29(x,y,Z,.299,h,w,'milk32',c,.056,.024)
 }
 for(const [x,z] of [[-11.26,-10.65],[-11.23,-19.68]]){
  lathe29(x,4.104,z,[[-.079,.004],[-.069,.152],[-.051,.193],[-.029,.207],[-.017,.257],[-.019,.31],[-.027,.325],[-.023,.351],[.019,.373]],'milk32',0xfff8ea,.046,24);
  lathe29(x,4.033,z,[[-.074,.015],[-.065,.047],[-.034,.06],[-.007,.119],[.019,.129]],'brass',0x94643d,.074,12)
 }
 model=[-5.478,.333,-14.92,0,1];sacristyWall30(1.762,0,2.425);
 // Match plaster and base at the west-facing sanctuary return.
 for(const [a,b] of [[-23.78,-15.796],[-14.043,-10.001]]){
  model=[-5.478,.333,(a+b)*.5,0,1];
  sacristyWall30(b-a,0)
 }
 model=null;
}

// Profiled gilding follows the retable's own mapping, so the four
// stone shafts and central icon retain the original proportions.
function altarGold30(at,relief){
 const light=0xf6d796,patina=0x9a673d;
 for(const i of [-1,1])for(const inner of [false,true]){
  const u=inner?.303:.114,top=inner?.357:.298,mid=inner?.563:.543;
  for(const [v,s] of [[top,.033],[mid-.022,.022],[mid+.022,.025],[.681,.04]]){
   const profile=[[-1,-1],[-.65,.46],[-.22,1],[.6,.89],[1,-.66]];
   let prev;
   for(let j=0;j<=12;j++){
    const a=PI*(j/12-.5),t=u+sin(a)*(inner?.028:.03);
    const x=i*(.5-t)*9.9,Y=at(v),z=relief(t,v);
    const cur=profile.map(([h,d])=>[x,Y+h*s,z+d*s]);
    if(j)for(let k=1;k<profile.length;k++)
     quad(prev[k-1],cur[k-1],cur[k],prev[k],'brass',k===1?patina:light,.091,j/12,k*.04,(j-1)/12,(k-1)*.04);
    prev=cur
   }
  }
 }
 mitre19(0,at(.473)-.371,-19.703,.568,.725,1,[[0,0],[.016,.091,patina],[.032,.094,light],[.044,.063,0xd3984b],[.059,.078,light],[.069,.055,0xb8895b]],'brass',.099);
 const ry=at(.213);
 // Cast petal moulding, raised clear of the glass.
 for(let j=0;j<20;j++){
  const t=TAU*j/20;
  const A=(r,v,h)=>[r*cos(t+v),ry+r*sin(t+v),relief(.5,.213)+h];
  const a=A(.436,-.131,0),b=A(.464,0,.052),c=A(.436,.131,0),d=A(.526,0,-.013);
  quad(a,b,c,d,'brass',light,.125,.11,.13);
  quad(a,b,c,A(.417,0,-.018),'brass',0xd6ac6a,.117,.11,.13)
 }
}


// Linden canopy. The trunk, roots and branch whorls stay in situ all year.
function gardenTrees31(trees){
 let seed=34197;
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function spray(c,bare){
  seed=4255;
  const tips=[];
  function b(x,y,a,l,d){
   const u=x+l*sin(a),v=y-l*cos(a);
   c.strokeStyle=d>3?'#3a352b':'#49433c';c.lineCap='round';c.lineWidth=(bare?2.55:2.13)+.337*d*d;
   c.beginPath();c.moveTo(x,y);c.lineTo((x+u)/2+r()*l*.13,(y+v)/2);c.lineTo(u,v);c.stroke();
   if(d<3)tips.push([u,v]);
   if(!d)return;
   for(let j=0;j<2;j++)b(u,v,a+(j?1:-1)*(.13+r()*.7),l*(.62+r()*.21),d-1);
  }
  // Leave the entire silhouette, including the outermost leaves, inside the atlas tile.
  c.translate(384,767);c.scale(.671,1.008);c.translate(-384,-762);
  for(const a of [-.84,-.35,.17,.71])b(384,762,a,154,6);
  if(bare)return;
  for(let layer=0;layer<3;layer++)for(const [x,y] of tips){
   let a=r()*TAU,d=54*r(),u=x+cos(a)*d,v=y+sin(a)*d;
   c.fillStyle=['#20291f','#314129','#4d5b39'][layer];
   for(let n=0;n<7;n++){
    let t=r()*TAU,l=r()*42;
    if(r()<.2)c.fillStyle=['#29382a','#506137','#6d7446','#83824f'][Math.floor(r()*4)];

    const X=u+cos(t)*l,Y=v+sin(t)*l,B=4+r()*9,H=2.16+r()*4.43;
    const cs=cos(t),sn=sin(t),p=X-cs*B,q=Y-sn*B,a=X+cs*B,b=Y+sn*B;

    // Asymmetrical heart-shaped linden leaves with a tapered drip tip.
    const tipX=a+.18*B*cs,tipY=b+.18*B*sn;
    c.beginPath();c.moveTo(p,q);
    c.bezierCurveTo(p-.32*cs*B+sn*H*1.35,q-.32*sn*B-cs*H*1.35,X+sn*H*1.52,Y-cs*H*1.52,tipX,tipY);
    c.bezierCurveTo(X-sn*H*1.35,Y+cs*H*1.35,p-.2*cs*B-sn*H*1.22,q-.2*sn*B+cs*H*1.22,p,q);c.fill();
    if(layer===2&&n%2===0){
     c.strokeStyle='#c2bb7780';c.lineWidth=.85;
     c.beginPath();c.moveTo(p,q);c.lineTo(X+cs*B*.62,Y+sn*B*.62);c.stroke()
    }
   }
  }
 }
 paint('oakSpray23',768,768,c=>spray(c,false),false);
 paint('twig31',768,768,c=>spray(c,true),false);

 const saved=seed;
 paint('bark23',512,768,c=>{
  c.fillStyle='#5e564d'; c.fillRect(0,0,512,768);
  c.lineCap='round';
  // Irregular strips of bark split along the trunk. Offset ridges catch the moonlight.
  for(let i=0;i<1300;i++){
   let x=r()*512,y=r()*960-180,w=i<217?8+r()*18:1+5*r(),len=37+r()*(i<217?184:97),drift=(r()-.5)*8,phi=r()*TAU;
   c.beginPath();c.moveTo(x,y);
   for(let j=1;j<=9;j++){
    x+=drift*.16+(r()-.54)*3.2;
    c.lineTo(x+sin(phi+j*.82)*3,y+len*j/9);
   }
   c.strokeStyle=i%3?'#1f1b1470':'#b4ac906c'; c.lineWidth=w; c.stroke();
   c.strokeStyle=i%4?'#271f1a82':'#cec2a68a'; c.lineWidth=.27*w; c.stroke()
  }
  for(let j=0;j<148;j++){
   let x=r()*512,y=r()*768;
   c.fillStyle=j%3?'#9fa28c53':'#56642e6b';
   for(let k=0;k<33;k++){
    x+=(r()-.51)*8;y+=(r()-.51)*9;
    c.beginPath();c.arc(x,y,r()*3.04,0,TAU);c.fill();
   }
  }
  // Blend opposite borders before repeating the texture around the cylinder.
  const source=c.getImageData(0,0,512,768),px=source.data;
  function seam(u,v,f){
   for(let j=0;j<3;j++){
    const m=(px[u+j]-px[v+j])*f;px[u+j]-=m;px[v+j]+=m
   }
  }
  for(let i=0;i<38;i++){
   const f=.5*(1-i/38)**2;
   for(let x=0;x<512;x++)seam(4*(i*512+x),4*((767-i)*512+x),f);
   for(let y=0;y<768;y++)seam(4*(y*512+i),4*(y*512+511-i),f);
  }
  c.putImageData(source,0,0)
 });
 seed=saved;

 paint('verge31',256,128,function grass39(c){
 const r=roll14(342763);
 for(let i=0;i<180;i++){
  const x=38+r()*181,d=18+r()**2*104,k=(r()-.53)*min(56,d*.56),w=.87+r()*2;
  const g=c.createLinearGradient(x,128,x+k,128-d);
  g.addColorStop(0,'#172a18');g.addColorStop(.48,['#727747','#6f944f','#4c622e'][i%3]);g.addColorStop(1,'#babe86');
  c.fillStyle=g;c.beginPath();c.moveTo(x-w,128);
  c.quadraticCurveTo(x+k*.14,128-.79*d,x+k,128-d);
  c.quadraticCurveTo(x+k*.16+w,128-.76*d,x+w,128);c.fill();
  if(i%27===0)c.fillRect(x+k,128-d,1.3,6)
 }
},false);
 function grass(x,z,a,h){const u=cos(a)*h*1.52,v=sin(a)*h*1.52;
   quad([x-u,h,z-v],[x+u,h,z+v],[x+u,-.01,z+v],[x-u,-.01,z-v],'verge31',0xb6b79a,.047)}
 for(let j=0;j<168;j++)grass(7.45+r()*.24,r()*20-18,r()*TAU,.05+r()*.096);
 for(const [x,z,height] of trees){
   const big=height>11,h=height*(big?1:1.13),radius=height*(big?(z>17.45?.032:.042):.033),angle=r()*TAU;
   if(inPark23(x,z,0))solid(x,z,radius*1.94,radius*1.94,3.8);

   const unit=a=>{const f=1/(Math.hypot(...a)||1);return [a[0]*f,a[1]*f,a[2]*f]};
   const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
   // Transport the previous ring's lateral axis along the limb to avoid twisting the grain.

   function tube(path,n,trunk=false){
    // Interpolate through each fork so the branches retain their attachment
    // points. The tangents ease the transition between a trunk and its limbs.
    if(rich34&&(trunk||n>=6)){
     const smooth=[];
     for(let i=0;i<path.length-1;i++){
      const p=path[i],q=path[i+1],a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+2)];
      smooth.push(p);
      if(!trunk||i>=2)smooth.push(p.map((u,j)=>j===3?(u+q[j])*.5:(9*(u+q[j])-a[j]-b[j])*.0625))
     }
     path=[...smooth,path.at(-1)]
    }

    let frame,prev,v=0;
    const us=trunk?2:1,rot=r()*TAU;
    for(let i=0;i<path.length;i++){
     const a=path[Math.max(0,i-1)],p=path[i],b=path[Math.min(path.length-1,i+1)];
     const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],t=unit(d),slope=(a[3]-b[3])/Math.hypot(...d);
     const zAxis=unit(cross(t,frame||(Math.abs(t[0])<.87?[1,0,0]:[0,0,1])));
     frame=cross(zAxis,t);
     let ring=[];
     for(let q=0;q<n;q++){
      const a=rot+q*TAU/n;
      const flutes=trunk?.046*sin(a*3+rot+p[1]*1.17)+.028*sin(5*a+2*p[1])+([.69,.314,.077][i]||0)*(q%2?.08:.72+.25*cos(a*3)):0;
      const R=p[3]*(1+flutes),s=cos(a),c=sin(a);
      let pt=[],normal=[];
      for(let j=0;j<3;j++){
       const radial=s*frame[j]+c*zAxis[j];
       pt.push(p[j]+R*radial);normal.push(radial+t[j]*slope)
      }
      pt.n=normal;ring.push(pt);
     }
     if(i){
      let next=v+Math.hypot(p[0]-a[0],p[1]-a[1],p[2]-a[2])*.527;
      for(let k=0;k<n;k++){
       const j=(k+1)%n,A=ring[k],B=ring[j],C=prev[j],D=prev[k];
       quad(A,B,C,D,'bark23',0xe0d5c9,.033,(k+1)*us/n,v,k*us/n,next);
       normals29('bark23',A.n,B.n,C.n,D.n);
      }
      v=next;
     }
     prev=ring;
    }
   }
   const dx=(r()-.47)*radius*1.52,dz=(r()-.5)*radius*1.4;
   function axis(t,R=1){return [x+dx*t*3.23+radius*.23*sin(t*16),h*t,z+dz*t*3.23+radius*.116*sin(t*23),radius*R]}
   tube([[x,-.06,z,radius*1.55],axis(.03,1.21),axis(.091,1),axis(.174,.911),axis(.241,.864),axis(.307,.73),axis(.378,.469),axis(.493,.003)],big?16:10,true);
   const count=big?10:7;
   for(let j=0;j<count;j++){
    const a=angle+j*2.39996+r()*.476,dx=cos(a),dz=sin(a),span=h*(j<4?.215:.141)*(r()*.47+.82);
    for(let k=0;k<2;k++)grass(x+dx*(radius*1.37+r()*.35),z+dz*(radius*1.34+r()*.28),a+k,.089+r()*.079);
    const t=.195+j/count*.17+r()*.026,f=axis(t,.46+r()*.12-j*.014),bend=(r()-.5)*.49;
    function out(horiz,up,radiusAt,e){
     return [f[0]+span*horiz*cos(a+e),f[1]+h*up,f[2]+span*horiz*sin(a+e),radius*radiusAt];
    }
    const l=.202+.196*j/count+.081*r();
    const start=out(.114,l*.225,.416,-bend);
    const mid=out(.382,l*.437,.297,-bend*.35);
    const elbow=out(.69,l*.63,.187,bend*.58);
    const end=out(1,l,.077,bend);
    tube([f,start,mid,elbow,end],big?8:6);
    for(const side of [-1,0,1]){
     const s=a+bend+side*(.72+r()*.83),reach=h*(.068+r()*.058),p=side<0?mid:side?elbow:end;
     const height=reach*(.61+r()*.81);
     function spur(d,y,offset,w){
      return [p[0]+d*reach*cos(s+offset),p[1]+height*y,p[2]+d*reach*sin(s+offset),radius*w]
     }
     const tip=spur(1.11,1,bend,.031);
     tube([spur(-.042,-.067,0,side<0?.145:side?.11:.087),spur(.394,.182,0,.079),spur(.69,.66,bend*2,.051),tip],big?4:3);
     for(let q=0;q<2;q++){
      const l=h*(.21+r()*.126),tilt=.154+r()*.68,theta=s+(q?1.014:-.32)+r()*.74,tx=cos(theta),tz=sin(theta);
      const top=[tip[0]+tx*tilt*l,tip[1]+l*(1-tilt*.53),tip[2]+tz*tilt*l];
      const edge=(v,w)=>[v[0]-tz*w,v[1]+w*.23*sin(a+q*4),v[2]+tx*w];
      let w=l*(.437+r()*.229);
      const col=side===-1?0x9ca5a3:q===1?0xd4e7ca:j%2?0xc2ceb7:0xafc7c1;
      
       const knot=[tip[0]-.028*tx*l,tip[1]-.028*l,tip[2]-.028*tz*l];
       const tipShift=(p,d)=>[p[0]-.26*tx*d,p[1]+.28*d,p[2]-.26*tz*d];
       const endWing=(p,d)=>tipShift(edge(p,d),Math.abs(d));
       quad(endWing(top,-w),top,knot,endWing(knot,-w),'twig31',col,.052,.5,1,0,0);
       quad(top,endWing(top,w),endWing(knot,w),knot,'twig31',col,.052,1,1,.5,0);
   
      // Fold each leaf spray along the midrib, keeping its tip anchored to the branch.
      const fan=(p,d)=>[p[0]-tx*d*.93,p[1]+d*(.095+.34*tilt),p[2]-tz*d*.93];
      const u=fan(edge(top,-w),w*.42),v=fan(edge(top,w),w*.42);

      if(rich34){
       // Bow each leaf-bearing spray in three dimensions. In profile,
       // a cluster is a shallow crown with a denser heart than its tips.
       const row=t=>{
        const crown=sin(PI*t),curl=cos(j+side*2+q),lateral=w*crown*(.09+.14*curl);
        const core=tip.map((v,i)=>v+(top[i]-v)*t+[-tx*lateral,w*.116*crown,-tz*lateral][i]);
        const wing=d=>fan(edge(core,d*w),w*(.26+crown*.5+d*.145*curl));
        return [wing(-1),core,wing(1)]
       };
       let lower=row(0);
       for(let i=1;i<=3;i++){
        const upper=row(i/3);
        for(let j=0;j<2;j++)quad(upper[j],upper[j+1],lower[j+1],lower[j],'oakSpray23',col,.064,(j+1)*.5,1-(i-1)/3,j*.5,1-i/3);
        lower=upper
       }
      }else{
       quad(u,top,tip,fan(edge(tip,-w),w*.42),'oakSpray23',col,.064,.5,1,0,0);
       quad(top,v,fan(edge(tip,w),w*.42),tip,'oakSpray23',col,.064,1,1,.5,0)
      }
      if(rich34&&q===1){
       // Short, lower lateral sprays emerge from the final fork.
       const A=spur(.695,.66,bend*2,.05),b=s+j*.745,cs=cos(b),sn=sin(b);
       const point=(u,v)=>[A[0]+l*(u*sn+v*.333*cs),A[1]+l*(v*.243-u*.084),A[2]+l*(-u*cs+v*.333*sn)];
       quad(point(-.266,1),point(.266,1),point(.266,0),point(-.266,0),'oakSpray23',0xb7bd9e,.056)
      }
     }
    }
   }

 }
}
// Stone memorial and paired wrought iron arches under the linden.
function memorial31(){
 // The two different stones stand parallel to the adjacent pair of
 // plots, with their carved faces turned towards the side entrance.
 let seed=805;
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const iron=0x46534c,copper=0x76684b,pale=0xd7cfaf,ochre=0xb3a081;
 paint('aged31',512,768,(c,w,h)=>{
   c.fillStyle='#bcad8f';c.fillRect(0,0,w,h);
   c.globalAlpha=.35;c.drawImage(images.material17,631,636,594,604,0,0,w,h);
   c.globalAlpha=.44;c.drawImage(images.material17,9,10,602,603,0,0,w,h);
   c.globalAlpha=1;
   const shade=c.createLinearGradient(0,0,0,h);
   for(const [t,col] of [[0,'#2c2719cf'],[.084,'#49462742'],[.27,'#c2af8514'],[.7,'#8e7c6516'],[1,'#302d1bb3']])shade.addColorStop(t,col);
   c.fillStyle=shade;c.fillRect(0,0,w,h);
   for(let j=0;j<175;j++){
    const x=r()*w,d=12+r()*r()*470,k=c.createLinearGradient(x,0,x,d);
    k.addColorStop(0,'#30282039');k.addColorStop(1,'#49311900');
    c.fillStyle=k;c.fillRect(x,0,1.3+r()*8,d)
   }
   c.textAlign='center';c.textBaseline='middle';
   for(const [v,col] of [[2,'#efe4ca'],[-2,'#5b4530'],[0,'#51473c']]){
    c.fillStyle=col;
    c.font='bold 62px Georgia';c.fillText('I H S',256,333+v);
    c.font='38px Georgia';c.fillText('IN  MEMORIAM',256,427+v);
    c.font='italic 29px Georgia';c.fillText('Requiescant in pace',256,503+v);
    c.font='30px Georgia';c.fillText('✧',256,607+v)
   }
   for(let k=0;k<2000;k++){
    const x=r()*w,y=r()*h,t=r()**4*9;
    c.fillStyle=['#36523a6b','#8e8d564b','#e6e5cb54','#45382267'][k%4];
    c.beginPath();c.arc(x,y,.5+t*(.4+abs(y-h*.5)/h),0,TAU);c.fill()
   }
 },false);
 model=[12.16,0,12.76,.741,.671];
 function profile(x,heights,d=.84){
  let prev;
  for(let [y,w,col] of heights){
   let a=w*.5,b=d*a,k=.026;
   const ring=[[-a+k,b],[a-k,b],[a,b-k],[a,-b+k],[a-k,-b],[-a+k,-b],[-a,-b+k],[-a,b-k]].map(([u,t])=>[x+u,y,t]);
   if(prev){
    for(let i=0;i<8;i++){
     let j=(i+1)%8;
     quad(ring[i],ring[j],prev[j],prev[i],'stone',col,.036,(i%2?.041:.73)+.11,y*.77,.11,prev[i][1]*.77)
    }
   }prev=ring
  }
  for(let i=1;i<7;i++)quad(prev[0],prev[i],prev[i+1],prev[i+1],'stone',pale,.045)
 }
 for(let sign of [-1,1]){
  const x=.714*sign,t=sign<0?1.556:1.858;
  profile(x,[
   [0,1.023],[.087,1.023,0x797857],[.122,.933,0x9a8d62],[.139,.933,0xa29575],[.163,.826,0x9f9367],
   [.184,.787,0xb6ab91],[.486,.787,0x928456],[.498,.823,0x6a6048],[.533,.846,ochre],[.551,.829,pale],
   [.579,.783,pale],[.609,.726,ochre],[.64,.681,0x938265],[.683,.677,ochre],[.7,.626,0xcdbea1],
   [t,.609,0xd3c29d],[t+.026,.676,0x695a44],[t+.066,.688,ochre],[t+.093,.707,0xb4a483],
   [t+.147,.806,0x9b865e],[t+.16,.858,0x62563f],[t+.184,.857,pale],[t+.191,.821,ochre],
   [t+.229,.79,0xdac6a6],[t+.252,.842,0x806e48],[t+.296,.884,0xaba885],[t+.321,.868,pale],
   [t+.355,.738,0xc0ad8e]
  ]);
  if(sign<0){
   lathe29(x,t+.355,0,[[0,.326],[.039,.327],[.068,.3],[.121,.24],[.14,.161],[.144,.083],[.149,0]],'stone',0xc5c0a3,.029,14);
   lathe29(x,t+.497,0,[[0,.102],[.02,.1],[.037,.049],[.058,.061],[.096,.041],[.111,.007]],'stone',ochre,.03,10)
  }
  const H=t-.753,face=.263;
  wall(x,.731,face,.466,H,'aged31',0xfff9ec,.058);
  mitre19(x,.704,.257,.548,H+.059,1,[[0,.003],[.015,.031,pale],[.032,.034,0xbba683],[.047,.008,0x6a5a46]],'stone',.026);
  for(const i of [-1,1]){
   const X=x+i*.27;
   cyl(X,.702,.263,.021,H+.032,'stone',0xd1c7ac,.037,5);
   for(let y of [.696,t-.104]){
    cyl(X,y,.264,.04,.034,'stone',ochre,.03,6,.034);
    cyl(X,y+.034,.264,.029,.039,'stone',pale,.04,6,.036)
   }
   // Pilaster scrolls cut into the projecting cornice.
   const p=(a,k)=>[x+i*(.213+.043*k*cos(a)),t+.105+.043*k*sin(a),.34];
   for(let j=0;j<10;j++)rod(p(j*.684,.13+j*.086),p((j+1)*.684,.13+(j+1)*.086),.012,.013,'stone',0xc6b49b,.037,4)
  }
  const cy=.737+H*.773;
  box(x,cy-.103,.283,.029,.242,.029,'plain',copper,.048);
  box(x,cy+.045,.283,.157,.028,.031,'plain',copper,.048);
  for(let [u,v] of [[.078,.059],[-.078,.059],[0,.139],[0,-.103]])oval(x+u,cy+v,.282,.021,.022,.018,'plain',copper,.034,4);
  // A low carved flower, nested in the swollen neck below the cap.
  for(let j=0;j<7;j++){
   const a=j*TAU/7;
   rod([x,t+.11,.338],[x+.059*cos(a),t+.11+.055*sin(a),.351],.006,.021,'stone',pale,.047,5)
  }
  oval(x,t+.11,.354,.025,.025,.023,'stone',0xe8cda3,.07,5)
 }
 // Narrow plinth under the wrought iron. The changing thickness is
 // intentional at the forge welds and worn collars.
 const a=1.585,b=.939;
 for(const i of [-1,1]){
  for(const j of [-1,1]){
   const x=i*a,z=j*b;
   box(x,.043,z,.054,.826,.054,'plain',iron,.023);
   for(const y of [.124,.776,.851])cyl(x,y,z,.042,.032,'plain',copper,.021,6);
   cyl(x,.883,z,.034,.113,'plain',iron,.022,5,.004)
  }
  for(let k=0;k<2;k++){
   let l=k?a:b,n=k?13:8;
   const p=(u,v)=>k?[u,v,i*b]:[i*a,v,u];
   box(k?0:i*a,0,k?i*b:0,k?2*l:.112,.104,k?.112:2*l,'stone',0x938468,.032);
   for(let h of [.112,.763])rod(p(-l,h),p(l,h),.014,.014,'plain',iron,.027,5);
   for(let j=0;j<n;j++){
    const u=(j*2/n-1)*l,w=2*l/n;
    rod(p(u,.11),p(u,.289),.011,.011,'plain',iron,.027,4);
    for(let side of [-1,1]){
     const path=[[.5,.288],[-.50,.546],[-.386,.677],[0,.79]];
     let prev;
     for(let q=0;q<path.length;q++){
      const [x,y]=path[q],tip=p(u+w*(.5+side*x),y);
      if(prev)rod(prev,tip,.011,.011,'plain',iron,.029,4);prev=tip
     }
    }
    const X=p(u+.5*w,.781);
    cyl(...X,.017,.031,'plain',copper,.041,5,.011)
   }
  }
 }
 model=null
}
// Vranov, the garden elevation. Coordinates in each facade are (bay, height,
// distance out from masonry). Profiled reveals share the actual openings.
function facadeFinishes31(){
 let seed=3917;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 paint('wash31',768,1024,(c,w,h)=>{
  c.fillStyle='#eee9dd';c.fillRect(0,0,w,h);
  c.globalAlpha=.39;c.drawImage(images.details,5,4,611,613,0,0,w,h);c.globalAlpha=1;
  const g=c.createLinearGradient(0,0,0,h);
  for(const [a,b] of [[0,'#0e111aaa'],[.043,'#0e111a3b'],[.17,'#0e111a09'],[.82,'#50463508'],[.966,'#40362738'],[1,'#29271db4']])g.addColorStop(a,b);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<190;i++){
   const x=rnd()*w,y=rnd()>.32?0:h,a=rnd()**3*181+20,d=c.createLinearGradient(x,y,x,y?a*-1+h:a);
   d.addColorStop(0,'#302e251c');d.addColorStop(1,'#232e2200');
   c.fillStyle=d;c.fillRect(x,y,1+rnd()*7,a*(y?-1:1))
  }
 });
 mirror17();
 paint('sheet31',256,384,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,0);
  for(const [a,b] of [[0,'#323436'],[.035,'#5d6162'],[.26,'#57595c'],[.87,'#666664'],[.966,'#4e4e50'],[.983,'#808080'],[1,'#414040']])g.addColorStop(a,b);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<2400;i++){
   c.fillStyle=i&1?'#15142212':'#c6c1a911';
   c.fillRect(rnd()*w,rnd()*h,rnd()*3,rnd()*63)
  }
 });
 paint('lancet31',320,1232,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  for(const [a,b] of [[0,'#1c242c'],[.17,'#505869'],[.36,'#737d89'],[.81,'#54585c'],[1,'#181e25']])g.addColorStop(a,b);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  const lead='#161a21';
  for(let j=0;j<20;j++)for(let i=0;i<4;i++){
   const x=i*80,y=281+j*47.56;
   c.fillStyle=['#a2b9cb2c','#cdbb9119','#1016242d','#111c250d'][rnd()*4|0];c.fillRect(x,y,80,48);
   c.strokeStyle=lead;c.lineWidth=j%3?2.5:4;c.strokeRect(x,y,80,48)
  }
  for(const [x,y,a] of [[160,102,57],[87,215,60],[233,215,60],[160,185,23],[160,246,21]]){
   c.fillStyle='#a5afc72a';c.beginPath();c.arc(x,y,a,0,TAU);c.fill();c.lineWidth=7;c.stroke()
  }
  c.strokeStyle=lead;c.lineWidth=8;
  c.beginPath();c.moveTo(160,0);c.lineTo(160,45);
  for(const i of [-1,1]){c.moveTo(160+i*65,13);c.bezierCurveTo(160+i*53,134,160+i*129,117,160+i*148,183)}
  c.stroke();
  
   // Lead channels, condensation trails and mineral bloom at the edges.
   const o=c.createLinearGradient(0,0,0,h);
   o.addColorStop(0,'#0008149a');o.addColorStop(.24,'#1c203200');
   o.addColorStop(.8,'#0f1d2409');o.addColorStop(1,'#0f1216a1');c.fillStyle=o;c.fillRect(0,0,w,h);
   for(let j=0;j<20;j++){
     let y=281+j*47.56;
     c.fillStyle='#98a6bb58';c.fillRect(0,y+1.6,w,1.3);
     c.fillStyle='#01112466';c.fillRect(0,y-1.6,w,.76);
   }
   for(let i=0;i<87;i++){
     let x=rnd()*w,y=rnd()*h;
     c.beginPath();c.moveTo(x,y);
     c.bezierCurveTo(x+2,y+5,x-2,y+21,x+.5,y+42);
     c.lineWidth=.6+rnd()*1.48;c.strokeStyle='#bac6d835';c.stroke()
   }
   for(let i=0;i<2600;i++){
   c.fillStyle='#a5b1bf1d';c.fillRect(rnd()*w,rnd()*h,1.3,1+rnd()*9)
  }
  const shade=c.createLinearGradient(0,0,w,0);
  shade.addColorStop(0,'#030508b5');shade.addColorStop(.24,'#06070a11');
  shade.addColorStop(.8,'#0206110c');shade.addColorStop(1,'#02041199');
  c.fillStyle=shade;c.fillRect(0,0,w,h)
 },false);
 paint('dial24',384,384,c=>{
  c.translate(192,192);
  const circle=(r,col)=>{c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,TAU);c.fill()};
  circle(190,'#433322');circle(185,'#a8926b');circle(182,'#151927');
  c.font='bold 36px Georgia, serif';c.textAlign='center';c.textBaseline='middle';
  for(let n=0;n<60;n++){
   c.fillStyle='#fff9e6';c.fillRect(-1,-176,3,n%5?7:15);
   if(n%5===0)c.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][n/5],0,-137);
   c.rotate(PI/30)
  }
  for(const [angle,L] of [[-.611,104],[-1.073,154]]){
   c.save();c.rotate(angle);
   c.fillStyle='#f7f5e5';c.beginPath();c.moveTo(0,-L);c.lineTo(8,-L*.61);c.lineTo(3,-L*.4);
   c.lineTo(4,26);c.lineTo(-4,26);c.lineTo(-3,-L*.4);c.lineTo(-8,-L*.61);c.fill();c.restore()
  }
  circle(11,'#ddc9a6')
 },false);
 sheen.wash31=85;sheen.lancet31=86;sheen.sheet31=87;sheen.dial24=88
}
// Two intersecting circular arcs, swept through a succession of stone
// rebates. Springing lines align even where the tracery finishes at a point.
function lancet31(x,y,w,h,depth=.03,kind='window'){
 const blind=kind==='blind',vent=kind==='vent',tower=kind==='tower',gate=kind==='gate';
 const radius=w*.5,raise=gate?.637:radius*1.374,spring=y+h-raise;
 const arch=(p,i,j)=>{
   const [r,d]=p,a=radius+r,l=raise+r,k=(l*l-a*a)/(2*a),t=Math.atan2(l,k)*j/10;
   return [x+i*((a+k)*cos(t)-k),spring+(a+k)*sin(t),depth+d]
 };
 const stone=0xefe0bf,shadow=0x8c816b;
 const profiles=gate?[[0,.013],[.048,.077],[.072,.081],[.072,.126],[.106,.151],[.128,.151],[.183,.082],[.219,.087],[.262,.12]]:
    tower||vent?[[0,.003],[.034,.061],[.108,.118]]:
    blind?[[0,.013],[.058,.083],[.129,.105]]:
    [[0,.011],[.018,.066],[.055,.158],[.088,.167],[.117,.207],[.148,.211],[.181,.144],[.208,.207],[.242,.211],[.273,.161]];
 const tones=gate?[0x957e60,0xe5cfac,0x766650,0xf3ddd0,0xffeee6,0xc0ad8e,0x917d61,0xead8b4]:
    [0x655a4e,0xafa491,0xeddcc0,0xc4b49f,0xf6e8c9,0xc5ac88,0x9a8b77,0xf3e7d2,0xd3be95];
 const tex=blind?'wash31':vent||tower?'wood':gate?'carvedOak':'lancet31';
 const tint=blind?0xd4cfc5:vent||tower?0x252326:gate?0x64422b:white;
 const s=depth+.006;

 if(rich34&&kind==='window'){
  gardenLights36(x,y,s,w,spring-y,raise/h);
  surround37(x,y,w,h,depth,spring,arch)
 }
 else if(!gate)quad([x-radius,spring,s],[x+radius,spring,s],[x+radius,y,s],[x-radius,y,s],tex,tint,.037,1,1,0,raise/h);
 for(let i of [-1,1]){
  const center=b=>[x,b[1],b[2]];
  const base=(p)=>[x+i*(radius+p[0]),y,depth+p[1]];
  for(let j=0;j<10;j++){
   let a=arch([0,.006],i,j),b=arch([0,.006],i,j+1);
   quad(a,center(a),center(b),b,tex,tint,.037,.5,1-(b[1]-y)/h,.5+(a[0]-x)/w,1-(a[1]-y)/h)
  }
  for(let n=1;n<profiles.length;n++){
   const p=profiles[n-1],q=profiles[n],col=tower?0xdfb654:vent?0xc2b395:blind?0xdfd7ca:tones[n-1];
   if(!gate)quad(arch(p,i,0),arch(q,i,0),base(q),base(p),'stone',col,.047,1,(spring-y)*.57);
   for(let j=0;j<10;j++){
    quad(arch(p,i,j+1),arch(q,i,j+1),arch(q,i,j),arch(p,i,j),'stone',col,.046,1,(j+1)*.19,0,j*.19)
   }
  }
  // Seam between the outer lip and masonry.
  const p=profiles.at(-1),q=[p[0],-.003];
  if(!gate)quad(arch(p,i,0),arch(q,i,0),base(q),base(p),'stone',shadow,.036,1,2.1);
  for(let j=0;j<10;j++)quad(arch(p,i,j),arch(q,i,j),arch(q,i,j+1),arch(p,i,j+1),'stone',stone,.055)
 }
 if(!gate){
  const reach=blind?.126:.244;
  box(x,y-.121,depth+.045,w+.49,.122,reach+.138,'stone',0x635c50,.041);
  box(x,y-.022,depth+.079,w+.542,.034,reach+.185,'plain',0x3f3c38,.051);
  if(!blind&&!tower&&!vent){
   const bars=h>3?6:2;
   for(let j=1;j<=bars;j++)box(x,y+(spring-y)*j/bars,depth+.019,w,.03,.027,'plain',0x2a292e,.027);
   box(x,y,depth+.02,.029,spring-y,.034,'plain',0x242229,.033)
  }
  if(vent||tower)for(let k=y+.15;k<spring;k+=tower?.145:.108){
   const f=w*.499;
   quad([x-f,k+.06,depth+.012],[x+f,k+.06,depth+.012],[x+f,k-.024,depth+.074],[x-f,k-.024,depth+.074],'wood',tower?0x4e3c2b:0x544238,.041)
  }
 }
}

// Two bonded courses. A continuous mortar bed behind the stones seals
// the bevels, including at the short returns round the buttresses.
function plinth37(a,b,d,bottom,top,seed){
 if(b-a<.08)return;
 const random=roll14(1337+Math.round(1041*(b+seed)));
 const stone=[0xbbad97,0xa29986,0x948878,0xaaa18f,0x9f9684];
 for(let row=0;row<2;row++){
  const y=(row?.234:bottom)+.005,Y=(row?top:.234)-.003;
  for(let l=a;l<b-.02;){
   const width=l===a&&row?.247+random()*.086:.392+random()*.284;
   const r=b-l-width<.203?b:l+width;
   const z=d+.012+random()*.008,bevel=.006+random()*.005;
   const L=l+.003,R=r-.003,c=stone[(random()*5)|0];
   const face=[[L+bevel,Y-bevel,z],[R-bevel,Y-bevel,z],[R-bevel,y+bevel,z],[L+bevel,y+bevel,z]];
   const back=[[L,Y,d-.001],[R,Y,d-.001],[R,y,d-.001],[L,y,d-.001]];
   quad(...face,'stone',c,.041,R*.74,1-Y*.72,L*.74,1-y*.72);
   for(let j=0;j<4;j++){
    const k=(j+1)%4;
    quad(back[j],back[k],face[k],face[j],'stone',j===0?0xc1b49c:j===2?0x706656:c,.039,Math.hypot(back[j][0]-back[k][0],back[j][1]-back[k][1])*.74,.024)
   }
   l=r
  }
 }
}

// Each brick of the outer roll follows the same pair of intersecting arcs as
// the glass. The axial and radial bevels remain continuous round the spring.
function surround37(x,y,w,h,depth,spring,arch){
 const R=w*.5,rand=roll14(6704+Math.round(378*Math.abs(x+y*5)));
 const warm=[0xe9d9bc,0xdbceb6,0xc0ad97,0xeedbc1,0xd3c0a7];
 for(const side of [-1,1]){
  for(const arc of [false,true]){
   const count=arc?5:Math.max(2,Math.round((spring-y)/.452));
   const at=(t,a,d)=>arc?arch([a,d],side,t*10):[x+side*(R+a),y+t*(spring-y),depth+d];
   for(let n=0;n<count;n++){
    const depth=.226+rand()*.009;
    const col=warm[(rand()*warm.length)|0];
    const k=arc&&n===count-1?.008:0;
    const rows=arc?[0,.036,.5,.964,1]:[0,.029,.971,1];
    let prev=null;
    for(let i=0;i<rows.length;i++){
     const t=(n+.004+rows[i]*.992)/count;
     const bevel=i===0||i===rows.length-1?.016:0;
     const ring=[[.179,.143],[.199,.204-bevel],[.216,depth-bevel+k],[.249,depth-.003-bevel+k],[.281,.17-bevel],[.281,.107]].map(([a,d])=>at(t,a,d));
     if(prev)for(let j=1;j<ring.length;j++){
      const tint=i===1?0xf9e6cd:bevel?0x9d8b72:j===1||j===5?0x92816d:col;
      quad(prev[j-1],prev[j],ring[j],ring[j-1],'stone',tint,.046,j*.047,t*2.7,(j-1)*.047,(n+.004+rows[i-1]*.992)/count*2.7)
     }
     prev=ring
    }
   }
  }
  const u=x+side*(R+.14);
  box(u,spring-.055,depth+.116,.32,.067,.25,'stone',0xcbb699,.048);
  box(u,spring+.009,depth+.116,.345,.034,.271,'stone',0xf3e2be,.051);
 }
 // The lead rolls follow the five painted roundels of the exterior glass.
 // Their coordinates are derived from the same 320 by 1232 cartoon.
 if(h>3){
  for(const [u,v,r] of [[160,102,57],[87,215,60],[233,215,60],[160,185,23],[160,246,21]]){
   const N=r>25?18:12;
   const point=(i,a,z)=>[x+w*((u+(r+a)*cos(TAU*i/N))/320-.5),y+h*(1-(v+(r+a)*sin(TAU*i/N))/1232),depth+z];
   for(let j=0;j<N;j++){
    quad(point(j,-3,.009),point(j,0,.019),point(j+1,0,.019),point(j+1,-3,.009),'plain',0x343334,.026);
    quad(point(j,0,.019),point(j,3,.009),point(j+1,3,.009),point(j+1,0,.019),'plain',0x61584a,.033)
   }
  }
 }
}
function facadeChurch31(){
 facadeFinishes31();
 const wash=0xfffbf4,stone=0xeedbc0,tin=0x5d5a58,cold=0x353639;
 const strip=(a,b,y,h,d,t,m,col,lit=.061)=>{if(b-a>.002&&h>0)box((a+b)*.5,y,d,b-a,h,t,m,col,lit)};
 const pillars=[-9.7,-4,2,8,14],choir=[-10.49,-13.775,-17.28,-20.79,-24.19];
 function facade(x,z,yaw,w,h,panes,gate,piers=[]){
  model=[x,0,z,cos(yaw),sin(yaw)];
  const nave=gate&&gate[2]==='Z-01',l=-w*.5,r=w*.5,door=gate?.[0],Y=gate?.[1];
  // Bake contact shading into the limewash where piers meet the wall.
  // No extra draw calls and no translucent shadow planes against the stone.
  const radius=nave?.3935:.246,fields=piers.map(p=>z-p);
  const splits=fields.flatMap(v=>[-1,1].flatMap(sign=>[radius-.051,radius+.169,radius+.642].map(d=>v+d*sign))).sort((a,b)=>a-b);
  const shade=(u,v)=>{
   let contrast=1;
   for(const p of fields){
    const gap=Math.max(0,Math.abs(p-u)-radius+.048);
    if(gap<.68)contrast*=1-(.34/(1+gap*8)-.052)*Math.min(1,Math.max(0,(10.13-v)*1.8))
   }

   // Contact against the sills and arched heads, in the facade's coordinates.
   for(const [x,y,w,h] of panes){
    const u0=Math.abs(u-x),r=w*.5+.275,t=y+h+.273,curve=w*.687+.273;
    const dx=u0-r,dz=y-.168-v;
    if(dx>.5||dz>.49||v>t+.42)continue;
    const head=Math.max(0,(v-t+curve)/curve);
    const q=head>0?(Math.hypot(u0/r,head)-1)*r:Math.max(0,dx);
    const gap=Math.max(0,dz,q);
    contrast*=1-(v<y?.47:.36)*Math.max(0,(1/(1+gap*10)-.17))
   }
   return contrast
  };
  const levels=[9.43,10.22];
  for(const [x,y,w,h] of panes){
   splits.push(x);
   for(const sign of [-1,1])for(const offset of [.251,.368,.694])splits.push(x+sign*(w*.5+offset));
   levels.push(y-.59,y-.257,y-.127,y+h-w*.687,y+h-.29,y+h+.28,y+h+.665)
  }
  for(const a of [levels,splits]){
   a.sort((a,b)=>a-b);
   for(let i=a.length-1;i>0;i--)if(a[i]-a[i-1]<.039)a.splice(i,1)
  }
  const slab=(a,b,bottom,top)=>{
   if(a>=b)return;
   const xs=[a,...splits.filter(t=>t>a+.001&&t<b-.001),b];
   const ys=[bottom,...levels.filter(y=>y>bottom+.003&&y<top-.003),top];
   for(let i=1;i<xs.length;i++)for(let j=1;j<ys.length;j++){
    const L=xs[i-1],R=xs[i],B=ys[j-1],T=ys[j];
    quad([L,T,.025],[R,T,.025],[R,B,.025],[L,B,.025],'wash31',wash,.063,R*.143,1-B/h,L*.143,1-T/h);
    if((fields.length||panes.length)&&!casting14){
     const list=batch.wash31,buf=list.data||list;
     let k=list.length-64;
     const A=shade(L,T),C=shade(R,B);
     for(const f of [A,shade(R,T),C,A,C,shade(L,B)]){
      buf[k]*=f;buf[k+1]*=f;buf[k+2]*=f;k+=12
     }
    }
   }
   strip(a,b,bottom,top-bottom,-.041,.121,'plaster',wash)
  };
  if(gate){
   slab(l,door-.758,.521,Y);slab(door+.758,r,.521,Y);
   if(nave){
    slab(l,r,Y,5.08);slab(l,-12.49,5.08,7.62);slab(-10.29,r,5.08,7.62);slab(l,r,7.62,h);
    for(let i of [-1,1]){
     box(-11.39+i*1.14,5.06,-.049,.098,2.589,.615,'plaster',0xd1c0a3,.052);
     box(-11.39+i*1.19,5.045,.094,.1,2.589,.101,'stone',0xf3ddad,.051)
    }
    for(let n of [4.951,7.62])box(-11.39,n,.013,2.536,.131,.591,'stone',stone,.055);
    box(-11.39,4.914,.103,2.61,.083,.392,'stone',0x524e4b,.043)
   }else slab(l,r,Y,h)
  }else slab(l,r,.521,h);
  for(const [a,b] of gate?[[l,door-.745],[door+.745,r]]:[[l,r]]){

   strip(a,b,.001,.493,.018,.137,'fieldstone23',rich34?0x5e5247:0x887e6d,.042);
   if(rich34)plinth37(a,b,.0865,0,.49,x+z);
   else quad([a,.494,.091],[b,.494,.091],[b,.008,.091],[a,.008,.091],'fieldstone23',0x9e9384,.043,b*.89,.48,a*.89,0);
   strip(a,b,.491,.042,.024,.195,'stone',0x6a6457);
   strip(a,b,.529,.042,.033,.179,'stone',0x8c8275)
  }
  for(const [k,d,v,c] of [[-.147,.04,.127,0xd4cabe],[-.046,.048,.224,0x897f74],[0,.055,.209,0xf6ebdf],[.049,.107,.316,0xc0ad89],[.154,.128,.339,0xede0c7],[.282,.058,.455,0xe6d6c1],[.342,.052,.478,0x544e44]]){
    strip(l-.06,r+.06,h+k,d,.063,v,'stone',c)
  }
  for(const p of panes)lancet31(...p);
  if(gate){
   const u=door;
   if(nave){
    // Recessed portal beneath the existing choir casement.
    lancet31(u,Y,1.52,.655,.079,'gate');
    for(let i of [-1,1]){
     const j=u+i*.939;
     box(j,.028,.14,.338,Y-.028,.326,'stone',0xddd0b6,.061);
     for(const [t0,t1,depth,width,color] of [[0,.287,.357,.428,0x88816c],[.288,.081,.369,.401,0xada18d],[Y-.174,.072,.401,.373,0xb7aa95],[Y-.102,.061,.419,.415,0xd5c8ae],[Y-.041,.051,.439,.454,0xdeccaf]]){
      box(j,t0,.104,width,t1,depth,'stone',color,.08)
     }
     box(u+i*1.598,0,.071,.304,3.98,.267,'wash31',0xe8e5de,.069);
     box(u+i*1.598,.025,.121,.383,.548,.308,'fieldstone23',0x958470,.066);
     box(u+i*.817,.368,.325,.057,Y-.547,.063,'stone',stone,.048);
     for(let q=0;q<7;q++)box(u+i*1.598,.601+q*.446,.204,.301,.009,.009,'plain',0xa7a093,.039)
    }

    // A pointed transom above the working choir casement, leaving the
    // opening clear for the hinged pane and the view from the organ.
    const head=-11.39,ys=7.629,t=1.235;
    for(const side of [-1,1]){
     const edge=(j,r,d)=>[head+side*(1.076+r)*(1-(j/12)**1.92),ys+(t+r)*j/12,d];
     for(let j=0;j<12;j++){
      const a=edge(j,0,.054),b=edge(j+1,0,.054);
      const uv=X=>.5+(X-head)/2.152;
      quad(a,[head,a[1],a[2]],[head,b[1],b[2]],b,'lancet31',0xb8c3cc,.04,
           .5,(11-j)*.023,uv(a[0]),(12-j)*.023);
      for(const [low,high,d,e,tone] of [[0,.048,.054,.157,0x897e70],[.048,.13,.157,.171,0xede2c9],[.13,.185,.171,.033,0xbfb8a4]]){
       quad(edge(j,low,d),edge(j+1,low,d),edge(j+1,high,e),edge(j,high,e),'stone',tone,.063)
      }
     }
     box(head+side*.558,ys,.064,1.07,.049,.048,'plain',0x35312e,.038);
     // Bent iron cantilevers under the projecting seam-metal hood.
     const x=u+side*1.378;
     box(x,3.215,.283,.082,.808,.13,'plain',0x333632,.054);
     box(x,3.91,.533,.085,.097,.823,'plain',0x333632,.046);
     rod([x,3.34,.307],[x,3.928,.868],.047,.042,'plain',0x373a38,.06,6);
     for(const y of [3.296,3.597,3.827])rod([x,y,.337],[x,y,.378],.031,.026,'plain',0x907f5d,.095,6)
    }
    box(head,ys,.058,.033,t,.037,'plain',0x35312e,.04);
    if(rich34){
     for(const i of [-1,1]){
      box(u+i*1.599,3.819,.221,.37,.056,.113,'stone',0xd1c2a8,.044);
      box(u+i*1.599,3.737,.199,.324,.08,.096,'stone',0xb4a287,.041);
      for(const y of [.976,2.29]){
       box(u+i*.937,y,.299,.332,.012,.021,'stone',0x998473,.034)
      }
     }
     box(u,3.858,.26,3.567,.031,.18,'stone',0xe8cda7,.048);
     box(u,3.958,.347,3.622,.047,.107,'stone',0xedcdab,.048)
    }
    for(let i of [-1,1]){
     box(u+i*1.268,2.726,.05,.058,.456,.048,'plain',0x69543e,.035);
     box(u+i*1.268,3.012,.05,.279,.043,.049,'plain',0x69543e,.038);
     rod([u+i*1.23,2.665,.062],[u+i*1.36,2.818,.062],.015,.014,'plain',0x69543e,.026,5)
    }
    box(u,3.87,.136,3.571,.145,.368,'stone',0xe6dcc0,.047);
    box(u,4.008,.46,3.683,.079,1.005,'plain',tin,.04);
    quad([u-1.837,4.404,.014],[u+1.837,4.404,.014],[u+1.837,4.086,.962],[u-1.837,4.086,.962],'sheet31',white,.063,7,1);
    for(let i of [-1,1])quad([u+i*1.836,4.402,.015],[u+i*1.836,4.086,.962],[u+i*1.836,4.086,.01],[u+i*1.836,4.086,.01],'plain',tin,.059);
    const x0=u-2.362;
    eased29(x0,.017,.283,.168,4.082,.139,'carvedOak',0xb0885c,.072,.017);
    eased29(x0,2.842,.276,1.846,.144,.158,'carvedOak',0xc39764,.073,.015);
    box(x0,.012,.279,.21,.53,.184,'plain',cold,.072);
    for(let i of [.162,.461,2.915]){
     rod([x0,i,.023],[x0,i,.214],.031,.031,'plain',0x534534,.041,6);
     rod([x0,i,.348],[x0,i,.375],.021,.021,'plain',0xbcaa8d,.058,7)
    }
    // Unlit six-sided votive lantern above the arch.
    rod([u,3.434,.022],[u,3.434,.403],.021,.021,'plain',0x463529,.046,7);
    cyl(u,3.138,.359,.025,.066,'plain',0x433425,.047,6,.099);
    cyl(u,3.204,.359,.091,.171,'plain',0x6d7376,.067,6,.106);
    for(let i=0;i<6;i++) {
     const v=i*PI/3;
     rod([u+.09*cos(v),3.201,.359+.09*sin(v)],[u+.106*cos(v),3.374,.359+.106*sin(v)],.009,.012,'plain',0x32281f,.033,4)
    }
    cyl(u,3.374,.359,.127,.069,'plain',0x453b34,.055,6,.034);
    oval(u,3.133,.359,.022,.041,.022,'brass',0x997861,.044,6)
   }else{
    for(const i of [-1,1])box(u+i*.867,.03,.046,.2,Y,.228,'stone',0xdcc9a7,.058);
    eased29(u,Y,.073,2.096,.163,.264,'stone',0xdfd5c1,.073,.017);
    box(u,Y+.16,.139,1.12,.456,.15,'wood',0x7d673f,.078);

    wall(u,Y+.19,.236,1.016,.375,gate[2],white,.116);
    if(rich34){
     // Return the jambs into the old sacristy. Blocks, stops and cornice
     // are all outside the swinging leaves and the clear doorway width.
     for(const i of [-1,1]){
      const x=u+i*.867;
      box(x,.33,.111,.252,.261,.162,'stone',0xc3b89e,.047);
      box(x,.573,.125,.272,.059,.179,'stone',0xead8b8,.051);
      box(x,.628,.112,.233,.043,.169,'stone',0xa98d70,.045);
      box(x,Y-.156,.108,.23,.069,.143,'stone',0xd8bc94,.043);
      box(x,Y-.089,.117,.282,.094,.186,'stone',0xf3dec4,.046);
      for(const dir of [-1,1])box(x+dir*.077,.648,.161,.026,Y-.77,.052,'stone',0xb29672,.054);
      box(x, .666,.154,.087,Y-.818,.031,'stone',0xe9d9c0,.053);
      for(const y of [Y+.226,Y+.531])rod([u+i*.494,y,.228],[u+i*.494,y,.251],.016,.014,'plain',0xa48952,.071,7);
     }
     box(u,Y+.136,.166,2.15,.048,.29,'stone',0xedd9b5,.054);
     box(u,Y+.558,.176,1.165,.047,.188,'stone',0xccb491,.053);
     box(u,Y+.597,.152,1.19,.042,.241,'stone',0xecdebe,.056)
    }
   }
  }
  model=null
 }
 facade(7.325,4.7,-PI/2,29.4,10.62,[[-6.3,2.902,1.63,5.974],[-.3,2.42,1.807,6.41],[5.7,2.42,1.807,6.41],[11.7,2.42,1.807,6.41,.03,'blind']],[-11.8,2.512,'Z-01'],pillars);
 facade(5.28,-17.283,-PI/2,14.53,10.62,[-5.21,-1.747,1.747,5.21].map(x=>[x,2.477,1.541,6.517]),null,choir);
 facade(6.26,-10.288,PI,2.22,10.62,[]);
 facade(-.09,-24.455,PI,10.9,10.62,[[-2.685,2.535,1.629,6.459],[0,4.989,1.66,4.124],[2.685,2.535,1.629,6.459]]);
 facade(-11.24,-23.967,PI,11.55,8.62,[[-2.53,1.391,1.396,1.91],[2.68,1.391,1.406,1.91],[-2.53,5.771,1.396,1.829],[2.68,5.771,1.406,1.829]],[.02,2.845,'Z-02']);
 box(-5.44,0,-24.191,.185,11.027,.69,'plaster',wash,.067);
 box(7.209,0,-10.116,.29,11.02,.419,'plaster',wash,.068);
 box(7.209,0,19.498,.29,11.02,.34,'plaster',wash,.068);
 box(4.49,0,19.615,5.7,11.091,.171,'plaster',wash,.074);
 box(-17.015,0,-20.4,.175,8.735,7.36,'plaster',wash,.064);
 box(-11.284,8.734,-19,11.797,.34,10.13,'stone',0x594946,.1);
 // The southwest and old sacristy thresholds remain aligned with their moving leaves.
 for(const [x,z,c,r,g] of [[7.24,16.5,0,-1,'Z-01'],[-11.26,-23.9,-1,0,'Z-02']]){
   const y=g==='Z-01'?0:.333;
   model=[x,y,z,c,r];
   for(let i of [-1,1])box(i*.748,0,0,.068,2.494,.413,'wood',0x9d6943,.084);
   box(0,2.481,0,1.556,.082,.386,'wood',0xa07553,.082);
   box(0,.01,0,1.584,.033,.51,'stone',0xe8c59d,.089)
 }
 model=null;
 function buttress(x,z,d,w){
  const pale=0xfffbf5,reach=d*.701;
  box(x+d*.5,.014,z,d,3.166,w,'wash31',0xeae5da,.062);
  box(x+d*.496,3.179,z,d+.053,.144,w+.067,'stone',0x625e56,.051);
  box(x+d*.487,3.315,z,d+.038,.043,w+.099,'plain',cold,.053);
  box(x+reach*.5,3.323,z,reach,6.138,w-.034,'wash31',pale,.065);
  box(x+reach*.5,9.455,z,reach+.054,.062,w+.043,'stone',0xc5c1b6,.076);
  const a=x-.035,b=x+reach+.082;
  const front=i=>[b,9.51,z+i*(w*.5+.058)],back=i=>[a,10.064,z+i*(w*.5+.058)];
  quad(front(-1),front(1),back(1),back(-1),'sheet31',0xaaa18d,.051);
  for(const i of [-1,1]){
    let p=front(i),q=back(i),r=[a,p[1],q[2]];
    quad(p,q,r,r,'plaster',0xe4ddcf,.055);
    rod(q,p,.034,.034,'plain',tin,.04,5)
  }
  box(b,9.48,z,.04,.058,w+.15,'plain',tin,.051);
  box(x+d/2,.016,z,d+.068,.474,w+.063,'fieldstone23',0x90867b,.046);

  box(x+d*.5,.495,z,d+.078,.055,w+.08,'stone',0x887e6f,.054);
  if(rich34){
   const prior=model;
   model=[x,0,z,0,-1];
   plinth37(-w*.5-.031,w*.5+.031,d+.034,.015,.49,z);
   for(const i of [-1,1]){
    model=[x+d*.5,0,z,i,0];
    plinth37(-d*.5-.034,d*.5+.034,w*.5+.0315,.015,.49,z+i*.7)
   }
   model=prior;
   // Grasses spring up where the mower cannot reach the corners.
   // Reuse the existing seasonal verge batch. Avoid the door thresholds.
   if(z<-1||z>2&&z<10){
    const r=roll14(50071+Math.round(151*z));
    for(let i=0;i<32;i++){
     const side=i&1?1:-1;
     const cx=x+.169+(d-.045)*r(),cz=z+side*(w*.5+.075+.123*r());
     const a=r()*PI,h=.041+.064*r(),radius=h*.93;
     const u=cos(a)*radius,v=sin(a)*radius;
     quad([cx-u+.017,h,cz-v],[cx+u+.017,h,cz+v],[cx+.38*u,-.019,cz+.38*v],[cx-.38*u,-.019,cz-.38*v],'verge31',0x969f8b,.039)
    }
   }
  }
 }
 for(const z of pillars){
  const deep=z<=8?.84:.457;
  buttress(7.32,z,deep,.787);
  solid(7.32+deep*.5,z,deep,.787)
 }
 for(const z of choir){
  buttress(5.28,z,.596,.492);solid(5.538,z,.652,.508)
 }
 const eave=11.037,ridge=16.305;
 for(let [x,z0,z1] of [[7.57,-10.37,19.59],[5.53,-24.584,-10.352]]){
  for(const side of [-1,1]){
    const a=side*x;
    quad([a,eave,z1],[a,eave,z0],[0,ridge,z0],[0,ridge,z1],'sheet31',white,.061,(z1-z0)/.79,1);
    box(a-side*.17,eave-.066,(z0+z1)*.5,.379,.066,z1-z0,'plain',0x4c4947,.039);
    for(const z of [z0,z1]){
      quad([a,eave-.086,z],[0,ridge-.023,z],[0,10.72,z],[a,10.72,z],'plaster',wash,.066);
      rod([a,eave,z],[0,ridge,z],.085,.085,'stone',0xb7a586,.076,7)
    }
    for(let i=0;i<=(z1-z0)/.79;i++)rod([a,eave+.012,z0+i*.79],[0,ridge+.015,z0+i*.79],.017,.018,'plain',0x5b5757,.049,4)
  }
  rod([x,eave-.045,z0],[x,eave-.045,z1],.098,.098,'plain',0x4a4240,.067,8);
  for(let t=z0+.49;t<z1;t+=1.64)rod([x,eave-.052,t],[x,eave-.052,t+.052],.105,.105,'plain',0x9d9380,.055,7);
  for(let t=z0+2.42;t<z1-.7;t+=6.818){
    const y=eave+.949,k=x-x*.949/(ridge-eave);
    for(let i of [-1,1]){
     const a=[k,y+.324,t],b=[k,y,t+i*.253],c=[k-1.146,y+.324,t];
     quad(a,b,[k,y,t],[k,y,t],'plain',0x242526,.043);
     quad(a,b,c,c,'sheet31',0x897a73,.069);
     rod(a,b,.022,.022,'plain',tin,.062,5)
    }
  }
 }
 for(const [x,z] of [[7.467,19.301],[7.54,-9.082],[5.451,-23.678]]){
   cyl(x,.176,z,.067,10.534,'plain',0x494442,.052,9);
   for(const h of [.81,3.78,7.21,9.34]){
    cyl(x,h,z,.078,.042,'plain',0x92816e,.056,8);
    rod([x,h,z],[x-.23,h,z],.026,.026,'plain',tin,.038,5)
   }
   rod([x,10.697,z],[x+.094,10.95,z],.065,.104,'plain',tin,.085,7);
   cyl(x,.082,z,.133,.28,'plain',0x39362e,.045,8);
   cyl(x,.32,z,.153,.042,'plain',0x594437,.058,8)
 }
}
function facadeTower31(){
 const zc=39.98,R=3.33,ivory=0xfff9e7,gold=0xd6ac6c,iron=0x392f2a,sun=0xffd079,top=24;
 for(let j=0;j<4;j++){
  const a=PI*.5*j;model=[0,0,zc,cos(a),sin(a)];
  box(0,.01,R-.13,2*R,23.99,.26,'wash31',sun,.072);
  box(0,.01,R,6.79,.641,.193,'fieldstone23',0x907f66,.046);
  for(const sign of [-1,1]){
   const u=sign*(R-.287);
   box(u,.486,R,.59,23.407,.236,'wash31',ivory,.064);
   box(u,0,R,.656,.65,.254,'fieldstone23',0x9d8e74,.054);
   // Plaster arcading returns along each corner under the spire.
   for(let i=0;i<4;i++){
    const x=sign*(R-.64-i*.451),y=22.317+.244*i;
    box(x,y,R,.117,23.89-y,.188,'plaster',ivory,.068);
    const p=(n,r)=>[x-sign*.232+sign*r*cos(n*PI/6),23.17+.162*i+.24*sin(n*PI/6),R+.089];
    for(let n=0;n<6;n++){
     const v=p(n,.17),w=p(n+1,.17);
     quad(v,w,[w[0],23.93,w[2]],[v[0],23.93,v[2]],'plaster',ivory,.074)
    }
   }
  }
  lancet31(0,4.91,1.19,1.98,R+.002,'vent');
  lancet31(0,11.52,.81,1.72,R+.002,'vent');
  lancet31(0,15.596,1.663,5.336,R+.002,j===2?'blind':'tower');
  // Embossed clocks sit in front of the yellow gables.
  rod([0,22.857,R+.006],[0,22.857,R+.105],.957,.924,'plain',iron,.08,28);
  wall(0,21.904,R+.109,1.906,1.906,'dial24',white,.112);
  for(const sign of [-1,1]){
   quad([0,25.86,R+.019],[sign*1.72,23.887,R+.019],[sign*1.72,23.66,R+.019],[0,23.66,R+.019],'wash31',sun,.064);
   const p=(s,v,d)=>[sign*s,25.955-s*1.107+v,R+d];
   for(const [k,h,d,col] of [[-.381,.27,.11,ivory],[-.111,.087,.148,0xcac2a7],[-.024,.088,.202,ivory],[.064,.093,.233,0x443f3d]]){
    const l=top+k;
    quad(p(0,k,d),p(1.795,k,d),p(1.795,k+h,d),p(0,k+h,d),'plaster',col,.065);
    quad(p(0,k,d),p(1.795,k,d),p(1.795,k,-.08),p(0,k,-.08),'plaster',col,.042);
    box(sign*2.589,l,R+.026,1.731,h,d*1.93,'stone',col,.065)
   }
   const A=p(0,.147,.219),B=p(1.79,.147,.219),C=[sign*1.79,24.156,1.361],D=[0,26.101,1.361];
   quad(A,B,C,D,'sheet31',white,.054,3,2);
   for(let i=0;i<4;i++){
    const t=i*.25;
    rod([B[0]*t,A[1]+(B[1]-A[1])*t,A[2]],[C[0]*t,D[1]+(C[1]-D[1])*t,D[2]],.025,.025,'plain',0x4a4644,.05,4)
   }
  }
  const apex=[0,34.184,0];
  const coord=i=>[i*3.59/6,24.15,3.59];
  for(let n=-6;n<6;n++){
   quad(coord(n),coord(n+1),apex,apex,'sheet31',0xb7afb2,.046,1,6);
   rod(coord(n),apex,.017,.007,'plain',0x332f2e,.037,4)
  }
  box(0,24.064,3.471,7.17,.102,.245,'plain',0x383432,.041)
 }
 model=null;
 cyl(0,34.043,zc,.044,2.636,'plain',iron,.087,7);
 for(let i=0;i<3;i++)oval(0,34.152+i*.447,zc,.25-i*.059,.204-i*.052,.25-i*.059,'brass',gold,.069,8);
 for(const [h,w] of [[35.787,1.025],[36.207,.647]]){
  box(0,h,zc,w,.071,.074,'plain',iron,.056);
  box(0,h,zc,.071,.071,w,'plain',iron,.056)
 }
 oval(0,36.686,zc,.081,.083,.081,'brass',gold,.065,7)
}


function routedPew31(x,z,sign,grain,walnut,highlight){
 const border=[
  [-.193,.395],[.192,.395],[.223,.411],[.237,.438],[.237,1.004],
  [.234,1.022],[.224,1.038],[.21,1.049],[.192,1.055],[.172,1.057],[.152,1.055],[.134,1.049],[.119,1.038],[.101,1.021],[.089,1.002],
  [.063,.92],[.044,.873],[.012,.829],[-.039,.79],[-.096,.769],
  [-.192,.762],[-.226,.746],[-.239,.716],[-.239,.438],[-.225,.412]
 ];
 let prev;
 const grainRun=[grain];
 for(let j=0;j<border.length;j++){
   const a=border[j],b=border[(j+1)%border.length];
   grainRun.push(grainRun[j]+.94*hypot(a[0]-b[0],a[1]-b[1]))
 }
 // Under-cut, rubbed bead, return, and the pencil line at its inner edge.
 // An offset along the two adjoining normals keeps the bead a constant width.
 const offsets=border.map(([u,h],k)=>{
  const normal=([v,t],a)=>{const d=hypot(u-v,h-t);return [(t-h)*a/d,(u-v)*a/d]};
  const a=normal(border[(k+border.length-1)%border.length],1),b=normal(border[(k+1)%border.length],-1);
  const s=1/(1+a[0]*b[0]+a[1]*b[1]);
  return [(a[0]+b[0])*s,(a[1]+b[1])*s]
 });
 for(let [w,t,col] of [[0,0],[.007,.003,0x6a4839],[.014,.011,highlight],[.023,.01,walnut],[.032,0,0x865d4a]]){
  const rim=border.map(([u,h],k)=>[x+sign*(.0687+t),h+w*offsets[k][1],z+u+w*offsets[k][0]]);
  if(prev)for(let k=0;k<rim.length;k++){
   const j=(k+1)%rim.length;
   const len=hypot(border[j][0]-border[k][0],border[j][1]-border[k][1]);
   if(rich34){
    quad(prev[k],prev[j],rim[j],rim[k],'wood',col,.023,grainRun[k+1],grain+w,grainRun[k],grain+prev.width36);
    const gradient=(i,q)=>[sign,-q*offsets[i][1],-q*offsets[i][0]];
    const g=w<.009?.62:w<.017?.67:w<.025?.066:-.537;
    const h=w<.009?.69:w<.017?.066:w<.025?-.537:-1.19;
    normals29('wood',gradient(k,g),gradient(j,g),gradient(j,h),gradient(k,h))
   }else quad(prev[k],prev[j],rim[j],rim[k],'wood',col,.023,grain+len,grain+w,grain,grain+w-.01)
  }
  rim.width36=w;prev=rim
 }
 if(rich34)return;
 // Two recessed brass pegs at the seat joint. Only the caps stand proud.
 for(let dz of [-.16,.16]){
  const X=x+sign*.0688,y=.466,Z=z+dz;
  const p=(j,r,d)=>[X+sign*d,y+r*cos(j*PI/4),Z+r*sin(j*PI/4)];
  for(let j=0;j<8;j++){
   quad(p(j,.013,0),p(j+1,.013,0),p(j+1,.008,.001),p(j,.008,.001),'plain',0x311e13,.013);
   const c=p(0,0,.0034);
   quad(p(j,.008,.001),p(j+1,.008,.001),c,c,'brass',j<2||j>=6?0xd4b68c:0x856445,.041)
  }
 }
}
function pewDetails31(x,z,walnut,light,offset,phase){
 // Three boards, bevelled at the joints. In the hiding view the grain of
 // the seat and the rails runs along the span, never across it.
 const front=z-.277,span=1.35;
 cleats34(x,z,offset,walnut,light);
 for(let n=0;n<3;n++){
  const edge=front+n*.137,A=x-span,B=x+span,grain=offset+n*.34;
  const row=(d,h)=>[[A,h,edge+d],[B,h,edge+d]];
  let prior=row(0,.4197);
  for(const [d,h,tint] of [[.005,.415,0x664334],[.133,.415,n===1?walnut:0xbaa18c],[.137,.4197,light]]){
   const q=row(d,h);
   quad(prior[0],prior[1],q[1],q[0],'wood',tint,.017,grain+2.22,grain+d,grain,grain+max(0,d-.129));
   prior=q
  }
 }
 for(const side of [-1,1]){
  // Tapered oak corner blocks tenoned into the side stiles, high enough
  // to see down the aisle while lying beneath the bench.
  const a=x+1.35*side,b=x+1.164*side;
  for(let dz of [-.183,.079]){
   const R=(X,H,d)=>[X,H,z+dz+d];
   for(let d of [-.021,.021])quad(R(a,.413,d),R(b,.413,d),R(b,.389,d),R(a,.333,d),'wood',walnut,.016,.133,.071);
   quad(R(a,.333,-.021),R(a,.333,.021),R(b,.389,.021),R(b,.389,-.021),'carvedOak',walnut,.023,.042,.163);
   quad(R(b,.389,-.021),R(b,.389,.021),R(b,.413,.021),R(b,.413,-.021),'wood',light,.014,.042,.024)
  }
 }
 // Narrow velvet piping, sewn along the rolled edges of the pad.
 for(const d of [-1,1]){
  const seam=z-.07+d*.201;
  const stroke=(height,b,t,col)=>{
   quad([x-1.355,height,seam+d*b],[x+1.355,height,seam+d*b],
    [x+1.355,height+.004,seam+d*t],[x-1.355,height+.004,seam+d*t],
    'velvet',col,.022,offset+2.74,.5,offset,.495)
  };
  stroke(.545,-.001,.002,0x712e33);stroke(.549,.002,.003,0xffdbcd);stroke(.553,.003,-.001,0xb6757c)
 }
 // A shadow behind the book ledge and a thin moulding returning under the cap.
 for(let side of [-1,1]){
  const Z=(y,d)=>z+.152+(y-.42)*.085+side*(.043+d);
  let Y=1.017,D=.022;
  for(let [y,d,c] of [[1.008,.012,0x754936],[.996,.009,light],[.985,.001,walnut]]){
   quad([x-1.35,Y,Z(Y,D)],[x+1.35,Y,Z(Y,D)],[x+1.35,y,Z(y,d)],[x-1.35,y,Z(y,d)],'wood',c,.021,offset+2.19,Y,offset,y);
   Y=y;D=d
  }
 }
 if(z<11.8){
  for(const dx of [-1.23,1.23]){
   const X=x+dx;
   for(let u of [-.022,.022]){
    const p=(Y,Z)=>[X+u,Y,z+Z];
    quad(p(.609,.193),p(.609,.335),p(.574,.335),p(.464,.194),'carvedOak',walnut,.012,.139,.135)
   }
   quad([X-.022,.574,z+.335],[X+.022,.574,z+.335],[X+.022,.464,z+.194],[X-.022,.464,z+.194],'wood',walnut,.01,.044,.176)
  }
 }else{
  // At the last pew the stacking chairs are tucked in against the back.
  // Leave the aisles and the path between the banks exactly as before.
  for(let n=0;n<6;n++)choirChair31(x+(n-2.5)*.451,z,.5+.5*sin(n*16.3+x*11+phase))
 }
}
function choirChair31(x,z,k){
 const depth=.274+(k-.5)*.016;
 const leg=0x9d8166,black=0x282522,edge=0xdabc9e;
 const tube=(a,b,r=.011,col=leg,n=5)=>rod(a,b,r,r,'brass',col,.035,n);
 for(let s of [-1,1]){
  const point=(h,v,d)=>[x+s*v,h,z+d];
  for(let d of [-1,1]){
   const base=depth+.14+.153*d,p=point(.03,.196,base);
   rod(point(.005,.197,base),p,.015,.013,'plain',black,.008,5);
   tube(p,point(.442,.172,depth+.14+d*.115),.012,leg)
  }
  tube(point(.401,.176,depth+.025),point(.401,.176,depth+.26),.013);
  tube(point(.432,.172,depth+.025),point(.898,.185,depth),.013,leg,6);
  tube(point(.898,.185,depth),point(.922,.164,depth),.012,edge)
 }
 // The five thin cross rails bow toward the back along a shallow arc.
 for(let j=0;j<=5;j++){
  const top=j===5,H=top?.922:.61+j*.058,W=top?.164:.176+j*.0015;
  const depth1=depth+(top?0:(.898-H)*.054);
  const p=i=>[x+W*i,H,z+depth1-.016*(1-i*i)];
  for(let i=-1;i<1;i++)tube(p(i),p(i+1),top?.012:.007,top?edge:leg)
 }
 // A dark lacquered frame beneath the red fabric, with a soft welt.
 const cy=z+depth+.149,p=t=>Math.sign(t)*Math.pow(abs(t),.51);
 let prev,base;
 for(let [q,h,c,m='velvet'] of [[.896,.39],[.926,.411,0x56352a,'plain'],[1,.429,0x9c6264],[.994,.456,0xe29d94],[.92,.47,0xf5c5b8],[.001,.482,0xebb9b4]]){
  const cur=circlePoints(12).map(([a,b])=>[x+.2*q*p(a),h,cy+.153*q*p(b)]);
  if(prev)for(let j=0;j<12;j++)quad(cur[j],cur[j+1],prev[j+1],prev[j],m,c,.042,j/12+.081,h*3,j/12,prev.h*3);
  if(!prev)base=cur;
  cur.h=h;prev=cur
 }
 for(let j=0;j<6;j++)quad(base[j*2],base[j*2+1],base[j*2+2],[x,.39,cy],'wood',0x846d59,.008)
}

// Vranov nave. A single continuous section for each moulding keeps a clean
// silhouette under both daylight from the lancets and raking torch light.
let lower31=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches;
function moulding31(profile,n,rise,along,z=0){
 const point=(angle,[r,d])=>[r*cos(angle),rise+along*r*sin(angle),z+d];
 for(let k=1;k<profile.length;k++){
  const prev=profile[k-1],cur=profile[k],dr=cur[0]-prev[0],dd=cur[1]-prev[1];
  const normal=a=>[-dd*cos(a),-dd*sin(a)/along,dr];
  const w=Math.hypot(dr,dd)*.39,u=Math.abs(prev[0])*.39*PI/n;
  let p=point(0,prev),q=point(0,cur),m=normal(0);
  for(let j=1;j<=n;j++){
   const a=j*PI/n,v=point(a,prev),t=point(a,cur),b=normal(a);
   quad(p,v,t,q,'plaster',cur[2],.032,j*u,.04+w,(j-1)*u,.04);
   normals29('plaster',m,b,b,m);
   p=v;q=t;m=b
  }
 }
}
function rib31(z,r){
 // Soft round nosing and two hollow chamfers, separated by the ochre bead.
 // The final splay intersects the fresco barrel, with no floating gap.
 const edge=[
  [r-.42,.326],[r-.449,.343,0xffefd7],[r-.45,.372,0xffdfa8],
  [r-.405,.385,0xb5774a],[r-.396,.407,0xe5b67c],[r-.361,.415,0x845447],
  [r-.327,.452,0xd39872],[r-.306,.508,0xf5cda2],[r-.304,.544,0xffe6c6],
  [r-.351,.556,0xc68e64],[r-.341,.581,0xffe7ac],[r-.302,.602,0xf2cc98],
  [r-.107,.608,0xc69b81],[r+.147,.703,0x885d4d]
 ];
 const lip=lower31?[0,1,2,4,5,7,9,10,11,13].map(i=>edge[i]):edge;
 const sec=lip.map(([a,b],n)=>[a,-b,lip[n+1]?.[2]]).reverse();
 moulding31(sec.concat([[r-.42,.326,0xf2d6af]],lip.slice(1)),lower31?36:48,8.8,.78,z)
}
function returns31(){
 const section=[
  [.469,-.319],[.504,-.206,0x926b5e],[.507,-.158,0xe6b597],[.523,-.152,0xd7b08e],
  [.523,-.099,0xffdebc],[.48,-.048,0xbd856c],[.479,.225,0xf5c5b7],[.489,.232,0x93644e],
  [.492,.26,0xffdbac],[.489,.28,0xad7158],[.517,.303,0xffe6bf],[.519,.33,0xe3b98e],[.47,.34,0xbb8976]
 ];
 for(let sign of [-1,1])for(let n=1;n<section.length;n++){
  let p=(j,h)=>[sign*section[j][0],h,section[j][1]];
  let a=section[n-1][1],b=section[n][1];
  quad(p(n-1,7.388),p(n,7.388),p(n,1.127),p(n-1,1.127),n===6?'shaft':'plaster',section[n][2],.046,b+.536,.917,a+.536,.056)
 }
}
// Cut leaves, rolled ends and chased hollows, all sharing a local grain.
// t is distance down the spine, r the lobed width, h the lift from the
// woodwork. The curled tips turn back toward the viewer at a grazing angle.
const acanthus30=[
 [0,.072,-.07],[.265,.437,.071],[.451,.817,.268],
 [.511,.659,.349],[.661,1,.498],[.717,.799,.657],
 [.806,.86,.932],[.906,.563,1.05],[.973,.416,.888],[.992,.159,.59],[.98,.12,.24]
];
const slimLeaf30=[acanthus30[0],acanthus30[2],acanthus30[4],acanthus30[7],acanthus30[9]];
const rib30=[[-1,-.114],[-.654,.122],[-.285,-.062],[0,.301],[.285,-.062],[.654,.122],[1,-.114]];
function leaf31(x,y,z,dx,dy,w,finish='brass',detail=0){
 const l=Math.hypot(dx,dy);if(l<.00001)return;
 const u=dy/l,v=-dx/l;
 const large=!lower31&&!casting14&&(detail||w>=.067&&l>.211),small=lower31||casting14||w<.034;
 const rows=large?acanthus30:small?[acanthus30[0],acanthus30[4],acanthus30[7],acanthus30[9]]:slimLeaf30;
 const ribs=large?rib30:small?[[-1,-.091],[0,.281],[1,-.091]]:[[-1,-.12],[-.47,.038],[0,.298],[.47,.038],[1,-.12]];
 const spiral=detail?detail*.681:((dx>0?1:-1)*.483);
 const cells=rows.map(([t,r,h])=>{
   const wt=w*r,curve=spiral*w*sin(PI*t)*(1.13-.49*t);
   return ribs.map(([a,b])=>{
     const side=curve+wt*a,reach=t-.34*r*abs(a)*w/l;
     return [x+reach*dx+side*u,y+reach*dy+side*v,z+h*w+wt*b]
   })
 });
 // The normals cross the whole moulded return. The thin folded lip
 // and the small flat at the centre catch separate highlights.
 const ns=casting14?cells:cells.map((line,i)=>line.map((p,j)=>{
   const a=line[max(j-1,0)],b=line[min(j+1,line.length-1)];
   const c=cells[max(0,i-1)][j],d=cells[min(rows.length-1,i+1)][j];
   let h=b[0]-a[0],k=b[1]-a[1],f=b[2]-a[2],r=d[0]-c[0],t=d[1]-c[1],g=d[2]-c[2];
   const q=1/max(.0000001,abs(h*t-k*r));
   const roll=ribs[j][0];
   let glint=roll*(abs(roll)>.94?.96:.29);
   if(large&&abs(roll)===.285)glint=.53*Math.sign(roll);
   return [(k*g-f*t)*q+.93*u*glint,(r*f-h*g)*q+.93*v*glint,1]
 }));
 for(let k=1;k<rows.length;k++){
   let p=cells[k-1],q=cells[k],n=ns[k-1],m=ns[k];
   for(let j=1;j<ribs.length;j++){
    const a=abs(ribs[j-1][0]+ribs[j][0]);
    const stain=k===1?0x995630:k===rows.length-1?0x905126:a>1.3?0xad753d:a>.72?0x9e5e2a:0xf2bc64;
    quad(p[j-1],p[j],q[j],q[j-1],finish,stain,.046,.2+.033*ribs[j][0],.1+.138*rows[k][0],.2+.033*ribs[j-1][0],.1+.138*rows[k-1][0]);
    normals29(finish,n[j-1],n[j],m[j],m[j-1])
   }
 }
}

function crest31(top){
 // Pair of opposed scrolls on the raised centre of each side altar.
 for(let f of [-1,1]){
  const pt=(j,y,d)=>[f*j*.095,top(.5+j*.095/3.5)+y,d];
  for(let k=0;k<16;k++){
   let p=(j,a,b)=>pt(j,a,b);
   for(let [a,b,c,d,stain] of [[.166,.429,.2,.481,0xffde96],[.2,.481,.24,.477,0xe8bb72],[.24,.477,.27,.325,0xf8d291],[.27,.325,.28,-.04,0xc19261]]){
    quad(p(k,a,b),p(k+1,a,b),p(k+1,c,d),p(k,c,d),'brass',stain,.071,.168,.117,.05,.04)
   }
  }
  for(let j of [1,2.4,4,5.6,7.2,8.8,10.4,12,13.6]){
   const [x,y,d]=pt(j,.207,.408);
   leaf31(x,y,d,f*.192,.244-.013*j,.073-.002*j)
  }
  for(let j=0;j<4;j++)leaf31(f*.034,top(.5)+.185,.444+j*.012,f*(.298-.068*j),.126+.085*j,.065)
 }
 oval(0,top(.5)+.253,.494,.101,.142,.065,'brass',0xffe8b3,.093,10)
}
function station31(i,z,galleryX){
 // Tuck stations into the strips of plaster clear of both capital
 // and altarpiece. The two nearest the entrance hang on the arcade.
 model=galleryX?[galleryX,-.244,14.251,-.924,0]:
  [i<0?-6.768:6.921,0,z+(z===13?.124:-.124),0,i*.865];
 box(0,1.657,.011,.694,1.057,.115,'wood',0x563e31);
 wall(0,1.73,.077,.56,.903,(galleryX?i<0:(z+3)%12)?'station':'rising',0xf3ddc2,.081);
 mitre19(0,1.649,.07,.718,1.065,1,[[0,-.038],[.008,.053,0x724a36],[.021,.067,0x94613c],[.037,.044,0x684537],[.049,.029,0x432d24],[.06,.051,0x92633c]],'wood');
 mitre19(0,1.709,.07,.598,.945,1,[[0,.051],[.009,.055,0xffdb8d],[.015,.043,0xba8537],[.022,.002,0xecbe79]],'brass',.074);
 box(0,1.613,.049,.794,.061,.161,'wood',0x715242);
 box(0,1.658,.125,.794,.014,.028,'brass',0xfed399,.046);
 box(0,2.697,.057,.795,.041,.163,'wood',0x624737);
 box(0,2.717,.136,.801,.016,.021,'brass',0xffdd9d,.054);
 for(let f of [-1,1]){
  for(let j=0;j<6;j++){
   let p=(j,h,d)=>[f*j*.064,2.709+.141*(1+cos(PI*j/6))*.5+h,d];
   quad(p(j,0,.112),p(j+1,0,.112),p(j+1,.023,.13),p(j,.023,.13),'brass',0xe8c58b,.056);
   quad(p(j,.023,.13),p(j+1,.023,.13),p(j+1,.023,-.01),p(j,.023,-.01),'wood',0x966b4b,.043);
   quad([j*.064*f,2.68,.098],[(j+1)*.064*f,2.68,.098],p(j+1,0,.112),p(j,0,.112),'wood',0x694634,.038)
  }
  leaf31(f*.02,2.735,.111,.145*f,.034,.027);
  leaf31(f*.302,1.658,.102,-.121*f,-.101,.037);
  for(let y of [1.73,2.634])leaf31(f*.319,y,.12,f*.059,y>2?.109:-.102,.031);
 }
 box(0,2.861,.072,.032,.205,.048,'brass',0xe3ba75,.065);
 box(0,2.982,.072,.138,.027,.049,'brass',0xeac891,.074);
 model=null
}

// The retables use the original panel throughout. Lay out section lines
// at the shell, head, neck, sleeves, hem and pedestal in atlas pixels,
// and shape the two saints as separate high-relief profiles. There is
// one continuous UV sheet so the gilding never doubles at grazing angles.
function retable31(top){
 const rows=[
  [0],[32],[71],[101],[116],[139],[175],[185],[196],[214],[226],
  [230,139,157,.042,128,157,.082],
  [236,137,160,.118,127,158,.167],
  [244,136,161,.18,127,158,.19],
  [251,136,161,.182,127,158,.196],
  [258,137,159,.154,126,158,.19],
  [262,132,165,.135,120,165,.171],
  [269,125,170,.165,116,169,.202],
  [284,116,177,.208,110,175,.222],
  [297,110,183,.229,104,181,.229],
  [308,108,184,.212,103,182,.24],
  [316,111,179,.192,101,181,.195],
  [322,113,172,.21,105,182,.207],
  [346,115,171,.197,106,180,.223],
  [371,114,169,.2,107,177,.213],
  [398,112,171,.175,105,174,.175],
  [411,110,177,.17,104,176,.152],
  [421,109,177,.124,103,173,.14],
  [424],[435],[442],[459],[476],[490],[511],[535],[566],[592],[625]
 ];
 const left=[0,24,52,79,91,99,105,110,116,122,128,134,140,146,152,158,164,170,176,182,189,196,205,216,240,272,298];
 if(lower31){
  // Retain the sculpture's head and the shelf edges. Step over every
  // second interior meridian and the intermediate rows of the drapery.
  for(let i=left.length-1;i>=0;i--)if(i%2&&i!==13)left.splice(i,1);
  for(let i=rows.length-1;i>=0;i--)if([32,71,139,196,251,262,284,316,346,398,459,511,566].includes(rows[i][0]))rows.splice(i,1)
 }
 const cols=left.concat([312.5],left.map(i=>625-i).reverse());
 const dome=x=>sqrt(max(0,1-x*x));
 const outline=(u,v)=>{
  const d=min(u,1-u);
  return [3.44*(u-.5),mix(top(u),.097,v),.283+.033*clamp((.143-d)*30)-.029*clamp((d-.297)*23)*clamp((v-.131)*18)]
 };
 const grid=rows.map(row=>cols.map(x=>{
  const y=row[0],k=x>312.5?4:1,d=min(x,625-x),p=outline(x/625,y/625);
  if(row.length>1){
   const f=(2*d-row[k]-row[k+1])/(row[k+1]-row[k]);
   p[2]+=row[k+2]*dome(f)*(.906-.042*cos(10*f+y*.082))
  }
  // Rounded niche, curved wing and a raised sunburst above the frame.
  p[2]+=.094*dome((d-142)/52)*dome((y-212)/29);
  p[2]+=.082*dome((d-180)/55)*dome((y-53)/54);
  p[2]+=.086*dome((d-312.5)/69)*dome((y-57)/38);
  p[2]+=.131*dome((d-144)/48)*dome((y-431)/11);
  p[2]+=.085*dome((d-144)/36)*dome((y-463)/49);
  p[2]+=.062*dome((d-312.5)/78)*dome((y-523)/50);
  return p
 }));
 const norms=grid.map((line,i)=>line.map((p,j)=>{
  const a=line[max(j-1,0)],b=line[min(j+1,line.length-1)];
  const c=grid[max(0,i-1)][j],d=grid[min(i+1,rows.length-1)][j];
  const gy=(d[2]-c[2])/(d[1]-c[1]);
  return [(a[2]-b[2]+gy*(b[1]-a[1]))/(b[0]-a[0]),-gy,1]
 }));
 for(let i=1;i<rows.length;i++)for(let j=1;j<cols.length;j++){
  const a=grid[i-1],b=grid[i],m=norms[i-1],n=norms[i];
  quad(a[j-1],a[j],b[j],b[j-1],'side',0xf3ebdf,.048,cols[j]/625,rows[i][0]/625,cols[j-1]/625,rows[i-1][0]/625);
  normals29('side',m[j-1],m[j],n[j],n[j-1])
 }
 for(let sign of [-1,1]){
  const x=sign*.936;
  const bottom=outline(.228,423/625)[1],cap=outline(.228,226/625)[1];
  // Bracket and lower bed of the shell niche.
  box(x,bottom-.174,.339,.547,.112,.259,'stone',0x516a68,.064);
  box(x,bottom-.129,.352,.569,.028,.287,'brass',0xffda83,.068);
  box(x,bottom-.101,.353,.508,.038,.227,'stone',0x94a39b,.048);
  box(x,bottom-.084,.354,.425,.081,.235,'brass',0xdaaf6b,.065);
  for(let f of [-1,1]){
   const w=x+f*.245;
   box(w,bottom-.054,.311,.043,cap-bottom+.097,.125,'stone',0x607067,.043);
   box(w,bottom,.374,.019,cap-bottom,.026,'brass',0xf7cd84,.059);
   box(w,cap-.045,.339,.087,.064,.148,'brass',0xe8c584,.058);
   // Inset running acanthus on the corbel behind the forward shell.
   leaf31(x,bottom-.558,.337,f*.127,.131,.039,'brass',f);
   for(let j=0;j<4;j++)leaf31(sign*1.534+f*j*.028,5.804,.426,f*(.033+.022*j),.203-.027*j,.033)
  }
  // Gadrooned canopy with alternating troughs and projecting tips.
  let prev;
  for(let j=0;j<=32;j+=lower31?2:1){
   const a=j*PI/32,edge=(j%4===0?0:j%2===0?1:.73);
   const p=(r,h,d)=>[x+r*cos(a),cap+h*sin(a),d];
   const q=[p(.295,.518,.245),p(.277,.497,.373),p(.266,.481,.445),
    p(.25,.467,.461),p(.226,.428,.431),p(.218,.425,.36+edge*.06),p(.146,.285,.392+.075*edge),p(.073,.151,.407+.045*edge),p(.031,.078,.441)];
   if(prev)for(let k=1;k<q.length;k++){
    const c=[0,0x697771,0xb9864d,0xffdb94,0x8c602c,0x93623a,0xe5af66,0xe2b365,0xffde9d][k];
    quad(prev[k-1],q[k-1],q[k],prev[k],k===1?'stone':'brass',c,.056,.141,.184,.073,.118)
   }
   prev=q
  }
 }
 return outline
}

// The signed samples, host tolerance, alerts and action numbers are unchanged.
// Evaluate the stroke from a monotonic clock, including on the input event.
// A delayed world frame never advances a pin through a run of catch-up steps.
function liftFor31(a,i){return .5+goal24(a,i)*.71/220}
function pinAligned31(s,p){return !p.due&&Math.abs(p.sample-p.goals[p.angles.length])<=p.span}
function releasePin31(p){p.key=null;p.finger=null;p.pressed=null}
function stroke35(p,ms){
 const target=p.stops[p.angles.length],width=p.width,rate=p.rate;
 // A little resistance at the shear line gives a precise, short timing
 // window. Holding beyond it lets the spring return for a second pass.
 const rise=(target-width)/rate,cross=p.cross,total=(1.-2*width)/rate+cross;
 const t=Math.max(0,ms-p.pressed)*.001%(2.08*total);
 let at=t<total?t:total-(t-total)/1.08;
 const end=.096;
 if(at>total-end){
   const k=(total-at)/end;
   at=total-end*k*k*(2-k)
 }else if(at<end&&ms-p.pressed>100){
   const k=at/end;at=end*k*k*(2-k)
 }
 if(at<rise)return at*rate;
 if(at<rise+cross)return target-width+2*width*(at-rise)/cross;
 return Math.min(1,target+width+rate*(at-rise-cross))
}
function advancePick31(p,ms=performance.now()){
 if(p.due||p.pressed===null)return;
 p.lift=stroke35(p,ms);
 p.sample=Math.round((p.lift-.5)*220/.71)
}
function beginLift35(s,id,code='KeyE'){
 const p=s.pin;
 if(!p||scan22!==s||mode!=='play'||!s.a.locked24||p.due||p.pressed!==null)return;
 p.key=id===null?code:null;p.finger=id;p.pressed=performance.now();
 p.sample=-155;p.lift=0;p.miss=0;p.reset35=0;p.stamp=-1;
 turnPick24(s)
}
function drop35(s,cancel=false){
 const p=s.pin;
 if(!p||p.pressed===null)return;
 const now=performance.now();
 if(cancel||now-p.pressed<85){
   releasePin31(p);p.lift=0;p.sample=-155;p.stamp=-1;
   if(scan22===s&&mode==='play')turnPick24(s);
   return
 }
 tapPick24(s)
}
function pinKey31(e,s){
 if((e.code==='Enter'||e.code==='Space')&&document.activeElement?.id==='cancelPick24')return;
 e.preventDefault();
 if(e.repeat)return;
 if(e.code==='Escape'||e.code==='KeyI')leave22();
 else if(e.code==='KeyE')beginLift35(s,null);
 else if(e.code==='Space'||e.code==='Enter'){
   if(s.pin.pressed===null)beginLift35(s,null,e.code);
   else tapPick24(s)
 }
}
function stopPick24(s){
 const p=s.pin;
 if(p){
   p.controller.abort();releasePin31(p);
   for(const id of ['hitPick24','liftPick31'])$(id).disabled=false;
 }
 $('inspect22').classList.remove('picking35');
 $('pick24').hidden=true;s.pin=null
}
function startPick24(s){
 const n=pickCount24(),goals=Array.from({length:n},(_,i)=>goal24(s.a,i));
 const p=s.pin={angles:[],goals,n,stops:goals.map(v=>.5+v*.71/220),span:span24(),width:(span24()+.5)*.71/220,
   rate:[.84,.98,1.11,.84][level],cross:[.397,.307,.232,.397][level],
   lift:0,sample:-155,pressed:null,miss:0,due:0,key:null,finger:null,stamp:-1,slide:0,
   dropIndex:-1,reset35:0,controller:new AbortController()};
 const canvas=$('lockDial24');
 p.ctx=canvas.getContext('2d');
 p.art=stock35(n,touch?1.5:2);
 if(canvas.width!==p.art.back.width){canvas.width=p.art.back.width;canvas.height=p.art.back.height}
 $('waiting22').hidden=$('leaf22').hidden=$('findUI22').hidden=true;
 $('inspect22').hidden=$('pick24').hidden=false;
 $('inspect22').classList.add('picking35');
 $('pick24').classList.toggle('touch31',touch);
 $('pickHelp24').textContent=touch?'Podrž prst na kolíku. Keď spoj medzi šípkami zozelenie, zdvihni prst.':'Drž E. Keď spoj medzi šípkami zozelenie, pusť E alebo stlač medzerník.';
 const on=(el,t,handler)=>el.addEventListener(t,handler,{signal:p.controller.signal});
 const up=e=>{if(p.finger===e.pointerId)drop35(s,e.type!=='pointerup')};
 const down=e=>{
   if(e.button||p.due||p.pressed!==null)return;
   e.preventDefault();
   beginLift35(s,e.pointerId);
   if(e.isTrusted&&e.currentTarget.hasPointerCapture?.(e.pointerId)===false){
     try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}
   }
 };
 for(const el of [$('liftPick31'),canvas]){
   on(el,'contextmenu',e=>e.preventDefault());
   on(el,'pointerdown',down);on(el,'lostpointercapture',up)
 }
 on(window,'pointerup',up);on(window,'pointercancel',up);
 on(window,'keyup',e=>{if(e.code===p.key)drop35(s)});
 on(document,'keydown',e=>{
   if(e.code!=='Tab')return;
   const list=[$('liftPick31'),$('hitPick24'),$('cancelPick24')].filter(el=>!el.disabled);
   e.preventDefault();
   const j=list.indexOf(document.activeElement);
   list[(j+(e.shiftKey?-1:1)+list.length)%list.length].focus({preventScroll:true})
 });
 on(window,'blur',()=>drop35(s,true));
 on(document,'visibilitychange',()=>{if(document.hidden)drop35(s,true)});
 on($('hitPick24'),'pointerdown',e=>{if(!e.button){e.preventDefault();tapPick24(s)}});
 on($('hitPick24'),'click',e=>{if(e.detail===0)tapPick24(s)});
 on($('cancelPick24'),'click',()=>leave22());
 $('liftPick31').focus({preventScroll:true});audio.fx('locked')
}
function tapPick24(s){
 const p=s.pin;
 if(!p||s!==scan22||mode!=='play'||!s.a.locked24||p.due||p.pressed===null)return;
 const now=performance.now(),index=p.angles.length;
 advancePick31(p,now);
 // A just-presented green frame remains tappable for the input-to-display
 // delay. Only send the actual displayed, in-tolerance integer to the host.
 if(!pinAligned31(s,p)&&p.stamp>=0&&now-p.stamp<56)p.sample=p.presented;
 const ok=pinAligned31(s,p);
 releasePin31(p);p.stamp=-1;
 p.dropIndex=index;p.dropY=p.lift;p.reset35=now;
 if(ok){
   p.angles.push(p.sample);p.miss=0;
   p.slide=now;
   if(p.angles.length===p.n){
     p.due=time+3.4;
     send22(s.a,10,p.angles.slice())
   }else if(readyAudio26())cue26(audio.self,'latch',.103,.98+.081*index);
   else audio.fx('lamp')
 }else{
   p.miss=now+610;p.low=p.sample<p.goals[index];
   audio.fx('locked');send22(s.a,11)
 }
 p.lift=0;p.sample=-155;
 if(scan22===s&&s.pin===p)turnPick24(s)
}
function turnPick24(s){
 if(!s.pin)startPick24(s);
 const p=s.pin,now=performance.now();
 if(p.due&&time>=p.due){
   // Keep the first n-1 seated samples if a host reply was lost.
   p.due=0;p.angles.pop();p.stamp=-1;releasePin31(p)
 }
 advancePick31(p,now);
 const i=p.angles.length,held=p.pressed!==null,fit=held&&pinAligned31(s,p),miss=p.miss>now;
 const side=held&&p.sample>p.goals[i],recent=now-p.slide<390&&i>0&&!held&&!miss;
 const feedback=p.due?5:fit?2:miss?3:side?4:held?1:recent?6:0;
 const state=i*10+feedback;
 const moving=held||p.reset35&&now-p.reset35<180;
 if(!moving&&p.state===state&&!p.moving)return;
 if(fit){p.stamp=now;p.presented=p.sample}
 if(p.state!==state){
   const label='Kolík '+(recent?i:Math.min(i+1,p.n))+(p.n===4?' zo ':' z ')+p.n;
   doText($('pinState24'),p.due?'Odomykám…':label+'  ·  '+(fit?'Teraz pusť':miss?(p.low?'Príliš nízko':'Príliš vysoko'):side?'Drž ďalej':held?'Zdvíhaj':recent?'Zaistený':'Pripravený'));
   doText($('liftText35'),fit?'Pustiť':held?'Drž ďalej':'Zdvíhať');
   $('pinState24').classList.toggle('miss24',miss);
   $('pinState24').classList.toggle('fit31',fit||recent||!!p.due);
   for(const id of ['liftPick31','hitPick24']){
     $(id).classList.toggle('fit31',fit);
     $(id).disabled=!!p.due||id==='hitPick24'&&!held
   }
   $('liftPick31').classList.toggle('hold31',held);
   p.state=state;
 }
 p.moving=moving;
 drawTumbler31(p.ctx,p,i,fit,miss,now)
}

// Draw in 740 × 400 logical units. Keep the heavy machining marks, turned
// profiles and handle in reusable bitmaps. Only the spring pitch and the
// pick flex change on a moving frame.
let lockStock35;
function stock35(n,scale){
 if(lockStock35?.n===n&&lockStock35.scale===scale)return lockStock35;
 const center=j=>370+(j-(n-1)*.5)*[0,0,208,156,120][n];
 let seed=76293;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const make=(w,h)=>{
   const el=document.createElement('canvas');
   el.width=Math.round(w*scale);el.height=Math.round(h*scale);
   const c=el.getContext('2d');c.scale(scale,scale);return c
 };
 let c=make(740,400);
 const back=c.canvas;
 const rect=(x,y,w,h,r,fill)=>{
   c.beginPath();
   if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);
   c.fillStyle=fill;c.fill()
 };
 const disk=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=f;c.fill()};
 const grad=(x,y,w,h,cols)=>{
   const g=c.createLinearGradient(x,y,x+w,y+h);
   for(let j=0;j<cols.length;j++)g.addColorStop(j/(cols.length-1),cols[j]);return g
 };
 const stripe=(x,y,w,h,cols)=>grad(x,y,w,h,cols.split(' '));
 const turned=(x,y,w,h,r,cols)=>rect(x,y,w,h,r,stripe(x,y,w,0,cols));
 const brass='#35220f #745222 #b88d49 #f4d991 #fff5c3 #e7b665 #ba873e #9a6d2e #875a26 #61421d #412812 #7d531e #e2b863 #835626 #382413';
 const steel='#101215 #4c565c #b5c3ce #fcfaf2 #bec7ca #8d999f #717877 #373c3e #202226 #121519 #4c4a43 #98948a #33332e';
 const cast='#321f11 #ae8852 #ffdda0 #bc9259 #7c552c #54341b #866235 #d5ab71 #644121';
 const screw=(x,y,a)=>{
   disk(x,y+1,13.2,'#d4aa6e');
   disk(x,y,13.5,'#100d0b');
   disk(x,y-.8,11.3,stripe(x-5,y-10,9,21,'#eee0c2 #817b6a #282724 #181819 #b7a683'));
   disk(x,y-1.1,9.7,stripe(x-6,y-8,8,18,'#2e2f2c #8c8a7f #cebe9c #746e62 #352d29'));
   c.save();c.translate(x,y-1);c.rotate(a);
   rect(-10,-1,20,3.8,1,'#e1cfa6');rect(-10,-2,20,3.7,1,'#100d0a');c.restore()
 };
 c.shadowColor='#000d';c.shadowBlur=14*scale;c.shadowOffsetY=6*scale;
 rect(34,12,672,372,45,'#0e0a07');
 c.shadowBlur=c.shadowOffsetY=0;c.shadowColor='transparent';
 rect(33,8,674,373,44,stripe(42,0,620,97,cast));
 rect(36,10,668,369,42,'#271a0f');
 rect(38,11,664,365,40,stripe(0,14,0,365,'#edd3a1 #7f532a #422d18 #bf8d4a #775024 #21160c'));
 rect(43,15,654,355,36,'#27190f');
 rect(45,17,650,350,34,stripe(71,25,592,304,'#48331c #bf9858 #dbb878 #8e6535 #815b2d #4a2d15 #926639 #6e512f #2f1e0f'));
 rect(51,24,638,336,29,'#ffe9b563');
 rect(51,22,638,336,29,'#291909ba');
 rect(53,24,634,332,27,stripe(57,21,638,272,'#5b4022 #a07940 #bc965c #7a5329 #64441f #956b34 #614423'));
 // Recessed main barrel, dark side flutes and an engraved double arris.
 rect(95,31,550,317,25,'#eace92a8');
 rect(95,29,550,317,25,'#231808');
 rect(97,32,546,311,23,stripe(113,28,531,194,'#5e3d1a #ba8f4e #856236 #d2a75d #846232 #4b3219'));
 rect(99,212,542,125,17,stripe(100,212,9,115,'#dfba80 #a37d44 #6f4a24 #77542d #775633 #382511'));
 for(const side of [-1,1]){
   const x=370+side*298;
   turned(x-11,78,22,195,11,'#ebc98e #59401f #433019 #553813 #745122 #251609 #c79d64');
   for(let j=0;j<24;j++)rect(x-6,86+j*7.7,12,1,1,j%4?'#dfb17a61':'#28170598');
   for(let j=0;j<3;j++){
     const xx=370+side*(237-6*j);
     rect(xx,53+j*8,1.3,136-16*j,1,'#23150e8c');
     rect(xx+1.3,53+j*8,1,136-16*j,1,'#ffe4a36f')
   }
 }
 c.save();c.beginPath();if(c.roundRect)c.roundRect(46,18,648,347,34);else c.rect(46,18,648,347);c.clip();
 for(let j=0;j<3500;j++){
   c.fillStyle=rand()<.48?'#12090030':'#fff0c51f';
   c.fillRect(45+rand()*646,16+rand()*351,.4+31*rand(),.22+.43*rand())
 }
 for(let j=0;j<130;j++){
   const x=62+611*rand(),y=24+rand()*319;
   c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*19,y-11*rand());
   c.lineWidth=.43;c.strokeStyle=rand()<.55?'#27170b67':'#ffedcd54';c.stroke()
 }
 c.restore();
 for(const [x,y,a] of [[71,47,-.84],[669,47,.33],[71,336,.61],[669,336,-.21]])screw(x,y,a);
 // The pick enters the keyway from the left. A polished lip catches the
 // light below the slot and deep ambient shadow runs along its ceiling.
 rect(35,292,604,60,16,'#e7bf7b');
 rect(33,289,607,61,17,'#241609');
 rect(30,293,606,54,14,stripe(32,293,0,54,'#040404 #151312 #24201d #100e0e #050404'));
 rect(93,204,554,8,1,'#291a0f');
 rect(93,207,554,1.6,1,'#ffdc87');
 rect(93,211,554,1,1,'#edd3a563');
 for(let j=0;j<n;j++){
   const x=center(j);
   rect(x-42,50,84,252,11,'#ffdf9364');
   rect(x-42,48,84,253,11,'#261b0e');
   turned(x-40,50,80,252,9,'#432910 #c1955d #593912 #26190f #ac8d55');
   turned(x-37,53,74,261,8,'#020303 #121211 #1e1e1d #2b2926 #222220 #111110 #050505');
   turned(x-32,54,64,12,4,steel);
   rect(x-32,61,64,4,2,'#110f0d95');
   for(let k=0;k<15;k++){
     const y=95+10*k,w=k%5?2.3:5;
     rect(x+40,y,w,1.1,0,'#2e19099e');rect(x-40-w,y,w,1.1,0,'#2e19099e')
   }
   disk(x,42,12,'#e8c490');disk(x,41,12,'#221808');
   disk(x,41,10.4,stripe(x,31,0,20,'#a5844e #100f0c #7c653d'));
   disk(x,41,8,'#151512')
 }
 // Side light, lathe lines and oil on steel and brass, cached once per length.
 // Lazily machine only the lengths present in this drawer.
 const pins=[];
 function pin35(len){
   if(pins[len])return pins[len];
   c=make(66,124);
   turned(4,1,58,35,5,steel);
   rect(5,3,56,1.2,0,'#fff9e370');rect(4,7,58,2,0,'#10100cc9');
   rect(4,9,58,1,0,'#fff7e792');rect(4,29,58,2,0,'#12100d7c');
   turned(5,33,56,3,1,steel);
   turned(5,39,56,len-5,4,brass);
   rect(6,40,54,1.2,0,'#fff8caae');rect(5,44,56,1.5,0,'#24140896');
   rect(5,45.5,56,.9,0,'#ffea9c84');
   for(let m=0;m<36;m++){
     c.fillStyle=m%3?'#1909002a':'#ffe6b047';
     c.fillRect(6+rand()*15,47+rand()*(len-20),18+22*rand(),.48)
   }
   turned(8,30+len,50,5,2,brass);
   turned(14,34+len,38,4,2,brass);
   rect(13,34+len,40,1.3,0,'#21160ea3');
   return pins[len]=c.canvas
 }
 c=make(166,44);
 rect(0,1.5,150,41,18,'#0b0706');
 rect(1,2.4,147,36,17,stripe(1,3,0,36,'#391a0f #a55829 #84411e #522311 #3d190c #1d100b'));
 for(let j=0;j<42;j++){
   c.beginPath();c.moveTo(12,6+j*.71);
   c.quadraticCurveTo(51,5+j*.75+rand()*5,139,6+j*.69);
   c.strokeStyle=j%3?'#24100766':'#e98e4c66';c.lineWidth=.65;c.stroke()
 }
 for(const x of [22,109]){disk(x,21,4.2,'#1b0c08');disk(x,20,3.7,'#c9934b');disk(x,19,1.9,'#ffdc96')}
 rect(125,3,30,35,5,stripe(0,3,0,35,brass));
 for(let j=0;j<8;j++)rect(129+j*3,4,1,33,0,'#261407ae');
 const handle=c.canvas;
 c=make(48,10);
 return lockStock35={n,scale,center,back,pin35,handle,steel:stripe(-22,0,44,0,steel)}
}
function drawTumbler31(c,p,i,fit,miss,now){
 const {n,scale,center,pin35,handle,back,steel}=p.art;
 const amber='#ffce62',mint='#84ffbd',red='#ff7650';
 const shade=fit?mint:miss?red:amber;
 const phase=Math.min(1,Math.max(0,(now-p.reset35)/166));
 const blend=phase*phase*(3-2*phase);
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,back.width,back.height);c.drawImage(back,0,0);
 c.setTransform(scale,0,0,scale,0,0);
 c.lineCap='round';c.lineJoin='round';
 const disk=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=f;c.fill()};
 const stroke=(w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 let x=center(Math.min(i,n-1)),tip=104*p.lift;
 if(p.dropIndex>=0&&phase<1&&p.pressed===null){
   x=center(p.dropIndex)*(1-blend)+x*blend;
   tip=p.dropY*104*Math.max(0,1-phase*2.35)
 }
 for(let j=0;j<n;j++){
   const active=j===i,done=j<i,mark=done?mint:active?shade:'#a3987e';
   let up=done?p.stops[j]:active?p.lift:0;
   if(j===p.dropIndex&&phase<1&&p.pressed===null)up=p.dropY+(up-p.dropY)*blend;
   const dx=center(j),sy=207+104*(p.stops[j]-up),top=sy-37;
   const len=Math.max(23,Math.min(79,2*Math.round((103-104*p.stops[j])/2)));
   c.save();c.translate(dx,0);
   disk(0,41,8,active||done?mark:'#322b21');
   if(done){
     c.beginPath();c.moveTo(-4,41);c.lineTo(-1,44);c.lineTo(4,38);stroke(2.2,'#113620')
   }else if(active){disk(-2,39,2.3,'#fff6dc')}
   if(active){
     c.fillStyle=mark+'94';c.fillRect(-40,63,2.3,231);c.fillRect(37.7,63,2.3,231)
   }
   // Wind a continuous helix into the actual distance to the driver.
   const pitch=(top-65)/6;
   c.beginPath();
   for(let k=0;k<6;k++){
      const y=65+k*pitch;c.moveTo(20,y);c.bezierCurveTo(24,y+pitch*.1,-24,y+pitch*.42,-20,y+pitch*.5)
   }
   stroke(5.2,'#0e0d0b');stroke(2.8,'#666057');
   c.beginPath();
   for(let k=0;k<6;k++){
      const y=65+k*pitch;c.moveTo(-20,y+pitch*.5);c.bezierCurveTo(-15,y+pitch*.71,15,y+pitch*.79,20,y+pitch)
   }
   stroke(5.7,'#060605');stroke(4.4,steel);stroke(.71,'#fffbee94');
   c.drawImage(pin35(len),-33,top,66,124);
   if(active){
     const band=p.width*104;
     c.fillStyle=mark+(fit?'48':'28');c.fillRect(-43,207-band,86,2*band);
     for(const side of [-1,1]){
       c.beginPath();c.moveTo(35*side,207);c.lineTo(49*side,198);c.lineTo(49*side,216);c.closePath();
       stroke(3.2,'#201205');c.fillStyle=mark;c.fill();
       c.fillStyle=mark;c.fillRect(side*37-1.5,207-band,3,2*band)
     }
   }
   c.fillStyle='#080704';c.fillRect(-29,sy-2.6,58,5.2);
   c.fillStyle=mark;c.fillRect(-29,sy-1.6,58,3.2);
   if(fit&&active){c.fillStyle='#e7fffb';c.fillRect(-27,sy-.6,54,1.2)}
   c.restore()
 }
 const hx=7+(x-190)*.185;
 for(const [thick,col,offset] of [[13,'#040304a8',3],[10,'#414038',0],[7,'#a29a8d',-1],[2.2,'#f8e6bf',-3]]){
   c.beginPath();c.moveTo(hx+142,325+offset);
   c.lineTo(x-31,325+offset);
   c.bezierCurveTo(x-13,325+offset,x-19,317-tip+offset,x-4,315-tip+offset);
   c.lineTo(x+8,315-tip+offset);stroke(thick,col)
 }
 c.drawImage(handle,hx,304,166,44)
}


// Four chamber orientations share the same southern threshold. The 15 x
// 16.5 m footprint stays inside the crypt sector when the arcades turn.
const crypt31={turn:-1,c:1,s:0,yaw:0,lights:[],build:null};
function orientation31(seed){
 return Math.imul((seed^(seed>>>16)^0x39571abb),0x6a09e667)>>>30
}
function roomPoint31(x,z){
 const {c,s}=crypt31;
 return [34+c*(x-34)-s*(z+2.75)*10/11,-2.75+c*(z+2.75)+s*(x-34)*11/10]
}
function lectern31(x){return crypt31.turn===2&&x===34?[35.32,-7.55]:[x,-9.6]}
function scrollSeat31(c){return roomPoint31(...lectern31(29+5*c.slot))}
function graveFrame31(g,u=0,v=0,s=1,t=0){
 const {c:a,s:b}=crypt31;
 return [g.x+a*u-b*v,-3,g.z+b*u+a*v,a*s-b*t,a*t+b*s]
}
function moveWick31(i,u,y,v,h){
 // Preserve replicated prop identities. On subsequent rounds a votive
 // moves between cached spatial cells along with its glow and hit target.
 const [x,z]=roomPoint31(u,v),light=crypt31.lights[i];
 if(!light){
  buildingMaze30=false;
  try{candle(x,y,z,h);crypt31.lights[i]=candles[candles.length-1]}
  finally{buildingMaze30=true}
  return
 }
 const body=light.body15,old=body.cell,list=old.list;
 const at=list.indexOf(body);
 if(at>=0)list.splice(at,1);
 old.slot.revision=null;
 const X=Math.floor(x/6)*6+3,Z=Math.floor(z/6)*6+3,Y=Math.floor(y/3)*3+1.5;
 const id=X+':'+Y+':'+Z;
 let cell=propCells15.get(id);
 if(!cell)propCells15.set(id,cell={x:X,y:Y,z:Z,slot:{},rev:0,list:[]});
 cell.list.push(body);cell.slot.revision=null;
 body.cell=cell;body.x=light[0]=x;body.z=light[2]=z;
 candles.push(light)
}
function turnChamber31(seed){
 const b=blocks.length,turn=orientation31(seed);
 Object.assign(crypt31,{turn,yaw:turn*PI/2,c:[1,0,-1,0][turn],s:[0,1,0,-1][turn]});
 crypt31.build();
 const {c,s}=crypt31;
 // Rotate in CPU space, before the static batch is packed. Thus the
 // surface index, shadows, projectiles and culler see the same triangles.
 if(turn){
  for(const src of Object.values(batch)){
   if(!src)continue;
   const a=src.data||src;
   for(let j=0;j<src.length;j+=12){
    const x=a[j]-34,z=a[j+2]+2.75;
    a[j]=34+c*x-s*z*10/11;a[j+2]=-2.75+c*z+s*x*11/10;
    const nx=a[j+3],ny=a[j+4],nz=a[j+5];
    const ux=c*nx-s*nz*11/10,uz=c*nz+s*nx*10/11;
    const inv=1/(sqrt(ux*ux+ny*ny+uz*uz)||1);
    a[j+3]=ux*inv;a[j+4]=ny*inv;a[j+5]=uz*inv
   }
  }
  for(let i=b;i<blocks.length;i++){
   const a=blocks[i],[x,z]=roomPoint31(a[0],a[1]),[u,v]=roomPoint31(a[2],a[3]);
   a[0]=min(x,u);a[1]=min(z,v);a[2]=max(x,u);a[3]=max(z,v)
  }
 }
 // The sarcophagi themselves remain human-sized. Only their centres
 // follow the spacing of the rotated bays.
 for(const g of burialPlaces){
  [g.x,g.z]=roomPoint31(34+5*g.side,[-6.6,-1.6,3][(g.code-4)%3]);
  g.slide=0;g.lastTime=-1;
  for(const part of [g.lid,g.bones,g.visitor])if(part)part.revision=NaN;
  buildSarcophagus(g)
 }
 for(let i=0;i<2;i++){
  const site=keySites[21+i];
  [site[2],site[4]]=roomPoint31(29+i*10,4.91)
 }
 const route=undercroftRoute[undercroftRoute.length-1];
 [route[0],route[1]]=roomPoint31(34,-5.98);
 cryptLedger.revision=NaN
}


// Architectural profiles for the nave. Each bay is cut from a barrel vault by
// two smaller, transverse vaults. Their common arris is shared exactly so it
// stays closed even between the stone ribs when looking up from the aisles.
function mappedStone32(A,B,C,D,m,e=.025){
 quad(A,B,C,D,m,white,e);
 if(casting14||quad!==surfaceQuad29)return;
 const list=batch[m],buf=list.data||list;
 let offset=list.length-66;
 for(let j=0;j<6;j++,offset+=12){
  let a=j===0||j===3?A:j===1?B:j===5?D:C;
  buf[offset]=a[3];buf[offset+1]=a[4];
  buf[offset+2]=a[5];buf[offset+3]=a[5];buf[offset+4]=a[5]
 }
 if(A[6])normals29(m,A[6],B[6],C[6],D[6])
}
function sail32(mid,r,y,m){
 const n=lower31?14:20,h=lower31?13:19;
 const rise=3.085/r/.78;
 for(let sign of [-1,1]){
  const illum=sign===1?1.085:1.021;
  const arris=(t)=>Math.asin(rise*sin(t));
  const cross=j=>-2.423*cos(j*PI/n);
  const aoi=j=>.68+.34*clamp((2.44-abs(cross(j)))*2.56);
  // Longitudinal fresco on the central barrel. Compress only the outer
  // plaster borders; preserve all faces and figures around the keystone.
  const row=(t,d,ao)=>{
   const p=[],beg=arris(t);
   for(let j=0;j<=h;j++){
    const u=j/h,a=beg+(PI*.5-beg)*u;
    let x=cos(a),b=sin(a),v=(a-beg*.54*(1-u)**3.6)/PI;
    p.push([sign*x*r,y+b*r*.78,mid+d,sign===1?1-v:v,.5+d/6,
      ao*(.76+.24*clamp(u*8.6))*(1+(illum-1)*(1-u)),[-sign*x,-b/.78,0]])
   }
   return p
  };
  let prev=row(0,-3,.41);
  for(let j=0;j<=n+1;j++){
   const cur=j<=n?row(PI*j/n,cross(j),aoi(j)):row(PI,3,.41);
   for(let k=0;k<h;k++)mappedStone32(prev[k],prev[k+1],cur[k+1],cur[k],m,.046);
   prev=cur;
  }
  // Inner faces of the transverse arches, ending behind the wall mouldings.
  const bay=(j,s)=>{
   let t=PI*j/n,x0=r*cos(arris(t)),x=sign*(x0+(7.01-x0)*s);
   const v=(.153-s*.148),warm=.71+.3*sin(PI*s);
   return [x,y+3.085*sin(t),mid+cross(j),sign>0?1-v:v,.5+.402*(j*2/n-1),
    warm*aoi(j)*illum,[0,-sin(t),cos(t)*1.273]]
  };
  const path=(j,q,depth)=>{
   const t=PI*j/n,c=cos(t),s=sin(t),x=sign*(r*cos(arris(t))+q);
   return [x,y+(3.085-depth)*s,mid-(2.423-depth)*c]
  };
  // Sculpted fillet finishes the groin, with a tiny undercut and a subdued
  // gilded bead. The ends die into the broad transverse arches over the piers.
  const edge=[[-.17,-.37],[-.086,.026,0xc8895d],[-.062,.065,0xffddb4],[-.029,.064,0xfff0cc],
    [-.013,.083,0xc59061],[.015,.083,0xffcf88],[.027,.049,0x805642],
    [.09,.047,0xffe6c6],[.149,-.041,0xbe855c]];
  let steps=lower31?[0,.45,1]:[0,.21,.65,1];
  for(let j=0;j<n;j++){
   for(let k=1;k<steps.length;k++){
    let a=steps[k-1],b=steps[k];
    mappedStone32(bay(j,a),bay(j,b),bay(j+1,b),bay(j+1,a),m,.055)
   }
   for(let k=1;k<edge.length;k++){
    let a=edge[k-1],b=edge[k];
    quad(path(j,...a),path(j+1,...a),path(j+1,...b),path(j,...b),'plaster',b[2],.062,(j+1)*.142,.06,j*.142,.023)
   }
  }
 }
}
function haunch31(){
 const n=lower31?20:30,h=8.752;
 const m='vault1';
 const p=(j,d)=>{
  let t=j*PI/n,x=cos(t),q=sin(t)*d;
  return [2.598*x,h-.05+3.25*q,.025,.004+.182*(1-q),.5+.495*x,.80+.194*q]
 };
 for(let j=0;j<n;j++)mappedStone32(p(j,0),p(j+1,0),p(j+1,1),p(j,1),m,.055);
 moulding31([
  [2.196,-.03],[2.198,.094,0xb88562],[2.219,.117,0xf5c996],
  [2.222,.158,0xffedc4],[2.236,.165,0xfed793],[2.255,.115,0xaf8055],
  [2.279,.128,0xffebce],[2.311,.242,0xc69b80],[2.31,.353,0xdeb284],
  [2.295,.367,0xfff2d5],[2.304,.399,0xeccba7],[2.34,.42,0xffedc4],
  [2.354,.377,0x956048],[2.393,.379,0xfedca9],[2.415,.407,0xc78d57],
  [2.479,.407,0xfacb93],[2.546,.355,0xce996e],[2.605,-.04,0xc98e69]
 ],n,h,1.22)
}
function cornice32(){
 const section=[[8.47,.012],[8.52,.07,0xbe9071],[8.539,.11,0xfce6c7],
 [8.569,.112,0xedc09b],[8.608,.063,0x8c6250],[8.682,.151,0xe7be96],
 [8.705,.194,0xffdbbb],[8.747,.196,0xffe9ba],[8.772,.006,0xd1a576]];
 for(let j=1;j<section.length;j++){
  const p=(a,k)=>[a*2.694,section[k][0],section[k][1]];
  quad(p(-1,j),p(1,j),p(1,j-1),p(-1,j-1),'plaster',section[j][2],.039,2.38,.043)
 }
}
function pierVeneer32(){
 const x=model[0],z=model[2],seed=abs(sin(z*2.33+x*8.2));
 const h0=(x<0)!==(z<=-7),v0=(z>3||z<-14);
 const color=.92+seed*.076;
 const h=[[-.47,.314,.56],[-.4,.344,.86],[-.35,.347,.87],[-.296,.35,1],[.216,.348,1],[.36,.346,.92],[.464,.338,.68]];
 const v=[[.659,.72],[1.135,.69],[1.37,1],[4.15,1],[7.072,.98],[7.377,.65],[7.89,.5]];
 for(let i=1;i<h.length;i++)for(let j=1;j<v.length;j++){
  const P=(u,t)=>{
   const a=h[u],b=v[t],s=.5+a[0]*.876*(h0?-1:1);
   const w=.04+.924*(b[0]-.659)/7.231;
   return [a[0],b[0],a[1],s,v0?1-w:w,color*a[2]*b[1]]
  };
  mappedStone32(P(i-1,j),P(i,j),P(i,j-1),P(i-1,j-1),'shaft',.043)
 }
}

// The paint layer follows the edge relief, instead of passing underneath a
// separate decorative plane. The splayed return is retained around the glass.
function bayPanel32(y,z,w,h,open){
 const u=open?[0,.058,.112,.166,.237,.28,.293,.311,.336,.375,.5,.625,.664,.689,.707,.72,.763,.834,.888,.942,1]:
   [0,.068,.123,.175,.21,.33,.5,.67,.79,.825,.877,.932,1];
 const v=[0,.037,.078,.115,.143,.186,.234,.261,.304,.711,.803,.834,.867,.921,.96,1];
 const m=open?'bay':'panel';
 function P(i,j){
  let a=u[i],b=v[j],x=abs(a-.5);
  const relief=.021*clamp((x-.244)*13)*clamp((.446-x)*13)*(.67+.33*sin(b*13));
  let flank=open?clamp((x-.126)*21)*clamp((.287-x)*13):0;
  let d=relief+flank*.079+.002;
  let shade=1-.28*clamp((x-.359)*14)-.21*clamp((.116-b)*9)-.23*clamp((b-.87)*9);
  return [(a-.5)*w,y+(1-b)*h,z+d,a,b,shade*(1+.064*flank)]
 }
 for(let i=1;i<u.length;i++)for(let j=1;j<v.length;j++){
  mappedStone32(P(i-1,j-1),P(i,j-1),P(i,j),P(i-1,j),m,.058)
 }
}
function sill32(y,z,w,h){
 const sx=w/554,sy=h/939,cx=-sx,b=y+196*sy;
 if(rich34)return;
 revealSweep32(y,z,w,h);
 const profile=[[-.32,.19,.913],[-.34,.213,.941,0xffe6c6],[-.366,.213,.95,0xffdfae],
   [-.385,.141,.89,0xb78b6e],[-.434,.128,.868,0xeccca8],[-.462,.025,.833,0xd3a584]];
 for(let j=1;j<profile.length;j++){
  const p=(u,i,r=0)=>[cx+u*profile[i][2],b+profile[i][0],z+(r?0:profile[i][1])];
  quad(p(-1,j-1),p(1,j-1),p(1,j),p(-1,j),'stone',profile[j][3],.043,.958,.14,.013,.114);
  for(let u of [-1,1])quad(p(u,j-1),p(u,j-1,1),p(u,j,1),p(u,j),'stone',profile[j][3],.031,.126,.055)
 }
}

// Choir narthex. Four triangular webs for each of the three cross vaults.
function vestibule32(){
 const n=lower31?7:10;
 for(let side of [-1,0,1]){
  const X=side*4.68,Z=17.376;
  for(let k=0;k<4;k++){
   let c=[1,0,-1,0][k],s=[0,1,0,-1][k];
   const p=(j,u)=>{
    let r=sin(j*PI/(n*2)),g=r*sin(PI*.5*u),i=r*c-g*s,b=r*s+g*c;
    let h=sqrt(max(0,1-g*g));
    return [X+2.34*i,2.62+1.004*h,Z+2.217*b,.5+i*.493,.5+b*.493,
     (1-.16*r**6-.146*r*abs(u)**5),[g*s*.429,-h,-g*c*.453]]
   };
   for(let j=0;j<n;j++){
    for(let i=0;i<n;i++){
     let a=2*i/n-1,b=2*(i+1)/n-1;
     mappedStone32(p(j+1,a),p(j+1,b),p(j,b),p(j,a),'stucco',.072)
    }
   }
   for(let j=0;j<n;j++){
    let L=p(j,1),R=p(j+1,1);
    L[1]-=.014;R[1]-=.014;
    rod(L,R,.043,.043,'plaster',0xd7bba3,.026,6)
   }
  }
  // Square pockets behind the existing shallow arches were open when seen
  // from the main doors. Return the facings to the impost on the inner side.
  for(let j=0;j<24;j++){
    const v=j=>{
     const a=j*PI/24;
     return [X+2.331*cos(a),2.565+1.085*sin(a),15.193]
    };
    const A=v(j),B=v(j+1);
    quad(A,B,[B[0],3.718,B[2]],[A[0],3.718,A[2]],'plaster',0xf3ddc4,.041,(j+1)*.142,.687,j*.142,.03)
  }
  // Domed plaster bosses with gold leaf over a turned wooden centre.
  for(const [a,y,b,h,t] of [[.364,3.535,.428,.121,0xdac6af],[.344,3.507,.359,.032,0xfbe9c8],
    [.293,3.49,.309,.022,0xb18a58],[.25,3.491,.252,.035,0x96693d],
    [.215,3.478,.255,.03,0xffe6c6],[.158,3.466,.215,.012,0xc3a372]])
   cyl(X,y,Z,a,h,'plaster',t,.033,24,b);
  oval(X,3.493,Z,.153,.127,.153,'brass',0xcaa776,.029,12)
 }
}
function rocaille32(){
 // Fluted shell, folded horns and raised straps on the nave-facing gallery.
 for(let side of [-1,1]){
  for(let sign of [-1,1]){
   const X=3.13*side+sign*1.418;
   const path=(t,u,d)=>{
    let a=t*PI*2.7+.057,r=.565*(1-t)**1.39+.031;
    return [X+sign*(.648+r*cos(a)+u*cos(a)-.064*t),4.547+r*sin(a)+u*sin(a),14.32-d]
   };
   const n=lower31?17:33;
   let flow=[[-.135,-.093],[-.115,.038,0xd7b391],[-.086,.072,0xffefd7],
     [-.032,.078,0xfff0d7],[.022,.028,0xc79374],[.056,.059,0xeccdae],
     [.085,.066,0xfff4da],[.117,-.094,0xb68866]];
   // Winding the centre towards the frame draws the two fields together.
   for(let j=0;j<n;j++){
    const p=(i,a)=>{
      let t=i/n,f=.13+.87*(1-t)**.705;
      return path(t,flow[a][0]*f,flow[a][1])
    };
    for(let a=1;a<flow.length;a++){
      quad(p(j,a-1),p(j+1,a-1),p(j+1,a),p(j,a),'plaster',flow[a][2],.067,(j+1)*.091,.058,j*.091,.033);
    }
   }
  }
 }
 for(const x of [-5.98,0,5.98]){
  const sy=x===0?1:.68;
  const point=(t,r,q)=>{
   const a=t*1.17,f=cos(t*PI*10),h=r*(.928+.057*f);
   return [x+.655*sin(a)*h*sy,4.03+(.938*cos(a)*h+.053*r)*sy,
     14.326-.066*(1+f)*sin(PI*r)-q]
  };
  const n=lower31?20:40;
  const profile=[[0,0],[.483,.073,0xeccdb4],[.851,.064,0xffe6c0],
   [.908,.093,0xdeb282],[.987,.088,0xfff3d9],[1.023,-.067,0x9a735c]];
  for(let j=0;j<n;j++)for(let i=1;i<profile.length;i++){
    const at=(k,r)=>point(k*2/n-1,...profile[r]);
    quad(at(j,i),at(j+1,i),at(j+1,i-1),at(j,i-1),'plaster',profile[i][2],.067,(j+1)*.031,i*.035,j*.031,(i-1)*.035)
  }
  oval(x,4.117,14.243,.121,.133,.067,'plaster',0xffe2b9,.049,8)
 }
}


// Follow the inner jamb profile at full height with a scooped outer reveal.
// The cross section turns and widens into the scallop above the lancet arch.
function revealSweep32(y,z,w,h){
 const sx=w/554,sy=h/939,cx=-sx,b=y+196*sy,Y=y+729*sy;
 const edge=[[.159,.019],[.206,.128,0xc09878],[.236,.22,0xffe6bd],
   [.269,.227,0xffeace],[.283,.208,0xa36b4c],[.296,.196,0xfedcb4],
   [.326,.193,0xf9dfbb],[.456,.117,0xc99d81],[.481,.136,0xffe7c9],
   [.516,.14,0xffe8bd],[.54,.088,0xd3986e],[.656,.03,0x956346]];
 const steps=lower31?9:15;
 for(const side of [-1,1]){
  const p=(k,t)=>{
    let [a,d]=edge[k];
    if(t<0)return [cx+side*(61*sx+a),b-.451,z+d];
    return [cx+side*(61*sx+a)*(1-t*t),Y+(134*t-27*t*t)*sy+a*t,z+d]
  };
  for(let k=1;k<edge.length;k++){
   let c=edge[k][2],f=.43*hypot(edge[k][0]-edge[k-1][0],edge[k][1]-edge[k-1][1]);
   quad(p(k-1,0),p(k,0),p(k,-1),p(k-1,-1),'plaster',c,.059,.074+f,2.48,.074,.2);
   for(let j=0;j<steps;j++){
    const a=j/steps,q=(j+1)/steps;
    quad(p(k-1,a),p(k,a),p(k,q),p(k-1,q),'plaster',c,.059,.074+f,.2+q,.074,.2+a)
   }
  }
  // Returns beneath the splayed outer reveal.
  for(let k=1;k<edge.length;k++){
   const A=p(k-1,-1),B=p(k,-1);
   quad(A,B,[B[0],B[1],z+.009],[A[0],A[1],z+.009],'plaster',0xd6ac91,.024,.046,.078)
  }
 }
}


// UVs are given in coordinates on the original gilding studies. Keeping
// continuous texture coordinates across contour rows avoids buckling faces.
function sculpt32(a,b,c,d,mat,col,e,ns){
 quad(a,b,c,d,mat,col,e);
 if(casting14||quad!==surfaceQuad29)return;
 const list=batch[mat],v=list.data||list;
 let j=list.length-66;
 for(let p of [a,b,c,a,c,d]){v[j]=p[3];v[j+1]=p[4];j+=12}
 if(ns)normals29(mat,...ns)
}
function paraments32(){
 blossoms41();
 paint('flax32',1024,322,(c,w,h)=>{
  c.fillStyle='#fffbf6';c.fillRect(0,0,w,h);
  for(let i=0;i<w;i++){
   c.fillStyle='rgba(92,88,84,'+(.025+.019*sin(i*1.41)+.016*cos(i*.84))+')';c.fillRect(i,0,.69,h)
  }
  for(let i=0;i<h;i++){
   c.fillStyle='rgba(72,59,44,'+(.03+.019*cos(i*1.73))+')';c.fillRect(0,i,w,.66)
  }
 },false);
 paint('silk32',1024,312,(c,w,h)=>{
  c.fillStyle='#207f6d';c.fillRect(0,0,w,h);
  for(let i=0;i<w;i++){
   let x=i/w,g=(.5+.5*sin(i*.169+.7*cos(.14*i)))**6;
   c.fillStyle='rgba(7,44,31,'+(.046+.075*g+.037*sin(i*2.7)+.031*sin(47*x))+')';c.fillRect(i,0,1,h)
  }
  for(let i=0;i<h;i++){c.fillStyle=i%2?'#e1ffe50f':'#10120b10';c.fillRect(0,i,w,1)}
  for(let j=0;j<7;j++){
   c.fillStyle=j%3===0?'#ecce8e':j%3===1?'#8f7648':'#bf974d';
   for(let x=0;x<w;x++){
    let t=j+(x%2===0?.34:-.34);
    for(let y of [10+t,h-10-t])c.fillRect(x,y,1,1);
   }
  }
  for(let x=8;x<w;x+=12)for(let y of [20,h-20]){
   c.save();c.translate(x,y);c.rotate(PI/4);c.fillStyle='#dfb778';c.fillRect(-1.6,-1.6,3.2,3.2);c.restore();
  }
  // Diffuse self-occlusion from the two pairs of dressed altar lights.
  for(let x of [13,83,w-13,w-83]){
   const g=c.createRadialGradient(x,119,1,x,119,57);
   g.addColorStop(0,'#000000b5');g.addColorStop(.55,'#09090593');g.addColorStop(1,'#111a0f00');
   c.fillStyle=g;c.fillRect(x-58,60,117,127)
  }
 },false);
 // Dark marble cut from the shaft, used for the side returns and socles.
 swatch('marble32','reredos',119,396,47,215,true);
 sheen.marble32=1;
}
function apseCarvings32(at,relief){
 wreath33(at,relief);
 const M='marble32',G='brass',warm=0xf5c584,burnt=0xc6a267;
 const mx=u=>(u-.5)*9.9;
 const my=v=>at(v/780);
 const ros=at(.213);
 function course(x,y,z,w,d){
   for(const [v,h,b,c,m] of [[-.125,.106,.0,0x80695d,M],[-.036,.051,.035,0x9d8e82,M],[.015,.026,.067,0xf5ddaa,G],[.041,.083,.061,0xcac1b2,M],[.124,.034,.094,0xd7cec5,M],[.158,.02,.061,0xeecd89,G]]){
    box(x,y+v,z,w+b,h,d+b,m,c,.042)
   }
 }
 for(const i of [-1,1]){
  const X=i*2.94;
  // Daylight apertures between the buttresses. These replace two opaque
  // ochre panels and sit back behind the statues as in the actual apse.
  const y=at(.706),top=at(.311),h=top-y;
  box(X,y,-19.858,1.96,h,.046,M,0x5c5350,.045);
  apsePanes35.push([X,y+.34,h-.463]);
  if(rich34)leadedLights36(X,y-.12,-19.812,1.27,h+1.18,i===1?0xd4e7ef:0x8c8585,.053);
  else wall(X,y-.12,-19.812,1.27,h+1.18,'leadglass',i===1?0xd4e7ef:0x8c8585,.053);
  for(let k of [-1,1]){
    box(X+k*.744,y-.01,-19.759,.082,h+.08,.094,'stone',0xecdfcd,.065);
    box(X+k*.716,y-.01,-19.69,.041,h+.08,.057,G,warm,.043);
  }
  // Wood-and-marble returns on the two open doors through the screen.
  course(X,at(.735),-19.677,1.394,1.005);
  course(X,at(.693),-19.636,1.05,.997);
  box(X,at(.731),-19.726,1.126,.297,.875,M,0xb9a997,.057);
  quad([X-.515,at(.695),-19.218],[X+.515,at(.695),-19.218],[X+.515,at(.73),-19.218],[X-.515,at(.73),-19.218],'highAltar',white,.066,.26,.751,.153,.702);
  // A pair of fully turned marble shafts on either side. Each ring
  // follows the photographed carved profile, including the gilded cuffs.
  for(const inner of [false,true]){
   const u=inner?.303:.114,axis=i*(.5-u)*9.9,z=inner?-19.341:-19.332;
   const band=inner?.563:.543,low=inner?.357:.298;
   const rings=[[.712,.382],[.702,.38],[.698,.403],[.691,.39],[.686,.32],[.682,.314],
      [band+.026,.303],[band+.021,.332],[band,.348],[band-.02,.333],[band-.026,.304],
      [low+.034,.302],[low,.286],[low-.004,.316],[low-.009,.312],[low-.013,.284],
      [low-.028,.336],[low-.046,.394],[low-.056,.422],[low-.06,.436]];
   let prev;
   const N=rich34?30:22;
   for(let [v,r] of rings){
    const row=[];
    for(let j=0;j<=N;j++){
     let a=TAU*(j/N-.5),sx=sin(a),cz=cos(a);
     row.push([axis+sx*r,at(v),z+cz*r,u+.1*r*sx,v,[sx,0,cz]])
    }
    if(prev)for(let j=0;j<N;j++){
     let a=row[j],b=row[j+1],c=prev[j+1],d=prev[j];
     const gilt=v<=low||v>.68||abs(v-band)<.025;
     if(rich34&&(!gilt||v===low)){
       const s=.723*axis,t=1.17*axis;
       quad(a,b,c,d,'serpentine32',0xe8eff4,.082,s+(j+1)*1.063/N,t+c[1]*.374,s+j*1.063/N,t+a[1]*.374);
       normals29('serpentine32',a[5],b[5],c[5],d[5])
     }else sculpt32(a,b,c,d,'highAltar',gilt?0xd2d2cf:0xbfcdd5,.065,
       abs(r-prev.r)>.041?null:[a[5],b[5],c[5],d[5]])
    }
    row.r=r;prev=row
   }
   const y=at(.712);
   course(axis,y-.177,z-.126,.945,.935);
   course(axis,at(low-.06)+.11,z-.096,.924,.886);
   // Carved corbel panels protrude over the openings, with deeper side reveals.
   const d=inner?.093:.1,yy=at(.904);
   box(axis,.339,z-.407,.878,yy-.341,.564,M,0x897666,.057);
   box(axis,.343,z-.356,.929,.114,.721,M,0x887b6f,.054);
   box(axis,.458,z-.359,.891,.037,.69,M,0xab9d96,.064);
   for(let j of [-1,0,1]){
    const p=(u,v)=>[axis+.205*j+u*.083,.499+v*.49,z-.111];
    quad(p(-1,1),p(1,1),p(1,0),p(-1,0),'highAltar',0xaba598,.05,u+.015,.981,u-.014,.91)
   }
   box(axis,yy,z-.243,.91,y-yy-.183,.895,M,0xb4a89e,.062);
   for(let dy of [yy-.084,yy+.018])box(axis,dy,z-.228,1.02,.087,.963,M,0xcfc2b4,.034);
   const p=(n,h)=>[axis+n,h,z+.21];
   quad(p(-.447,y-.197),p(.447,y-.197),p(.447,yy),p(-.447,yy),'highAltar',0xd6d2cf,.061,u+d*.47,.88,u-d*.47,.741)
  }
  // Outer figures are separate from the glazing. The profiles are
  // hand traced on the original source at twice the working scale.
  const outer=i===-1?[[115,319,344],[122,309,348],[133,304,350],[149,302,353],[161,308,350],[167,301,347],[176,279,333],[196,261,356],[218,252,373,.14],[254,246,382,.22],[269,250,375],[281,255,369],[315,247,372],[352,239,375],[385,233,376],[412,244,357],[448,235,361],[465,251,363],[493,241,373],[500,242,371],[507,244,262]]
   :[[110,1229,1243],[120,1223,1257],[136,1215,1264],[151,1218,1263],[163,1222,1252],[178,1224,1276],[194,1205,1291],[214,1180,1302,.04],[239,1175,1310,.18],[259,1182,1309],[274,1198,1313],[308,1184,1313],[339,1179,1309],[373,1188,1303],[401,1197,1300],[437,1191,1308],[457,1194,1305],[490,1187,1316],[501,1195,1319],[509,1302,1317]];
  const inner=i===-1?[[146,566,578],[155,557,591],[174,554,601],[186,567,603],[194,566,603],[205,539,606],[231,524,624],[247,519,637,.12],[259,520,648,.19],[272,527,647],[277,548,644],[293,544,641],[320,536,628],[354,534,635],[379,532,627],[411,523,619],[439,534,617],[460,524,619],[489,526,626],[499,526,626],[506,527,536]]
   :[[153,987,1003],[165,976,1010],[181,968,1014],[199,978,1007],[204,978,1007],[212,958,1020],[227,943,1031],[246,933,1036],[273,917,1038,.1],[292,919,1036],[309,923,1034],[341,918,1033],[355,925,1034],[384,930,1036],[416,940,1028],[451,936,1030],[488,939,1034],[499,937,1033],[506,1015,1031]];
  for(let [rows,a,w] of [[outer,X,.92],[inner,1.287*i,.724]]){
   const z=a===X?-19.483:-19.228;
   const v=y=>(y/1560+449/1254);
   statue33(rows.map(([t,l,r,b])=>[1560*v(t),l,r,b]),'highAltar',[1560,1560],q=>mx(q/1560),q=>at(q/1560),z,1,.265,0xc0b4a2);
   if(a===X){
    // Leave the opening below the lintel clear. Set the plinth back
    // inside the stone top, just above the lower course.
    cyl(a,at(.682)-.012,z,.425,.036,M,0xb7af9f,.06,18,.411);
    cyl(a,at(.682)+.024,z,.411,.036,G,0xd7b07c,.051,18,.404)
   }else{
    // Each projecting base rises out of a tapered volute on the screen.
    const bottom=at(.718);
    const courses=[[0,.053],[.035,.112],[.087,.119],[.131,.158],[.187,.243],[.224,.29],[.253,.312],[.269,.302],[.282,.338],[.301,.368],[.331,.371],[.358,.333],[.397,.326],[.416,.365],[.438,.341]];
    box(a,bottom+.175,z-.27,.47,.218,.545,M,0x928579,.057);
    for(let n=1;n<courses.length;n++){
      const [y0,r0]=courses[n-1],[y1,r1]=courses[n],g=n===2||n===9||n===13;
      cyl(a,bottom+y0,z-.045,r0,y1-y0,g?G:M,g?0xdcab72:0xbdb6a4,.053,16,r1)
    }
    // Bracket lobes follow the turned profile.
    for(let n=3;n<10;n++){
     const [lo,r]=courses[n-1],[hi,R]=courses[n];
     const p=(j,d,k)=>[a+sin(j)*k,bottom+d,z-.045+cos(j)*k+.005];
     for(let q=-4;q<4;q++){
      const l=q*.297,t=l+.297;
      sculpt32([...p(l,hi,R),.201+.009*q,.736-hi*.137],[...p(t,hi,R),.21+.009*q,.736-hi*.137],
       [...p(t,lo,r),.21+.009*q,.736-lo*.137],[...p(l,lo,r),.201+.009*q,.736-lo*.137],'highAltar',0xc7ac89,.044)
     }
    }
   }
  }
 }
 // Cast, tapered rays and real coved brass edging, not a second flat aureole.
 function burst(y,z,r,n){
   for(let j=0;j<n;j++){
    const a=j*TAU/n+.01,dx=cos(a),dy=sin(a),l=r*(j%3===0?2.16:j%3===1?2.5:2.33);
    const p=(v,w,b)=>[dx*v-dy*w,y+dy*v+dx*w,z+b];
    const l1=.038*(r/.6);
    quad(p(r,-l1,0),p(r,0,.049),p(l,0,.018),p(l,-.006,.011),G,0xf3da9f,.096);
    quad(p(r,0,.05),p(r,l1,0),p(l,.006,.011),p(l,0,.018),G,0xbc905b,.05);
   }
   hoop(0,y,z-.017,r-.012,.048,0xe5c17a,.114,48);
   hoop(0,y,z+.016,r+.044,.013,0xffdb94,.143,48)
 }
 if(rich34)reredos37(at);
 else {burst(ros,-19.344,.62,48);burst(at(.472),-19.355,.464,26)}
 dentils32(at,ros);
 mitre19(0,at(.473)-.393,-19.303,.614,.781,1,[[0,0],[.016,.091,burnt],[.032,.094,warm],[.044,.063,0xd3984b],[.059,.078,0xfcdb99],[.069,.055,0xb8895b]],G,.064);
 quad([-.238,at(.473)+.314,-19.265],[.238,at(.473)+.314,-19.265],[.238,at(.473)-.319,-19.265],[-.238,at(.473)-.319,-19.265],'highAltar',0xfedcb4,.163,406/780,390/780,374/780,350/780)
}
// Cabinet of the blessed sacrament. A bowed drum, twin hinged leaves and
// separate kneeling angels stand proud of the gilded surround.
function ciborium32(y){
 const W=2.95,H=1.899,z=-19.346,G='brass',M='marble32',honey=0xfedb9f;
 const X=x=>(x/975-.5)*W,Y=v=>y+(1-v/615)*H;
 const rows=[[282,128],[303,121],[324,111],[346,108],[390,116],[417,103],[450,75],[487.5,53],[525,75],[558,103],[585,116],[629,108],[651,111],[672,121],[693,128]];
 const dome=q=>{for(let j=1;j<rows.length;j++){
  const [a,b]=rows[j-1],[x,v]=rows[j];if(q<=x)return mix(b,v,(q-a)/(x-a))
 }return 128};
 const front=(x,v)=>{
   const p=min(x,975-x),q=abs((x-487.5)/206),r=(u,d)=>sqrt(max(0,1-((u-p)/d)**2));
   return z+.064+.33*sqrt(max(0,1-q*q))+.072*r(362,24)+.041*r(318,14)+.08*r(487.5,102)
    +.042*Math.exp(-(((v-483)/25)**2))+.033*Math.exp(-(((v-538)/8)**2))
 };
 box(0,y,-19.477,1.14,1.289,.317,M,0xb48454,.055);
 for(let [v,w,h,d] of [[.001,1.337,.039,.614],[.04,1.275,.033,.591],[.073,1.206,.056,.581]]){
   box(0,y+v,z+.066,w,h,d,G,honey,.06)
 }
 tabernacle33(X,Y,front,dome,z);
 if(rich34)ciborium37(y,z);
 const pts=[282,291,303,310,317,320,329,339,346,350,358,366,375,381,394,407,422,441,459,469,482,487.5];
 pts.push(...pts.slice(0,-1).reverse().map(v=>975-v));
 let prev;
 for(let j=0;j<=36;j++){
   let l=[];
   for(let p of pts){
    let h=mix(dome(p),602,j/36);
    l.push([X(p),Y(h),front(p,h),p/975,h/615])
   }
   for(let i=1;i<l.length;i++){
    let a=l[i-1],b=l[i];
    if(!j)quad([a[0],a[1]-.08,z-.299],[b[0],b[1]-.08,z-.299],b,a,'velvet',0x9e5479,.067);
    else sculpt32(prev[i-1],prev[i],b,a,'gilt',0xd1c9be,.056)
   }
   if(j)for(const k of [0,l.length-1]){
    let a=prev[k],b=l[k];
    quad([a[0],a[1],z-.296],a,b,[b[0],b[1],z-.296],M,0x816956,.054)
   }
   prev=l
 }
 rod([0,Y(485),front(487,485)+.006],[0,Y(162),front(487,162)+.009],.004,.003,'plain',0x4e2d17,.043,5);
 for(let i of [-1,1]){
  const sign=t=>i<0?t:975-t;
  const statue=[[75,199,225],[82,184,233],[97,171,246],[110,166,248],[125,169,244],[137,176,236],[147,159,241],[160,142,222],[178,136,235],[195,130,244,.18],[226,123,254,.18],[255,129,247,.08],[274,121,232],[302,119,237],[334,117,239],[372,115,239],[402,94,235],[418,102,211],[439,97,209],[470,88,209],[508,72,203],[530,56,206],[553,86,219],[561,91,117],[569,94,100]];
  const wing=[[83,122,142],[93,101,149],[108,82,141],[148,68,124],[193,49,121],[224,45,119],[264,43,107],[312,35,86],[344,29,59],[366,20,28]];
  for(let [points,where,depth] of [[statue,z+.112,.168],[wing,z,.071]]){
   statue33(points.map(([v,l,r,k])=>[v,sign(l),sign(r),k]),'gilt',[975,615],X,Y,where,-i,depth,0xd3c5b6)
  }
  for(const [v,h,r,s,m,col] of [[0,.026,.267,.266,G,honey],[.026,.034,.262,.241,M,0xcdc0ae],[.06,.042,.231,.202,M,0xb4a496],[.102,.021,.236,.241,G,honey],[.123,.059,.241,.21,M,0xc0ad98]]){
   cyl(1.015*i,y+v,z+.123,r,h,m,col,.07,21,s);
  }
  const volute=[[260,310],[295,296],[277,347],[337,374],[355,362],[376,311],[397,277],[420,288],[447,298]];
  for(let k=1;k<volute.length;k++){
   let p=t=>[X(sign(volute[t][0])),Y(volute[t][1]),z+.107-.044*cos(t*.81)];
   rod(p(k-1),p(k),.027,.023,G,honey,.09,7)
  }
  const v=i*.723;
  for(const [h,r,R,t,col] of [[0,.116,.116,.014,honey],[.014,.117,.086,.029,white],[.043,.089,.055,.02,honey],[.063,.055,.042,.058,0xf2f5ea],[.121,.042,.107,.116,0xf6f5f2],[.237,.107,.109,.052,0xf9ebe0],[.289,.109,.073,.047,0xfaefe7],[.336,.073,.087,.021,honey]]){
   porcelain33(v,y,-18.815,h,t,r,R,col===honey)
  }
  for(const [h,w,r] of [[.007,0,.117],[.058,0,.066],[.117,0,.046],[.131,0,.052],[.231,0,.106],[.245,0,.108],[.281,0,.108],[.335,0,.076],[.352,0,.088]])hoop32(v,y+h,-18.815,r,.005);
  flowers32(v,y+.311,-18.815,i,.94)
 }
 for(let j=0;j<2;j++){
  oval(0,Y(46)+j*.062,-18.942,.054-.025*j,.041,.046,G,0xd4a969,.121,9)
 }
 box(0,Y(44),-18.944,.015,.19,.015,G,honey,.17);
 box(0,Y(44)+.135,-18.944,.109,.013,.017,G,honey,.174);
 flowers32(0,y+1.6,z-.273,-1,1.56)
}
function hoop32(x,y,z,r,w){
 cyl(x,y,z,r,w,'brass',0xdbb986,.087,16,r+w)
}

// Two cuts of fresh hydrangea, a tea rose and a moth orchid petal. Draw
// the gloss and thin veins on laurel leaves once, off the animation loop.
function blossoms41(){
 foliage39();
 paint('botany41',512,512,c=>{
  for(let [i,x,y,r] of [[0,648,933,16],[1,916,584,32],[2,298,605,27]]){
    c.save();c.translate(128+256*(i%2),128+256*(i>>1));c.beginPath();
    for(let j=0;j<90;j++){
     let a=j*TAU/90,d=118+4*sin(11*a+i)+3*sin(24*a+2)+3*cos(6*a);
     c.lineTo(d*cos(a),d*sin(a))
    }
    c.closePath();c.clip();c.drawImage(images.altarArt,x-r,y-r,2*r,2*r,-128,-128,256,256);
    // Keep small petals distinct in shadow.
    c.globalCompositeOperation='screen';c.fillStyle=i===2?'#93959c44':'#f9d1e455';c.fillRect(-128,-128,256,256);
    const shade=c.createRadialGradient(0,-20,32,0,-12,146);shade.addColorStop(0,'#50152d02');shade.addColorStop(.64,'#3f19271d');shade.addColorStop(1,'#3717258a');c.globalCompositeOperation='multiply';c.fillStyle=shade;c.fillRect(-128,-128,256,256);
    c.restore()
  }
  c.save();c.translate(256,256);c.scale(1,.5);c.beginPath();c.moveTo(128,251);
  c.bezierCurveTo(64,204,-41,101,46,22);c.bezierCurveTo(87,-8,97,35,147,17);
  c.bezierCurveTo(222,-20,305,96,175,206);c.closePath();c.clip();
  let g=c.createRadialGradient(127,247,7,128,228,228);g.addColorStop(0,'#69254b');g.addColorStop(.21,'#c95381');g.addColorStop(.45,'#ffb6c4');g.addColorStop(1,'#fffbf6');
  c.fillStyle=g;c.fillRect(0,0,256,256);c.strokeStyle='#a841650e';c.lineWidth=2;
  for(let j=0;j<70;j++){
   c.beginPath();c.moveTo(131,252);c.bezierCurveTo(135,184,100+(j-35)*4,125,124+(j-35)*8,6);c.stroke()
  }
  c.restore();c.save();c.translate(256,384);c.scale(1,.5);
  for(let side of [-1,1]){
   c.save();c.translate(128,0);c.scale(side,1);c.beginPath();c.moveTo(0,254);
   c.bezierCurveTo(115,215,146,130,0,3);c.closePath();c.clip();
   const g=c.createLinearGradient(0,0,111,12);
   g.addColorStop(0,'#666864');g.addColorStop(.17,side<0?'#abac96':'#d5e0dc');g.addColorStop(.62,side<0?'#e1e4ce':'#a7ac9f');g.addColorStop(1,'#d7dcbd');
   c.fillStyle=g;c.fillRect(0,0,127,256);
   c.lineWidth=1.3;
   for(let j=0;j<32;j++){
    c.strokeStyle=j%3===0?'#47453952':'#f8ffda41';
    let d=50+j*7;c.beginPath();c.moveTo(0,d);c.quadraticCurveTo(57,d-17,108,d-99);c.stroke()
   }
   c.restore()
  }
  c.strokeStyle='#d2da98';c.lineWidth=4;c.beginPath();c.moveTo(128,253);c.lineTo(128,26);c.stroke();c.restore()
 },false)
}
function posy41(x,y,z,side,S,kind,seed){
 const r=roll14((Math.imul(Math.round(seed),0x68bc21eb)^0x763927df)>>>0), mat='botany41';
 const rail=kind===1,front=kind===2,high=kind===3,vase=kind===4;
 const anchor=[x,y,z],V=(a,b,c)=>[x+side*a*S,y+S*b,z+c*S];
 const stem=(a,b,w=.003)=>rod(a,b,w*S,w*S*.7,'plain',0x577238,.06,3);
 // Curve and twist each leaf from base to tip. A second leaf on each
 // outside stem turns lower so the silhouette breaks up along the edges.
 const leaves=vase?22:rail?36:front?46:32;
 for(let j=0;j<leaves;j++){
  const t=j*2.399963,reach=(rail?.325:front?.36:.18)*(1+.88*r());
  const a=cos(t)*reach,b=sin(t)*(rail?.218:front?.19:.237);
  const h=rail?.129+r()*.126:front?.067+.273*r():.164+.32*r();
  const curl=(.083+r()*.241)*(rail?.69:1),R=(.035+.045*r())*(j%5===1?.49:1);
  const tone=[0x446636,0x436745,0x296044,0x719454,0x63833e][j%5],tilt=cos(t*3);
  const seg=lower31?2:3;
  let last;
  for(let k=0;k<=seg;k++){
   const u=k/seg,f=.2+.8*u,w=R*(1.11-.18*cos(u*PI));
   const P=d=>V(a*f+sin(t)*w*d,h*(2*f-f*f)-curl*u*u+tilt*d*w*.7,b*f-cos(t)*w*d);
   let p=[P(-1),P(1)];
   if(k===0)stem(anchor,V(a*f,h*(2*f-f*f),b*f));
   else quad(last[0],last[1],p[1],p[0],mat,tone,.083,.999,.998-u*.247,.501,.998-(k-1)/seg*.247);
   last=p
  }
 }
 // Cupped flower heads, with the printed calyx turned into a folded
 // shell and lifted centres. Petals turn outwards on a ring under the lip.
 const head=(p,R,t,shade,tilt,el)=>{
  let A=sin(tilt),C=cos(tilt),B=sin(el),D=cos(el);
  const Nq=(a,b,d)=>[a*C+(d*D-b*B)*A,b*D+d*B,(d*D-b*B)*C-a*A];
  const position=(a,b,d)=>[p[0]+R*(a*C+(d*D-b*B)*A),p[1]+R*(b*D+d*B),p[2]+R*((d*D-b*B)*C-a*A)];
  if(shade===4){
   if(rich34&&!lower31){
     // Five overlapping cupped petals and a rolled lower lip. Each sepal 
     // curves around the stamen and has a lighter rim towards its tip.
     for(let j=0;j<5;j++){
       const angle=t+j*1.256637,c=cos(angle),s=sin(angle);
       const L=.986+.13*cos(t*3+j),width=j%2?.492:.416;
       const knot=(u,v)=>{
         const r=L*(.013+.966*v-.091*u*u*v);
         const d=width*u*(.072+.96*sqrt(max(.0,sin(2.98*v))));
         const w=.063+.338*sin(2.1*v)+.126*u*u*v+.064*sin(4.5*v+t)*v+.048*j/5;
         const p=position(c*r-s*d,s*r+c*d,w);
         p.N=Nq(-c*(.58-.88*v)+s*u*.6,-s*(.58-.88*v)-c*u*.6,1);
         return p
       };
       for(let v=0;v<4;v++)for(let u=-1;u<1;u++){
         const a=knot(u,v*.25),b=knot(u+1,v*.25),c1=knot(u+1,(v+1)*.25),d=knot(u,(v+1)*.25);
         quad(a,b,c1,d,mat,v===0?0xb75f6f:v===1?0xeb9f9e:0xffded8,.071,.747+.241*(u+1),.746-.059*(v+1),.747+.241*u,.746-.059*v);
         normals29(mat,a.N,b.N,c1.N,d.N)
       }
     }
     rod(position(0,0,.049),position(.03,-.125,.36),.005,.008,'plain',0xa14420,.148,7);
     for(const k of [-1,0,1]){
       let h=position(.116*k,-.186+.1*k*k,.453);
       rod(position(.04,-.117,.321),h,.0028,.0023,'plain',0xe19140,.104,5);
       oval(...h,.0039,.0031,.0036,'plain',0xffc478,.105,4)
     }
     return
   }
   for(let j=0;j<5;j++){
    const angle=t+j*1.257,cs=cos(angle),sn=sin(angle);
    const v=(l,w,h)=>position(l*cs-w*sn,l*sn+w*cs,h);
    const d=j%2===0?.572:.398;
    quad(v(-.14,-d,-.06),v(-.14,d,-.06),v(1.11,d,.332),v(1.11,-d,.332),mat,0xffccc8,.111,.999,.501,.501,.747);
    let n1=Nq(-sn*.25,cs*.25,1),n2=Nq(sn*.25,-cs*.25,1);normals29(mat,n1,n2,n2,n1)
   }
   const a=position(0,0,.03),b=position(.03,-.125,.36);
   rod(a,b,.005,.009,'plain',0xda7733,.23,4);return
  }
  const tone=[0xc23057,0xffc7ca,0xffdede,0xfffef9][shade];
  let hue=[0xbb3745,0xffb5c3,0xe58c9e,0xfff0ef][shade],N=lower31?5:7;
  const U=shade===2?.75:.25,vBase=shade===3?.75:.25;
  // Overlapping cupped petals curling back from the centre of a bud.
  for(let j=0;j<N;j++){
   const a=t+j*TAU/N,c=cos(a),s=sin(a),h=.432+.143*sin(23*a+t);
   const p=(u,v,w)=>position(c*u-s*v,s*u+c*v,w);

   const d=(j%2?.726:.684)*(lower31?1.14:1),l=.988+.055*sin(a*12);
   const v=(u,k)=>{
    const r=.052+l*(.918*k+.293*sin(k*PI))-.125*u*u*k;
    return p(r,d*u*(.42+.58*k),-.568+(.756+h)*k+.14*u*u-.124*sin(PI*k))
   };
   const n=(u,k)=>Nq(.74*c-s*u*.35,.74*s+c*u*.35,-.84+1.66*k);
   for(let j=0;j<2;j++){
    const A=j*.5,B=A+.5;
    quad(v(-1,A),v(1,A),v(1,B),v(-1,B),mat,hue,.113,.999,.747-.246*B,.501,.747-.246*A);
    normals29(mat,n(-1,A),n(1,A),n(1,B),n(-1,B))
   }
  }
  if(shade!==3&&(rich34||R>.049)){
   // Inner petals spiral inward and stand proud of the printed calyx.
   // Their rims roll back from the central cone.
   for(let j=0;j<(lower31?4:9);j++){
    const a=t+2.399963*j,s=sin(a),c=cos(a),R=.88-(lower31?.114:.065)*j;
    const P=(u,v)=>{
     const width=R*(.38+.34*v),d=R*(.21+.75*v-.09*u*u);
     const z=.36+.512*v-.073*v*v+.053*u*v+.018*sin(a*11)+.016*j-.091*v*u*u;
     return position(c*d-s*width*u,s*d+c*width*u,z)
    };
    for(let k of [-1,0]){
     quad(P(k,0),P(k+1,0),P(k+1,1),P(k,1),mat,j%3===0?tone:hue,.133,
          .5+(k+2)*.247,.504,.5+(k+1)*.247,.737);
     const n=(q,v)=>Nq(.47*c-q*.38*s,.47*s+q*.38*c,v);
     normals29(mat,n(k,.19),n(k+1,.19),n(k+1,1),n(k,1))
    }
   }
  }
  // Radial normals continue across the inner whorl.
  const cap=(i,j)=>{
    let a=i*cos(t)-j*sin(t),b=i*sin(t)+j*cos(t);
    return [...position(.764*a,.764*b,.846-.341*(a*a+b*b)),U+.246*i,vBase-.246*j]
  };
  const n=2;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   let x=i*2/n-1,y=j*2/n-1,w=2/n;
   const N=(i,j)=>Nq((i*cos(t)-j*sin(t))*.65,(i*sin(t)+j*cos(t))*.65,1);
   sculpt32(cap(x,y),cap(x+w,y),cap(x+w,y+w),cap(x,y+w),mat,tone,.112,[N(x,y),N(x+w,y),N(x+w,y+w),N(x,y+w)])
  }
 };
 const count=vase?13:rail?17:front?28:20;
 for(let j=0;j<count;j++){
  const a=2.399963*j+r()*.41,d=sqrt((j+.33)/count),ct=cos(a),st=sin(a);
  const R=(.043+.032*r())*(vase?1.21:rail?1.07:1.);
  const p=V((rail?.429:front?.462:.256)*d*ct,(rail?.111:front?.158:.19)+(rail?.107:front?.201:.396)*(1-d)+.095*r(),d*st*(rail?.146:.18)+(front?.144:0));
  const shade=rail?[1,3,2,3,0,3,1,2,3,1,0,3,1][j%7]:[0,2,0,3,1,0,3][j%7];
  stem(anchor,p);
  head(p,R*S,a,shade,side*ct*d*1.09+(st<-.37?PI:0),1.03-d*.84+r()*.32)
 }
 // Pink orchid sprays reach up past the roses at irregular intervals.
 if(!lower31){
  // Small waxflower sprigs between the larger flowers.
  for(let j=0;j<(rail?6:9);j++){
   const a=j*2.399963,t=cos(a),d=sin(a);
   const p=V((rail?.385:front?.445:.241)*t,.15+(rail?.063:front?.158:.243)*r(),(rail?.175:.145)*d+(front?.15:0));
   stem(anchor,p,.002);
   for(let k=0;k<4;k++){
    const v=a+k*2.24,dx=sin(v)*.026,dy=cos(v)*.02;
    const w=[p[0]+dx,p[1]+dy,p[2]+.021*cos(k*8)];
    const r=.024,u=[r*cos(v),r*sin(v),.014*sin(k)],b=[-.013*sin(v),r*cos(v),.022*cos(k+1)];
    const corner=(s,t)=>w.map((q,i)=>q+u[i]*s+b[i]*t);
    quad(corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1),mat,k===2?0xffbecc:0xfffdfa,.14,.488,.986,.012,.514)
   }
  }
 }
 if(!rail&&!vase){
  for(let k of [-1,1]){
   let prev=anchor;
   for(let j=0;j<7;j++){
    const f=j/6,t=(j+5*k+seed*.17)*1.95,q=(k===1?.15:.21)+.039*sin(seed*k);
    const p=V(k*(q+f*f*.216),(.35+(front?.52:high?.31:.62)*(f-.16*f*f))*(k===1?.982:.856+.092*cos(seed)),.092*sin(f*PI+k*.53));
    stem(prev,p);prev=p;
    let a=side*k*.94+1.97*sin(t),R=.061-.026*f;
    let v=[p[0]+S*sin(a)*.049,p[1]+S*.019,p[2]+S*cos(a)*.049];
    stem(p,v);head(v,R*S,t,4,a,.31+f*.42)
   }
  }
 }
}
function flowers32(x,y,z,side,s){
 if(casting14)return;
 posy41(x,y,z,side,s,x===0?3:0,831+x*1000)
}
function festoon41(){
 // Low tray secured to the carved face keeps the bouquet off the carpet.
 box(0,.962,-15.211,.276,.051,.157,'wood',0x563724,.04);
 cyl(0,.994,-15.17,.088,.035,'brass',0x99713b,.057,12,.134);
 posy41(0,1.012,-15.149,1,1.08,2,5672);
 // Flower stands at the two front corners of the linen, leaving
 // the gooseneck microphone, crucifix and four candlesticks free.
 for(const side of [-1,1]){
   const x=side*1.589,z=-15.419;
   lathe29(x,1.433,z,[[0,.087],[.013,.09],[.02,.083],[.028,.051],[.054,.043],[.085,.054],[.096,.092],[.133,.118],[.165,.121],[.167,.115]],'brass',0xe0b171,.097,14);
   cyl(x,1.589,z,.117,.013,'plain',0x1d301f,.042,12,.104);
   posy41(x,1.602,z,side,.809,3,2261+side*43);
 }
 for(let side of [-1,1]){
  for(let k=0;k<3;k++){
   box((1.803+.968*k)*side,1.095,-12.84,.447,.027,.093,'plain',0x1f3926,.045);
   posy41((1.803+.968*k)*side,1.116,-12.84,side,1.104,1,1498+side*(k+3)*11)
  }
  // The linen bunches at either corner, with folds gathered into
  // a shallow catenary under the edge of the mensa.
  const nx=lower31?15:24,ny=lower31?11:24;
  const point=(t,f)=>{
    let u=2*t-1;
    const drape=(.449-.347*u*u)*f;
    const fold=sin(20*f+1.23*sin(PI*t)+.64*cos(t*11)+side*.32);
    const pinch=sin(24*t+6*f+side)+.44*sin(41*t-5*f);
    const wave=.031*fold+.008*cos(36*f+t)+.021*u*u*pinch;
    const depth=(.042+.057*sin(t*PI)+wave)*min(1,f*6)+.016*sin(f*PI);
    return [side*(1.808+depth),1.431-drape+.017*(fold+pinch*u*u)*f,-15.81+u*(.616-.043*f),t,f];
  };
  let last;
  for(let j=0;j<=ny;j++){
   let f=j/ny,row=[];
   for(let i=0;i<=nx;i++){
    let t=i/nx,p=point(t,f);
    const n=norm(p,point(t+.0001,f),point(t,f+.0001));
    row.push([p,n]);
    if(i&&j){
      const a=last[i-1],b=last[i],d=row[i-1];
      sculpt32(a[0],b[0],p,d[0],'flax32',0xefe6dd,.061,[a[1],b[1],n,d[1]]);
    }
   }
   last=row
  }
 }
}
function missalTable32(){
 if(rich34)linen37();
 const W=1.566;
 let prev;
 for(let i=0;i<=52;i++){
  const t=i/52,x=(t-.5)*W*2,h=1.433+.0022*(1+.62*cos(t*38)+.58*sin(t*106));
  const a=[x,h,-16.264],b=[x,h+.002,-15.356];
  if(i)quad(prev[0],a,b,prev[1],'silk32',0xceeeeb,.062,t,1,(i-1)/52,0);
  prev=[a,b]
 }
 // Small gilt crucifix and the wired gooseneck microphone seen from the choir.
 const z=-16.174,G='brass',cream=0xffdb9c;
 for(let [y,r,d,h] of [[1.432,.087,.086,.018],[1.45,.086,.052,.016],[1.466,.051,.041,.026],[1.492,.041,.02,.018],[1.51,.02,.018,.036],[1.546,.018,.012,.305]]){
  cyl(0,y,z,r,h,G,cream,.076,12,d)
 }
 rod([-.117,1.74,z],[.117,1.74,z],.011,.011,G,cream,.09,9);
 for(let [x,y] of [[0,1.852],[-.117,1.74],[.117,1.74],[0,1.516]]){
  oval(x,y,z,.017,.024,.016,G,cream,.099,7)
 }
 for(const i of [-1,1])rod([0,1.706,z+.024],[i*.092,1.744,z+.016],.009,.006,G,0xd4cec0,.104,6);
 oval(-.006,1.73,z+.025,.013,.018,.015,G,0xf0f0ef,.087,6);
 oval(0,1.677,z+.029,.021,.043,.013,G,0xe0d4c3,.102,7);
 rod([0,1.661,z+.029],[.002,1.579,z+.015],.014,.006,G,0xe8c8a9,.086,6);
 const base=[-.985,1.437,-16.159];
 cyl(...base,.046,.026,'plain',0x322c25,.045,12,.034);
 const p=j=>[base[0]+.095*j**2,1.46+.33*sin(j*1.6),base[2]-.147*j**2];
 for(let j=0;j<9;j++)rod(p(j/9),p((j+1)/9),.005,.005,'plain',0x201e1c,.046,5);
 rod(p(1),p(1.18),.011,.012,'plain',0x262528,.065,7)
}

// Glass, stucco, inlaid stone and open-pore timber respond differently to a moving light.
// Derive a compact relief atlas from the same material samples used for colour.
function workshop32(){
 const source=images.workshop;
 if(source){
  function sample(name,i,j,rotate,scale,offset,sz=touch?384:(i===1&&!j?896:620)){
   paint(name,sz,sz,c=>{
    if(rotate){c.translate(sz,0);c.rotate(Math.PI/2)}
    
    c.imageSmoothingQuality='high';
    c.drawImage(source,4+627*i,4+627*j,619,619,0,0,sz,sz);
    if(i===1&&j===0)polish34(c,sz);
    const layer=c.getImageData(0,0,sz,sz),p=layer.data;
    for(let n=0;n<p.length;n+=4){
     const y=.3*p[n]+.56*p[n+1]+.14*p[n+2];
     for(let k=0;k<3;k++)p[n+k]=p[n+k]*scale[k]+offset[k]+(name==='brass'?0:(y-(j?64:100))*.20)
    }
    c.putImageData(layer,0,0)
   });mirror17()
  }
  sample('wood',1,0,false,[1.36,1.48,1.48],[13,13,16]);
  sample('carvedOak',1,0,true,[1.53,1.64,1.67],[18,16,15]);
  sample('serpentine32',1,1,false,[1.13,1.18,1.22],[54,59,61]);
  sample('brass',0,0,false,[.52,.62,.73],[124,92,55])
 }else tex.serpentine32=tex.stone;
 let w=touch?512:1024;
 paint('relief32',w,w,c=>{
  if(source)c.drawImage(source,0,0,w,w);else{c.fillStyle='#808080';c.fillRect(0,0,w,w)}
  let layer=c.getImageData(0,0,w,w),p=layer.data,g=new Uint8Array(w*w)
  for(let n=0;n<w*w;n++)g[n]=(p[4*n]+p[4*n+1]*2+p[4*n+2])>>2;
  for(let j=0;j<w;j++)for(let i=0;i<w;i++){
   let n=j*w+i,up=j<2?0:w,lf=i<2?0:1,rt=i>w-3?0:1,dn=j>w-3?0:w;
   const amp=j<w/2?(i<w/2?2.45:1.75):.86;
   p[n*4]=128+amp*((g[n-lf]-g[n+rt])+.33*(g[n-2*lf]-g[n+2*rt]));
   p[n*4+1]=128+amp*((g[n-up]-g[n+dn])+.33*(g[n-2*up]-g[n+2*dn]));
   p[n*4+2]=g[n];p[n*4+3]=255
  }
  c.putImageData(layer,0,0)
 },false)
}

// Occupancy of the finished architecture. The monastery, church and
// attic share a level. The upper tower goes in the otherwise empty volume
// beyond the cloister. Six lower metres hold the changing crypt separately.
let visibility37;
function naveVolume32(){
 const max3D=gl.getParameter(gl.MAX_3D_TEXTURE_SIZE);
 const rate=min(Math.floor(max3D/60),light34()||!rich34?4:8);
 const w=60*rate,h=56*rate,l=22*rate,plane=w*h,underground=6*rate;
 const texture=gl.createTexture(),target=gl.TEXTURE_3D;
 let grid=new Uint8Array(plane*l),foundation=null,room=null;
 function raster37(grid,ox,oy,oz,low,high){
  for(const key in batch){
   if(/glow|rays|glass|shadow|beam|silkGlow|sunshaft|cobweb|dust|lancet31/i.test(key))continue;
   const a=batch[key];
   for(let i=0;i<a.length;i+=36){
    let ax=(a[i]+ox)*rate,ay=(a[i+2]+oz)*rate,az=(a[i+1]+oy)*rate,
        bx=(a[i+12]+ox)*rate,by=(a[i+14]+oz)*rate,bz=(a[i+13]+oy)*rate,
        cx=(a[i+24]+ox)*rate,cy=(a[i+26]+oz)*rate,cz=(a[i+25]+oy)*rate;
    if(Math.max(ax,bx,cx)<0||Math.min(ax,bx,cx)>=w||Math.max(ay,by,cy)<0||Math.min(ay,by,cy)>=h||Math.max(az,bz,cz)<low||Math.min(az,bz,cz)>=high)continue;
    let u=bx-ax,v=by-ay,t=bz-az,r=cx-ax,s=cy-ay,p=cz-az;
    let ab=u*u+v*v+t*t,ac=r*r+s*s+p*p,bc=(r-u)*(r-u)+(s-v)*(s-v)+(p-t)*(p-t);
    if(bc>ab&&bc>ac){
     ax=bx;ay=by;az=bz;r-=u;s-=v;p-=t;
     u=-u;v=-v;t=-t;let jar=ab;ab=bc;bc=ac;ac=jar;
     let j=u;u=r;r=j;j=v;v=s;s=j;j=t;t=p;p=j
    }else if(ac>ab){
     let j=u;u=r;r=j;j=v;v=s;s=j;j=t;t=p;p=j;j=ac;ac=ab;ab=j
    }
    const n=Math.max(1,Math.ceil(Math.sqrt(Math.max(0,ac-(r*u+s*v+p*t)**2/Math.max(1.e-6,ab)))*1.32));
    const steps=Math.sqrt(ab)*1.19;
    for(let j=0;j<=n;j++){
     let f=j/n,span=Math.max(1,Math.ceil((1-f)*steps)),k=(1-f)/span;
     let x=ax+r*f,y=ay+s*f,z=az+p*f;
     const dx=u*k,dy=v*k,dz=t*k;
     for(let q=0;q<=span;q++,x+=dx,y+=dy,z+=dz){
      if(x>=0&&y>=0&&z>=low&&x<w&&y<h&&z<high)grid[(x|0)+w*(y|0)+plane*(z|0)]=255
     }
    }
   }
  }
 }
 function scan(){raster37(grid,52,6.5,26,underground,l)}
 function scanTower(){scan();raster37(grid,6,-7.5,-17,underground,l)}
 function under(){raster37(grid,8,4,17,0,underground)}
 function submit(){
   gl.activeTexture(gl.TEXTURE10);gl.bindTexture(target,texture);
   gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
   gl.texImage3D(target,0,gl.R8,w,h,l,0,gl.RED,gl.UNSIGNED_BYTE,grid);
   gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
   for(const c of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(target,c,gl.CLAMP_TO_EDGE);
   gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.generateMipmap(target);gl.activeTexture(gl.TEXTURE0);
   foundation=grid.slice(0,plane*underground);
   grid=null
 }
 function maze(){
   if(!foundation)return;
   room??=new Uint8Array(foundation.length);
   room.set(foundation);
   raster37(room,8,4,17,0,underground);
   gl.activeTexture(gl.TEXTURE10);gl.bindTexture(target,texture);
   gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
   gl.texSubImage3D(target,0,0,0,0,w,h,underground,gl.RED,gl.UNSIGNED_BYTE,room);
   gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
   gl.generateMipmap(target);gl.activeTexture(gl.TEXTURE0)
 }
 return {scan,scanTower,under,maze,submit}
}

// Polychrome side altars. Convex breccia fronts, paired turned columns,
// gilt rosettes, acanthus capitals and a real recessed oil panel.
function baldachin32(z){
 const rock='serpentine32',mt='brass',light=0xe6e1d5,shade=0x9ca6a2,leaf=0xf5c875;
 const high=z===-1?4.982:4.726;
 if(rich34&&!casting14){
    // Paired collars on each side retable below the existing crown.
    for(let i of [-1,1]){
      const m=i*1.503;
      for(let y of [2.148,4.918]){
        lathe29(m,y,.398,[[-.079,.138],[-.057,.151],[-.041,.146],[-.032,.152],[.034,.152],[.041,.157],[.058,.159],[.072,.141]],'brass',0xe5b977,.052,18);
        for(let k=-2;k<=2;k++){
          const a=k*.56;
          oval(m+.152*sin(a),y,.398+.152*cos(a),.024,.033,.024,'brass',0xfadca1,.048,5)
        }
      }
    }
 }
 const segments=lower31?10:20,low=lower31?8:14;
 const stone=(x,y,t,w,h,d,c)=>box(x,y,t,w,h,d,rock,c,.031);
 // Plan of the curved mensa. A rounded lip catches grazing light along the aisle.
 const sweep=(t,y,u)=>[t*1.78,y,.423+u+.113*Math.cos(t*2.7)+.043*Math.cos(t*7.9)];
 const section=[[.002,.027],[.09,.051],[.123,.041],[.139,.043,leaf],[.178,.002],[.20,-.009],[.81,-.009],[.893,.018],[.909,.024,leaf],[.949,.03],[1.013,.061],[1.063,.073],[1.081,.074,leaf],[1.132,.084],[1.15,.06]];
 for(let j=0;j<segments;j++){
   let l=j/segments*2-1,r=(j+1)/segments*2-1;
   for(let q=1;q<section.length;q++){
    let [a,b]=section[q-1],[u,v,t]=section[q];
    quad(sweep(l,u,v),sweep(r,u,v),sweep(r,a,b),sweep(l,a,b),t?mt:rock,t||(q===6?0xa9b8b2:light),.04,r*1.11,1-a,l*1.11,1-u);
   }
   quad([1.78*l,1.15,-.23],[1.78*r,1.15,-.23],sweep(r,1.15,.06),sweep(l,1.15,.06),rock,light,.037,r,1,l,.3);
 }
 const shell=(x,y,d,w,h,ang)=>{
   const n=lower31?4:8;
   for(let k=0;k<=n;k++){
     const l=(k/n-.5)*2,a=ang+l*1.323;
     const length=1-.108*abs(l)+.029*cos(k*TAU/4);
     leaf31(x,y,d+.032*(1-abs(l)),length*w*sin(a),length*h*cos(a),.045-.006*abs(l),mt,l||.01)
   }
 };
 // Rolled volutes with a tapered, continuous return and a dark central flute.
 const scroll=(x,y,d,f,r)=>{
   let prev,last;
   const n=lower31?10:r<.072?13:24,turn=7.108;
   const P=t=>{let a=t*turn-2.37,rad=r*(1.-t*.936);
     return [x+f*rad*cos(a),y+rad*sin(a),d+.023*cos(t*4.3)+.031*t*t]};
   const edge=lower31?[[-1,.1],[-.65,.877],[.39,.9],[1,.15]]:[[-1,-.49],[-.928,.463],[-.713,.98],[-.504,.93],[-.204,.52],[.431,1],[.849,.594],[1,-.658]];
   for(let j=0;j<=n;j++){
     const t=j/n,p=P(t),a=P(t-.005),b=P(t+.005);
     const dd=b[0]-a[0],dh=b[1]-a[1],ir=f/Math.hypot(dd,dh);
     const rad=(.027-.019*t)*min(1,r*11);
     const row=edge.map(([w,h])=>[p[0]+w*rad*dh*ir,p[1]-w*rad*dd*ir,p[2]+h*rad]);
     const nn=edge.map(([w,h],i)=>{
       const q=edge[max(i-1,0)],s=edge[min(i+1,edge.length-1)],cross=(q[1]-s[1])/(s[0]-q[0]);
       return [cross*dh*ir,-cross*dd*ir,1]
     });
     if(prev)for(let k=1;k<edge.length;k++){
       quad(prev[k-1],prev[k],row[k],row[k-1],mt,k===1||k===edge.length-1?0x804527:k===4?0x8e5325:0xdda95d,.053,.29+.022*k,.21+t*.48,.268+.022*k,.21+(t-1/n)*.48);
       normals29(mt,last[k-1],last[k],nn[k],nn[k-1])
     }
     prev=row;last=nn
   }
 };
 for(let i of [-1,1]){
   const x=i*1.503;
   stone(x,.02,.17,.48,1.07,.615,shade);
   for(let h of [.112,.84])stone(x,h,.230,.535,.072,.583,light);
   stone(i*1.651,1.19,.197,.167,4.87,.313,0xa9b7ac);
   // Edge mouldings over the original shell conceal seams at grazing angles.
   lathe29(x,1.146,.398,[[0,.211],[.039,.212],[.081,.175],[.116,.194],[.141,.163],[.187,.142],[.202,.154],[.228,.142]],mt,leaf,.06,low);
   for(let y of [1.32,5.65])cyl(x,y,.398,.158,.024,mt,0xf7dfaf,.057,low)
   for(let k=0;k<low;k++){
     let a=k*TAU/low,b=(k+1)*TAU/low;
     const pt=(a,k)=>[x+(.134+.009*sin(PI*k/2))*cos(a),1.349+4.41*k,.398+(.134+.009*sin(PI*k/2))*sin(a)];
     for(let q=0;q<4;q++){
      const l=q*.25,r=l+.25;
      quad(pt(a,r),pt(b,r),pt(b,l),pt(a,l),rock,light,.054,(k+1)/low,3-3*l,k/low,3-3*r)
     }
   }
   lathe29(x,5.736,.398,[[0,.144],[.03,.161],[.079,.138],[.17,.169],[.204,.215],[.227,.211],[.284,.181]],mt,0xd7a658,.061,low)
   shell(x,5.731,.552,.184,.236,0);
   for(let f of [-1,1])scroll(x+f*.132,5.906,.537,f,.081);
   for(let y of [1.53,5.636]){
     for(let j=-1;j<2;j++)leaf31(x+j*.06,y,.534,j*.054,y>2?-.166:.211,.031);
   }
   // Consoles supporting the two relief figures.
   const pedestal=i*.958;
   for(let [y,w,h,d,c,m] of [[1.155,.39,.255,.53,shade,rock],[1.41,.481,.062,.547,light,rock],[1.472,.505,.039,.561,leaf,mt],[2.125,.566,.113,.591,light,rock],[2.238,.614,.029,.613,leaf,mt],[2.267,.571,.054,.609,light,rock]]){
     box(pedestal,y,(d+.193)/2,w,h,d-.193,m,c,.042)
   }
   shell(pedestal,2.139,.522,.172,.252,PI);
   shell(pedestal,4.932,.483,.184,.232,0);
   for(let y of [2.05,4.981])for(let f of [-1,1])scroll(pedestal+f*.158,y,.504,f,.083);
   // Gilded bracket under each figure. Follow the curl down the edges
   // of the painted festoon and finish in a carved pendant.
   for(let f of [-1,1]){
     const stem=t=>[pedestal+f*(.151*(1-t*t)+.018*sin(t*TAU)-.019*sin(t*PI)),2.004-.391*t,.462-.061*t+.019*cos(t*PI)];
     let prev=stem(0);
     for(let j=1;j<=9;j++){
       const t=j/9,p=stem(t);
       rod(prev,p,.013,.013,mt,0xa96a3b,.038,4);prev=p;
       if(j===1||j===4||j===6){
         if(!lower31&&j===1)leaf31(...p,-f*.034,-.149,.021,mt,f);
         if(!lower31&&j===4)leaf31(...p,-f*.052,-.119,.025,mt,-f);
         leaf31(...p,f*(.077-.045*t),-.111+.011*t,.036,mt,-f);
         leaf31(...p,-f*(.072+.019*t),-.085+.026*t,.037,mt,f)
       }
     }
   }
   for(let f of [-1,1]){
     leaf31(pedestal,1.874,.419,.103*f,-.083,.035,mt,-f);
     leaf31(pedestal,1.741,.397,.088*f,-.089,.036,mt,-f);
     if(!lower31){
       scroll(pedestal+f*.054,1.785,.416,f,.049);
       leaf31(pedestal,1.849,.422,.073*f,.091,.032,mt,f)
     }
   }
   leaf31(pedestal,1.739,.449,0,.179,.035,mt,.01);
   oval(pedestal,1.641,.399,.034,.054,.035,mt,0xd19347,.036,7);
   leaf31(pedestal,1.632,.416,0,-.112,.041,mt,.01);
   for(let j=0;j<4;j++)leaf31(i*(.584-.041*j),high+.118+j*.142,.438,i*.166,.169,.05);
   scroll(i*.561,high+.409,.442,i,.142);
   scroll(i*.721,1.467,.473,i,.134);
   // Curved front ornament follows the plan of the mensa.
   for(let k=0;k<9;k++){
    const t=i*(.114+k*.074),p=sweep(t,.509+.064*sin(k*1.44),.029);
    leaf31(...p,i*.151,.144*cos(k*1.44),.041);
    leaf31(...p,i*.115,-.169*cos(k*1.44),.036)
   }
   if(!lower31)for(let k=0;k<7;k++){
    const rad=.59,ang=(k/7)*1.32;
    leaf31(i*rad*sin(ang),high+rad*cos(ang),.454,i*.114*cos(ang),-.117*sin(ang),.025)
   }
 }
 shell(0,high+.598,.484,.194,.22,0);
 shell(0,1.256,.455,.26,.25,0);
 for(let i of [-1,1])scroll(i*.162,1.46,.493,i,.146);
 for(let j=0;j<12;j++)leaf31(0,.519,.587,.205*sin(PI*j/6),.21*cos(PI*j/6),.037);
 rod([0,.519,.578],[0,.519,.632],.126,.092,mt,0xd29446,.046,16);
 box(0,.447,.635,.019,.147,.014,mt,0xffe6a0,.067);
 box(0,.538,.635,.084,.016,.014,mt,0xffe6a0,.067)
}

// Rococo woodwork cast in silhouette against the apse. Show the real profile
// from the gallery and the chapel as well as the front of the nave.
function dentils32(at,y){
 const g='brass',cream=0xffe6a3,patina=0xc39357;
 for(let side of [-1,1]){
  const curve=t=>[side*(1.281+t*3.54),y-.184+.26*cos(t*5.2)+.18*t,-19.518+.11*sin(t*4.62)];
  let prev=curve(0),n=lower31?10:21;
  for(let j=1;j<=n;j++){
   let f=j/n,p=curve(f),dx=p[0]-prev[0],dy=p[1]-prev[1];
   rod(prev,p,.039,.037,g,patina,.052,5);
   leaf31(prev[0],prev[1],prev[2]+.025,dx*.83,dy+.183+.051*sin(f*9.3),.074);
   if(j%2)leaf31(prev[0],prev[1],prev[2],dx*.63,dy-.132,.052);
   prev=p
  }
  for(const [x,low,band] of [[1.95,.357,.563],[3.821,.298,.543]]){
   const X=x*side;
   for(let [v,h,r,w] of [[low,.39,.344,.064],[band+.021,.18,.333,.053],[.69,.13,.362,.039]]){
    const Y=at(v)-.018;
    for(let k=-4;k<=4;k++){
     const a=k*.328,b=a+side*.091;
     const xx=X+r*sin(a),d=-19.336+r*cos(a);
     let p=[xx,Y,d],q=[X+(r+.089)*sin(b),Y+h*.54,-19.325+(r+.089)*cos(b)];
     if(v===low)rod(p,q,.016,.028,g,cream,.057,5);
     leaf31(xx,Y,d,side*.074,h*(1.+.179*cos(k*PI)),w)
    }
   }
   for(let h of [at(low-.036),at(.693),at(band)]){
    for(let f of [-1,1]){
     let prev;
     let steps=lower31?6:11;
     for(let q=0;q<=steps;q++){
      const a=q*5.91/steps,r=.141*(1.-q*.79/steps),u=X+f*(.223+r*cos(a));
      const p=[u,h+.98*r*sin(a),-18.995+.014*sin(a)];
      if(q>0)rod(prev,p,.025-.009*q/steps,.023-.008*q/steps,g,q%4===0?cream:patina,.036,5);
      prev=p
     }
    }
   }
  }
 }
 for(let i=0;i<38;i++){
    let a=TAU*i/38,b=.703+.076*cos(a*7);
    leaf31(.648*cos(a),y+.648*sin(a),-19.257,b*cos(a)*.231,b*sin(a)*.224,.033)
 }
}
// Gilded foliage on the basket and stair rail, swept to the walkable opening.
function pulpitCarving32(x,z){
 if(rich34)pulpit37(x,z);
 const m='brass';
 for(let j=0;j<20;j++){
   const a=j*PI*.1,c=cos(a),s=sin(a);
   model=[x,0,z,s,-c];
   for(let f of [-1,1]){
    leaf31(0,5.194,1.005,f*.124,.093,.041);
    leaf31(f*.141,5.271,.955,-f*.122,.164,.053);
    if(!(j%2))leaf31(f*.041,5.512,.988,f*.138,.151,.044)
   }
   if(j%2===0){
    rod([0,5.114,.903],[0,4.954,.938],.026,.016,m,0xe7bd6e,.061,6);
    oval(0,4.966,.934,.038,.057,.042,m,0xe2af55,.043,7);
    leaf31(0,1.54,.669,0,.226,.069);
    if(j>=9||j<=2)for(let f of [1,-1]){
      leaf31(.085*f,2.184,.832,.083*f,.144,.041);
      leaf31(.058*f,2.615,.82,.133*f,-.098,.041)
    }
   }
 }
 model=null;
 // Cast openwork follows the outer string of the flight.
 for(let i=0;i<12;i++){
   const y=i/6,z=-6.64-i*.205;
   model=[-4.493,y,z,0,-1];
   for(let f of [-1,1]){
     const p=[.099,.28,.008],q=[.099+.066*f,.482,.017];
     const r=[.099,.723,.013];
     rod(p,q,.017,.024,m,0xffd883,.043,5);
     rod(q,r,.024,.014,m,0xd7ae6a,.042,5);
     leaf31(.108,.403,.024,f*.093,.192,.042);
     leaf31(.105,.773,.031,f*.09,-.097,.031)
   }
 }
 model=null
}
function grille32(){
 const g='brass',gold=0xe6b574;
 // Shadow line and turned brass lock furniture at eye level.
 for(let j of [-1.5,-.5,.5,1.5]){
   const x=j*.91;
   for(let [h,r,R,w] of [[.217,.092,.073,.042],[.267,.077,.081,.017],[2.381,.074,.102,.069],[2.45,.109,.094,.029],[2.479,.094,.109,.019]]){
     cyl(x,h,.659,r,w,g,h>2?0xa47645:0x9a6b3b,.027,10,R)
   }
   for(let f of [-1,1])leaf31(x,2.355,.734,f*.076,.108,.028)
 }
 for(let i of [-1,1]){
   for(let k=0;k<5;k++)leaf31(i*(.104+k*.097),3.067-.054*k,.688,i*.124,-.101+k*.029,.044);
   leaf31(.005,3.126,.645,i*.098,.099,.037)
 }
 for(let j of [-1,0,1]){
   const x=j*.91;
   for(let i of [-1,1])for(let y of [.29,.899,2.249,2.461]){
     rod([x+.283*i,y,.684],[x+.283*i,y,.698],.012,.011,g,gold,.04,6)
   }
 }
 oval(.254,1.124,.727,.043,.049,.023,g,0xc4995e,.046,10);
 box(.254,1.107,.734,.017,.031,.034,g,gold,.04);
 oval(.254,1.065,.718,.011,.017,.019,'plain',0x2a1812,.013,8);
 box(.254,1.031,.714,.016,.034,.018,'plain',0x26171b,.023)
}


// The carved sides overhang the balcony. The support footprints, bench and
// two manuals below remain separate and the space between the legs is clear.
function organSides32(){
 const saved=model;
 for(let side of [-1,1]){
  model=[saved[0]-side*2.117,saved[1],saved[2]+.242,0,side];
  for(let j=-1;j<=1;j++){
    const x=j*.874;
    field19(x,2.966,0,.79,3.462,1,.031,0xc69a77);
    mitre19(x,3.063,.033,.591,3.264,1,[[0,.003],[.009,.014,0x966f40],[.023,.014,0xd1934d],[.029,.001,0x866039]],'brass');
    for(let k of [-1,1]){
     const y=k<0?3.143:6.246;
     leaf31(x,y,.04,.173,-k*.084,.024);leaf31(x,y,.04,-.173,-k*.084,.024);
     leaf31(x,y,.04,.01,-k*.154,.027)
    }
  }
 }
 model=saved;
 for(const i of [-1,0,1]){
  const X=i*1.134;
  for(let j=0;j<20;j++){
   const p=(j,r,y)=>[X+.315*r*cos(j*PI*.1),y,.592*r*sin(j*PI*.1)];
   quad(p(j,1,2.238),p(j+1,1,2.238),p(j+1,.875,2.206),p(j,.875,2.206),'wood',0xf2cc92,.045,j*.056,.056,(j-1)*.056,.03);
   quad(p(j,.875,2.206),p(j+1,.875,2.206),p(j+1,.831,2.219),p(j,.831,2.219),'brass',0xce953f,.045);
   quad(p(j,.831,2.219),p(j+1,.831,2.219),p(j+1,.76,2.243),p(j,.76,2.243),'wood',0x614135,.045)
  }
 }
}
function organCase32(){
 const n=lower31?24:36,N=lower31?10:16,metal='principal32';
 function shape(t){return 1.574+.241*(1-t*t)}
 // Windchest lip and curved rackboard.
 const sweep=(pt,profile)=>{
   for(let j=0;j<n;j++){
    const a=2*j/n-1,b=2*(j+1)/n-1;
    for(let i=1;i<profile.length;i++){
     const [q,w]=profile[i-1],[u,v,t,m='wood']=profile[i];
     const l=hypot(q-u,w-v)*.63;
     quad(pt(a,q,w),pt(b,q,w),pt(b,u,v),pt(a,u,v),m,t,.056,(j+1)*1.95/n,.13+l,j*1.95/n,.13)
    }
   }
 };
 const base=(t,y,d)=>[t*1.746,y,shape(t)+d];
 sweep(base,[[1.768,-.83],[1.76,.148,0x80503a],[1.801,.181,0xeac690],[1.852,.184,0xf6d598],
  [1.874,.148,0x865a38],[1.904,.143,0x663821],[1.933,.179,0xd69f54,'brass'],
  [2.002,.155,0xc19161],[2.116,.165,0xe2af74],[2.143,.195,0xebc06d,'brass'],
  [2.182,.16,0xba824a],[2.212,.177,0xf3d29f],[2.227,-.357,0x896445]]);
 // Tapered row of flues. Calculate their centres from the actual scale so
 // the narrow pipes at either end have the same air gap as the central bass.
 const radii=Array.from({length:23},(_,j)=>.080-.034*(abs(j-11)/11)**1.39);
 const scale=3.202/(radii.reduce((a,b)=>a+2*b,0)+.011*22);
 let edge=-1.601;
 for(let j=0;j<radii.length;j++){
  const r=radii[j]*scale,x=edge+r,t=x/1.741,z=shape(t)-.014;
  edge=x+r+.011*scale;
  const mouth=2.691+.295*t*t,cap=5.704-.621*t*t;
  const silver=[0xdfded9,0xcbd1d9,0xd6d0c3,0xe2e1de,0xd5d4cb][j%5];
  cyl(x,2.211,z,.41*r,mouth-2.211,metal,silver,.053,N,r);
  cyl(x,mouth,z,r,cap-mouth,metal,silver,.053,N);
  for(const [Y,s] of [[mouth-.072,1.005],[mouth+.058,1.02],[2.237,.52]]){
   cyl(x,Y,z,r*s,.014,metal,0xf6f5f4,.105,N,r*s+.003)
  }
  // Facing lips and dark transverse aperture of the flue.
  const A=[x-r*.76,mouth,z+r*.739],B=[x+r*.76,mouth,z+r*.739],C=[x,mouth+.217,z+r*1.028];
  for(let side of [-1,1]){
   const p=side<0?A:B;
   quad(p,C,[x,mouth+.032,z+r*1.073],[x,mouth-.021,z+r*1.012],metal,0xaaa79f,.075)
  }
  wall(x,mouth-.041,z+r*1.042,r*1.437,.067,'plain',0x1b1716,.025);
  wall(x,mouth+.026,z+1.068*r,r*1.58,.021,metal,0xfffffb,.156);
  wall(x,mouth-.055,z+1.05*r,r*1.44,.014,metal,0x97918c,.081)
 }
 // The gilded screen sits above a shadow reveal. Main crest follows the
 // carved shoulders and mitres into each turned capital at the side.
 const crown=(t,y,d)=>[1.732*t,5.632-.597*t*t+y,shape(t)+.124+d];
 sweep(crown,[[-.021,-.622],[-.021,.031,0x533627],[.006,.082,0xf4d8a4],
   [.049,.087,0xcd903e,'brass'],[.065,.026,0x543a2c],[.155,.011,0x5d402c],
   [.373,.041,0xe2ae75],[.397,.084,0xd99e55,'brass'],[.436,.071,0x926135]]);
 const crownTop=(t,y,d)=>[1.75*t,6.072+.588*Math.exp(-t*t*10.4)-.13*t*t+y,shape(t)+.119+d];
 for(let j=0;j<n;j++){
  const a=2*j/n-1,b=2*(j+1)/n-1;
  quad(crownTop(a,.025,0),crownTop(b,.025,0),crown(b,.432,.062),crown(a,.432,.062),'wood',0xba8657,.06,(j+1)*2.1/n,.621,j*2.1/n,.183);
  quad(crown(a,.378,.056),crown(b,.378,.056),crown(b,.049,.051),crown(a,.049,.051),'upperAngel',0xd1a66f,.075,(j+1)/n,1,j/n,0)
 }
 sweep(crownTop,[[-.062,-.023],[-.033,.061,0x694736],[.017,.084,0xecc379],
  [.056,.124,0xf5c475,'brass'],[.097,.148,0xd6a45f],[.124,.142,0x856041],
  [.136,.181,0xe1b15a,'brass'],[.198,.171,0x997045],[.242,-1.152,0xc69457]]);

 function volute(x,y,z,sign,r){
  const n=lower31?16:27;
  const p=(j,s,d)=>{
   const a=j/n,t=.14+PI*2.365*a,R=r*((1-a)**1.17+.053+s*(1-a*.873));
   return [x+sign*R*cos(t),y+R*sin(t),z+d*r]
  };
  const path=[[-.174,-.36],[-.142,.02,0xae6c23],[-.077,.13,0xffd981],
   [0,.084,0xc18942],[.082,.175,0xffda73],[.172,-.012,0xbb7b31],[.193,-.415,0x76511d]];
  for(let j=0;j<n;j++)for(let k=1;k<path.length;k++){
   let a=path[k-1],b=path[k];
   quad(p(j,...a),p(j+1,...a),p(j+1,...b),p(j,...b),'brass',b[2],.062)
  }
  for(let j=0;j<4;j++){
   const t=PI*j/5-.037;
   const a=p(n*.07*j,-.023,.086);
   leaf31(...a,sign*r*.44*cos(t+.91),r*.5*sin(t+.91),r*.09)
  }
 }
 for(const i of [-1,1]){
  const X=1.881*i;
  eased29(X,1.947,1.296,.448,4.102,.471,'wood',0xe8c389,.057,.032);
  const a=[[1.932,.268],[2.075,.266,0xae7849],[2.114,.246,0xffdb96],[2.178,.241,0x784822],
    [2.218,.27,0xd19340],[2.271,.258,0xf5c679],[2.328,.191,0xb7773c]];
  lathe29(X,0,1.594,a,'brass',0xe1b469,.049,N);
  cyl(X,2.321,1.594,.186,3.126,'wood',0xedbe7d,.077,N,.164);
  for(let k=-3;k<=3;k++){
   const a=k*.434;
   rod([X+.185*sin(a),2.402,1.594+.185*cos(a)],[X+.165*sin(a),5.359,1.594+.165*cos(a)],.009,.008,'brass',0xc09452,.041,5)
  }
  lathe29(X,0,1.594,[[5.321,.171],[5.344,.195],[5.402,.188],[5.423,.159],
   [5.554,.21,0xac6f32],[5.623,.246],[5.666,.234],[5.704,.265]],'brass',0xdba95b,.053,N);
  for(let s of [-1,1]){
   volute(X+.177*s,5.566,1.81,s,.132);
   leaf31(X,5.372,1.781,.133*s,.278,.072)
  }
  for(const [y,h,w,c,m='wood'] of [[5.692,.047,.571,0x744321],[5.739,.132,.536,0xf2c178],
    [5.871,.047,.575,0x9c6c38],[5.918,.044,.616,0xfecc81],[5.962,.042,.663,0xd5a54e,'brass'],
    [6.004,.045,.711,0xc88549]]){
   eased29(X,y,1.407,w,h,w+.256,m,c,.05,.016)
  }
  lathe29(X,0,1.498,[[6.046,.125],[6.083,.109],[6.14,.056],[6.248,.139],[6.377,.108],[6.418,.049],[6.471,.069],[6.537,.005]],'brass',0xc88f46,.065,N);
  volute(.654*i,6.072,2.014,i,.288);
  volute(1.498*i,5.689,1.813,-i,.263);
  for(let j=0;j<8;j++){
    const a=PI*j/7;
    leaf31(.265*i,6.198,2.067,i*.31*cos(a),.455*sin(a),.055)
  }
  for(let j=0;j<11;j++){
   const t=i*(.051+.071*j);
   const p=crown(t,.236,.093);
   leaf31(...p,.136*i,.094+.06*abs(t),.039);leaf31(...p,.086*i,-.168,.041)
  }
 }
 oval(0,6.236,2.023,.348,.425,.125,'wood',0x5a381e,.033,13);
 for(let j=0;j<32;j++){
  const p=k=>[.339*cos(k*TAU/32),6.236+.417*sin(k*TAU/32),2.085];
  rod(p(j),p(j+1),.027,.027,'brass',0xe7bc65,.083,7)
 }
 for(let j=0;j<7;j++){
  let a=(j-3)*.214;
  leaf31(.249*sin(a),6.591-.216*(1.-cos(a)),2.04,.205*sin(a),.234*cos(a),.038)
 }
 eased29(0,5.954,2.149,.045,.563,.064,'brass',0xffd38e,.097,.011);
 eased29(0,6.281,2.153,.33,.041,.067,'brass',0xffe6a8,.09,.013)
}

function organLettering32(){
 paint('choirBook',1024,672,(c,w,h)=>{
   c.fillStyle='#ffefd6';c.fillRect(0,0,w,h);
   const fields=[
    ['Gloria','Gloria in excelsis Deo','et in terra pax hominibus bonæ voluntatis.','Laudamus te, benedicimus te, adoramus te,','glorificamus te, gratias agimus tibi','propter magnam gloriam tuam.',
    'Domine Deus, Rex cælestis,','Deus Pater omnipotens.','Domine Fili unigenite, Iesu Christe,','Domine Deus, Agnus Dei, Filius Patris,','qui tollis peccata mundi, miserere nobis.',
    'Quoniam tu solus Sanctus,','tu solus Dominus, tu solus Altissimus,','Iesu Christe, cum Sancto Spiritu,','in gloria Dei Patris. Amen.'],
    ['Credo','Credo in unum Deum,','Patrem omnipotentem,','factorem cæli et terræ,','visibilium omnium et invisibilium.','Et in unum Dominum Iesum Christum,',
    'Filium Dei unigenitum,','et ex Patre natum ante omnia sæcula.','Deum de Deo, lumen de lumine,','Deum verum de Deo vero,','genitum, non factum,',
    'consubstantialem Patri,','per quem omnia facta sunt.','Qui propter nos homines','et propter nostram salutem','descendit de cælis.']
   ];
   for(let j=0;j<2;j++){
    const a=fields[j],x=j*512;
    c.textAlign='center';c.strokeStyle='#b28353';c.lineWidth=2;
    c.strokeRect(x+32,31,448,614);c.strokeRect(x+37,36,438,604);
    c.font='bold 56px Georgia';c.fillStyle='#712715';c.fillText(a[0],x+256,108);
    c.fillStyle='#bc8b44';c.fillRect(x+254,121,4,36);c.fillRect(x+244,132,24,4);
    for(let i=1;i<a.length;i++){
     c.fillStyle=i%5===1?'#882b16':'#291705';
     c.font=i%5===1?'bold italic 23px Georgia':'22px Georgia';
     c.fillText(a[i],x+256,166+27*i+(Math.floor((i-1)/5)*9),393)
    }
   }
   const g=c.createLinearGradient(0,0,w,0);
   for(let [s,col] of [[0,'#2d170650'],[.076,'#2d170605'],[.377,'#2d170600'],[.486,'#2d170639'],[.5,'#2d1706c0'],[.522,'#2d170655'],[.71,'#2d170600'],[.97,'#2d170610'],[1,'#2d17063a']])g.addColorStop(s,col);
   c.fillStyle=g;c.fillRect(0,0,w,h)
 },false);
 paint('porcelain32',512,384,(c,w,h)=>{
   c.fillStyle='#ffeed7';c.fillRect(0,0,w,h);
   const stops=['Principál','Flauta','Oktáva','Salicionál','Mixtúra','Kvinta','Burdon','Gamba','Vox céleste','Subbas','Oktávbas','Spojka'];
   c.textAlign='center';
   for(let j=0;j<12;j++){
    const x=(j%4)*128+64,y=Math.floor(j/4)*128+64;
    c.strokeStyle='#855e36';c.lineWidth=2;
    c.beginPath();c.arc(x,y,56,0,TAU);c.stroke();
    c.font='bold 22px Georgia';c.fillStyle=j>8?'#92271d':'#2b1d16';
    c.fillText(stops[j],x,y-3,103);
    c.font='bold 24px Georgia';c.fillText(["8'","4'","2'","8'",'IV',"2⅔'","8'","8'","8'","16'","8'",'I–P'][j],x,y+27)
   }
 },false)
}
function organStop32(x,y,j){
 const n=lower31?8:12;
 rod([x,y,1.813],[x,y,1.877],.027,.023,'wood',0x734534,.062,n);
 rod([x,y,1.866],[x,y,1.885],.026,.041,'brass',0xb9874a,.075,n);
 rod([x,y,1.885],[x,y,1.904],.041,.039,'wood',0x7d5036,.047,n);
 rod([x,y,1.904],[x,y,1.911],.039,.035,'brass',0xe8c28c,.074,n);
 const R=.0349;
 function p(t,f){
  const u=cos(t*TAU/n)*f,v=sin(t*TAU/n)*f;
  return [x+R*u,y+R*v,1.915-.004*f,(.5+j%4+.483*u)/4,(.5+Math.floor(j/4)-.483*v)/3,.964]
 }
 for(let k=0;k<n;k++){
   const a=p(k,1),b=p(k+1,1),o=p(0,0);
   quad(a,b,o,o,'porcelain32',0xfff9f2,.155,b[3],o[4],a[3],a[4]);
   if(!casting14&&quad===surfaceQuad29){
    const list=batch.porcelain32,buf=list.data||list;
    buf[list.length-53]=b[4];buf[list.length-42]=buf[list.length-18]=buf[list.length-6]=o[3]
   }
  }
}
function organPages32(){
 for(let side of [-1,1]){
  const p=(j,y,f)=>{
    let x=j*.333*side,d=.048*sin(PI*j*.76)+.021*j;
    return [x,1.056+.422*y+.013*j*j+(d+f)*.51,1.912-.255*y+(d+f)*.86]
  };
  for(let n=0;n<10;n++){
   const j=n/10,k=(n+1)/10;
   quad(p(j,1,0),p(k,1,0),p(k,0,0),p(j,0,0),'choirBook',white,.133,.5+.5*side*k,1,.5+.5*side*j,0);
   for(const y of [0,1])quad(p(j,y,0),p(k,y,0),p(k,y,-.033),p(j,y,-.033),'plain',0xd6c092,.07)
  }
  quad(p(1,1,0),p(1,0,0),p(1,0,-.033),p(1,1,-.033),'plain',0xd5bc8e,.062);
  quad(p(0,1,-.041),p(1.038,1,-.041),p(1.038,0,-.041),p(0,0,-.041),'velvet',0x873f27,.075);
 }
}



// One depth atlas projects the outdoor sky through the actual openings.
// The two halves contain leafy and winter branches. All other occluders
// are shared, including roof timbers, pews, statuary and the bell tower.
function parkLight32(){
 const old=gl.getParameter(gl.VIEWPORT),fb=gl.createFramebuffer(),depth=gl.createTexture();
 const dim=min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_VIEWPORT_DIMS)[0]);
 let n=touch||light34()||dim<4096?1024:2048;
 yardDepth39=depth;
 let p=null;
 try{
   gl.activeTexture(gl.TEXTURE11);
   gl.bindTexture(gl.TEXTURE_2D,depth);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
   for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
   for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
   gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
   const size=N=>{
     gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,2*N,3*N/4,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
     if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)return false;
     gl.clear(gl.DEPTH_BUFFER_BIT);return true
   };
   if(!size(n)){n=512;if(!size(n))throw Error('Moon depth atlas')}
   p=gl.createProgram();
   const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 v;
layout(location=2) in vec2 st;
out vec2 uv;
out vec3 Q;
void main(){
 Q=v;uv=st;
 vec2 ground=v.xz-v.y*vec2(1.,-.17833)/.72579;
 gl_Position=vec4((ground+vec2(17.,-2.))/vec2(48.,37.),.96875-.0625*v.y,1.);
}`;
   const fragment=`#version 300 es
precision highp float;
in vec2 uv;
in vec3 Q;
uniform sampler2D diffuse;
uniform int cut;
uniform bool wall;
uniform vec4 slit36[14];
uniform vec2 span36[14];
uniform int n36;
void main(){
 // The canopy uses overlapping billboards with a dense mipmapped
 // center. Translucent leaf clusters pass filtered light while the
 // trunks and opaque branches block the moon in both seasons.
 if(cut==1&&texture(diffuse,uv,.74).a<.978)discard;
 if(cut==2&&texture(diffuse,uv,-.41).a<.297)discard;
 if(!wall)return;
 // Some facade meshes extend unbroken behind the glass. Cut only their
 // backing masonry. The actual timber, grilles and tracery remain casters.
 if(Q.x>6.898&&Q.x<7.869&&Q.z> -9.91&&Q.z<18.85){
   float d=Q.x-6.94;
   float z=Q.z+.17833*d,y=Q.y-.72579*d;
   float a=abs(mod(z+10.,6.)-3.+.01083);
   if(z> -8.&&z<12.&&y>2.171&&y<7.942&&a<.692*(1.-pow(max(0.,(y-6.97)/.987),2.)))discard;
   if(y>5.085&&y<7.616&&abs(z-16.09)<1.085)discard;
 }
 if(Q.x>4.934&&Q.x<5.844&&Q.z< -10.&&Q.z> -22.68){
   float d=Q.x-4.953,z=Q.z+.17833*d,y=Q.y-.72579*d;
   if(y>2.2&&y<8.03&&(abs(z+13.853)<.837||abs(z+20.722)<.723))discard;
 }
 if(Q.x>2.506&&Q.x<2.8&&abs(Q.z-25.615)<.256&&Q.y<22.){
   float h=mod(Q.y-7.25,5.9);
   if(h>.984&&h<2.153)discard;
 }
 if(Q.x< -6.42&&Q.y<8.15){
   for(int i=0;i<14;i++){
     if(i>=n36)break;
     vec4 pane=slit36[i];
     float dz=Q.z-pane.z,dx=Q.x-pane.x;
     if(dz<-.39||dz>.034||abs(dx)>pane.w+.081)continue;
     if(Q.y>pane.y-.05&&Q.y<pane.y+span36[i].x+.048)discard;
   }
 }
}`;
   for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
     const sh=gl.createShader(type);
     gl.shaderSource(sh,src);gl.compileShader(sh);
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
     gl.attachShader(p,sh);gl.deleteShader(sh)
   }
   gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   gl.useProgram(p);
   gl.activeTexture(gl.TEXTURE0);gl.uniform1i(gl.getUniformLocation(p,'diffuse'),0);
   const apertures=nightWindows.filter(w=>w.c>.5).slice(0,14);
   gl.uniform1i(gl.getUniformLocation(p,'n36'),apertures.length);
   gl.uniform4fv(gl.getUniformLocation(p,'slit36'),new Float32Array(apertures.flatMap(w=>[w.x,w.y+w.sill,w.z+.159,w.w*.5])));
   gl.uniform2fv(gl.getUniformLocation(p,'span36'),new Float32Array(apertures.flatMap(w=>[w.h,0])));
   const cut=gl.getUniformLocation(p,'cut'),wall=gl.getUniformLocation(p,'wall');
   gl.enable(gl.DEPTH_TEST);
   for(let winter of [0,1]){
     gl.viewport(winter*n,0,n,3*n/4);
     for(const mesh of [parkMesh23,staticMesh,choirMesh,towerMesh,organMesh,upperMesh,sharedBuilding,groundMesh,atticMesh]){
       if(!mesh)continue;
       for(const [k,b] of Object.entries(mesh)){
         if(!b.count||!b.index||/^(?:lawn23|court23|walk23|apse23|verge31|blossom23|glow|leadglass|blackGlass|lancet31|rays|cloud|smoke|dust|cobweb|night|sillWash|paneEcho|live|label|glint|lightString)/.test(k))continue;
         if(winter?k==='oakSpray23':k==='twig31')continue;
         gl.uniform1i(cut,k==='oakSpray23'?1:k==='twig31'?2:0);
         gl.uniform1i(wall,+/^(?:plain|plaster|wall|panel|bay|stone|wash31|masonry|stucco|lime|milk32|fieldstone23|fresco|faience21|damask21|ribGlass33)/.test(k));
         gl.bindTexture(gl.TEXTURE_2D,tex[k]||tex.plain);gl.bindVertexArray(b.vao);
         gl.drawElements(gl.TRIANGLES,b.count,b.type,0)
       }
     }
   }
 }finally{
   gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
   gl.viewport(...old);gl.useProgram(program);
   if(p)gl.deleteProgram(p);
   gl.deleteFramebuffer(fb);
   // Slot 11 is temporarily used by the moving torch. The static sky
   // stays in slot 5 so torch and moon can shadow independently.
   gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,depth);
   gl.activeTexture(gl.TEXTURE0)
 }
}

function shoeLast32(a,side,height,color,size){
 const hi=figureTier===0;
 if(figureTier===2){figureOval(a[0],a[1]-.039,a[2]-.056,.079,.058,.149,'plain',color,.129,8);return}
 const d=hi?16:9;
 const P=(u,y,v)=>[a[0]+size*(u-v*.094*side),a[1]-height+size*y,a[2]+size*(v+u*.094*side)];
 const profile=hi?[[.002,.95,.93,0,0x191416],[.016,1,1,0,0x281f19],[.021,1,1,0,0x654b39],[.025,.992,.997,0,0x201916],[.032,.918,.984,0,color],[.049,.94,.943,0,color],[.069,.85,.85,.007,0x503b2d],[.097,.76,.627,.027,color],[.142,.74,.536,.045,0x241e1b]]:[[.002,.96,.96,0,0x191416],[.026,1,1,0,0x241e1b],[.069,.85,.85,.007,color],[.138,.75,.49,.045,color]];
 let prev;
 for(let j=0;j<profile.length;j++){
  const [y,s,t,k,shade]=profile[j],row=[];
  for(let n=0;n<d;n++){
   const r=n*TAU/d,U=sin(r),V=cos(r),z=.146*t*V-.058+k;
   const width=.077+.004*max(0,-V)-.013*max(0,V);
   const p=P(width*s*U,y+.004*V*V,z);
   row.push(normal21(p,U,j===0?-.6:j>3?.47:.05,V*.79,1+.08*U))
  }
  if(j)for(let k=0;k<d;k++){
   let l=(k+1)%d;
   quad(prev[k],prev[l],row[l],row[k],'plain',shade,.083);
   if(j>4)contour21('plain',prev[k],prev[l],row[l],row[k])
  }
  if(j===0||j===profile.length-1)for(let q=1;q<d-1;q+=2)
   quad(row[0],row[q],row[q+1],row[(q+2)%d],'plain',0x191716,.059);
  prev=row
 }
 if(hi)for(let j=0;j<4;j++){
  let v=-.136+.014*j,h=.113+j*.0101;
  for(let a of [-1,1])rod(P(a*.03,h,v),P(-a*.03,h+.009,v+.014),.0017,.0019,'plain',0x887061,.087,4)
 }
}
function loop32(x,y,z,brass,snuffed){
 let prev;
 for(let j=0;j<=16;j++){
  const t=PI*j/16,P=[x+.085*cos(t),y+.086+.131*sin(t),z-.027*cos(t)];
  if(j)rod(prev,P,.004,.004,'plain',0x473b32,.114,5);
  prev=P
 }
 for(let [h,w,r,col] of [[-.115,.081,.014,0x39251d],[-.086,.092,.006,brass],[.085,.102,.008,brass],[.13,.052,.009,brass],[.141,.03,.021,0x31271e],[.159,.04,.004,0x866032]])cyl(x,y+h,z,w,r,'plain',col,.12,18);
 for(let j=0;j<10;j++){
  const t=j*TAU/10,X=cos(t),Z=sin(t);
  rod([x+.065*X,y+.096,z+.065*Z],[x+.084*X,y+.112,z+.084*Z],.005,.005,'plain',0x231d18,.05,5)
 }
 for(let i of [-1,1])for(let q of [-1,1]){
  rod([x+i*.055,y+.077,z+q*.055],[x-i*.055,y-.092,z+q*.055],.0024,.0024,'plain',0x65422a,.09,4);
  if(!snuffed)rod([x+i*.039,y-.06,z+q*.052],[x+i*.039,y+.052,z+q*.052],.0012,.002,'plain',0xfff6d5,.88,4)
 }
}
// Worked oak, pebbled glass and fittings for the church sacristy.
function vestrySurfaces33(){
 const rand=roll14(19850220);
 paint('ribGlass33',320,448,(c,w,h)=>{
   const a=c.createImageData(w,h),p=a.data;
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){
     const x=i/w,y=j/h,t=4*(i+w*j);
     const r=sin(142*x+.8*sin(y*8)+.3*sin(y*34+12*x));
     const g=sin(26*y+sin(28*x+y)*1.76);
     const edge=clamp(min(x,1.-x,y,1.-y)*12);
     const l=(.64+.36*edge)*(.8+.06*r+.035*g+.073*sin(11*x+2*y)+.037*sin(15*y+5*x)+.13*(rand()-.5));
     p[t]=246*l;p[t+1]=222*l;p[t+2]=192*l;p[t+3]=255
   }
   c.putImageData(a,0,0)
 },false);
 paint('orders33',768,512,(c,w,h)=>{
   // The audio rack's flight-case stencil, a borrowed hymn sheet, and four
   // gilded labels for the volumes in the library all share one texture.
   const rect=(x,y,W,H,t)=>{c.fillStyle=t;c.fillRect(x,y,W,H)};
   rect(0,0,w,h,'#ded1b2');c.textAlign='center';
   rect(0,0,320,450,'#eee8d7');
   for(let i=0;i<5800;i++)rect(rand()*320,rand()*450,1,1,'#6555381c');
   c.fillStyle='#782c29';c.font='bold 20px Georgia';c.fillText('ORDINÁRIUM',160,36);
   c.font='13px Georgia';c.fillText('Kyrie   •   Gloria   •   Sanctus',160,57);
   for(let j=0;j<6;j++){
     let y=87+j*57;
     for(let k=0;k<5;k++)rect(22,y+k*5,276,1,'#443634');
     for(let k=0;k<=4;k++)rect(22+k*69,y,1,21,'#443634');
     for(let k=0;k<15;k++){
       let u=33+k*17.78,v=y+Math.floor(1+rand()*7)*2.5;
       c.fillStyle='#40352b';c.beginPath();c.ellipse(u,v,3.8,2.38,-.4,0,TAU);c.fill();
       c.fillRect(u+(v>y+10?2.3:-3),v,1.3,v>y+10?-16:16)
     }
     c.font='italic 12px Georgia';c.fillText(['Ky - ri - e,      e - le - i - son.','Chris - te,       e - le - i - son.','Gló - ri - a       in     ex - cél - sis      De - o.','Sanc - tus,    Sanc - tus,    Sanc - tus','Dó - mi - nus      De - us      Sá - ba - oth.','A - gnus      De - i,      qui    tol - lis'][j],160,y+43)
   }
   rect(0,453,206,59,'#5e3d21');c.fillStyle='#edbd84';
   c.font='bold 54px Georgia';c.fillText('I N R I',103,502);
   rect(330,0,438,135,'#202124');c.fillStyle='#eadfc8';
   c.font='bold 59px Arial';c.fillText('AUDIO',549,65);
   c.font='bold 29px Arial';c.fillText('VRANOV    •    01',549,108);
   rect(330,138,438,174,'#0e2429');
   c.font='bold 76px monospace';c.fillStyle='#c9e6d9';c.fillText('01   02   03',549,233);
   c.font='bold 24px monospace';c.fillText('CHÓR     AMBÓNA    OLTÁR',549,278);
   for(let j=0;j<4;j++){
     let x=328+j*110;
     rect(x,315,110,197,'#371d11');rect(x+4,319,102,189,'#e1bb73');rect(x+8,323,94,181,'#602c1b');
     c.fillStyle='#f0da95';c.font='bold 17px Georgia';c.fillText(['MISÁL','ŽALMY','BIBLIA','SPISY'][j],x+55,369);
     c.font='22px Georgia';c.fillText(['I','II','III','IV'][j],x+55,477);
     rect(x+53,394,4,43,'#e3be65');rect(x+41,405,28,4,'#e3be65')
   }
 },false);
}
function choirDoor33(i,w,h){
 // Six separate pieces of rolled, obscuring glass. Both faces retain their
 // own rebates, latch and knuckles when the original leaves swing.
 const ivory=0xe6d6ba,oak=0xb89263,mat='milk32',m=w*.5,bar=.107,span=w-2*bar;
 const block=(x,y,W,H,c=ivory)=>box(x,y,0,W,H,.077,mat,c,.041);
 block(0,.026,w,1.039);block(0,h-.091,w,.117);
 for(let k of [-1,1])block(k*(m-bar/2),1.06,bar,h-1.144);
 const bottom=1.065,step=(h-.091-bottom)/3;
 for(let k=0;k<3;k++){
   let floor=bottom+k*step;
   if(k)block(0,floor-.026,span,.052);
   const p=floor+(k?.024:0),height=step-(k?.024:0)-(k<2?.024:0);
   box(0,p,-.001,span+.007,height,.011,'ribGlass33',0xf3cfa9,.425-.025*k);
   for(let f of [-1,1]){
     mitre19(0,p-.021,0,span+.046,height+.042,f,
      [[0,.039],[.009,.047,0xe8cda3],[.019,.043,0xf5eddc],[.027,.007,0x92755a]],mat,.054)
   }
 }
 if(i>0)box(-m-.012,.028,0,.052,h-.003,.046,'wood',oak,.068);
 for(let f of [-1,1]){
   const z=.039*f;
   field19(0,.158,z,w-.19,.754,f,.013,0xe7dabe,mat);
   lever19(-i*(m-.075),1.014,z,i,f);
   for(let y of [.233,1.062,2.126])cyl(i*(m-.015),y,.042*f,.016,.114,'brass',0xb79861,.093,6)
 }
}
function pewChairs33(x,z,w,d,y,back,seat,wood){
 const b=y-.094,X=.418*w,Z=.412*d;
 for(let i of [-1,1]){
   const a=x+i*X;
   for(let j of [-1,1]){
    rod([a,.022,z+j*Z],[a-.008*i,b+.015,z+j*(Z-.01)],.022,.028,'wood',wood,.053,7);
    cyl(a,.001,z+j*Z,.023,.023,'plain',0x383432,.041,6)
   }
   rod([a,.18,z-Z],[a,.18,z+Z],.014,.014,'wood',wood,.048,6);
   rod([a-.009*i,b-.037,z-Z+.012],[a-.014*i,back,z-Z-.024],.026,.022,'wood',wood,.05,8);
   box(a-.007*i,b-.037,z,.021,.063,d*.831,'wood',wood,.075);
 }
 edge29(x,b,z,w,.041,d,.047,.008,'wood',wood);
 edge29(x,b+.036,z,w-.017,.058,d-.018,.07,.022,'velvet',seat,0,.043);
 // Arched bentwood upper rails and a stitched seat welt.
 for(const [v,h] of [[back-.094,.081],[back-.216,.049]]){
   const f=(t,H,T)=>[x+X*t,v+H+.022*(1-t*t),z-Z-.01+T-.04*(1-t*t)];
   for(let t=-1;t<1;t+=.25){
    for(let k of [-.015,.015])quad(f(t,h,k),f(t+.25,h,k),f(t+.25,0,k),f(t,0,k),'wood',wood,.062,t+.25,h,t,0);
    for(let H of [0,h])quad(f(t,H,-.015),f(t+.25,H,-.015),f(t+.25,H,.015),f(t,H,.015),'wood',wood,.064,t+.25,.03,t,0)
   }
 }
 for(let i of [-1,1])rod([x-.132,y-.026,z+i*(d*.5-.006)],[x+.132,y-.026,z+i*(d*.5-.006)],.003,.003,'plain',0x8f4a44,.082,5)
}

function sacristyStudio33(){
 const ink=0x23252a,steel=0xa7a8a1,bronze33=0x9e8153,oak=0xb48159;
 const cable=(P,c=ink,r=.005,N=8)=>{
  let old=P[0];
  for(let i=1;i<=N;i++){
   let t=i/N,s=1-t;
   const a=[0,1,2].map(k=>s*s*s*P[0][k]+3*s*s*t*P[1][k]+3*s*t*t*P[2][k]+t*t*t*P[3][k]);
   rod(old,a,r,r,'plain',c,.072,5);old=a
  }
 };
 const item=(x,b,z,w,h,d,c)=>box(x,b,z,w,h,d,'plain',c,.091);
 const label=(x,y,z,w,h,v,a,e=.114)=>quad([x-w/2,y+h,z],[x+w/2,y+h,z],[x+w/2,y,z],[x-w/2,y,z],'orders33',white,e,1,a/512,331/768,v/512);
 // A portable patch bay with exposed Tolex case corners, recessed connectors
 // and analogue gain controls. All controls sit on the sloped front plate.
 const X=2.46,Z=.087;
 edge29(X,1.087,Z,.593,.047,.481,.027,.009,'plain',0x222328);
 const point=(x,d,h=0)=>[X+x,1.253-.116*d+h,Z-.207+.414*d];
 for(let i of [-1,1]){
   const u=i*.282;
   quad(point(u,0),point(u,1),point(u,1,-.016),point(u,0,-.139),'wood',oak,.068,.278,.1);
   box(X+u,1.108,Z,.023,.023,.452,'wood',oak,.074);
   rod(point(u,0),point(u,1),.012,.011,'wood',0xd1a678,.052,6)
 }
 quad(point(-.28,0),point(.28,0),point(.28,1),point(-.28,1),'plain',0x34363e,.103);
 item(X,1.105,Z-.2,.56,.14,.018,ink);
 item(X,1.115,Z+.201,.56,.024,.016,ink);
 for(let i=0;i<6;i++){
   const x=-.219+.087*i;
   const p=(u,v)=>point(x,u,v);
   rod(p(.246,-.01),p(.234,.007),.021,.021,'plain',steel,.122,8);
   rod(p(.234,.007),p(.207,.036),.017,.014,'plain',i===4?0x974138:ink,.092,8);
   rod(p(.207,.036),p(.207,.0365),.014,.0001,'plain',i===4?0xd38762:0x9b9ba0,.122,8);
   const p1=p(.451,0),p2=p(.928,0);
   rod(p1,p2,.006,.006,'plain',0x101011,.049,4);
   const [u,v,w]=p(.528+.309*((i*17)%7)/6,.002);
   item(u,v-.008,w,.045,.02,.031,i===5?0xaa3031:0xc2bdb2);
   item(u,v+.012,w,.043,.002,.003,0x35312e);
   for(let j=0;j<4;j++)item(u,1.235+j*.0035,Z-.058-j*.013,.023,.009,.009,j===3?0xa46e36:0x5ca883);
 }
 label(X,.089,.455,.259,.076,0,133);
 // Braided XLR return looms to the media PC.
 for(let i=0;i<3;i++){
   let x=2.288+.053*i;
   rod([x,1.201,-.123],[x,1.201,-.201],.014,.014,'plain',0x17181c,.09,7);
   cable([[x,1.201,-.2],[x,1.104,-.556],[2.186,1.438+.139*i,-.468],[1.89,.494,-.431]],i===2?0x324359:0x17181d,.007)
 }
 // Office chair. Curved polyamide arm returns, chrome piston and leather piping.
 const cx=.384,cz=1.155;
 cyl(cx,.267,cz,.027,.170,'plain',steel,.168,9);
 item(cx,.355,cz,.24,.051,.256,ink);
 for(let i of [-1,1]){
   const x=cx+i*.314;
   cable([[x,.682,cz+.154],[x,.69,cz+.244],[x,.514,cz+.19],[x,.473,cz+.079]],0x26282a,.014);
   edge29(x,.697,cz,.077,.034,.347,.03,.01,'plain',0x292a30);
   const A=[cx+i*.231,.551,cz+.244],B=[cx+i*.263,.886,cz+.303],C=[cx+i*.325,1.125,cz+.333],D=[cx+i*.198,1.237,cz+.341];
   cable([A,B,C,D],0x70685d,.004);
   rod([cx,.353,cz],[cx+.256*i,.333,cz-.079],.009,.008,'plain',steel,.093,6);
   item(cx+.251*i,.318,cz-.07,.043,.022,.092,0x18181d)
 }
 // Suspended mesh can under the left end of the console.
 lathe29(-1.587,.016,.143,[[0,.01],[.015,.113],[.395,.153],[.41,.148],[.405,.136],[.126,.104],[.118,.001]],'plain',0x625e61,.049,13);
 for(let i=0;i<5;i++){
   const p=i*2.39;
   oval(-1.58+.062*cos(p),.3+.041*sin(i),.134+.061*sin(p),.056,.063,.071,'plain',0xc9bdac,.071,6)
 }
 // Tea left on its saucer, a ceramic handle, a folded order of music and a pencil.
 const x=-1.406,z=.207;
 lathe29(x,.82,z,[[0,.004],[.003,.064],[.013,.105],[.017,.102],[.008,.065],[.007,.001]],'plain',0xdedbc8,.079,17);
 lathe29(x,.828,z,[[0,.041],[.012,.045],[.069,.054],[.11,.053],[.114,.052],[.114,.047],[.088,.045],[.087,.001,0x502e19]],'plain',0xe8e5da,.112,17);
 cable([[x-.048,.922,z],[x-.104,.937,z],[x-.109,.85,z],[x-.041,.85,z]],0xddd8c9,.009,9);
 const page=(i,j)=>[1.374+i*.283-j*.033,.821+.003*sin(i*PI)+.008*i**9,.184+j*.326+i*.028];
 for(let i=0;i<5;i++){
   let t=i/5,v=t+.2;
   quad(page(t,0),page(v,0),page(v,1),page(t,1),'orders33',0xfffffb,.084,.414*v,.874,.414*t,.001)
 }
 rod([1.397,.83,.473],[1.599,.83,.388],.005,.005,'plain',0x203363,.07,6);
 rod([1.599,.83,.388],[1.625,.83,.377],.005,.0003,'plain',0xc2ad8f,.17,6);
 // A coiled XLR lead on the wall hung clear of the swivelling chair.
 model=[-5.478,.333,-12.131,0,1];
 for(let i of [-1,1]){
   let x=i>0?.478:-.245;
   item(x,1.606,.031,.087,.164,.036,0x716757);
   rod([x,1.719,.041],[x,1.696,.189],.017,.015,'plain',0xa59c8b,.107,7);
   rod([x,1.696,.189],[x,1.743,.205],.016,.016,'plain',0xa59c8b,.122,7);
   const n=i<0?4:3;
   for(let k=0;k<n;k++){
    let p=t=>[x+(.174+.004*k)*sin(t),1.415+.266*cos(t)+k*.002,.092+k*.015+.026*sin(2*t+k*.614)];
    for(let j=0;j<20;j++)rod(p(j*PI/10),p((j+1)*PI/10),.011,.011,'plain',i>0?0x32353b:0x191b21,.098,5)
   }
   item(x,1.13,.124,.046,.039,.127,0x714832);
   let a=[x+i*.11,.881,.128];
   cable([[x,1.159,.111],[x-i*.192,1.179,.197],[x+i*.099,1.042,.118],a],ink,.009);
   cyl(a[0],.805,a[2],.019,.08,'plain',0x4d4641,.131,7);
   cyl(a[0],.782,a[2],.016,.028,'plain',0xc3bba4,.123,7)
 }
 // Service panel beside the entrance from the nave. The master grip is dynamic.
 model=[-5.478,.333,-13.477,0,1];
 panel39();
 item(2.475,2.573,.074,.193,.124,.143,0x897e72);
 for(let y of [0,.068]) {
   rod([-.009,1.855,.045+y],[.001,2.489,.045+y],.009,.009,'plain',0xcebea7,.029,5);
   cable([[.001,2.489,.045+y],[0,2.82,.031+y],[.53,2.615,.035+y],[.71,2.633,.034+y]],0xcebea7,.009);
   rod([.71,2.633,.034+y],[2.442,2.633,.034+y],.009,.009,'plain',0xcebea7,.029,5)
 }
}

function sacristyCharacter33(){
 const last=model;
 model=[-17,.333,-21.99,0,-1];
 // A linen stole draped over one of the coat pegs. The drop, twist and gathers
 // follow both lengths of the cloth over the hook.
 for(let k of [-1,1]){
   const f=(t,u)=>{
     const width=.018+.044*sqrt(t),x=-.703+k*(.013+.091*t+.017*sin(6*t))+.016*sin(4*t)+u*width;
     return [x,1.827-t*(k<0?1.13:1.04)+.011*u*sin(4*t),.211+k*.036*(1-t)+.014*(.5+u)*sin(2.7*t)+.014*cos(3*u+1.6*t)+.008*sin(12*t+k)]
   };
   const rows=[0,.02,.062,.105,.168,.26,.441,.642,.722,.827,.887,.932,.967,.975,1];
   for(let j=1;j<rows.length;j++){
    const a=rows[j-1],b=rows[j];
    for(let i=-3;i<3;i++){
     const u=i/3,v=(i+1)/3;
     quad(f(a,u),f(a,v),f(b,v),f(b,u),'purpleChasuble',j===13?0xf9dda7:0xf6e5d1,.075,.35+.21*v,b,.35+.21*u,a)
    }
   }
   for(let q=-4;q<=4;q++){
    let p=f(1,.21*q);rod(p,[p[0]+.004*q,p[1]-.041-.007*sin(q),p[2]+.007*cos(q)],.003,.002,'plain',0xd1ae64,.11,4)
   }
 }
 // A sanctuary handbook and censer bell on the low preparation cupboard.
 model=[-16.38,.333,-14.92,0,-1];
 const x=-4.211,y=.908,z=.298;
 lathe29(x,y,z,[[0,.079],[.012,.079],[.021,.067],[.026,.061],[.062,.047],[.092,.036],[.098,.023],[.111,.015],[.117,.027],[.128,.027],[.133,.008],[.194,.009],[.199,.017],[.215,.013],[.221,.001]],'brass',0xdbab52,.133,15);
 rod([x-.018,y+.175,z],[x+.018,y+.175,z],.005,.005,'brass',0xe8c476,.127,6);
 // A folded linen towel hung from the cabinet end, its two hems tucked in.
 model=[-16.38,.333,-14.92,0,-1];
 const frame=xf([4*1.336+.672,0,0]);model=[...frame,-1,0];
 box(0,1.49,.045,.58,.047,.048,'wood',0xb5916b,.062);
 for(let i of [-1,1])rod([i*.245,1.503,.059],[i*.245,1.503,.139],.012,.012,'plain',0xb9b8af,.094,6);
 rod([-.247,1.505,.139],[.247,1.505,.139],.016,.016,'plain',0xc7c8bb,.091,8);
 let prev;
 for(let [y,z] of [[1.128,.097],[1.465,.114],[1.509,.116],[1.524,.134],[1.517,.153],[1.489,.158],[1.431,.157],[1.13,.144],[.901,.114],[.887,.113],[.884,.112],[.862,.111]]){
   let row=[];
   for(let i=0;i<14;i++){
     let u=i/13,a=.009*sin(u*24.16+1.318*y)*(1.552-y);
     const p=[(u-.5)*.381-.018,.004*cos(6.39*u)+y,z+3.99*a];
     if(i&&prev)quad(prev[i-1],prev[i],p,row[i-1],'friarLinen',y===.887?0x894637:0xf6ead3,.059,u,(1.53-y)*2,(i-1)/13,(1.53-prev[i][1])*2);
     row.push(p)
   }
   prev=row
 }
 model=last
}
function libraryCase33(w){
 // The shelf boards were covered with photographs of books. Here the curved
 // spines, half gaps, page blocks and gilded labels have their own depth.
 const rand=roll14(4128+Math.round(w*111));
 const cloth=[0x61232e,0x8c4a33,0x3e5449,0x305060,0x453731,0x544346,0x302725,0x78512c,0xbaa084];
 for(let side of [-1,1])for(let row=0;row<6;row++){
   const shelf=.17+.33*row;
   const start=side<0?.11-w*.5:.065,limit=side<0?-.065:w*.5-.111;
   const span=limit-start;
   const unit=.058+.011*rand()+(lower31?.024:0),count=Math.floor(span/unit);
   const vol=Math.floor(rand()*7),setH=.237+.03*rand();
   let x=start,stack=rand()>.35;
   for(let i=0;i<count;i++){
    const variant=rand(),binding=stack&&i<count*.44;
    const c=binding?cloth[vol]:cloth[Math.floor(rand()*9)];
    let b=unit*(binding?.941:.61+.572*rand()),a=binding?setH:.181+.103*rand();
    let z=.233+.032*rand()-(binding?.009:0);
    if(i===count-1)b=min(b,limit-x);
    if(b<.023||x+b>limit)break;
    if(rand()<.054&&i>1&&!binding){x+=b*.82;continue}
    const u=x+b*.5;
    // Each binding rolls around an individual paper block.
    const C=(v,h)=>[u+v*b*.498,shelf+h,z-.007*v*v];
    const spine=lower31?2:4;
    for(let k=0;k<spine;k++){
      let m=k*2/spine-1,n=(k+1)*2/spine-1;
      quad(C(m,a),C(n,a),C(n,0),C(m,0),'friarLinen',c,.063,x+b*n,a,x+b*m,0)
    }
    const l=x+b;
    for(let q of [-1,1]){
      const e=C(q,a),f=C(q,0);
      quad(e,f,[e[0],shelf,.177],[e[0],shelf+a,.177],'friarLinen',c,.039)
    }
    quad(C(-1,a),C(1,a),[l,shelf+a,.175],[x,shelf+a,.175],'plain',0xd6b794,.075);
    if(binding||variant>.625){
      const U=(binding?vol:i)%4,V=334+110*U,y=shelf+a*.446,h=min(a*.368,b*1.25);
      quad([u-b*.34,y+h,z+.001],[u+b*.34,y+h,z+.001],[u+b*.34,y,z+.001],[u-b*.34,y,z+.001],'orders33',0xffffee,.092,(V+99)/768,509/512,V/768,317/512);
      for(let j of [.035,a-.026])wall(u,shelf+j,z+.0008,b*.885,.004,'plain',0xd9b478,.116)
    }
    x=l+.003+rand()*.004
   }
 }
}
function passageProfile33(w,stations,setup){
 // A continuous ovolo and cove run around the rib in each passage. The
 // raised keystone ends at the curve of the adjacent barrel.
 const steps=lower31?14:22,angles=Array.from({length:steps+1},(_,i)=>i*PI/steps);
 for(const dist of stations){
   setup(dist);
   const edge=(a,r,t,f)=>[(w*.5+r)*cos(a),2.72+(1.116+r)*sin(a),t*f];
   for(let f of [-1,1]){
    for(let i=0;i<steps;i++){
     const a=angles[i],b=angles[i+1];
     const band=[[.008,.134],[.032,.162,0xe5ca9d],[.051,.166,0xf4debd],[.066,.136,0xb18a61]];
     for(let j=1;j<band.length;j++){
      const [r,t]=band[j-1],[R,T,c]=band[j];
      quad(edge(a,r,t,f),edge(b,r,t,f),edge(b,R,T,f),edge(a,R,T,f),'plaster',c,.043,(i+1)*.142,.02,i*.142,0)
     }
    }
   }
 }
}

function studioKeyboard33(keys){
 if(lower31)return;
 for(let [x,y,W] of keys){
  const u=(x+.5*W)/1024,v=(y+24)/346;
  const X=-.668+.554*(u-.5),Z=.324+.191*(v-.5),b=.554*(W-3)/1024,d=.191*43/346;
  box(X,.8578,Z,b,.007,d,'plain',0x151819,.093);
  const Y=.865,L=X-b/2,R=X+b/2,B=Z-d/2,T=Z+d/2;
  quad([L,Y,B],[R,Y,B],[R,Y,T],[L,Y,T],'deskTrim19',white,.177,(x+W-2)/1024,(y+44)/1024,(x+2)/1024,(y+2)/1024);
 }
}
// Small hand-carved crucifix with gilt bronze corpus. Units below are the
// proportions of a 93 cm sacristy piece, not those of a life-size figure.
function crucifix33(x,y,z,scale=1){
 const exterior=scale!==1,ebony=exterior?0xb7aa8f:0x613622,ivory=0xf5ebd0;
 const spot=(u,v,d=.07)=>[x+scale*u,y+scale*v,z+scale*d];
 const carve=(u,v,d,w,h,b,t,metal=false)=>eased29(...spot(u,v,d),w*scale,h*scale,b*scale,metal?'brass':exterior?'stone':'wood',t,metal?.116:.069,.005*scale);
 const arc=(a,b,r,s,t=0xc39157)=>rod(spot(...a),spot(...b),r*scale,s*scale,'brass',t,.117,7);
 const crest=(u,v,d,a,b,c,t=0xc09966,n=7)=>oval(...spot(u,v,d),a*scale,b*scale,c*scale,'brass',t,.134,n);
 carve(0,0,0,.068,.938,.058,ebony);
 carve(0,.616,.003,.534,.068,.058,ebony);
 if(!exterior)for(let i of [-1,1]){
  carve(i*.031,.016,.03,.004,.909,.003,0xb17b3d,true);
  carve(0,.649+.031*i,.033,.504,.004,.003,0xbb8349,true)
 }
 carve(0,.778,.044,.127,.046,.023,0xdac297,true);
 carve(0,.78,.057,.118,.043,.005,0x76513b);
 quad(spot(-.054,.821,.06),spot(.054,.821,.06),spot(.054,.782,.06),spot(-.054,.782,.06),'orders33',0xffffdf,.114,.261,.994,.004,.89);
 for(const i of [-1,1]){
  arc([.204*i,.651,.044],[.139*i,.603,.062],.008,.015);
  arc([.139*i,.603,.062],[.057*i,.559,.062],.013,.021);
  crest(.21*i,.655,.041,.016,.014,.006);
  crest(.211*i,.654,.048,.004,.004,.002,0x5c4c46,5);
  arc([.028*i,.345,.056],[.029*i-.012,.254,.081],.028,.017);
  arc([.029*i-.012,.254,.081],[.019*i+.004,.204,.059],.017,.02);
  arc([.019*i+.004,.204,.059],[.004*i+.01,.116,.044],.019,.009);
  crest(.01+.01*i,.111,.056,.011,.017,.024)
 }
 crest(.007,.103,.08,.005,.006,.003,0x40342c,5);
 const rings=[[.316,.052,.03],[.365,.044,.031],[.414,.039,.028],[.446,.041,.033],[.513,.067,.039],[.547,.071,.036],[.564,.06,.035],[.576,.03,.026],[.599,.022,.021]];
 let prev;
 for(const [h,a,b] of rings){
  const cur=[];
  for(let i=0;i<=12;i++){
   const k=i*TAU/12;
   const p=spot(.006*sin(22*h)+a*cos(k),h,.066+b*sin(k));
   if(i&&prev)quad(prev[i-1],prev[i],p,cur[i-1],'brass',0xae8858,.076,i/12,h,(i-1)/12,h-.07);
   cur.push(p)
  }prev=cur
 }
 crest(-.013,.61,.077,.038,.049,.043,0x8c5e3a,10);
 crest(-.018,.605,.099,.031,.034,.027,0xc19662,9);
 crest(-.021,.579,.112,.027,.02,.018,0x926038,8);
 crest(-.026,.6,.124,.006,.009,.006,0xd8b072,5);
 // Halo and draped ivory around the figure.
 let n=lower31?12:20;
 const p=t=>[-.014+.067*cos(t),.615+.067*sin(t),.042];
 for(let j=0;j<n;j++)arc(p(j*TAU/n),p((j+1)*TAU/n),.004,.003,0xf5d781);
 for(let i=0;i<14;i++){
   const point=(j,m)=>{
    const a=TAU*j/14;
    return spot((.062-.01*m)*cos(a),.297+m*.067+.015*cos(a)+.008*sin(3*a),.067+(.05-.006*m)*sin(a))
   };
   quad(point(i,1),point(i+1,1),point(i+1,0),point(i,0),'plain',i%2?ivory:0xddcdb3,.107)
 }
 arc([.047,.357,.076],[.076,.259,.091],.016,.005,ivory);
}
function wallAges33(c,w,h){
 // Layer irregular, seamless mineral stains into limewash without adding
 // texture reads to the fragment shader. No seams at mirrored boundaries.
 const r=roll14(146738);
 const noise=document.createElement('canvas'),ctx=noise.getContext('2d');
 c.save();c.imageSmoothingEnabled=true;
 for(let span of [4,9,16,34,72]){
  noise.width=span;noise.height=span;
  const a=ctx.createImageData(span,span);
  for(let i=0;i<a.data.length;i+=4){
   let t=(r()+r()+r())/3;
   a.data[i]=128+121*t;a.data[i+1]=119+132*t;a.data[i+2]=92+143*t;a.data[i+3]=255
  }
  ctx.putImageData(a,0,0);
  c.globalAlpha=span<16?.124:.059;
  c.drawImage(noise,0,0,w,h)
 }
 noise.width=noise.height=1;c.restore()
}


// Read the relief in the source plates once during mesh assembly. Use broad
// modelling for anatomy, small deviations of the chased gold for highlights.
let striking33;
function chased33(){
 const sample=(img,w,h)=>{
   const a=document.createElement('canvas');a.width=w;a.height=h;
   const c=a.getContext('2d');c.drawImage(img,0,0,img.width,img.height,0,0,w,w);
   const p=c.getImageData(0,0,w,h).data,L=new Float32Array(w*h);
   for(let j=0;j<w*h;j++)L[j]=(p[j*4]*.54+p[j*4+1]*.4+p[j*4+2]*.06)/255;
   a.width=a.height=1;
   return (x,y)=>L[clamp(Math.round(x),0,w-1)+w*clamp(Math.round(y),0,h-1)]
 };
 striking33={highAltar:sample(images.reredos,1560,1560),gilt:sample(images.altarArt,975,615)};
 // Cut the spaces between the actual linen threads. This removes the
 // photographed brown backdrop from the filigree against the green damask.
 paint('guipure33',1248,84,(c,w,h)=>{
   c.drawImage(images.altarArt,3,797,w,h,0,0,w,h);
   const tex=c.getImageData(0,0,w,h),p=tex.data;
   for(let j=0;j<p.length;j+=4){
     let z=.37*p[j]+.45*p[j+1]+.18*p[j+2],ch=p[j]-p[j+2],v=j/(4*w);
     const open=v>15?clamp((z-98)*.019-.014*max(0,ch-6)):1;
     const white=clamp(115+z*.55,129,249);
     p[j]=white+3;p[j+1]=white+1;p[j+2]=white;p[j+3]=255*open
   }
   c.putImageData(tex,0,0)
 },false);
 sheen.guipure33=35;
}
function statue33(rows,mat,dim,px,py,z,sign,depth,tint=0xe5e5e3){
 const light=striking33[mat],saint=mat==='highAltar',wing=depth<.11;
 const xStart=rows[0][1],d=saint?xStart>650?-1:1:sign;
 const U=!saint?sign>0?0:3:xStart<403?0:xStart<627?1:xStart<1170?2:3;
 const slow=lower31,n=wing?7:slow?9:saint?18:16,back=slow?4:7;
 let grid=[];
 const S=(a,b,t)=>a+(b-a)*t;
 for(let j=0;j<rows.length;j++){
  const prev=rows[j-1],curr=rows[j],steps=slow||!j||wing?1:Math.max(1,Math.ceil((curr[0]-prev[0])/(saint?10:13)));
  for(let k=1;k<=steps;k++){
   const [y,l,r,bias]=[0,1,2,3].map(q=>S((prev||curr)[q]||0,curr[q]||0,k/steps));
   const b=(l+r)*.5,w=(r-l)*.5,edge=abs(w);
   const t=(y-rows[0][0])/(rows[rows.length-1][0]-rows[0][0]);
   const line=[];
   // Each figure has a separate contour. The thumb and the sleeve project
   // just ahead of the chest, with the fabric receding under the elbow.
   for(let a=0;a<=n+back;a++){
     const rad=PI*(a<=n?a/n-.5:.5+(a-n)/back),sx=sin(rad),cz=cos(rad);
     let x=b+sx*w,near=sign*d*sx;
     const g=(dx,dy)=>Math.exp(-dx*dx-dy*dy);
     let vol=min(1,edge/(saint?43:53));
     let height=vol*(a<=n?cz:.81*cz)+bias;
     let ridge=0;
     if(!wing){
       const face=saint?.078:.081;
       const mouth=saint?.105:.122;
       const h=saint?U===2?.326:U===1?.277:.238:.279;
       const lower=clamp((t-.358)*5);
       const folds=rad*8.6+1.55*sin(t*4.86+U)+.62*cos(t*7.1+2*U);
       const head=.126*g((near-.55)/.27,(t-face)/.026)+.067*g((near-.33)/.38,(t-mouth)/.019)-.069*g((near-.32)/.34,(t-face+.016)/.013);
       const forearm=.37*g((near-.197)/.69,(t-h+.049*near)/.051)+.17*g((near+.627)/.291,(t-h-.014)/.093);
       const lap=.135*g((near-.44)/.28,(t-.605)/.149);
       const fall=lower*(.070*sin(folds)+.038*sin(folds*1.89+.083*U)+.033*sin(t*17+sx*7));
       ridge=.041*sin(folds*1.8)*lower;
       const bright=light(x,y),average=(light(x-7,y)+light(x+7,y)+light(x,y-7)+light(x,y+7))*.25;
       const chased=(bright-average)*(.125+.067*lower);
       height+=vol*((head+forearm+lap+chased)*max(0,cz)+fall);
     }
     x=b+sx*w*(1+ridge*.6);
     line.push([px(x),py(y),z+depth*height,(b+sx*w*.973)/dim[0],y/dim[1]])
   }
   grid.push(line)
  }
 }
 const normals=grid.map((line,j)=>line.map((p,a)=>{
   const L=line[a===0?n+back-1:a-1],R=line[a===n+back?1:a+1];
   const T=grid[max(0,j-1)][a],B=grid[min(grid.length-1,j+1)][a];
   const h=R[0]-L[0],f=R[2]-L[2],x=B[0]-T[0],y=B[1]-T[1],v=B[2]-T[2];
   const nx=f*y,nz=-h*y,ny=v*h-x*f;
   const q=sign/Math.max(.0000001,Math.hypot(nx,nz,ny));
   const base=PI*(a<=n?a/n-.5:.5+(a-n)/back);
   const X=p[3]*dim[0],Y=p[4]*dim[1];
   const dx=light(X-2,Y)-light(X+2,Y),dy=light(X,Y+2)-light(X,Y-2);
   return [nx*q+.315*sign*sin(base)+.46*dx,.83*ny*q+.41*dy,nz*q+.32*cos(base)]
 }));
 for(let j=1;j<grid.length;j++)for(let a=0;a<n+back;a++){
   const line=grid[j],prev=grid[j-1],p=normals[j-1],q=normals[j];
   let col=a<n?tint:0x705543;
   sculpt32(prev[a],prev[a+1],line[a+1],line[a],mat,col,wing?.052:.047,[p[a],p[a+1],q[a+1],q[a]])
 }
}


// Continuous fluted and rolled brass moulding. Each trim follows the profile
// of the cabinet or the reredos, with brighter edges and recessed root.
function chasedLine33(f,n,w,material='brass',shade=0xf0cd91){
 let last,vals=[[-1,0],[-.42,.78],[.16,1],[.82,.42],[1,0]];
 if(lower31)vals=[[-1,0],[.09,.89],[1,0]];
 for(let j=0;j<=n;j++){
   const t=j/n,p=f(t),q=f(clamp(t+.001)),r=f(clamp(t-.001));
   let dx=q[0]-r[0],dy=q[1]-r[1],u=1/max(.000001,Math.hypot(dx,dy));
   let line=vals.map(([a,b])=>[p[0]-dy*u*w*a,p[1]+dx*u*w*a,p[2]+w*b]);
   if(last)for(let k=1;k<line.length;k++){
     quad(last[k-1],last[k],line[k],line[k-1],material,k===1?0xaa7956:shade,.045,k*.019,t,(k-1)*.019,t-1/n)
   }
   last=line
 }
}
// Profiled silver cloud banks, the gilded tablets and the raised rays.
function wreath33(at,relief){
 const G='brass',pearl=0xa7a1a0;
 const start=at(.473);
 // Hand-coined edge of the shrine's gold frame and sunburst.
 for(let i of [-1,1]){
   const f=t=>{
     const x=1.169*t,y=start+1.347-.66*t*t+.052*sin(t*TAU);
     return [x*i,y,-19.391+.042*cos(t*PI)]
   };
   chasedLine33(f,17,.051);
   for(let j=0;j<7;j++){
    const [x,y,z]=f(.16+j*.113);
    leaf31(x,y+.017,z+.034,i*.091,.136-j*.007,.052)
   }
   // The upper entablature sweeps down between capitals, the reverse
   // of the separate convex moulding over the central shrine.
   const cornice=t=>[(1.926+1.919*t)*i,7.99+.664*t*t-.527*sin(t*PI),-19.316-.25*sin(t*PI)];
   const strata=[[0,.019],[.038,.052],[.123,.026],[.198,.091],[.263,.059],[.302,.104],[.349,.109]];
   let prev;
   for(let j=0;j<=18;j++){
    const [x,y,z]=cornice(j/18);
    const line=strata.map(([h,d])=>[x,y+h,z+d]);
    if(j)for(let k=1;k<line.length;k++)quad(prev[k-1],prev[k],line[k],line[k-1],k===1||k===5?G:'marble32',k===4?0x8c9393:0xdbcdb9,.045,j*.053,k*.15,(j-1)*.053,(k-1)*.15);
    prev=line
   }
   // Gilded fringe following the droop between upright courses.
   for(let j=1;j<=16;j++){
    const [x,y,z]=cornice(j/17);
    leaf31(x,y+.038,z+.046,-.034*i,-.133-.042*cos(j*1.59),.046)
   }
   for(let j=0;j<2;j++){
    const x=(j?3.82:1.955)*i,y=j?8.673:8.33;
    box(x-i*.069,y-.146,-19.421,.746,.133,.508,'marble32',0xaea49f,.043);
    box(x-i*.069,y-.04,-19.389,.819,.047,.542,G,0xecc17e,.044);
    if(!lower31){
     const rows=[[75,205,225],[98,173,244],[126,165,240],[146,164,241],[182,132,235],[221,123,246],[252,129,247],[298,121,234],[381,110,237],[423,98,210],[472,84,209],[512,69,199],[551,84,219],[560,91,117]];
     const wing=[[83,122,142],[93,101,149],[108,82,141],[148,68,124],[193,49,121],[244,43,107],[312,35,86],[344,29,59],[366,20,28]];
     const h=j?1.168:.89;
     for(let [points,depth] of [[wing,.083],[rows,.143]]){
       statue33(points,'gilt',[975,615],q=>x-i*(q-147)*h*.0025,q=>y+(560-q)*h/485,-19.401-(depth<.11?.103:0),-i,depth,0xd4bfad)
     }
    }
   }
   // Scrolls and rosettes at the springing of the two outer statues.
   const x=i*2.941,y=at(.68),z=-19.12;
   for(let j=0;j<2;j++){
     let s=j?1:-1;
     const vol=t=>{
       const a=t*4.32;
       return [x+s*(.162+.226*cos(a)*(1-t*.58)),y-.13-.148*sin(a)-.091*t,z-.012*t]
     };
     chasedLine33(vol,10,.037);
     leaf31(x+s*.086,y-.122,z+.007,s*.263,.026,.076)
   }
   for(let j=0;j<4;j++)leaf31(x+(j-1.5)*.064,y-.141,z+.029,(j-1.5)*.122,-.212+.088*abs(j-1.5),.046)
 }
 const shade=(x,y)=>[0xa49b97,0x897267,0xb7b1ad][(x+y)%3];
 // Three-dimensional, overlapping, uneven silver repoussé clouds.
 for(let j=0;j<13;j++){
  const t=(j-6)/6,x=t*1.026,r=.113+.055*cos(5.2*t)+.028*sin(19*t);
  for(let k=0;k<2;k++){
   let y=start+(k?1:-1)*(1.129-.461*t*t+.032*sin(52*t));
   let z=-19.531+.022*sin(23*t);
   oval(x,y,z,1.3*r,.8*r,r*.83,'brass',shade(j,k),.052,lower31?5:8);
   if(j%2===0)oval(x+.086,y+(k?.067:-.058),z+.089,.089,.073,.092,'brass',pearl,.055,6)
  }
 }
 for(let j=0;j<32;j++){
   let a=TAU*j/32,b=.406+.007*sin(a*8),c=.685+.081*cos(a*3);
   let pt=(t,w,z)=>[cos(a)*t-sin(a)*w,at(.213)+sin(a)*t+cos(a)*w,z];
   quad(pt(b,.021,-19.27),pt(b,-.021,-19.27),pt(c,-.011,-19.24),pt((b+c)*.5,0,-19.201),G,0xf1cf9e,.068);
   if(j%2===0)leaf31(...pt(.493,0,-19.265),cos(a+.12)*.224,sin(a+.12)*.224,.061)
 }
 // Golden oval stamped ornament at the crown of the icon.
 for(let j=0;j<11;j++){
   const a=PI*j/10;
   leaf31(.099*cos(a),start+.348+.058*sin(a),-19.207,.109*cos(a),.128*sin(a),.026);
 }
}


// Open-work monstrance door, applied bands and the silk tester. Everything
// on the front follows the bowed plan, including the clasp and hinges.
function tabernacle33(X,Y,front,dome,z){
 const P=(u,v,d=.007)=>[X(u),Y(v),front(u,v)+d];
 const G='brass',light=0xeed3a2,warm=0xcf9763;
 for(let side of [-1,1]){
   const x0=487.5;
   for(let [w,j] of [[66,0],[79,1],[108,2]]){
    const trace=t=>{
      let p=x0+side*w*t;
      return P(p,(j===2?145:j===1?173:185)+(j===2?65:46)*(.5-.5*cos(PI*t)),j===2?.013:.009)
    };
    chasedLine33(trace,13,j===2?.022:.011,G,light);
    const p=trace(1),line=t=>P(x0+side*w,((1-t)*(j===2?210:j===1?219:231)+t*487),j===2?.015:.012);
    chasedLine33(line,14,j===2?.019:.012,G,j===2?warm:light);
    chasedLine33(t=>P(x0+side*w*t,487+j*5,.011),10,j===2?.012:.008)
   }
   for(let [u,r] of [[166,.023],[124,.034]]){
    let x=x0+side*u;
    const c=front(x,257)+.011;
    const H=Y(189)-Y(470);
    cyl(X(x),Y(470),c,r,H,G,0xd4a265,.045,10,r*.89);
    for(let [v,R,h] of [[187,1.56,14],[202,1.153,8],[361,1.08,8],[462,1.19,7],[472,1.43,10],[481,1.6,6]]){
      cyl(X(x),Y(v),front(x,v)+.016,r*R,h*.003,G,v%2?light:warm,.052,10)
    }
   }
   for(let n=0;n<2;n++){
     let u=x0+side*64,v=271+n*154;
     const [x,y,t]=P(u,v,.013);
     box(x-side*.026,y,t,.072,.022,.015,G,0xf6d994,.048);
     cyl(x,y-.009,t+.009,.009,.044,G,warm,.052,7);
     oval(x-side*.041,y+.011,t+.012,.006,.006,.005,G,light,.053,6)
   }
   // Pierced relief in the central panel and wings of the lower angels.
   for(let n=0;n<7;n++){
     const rad=n*.26-1.11;
     const p=P(x0+side*14,264,.009);
     leaf31(...p,side*.136*cos(rad),.126*sin(rad),.023)
   }
   const a=t=>P(x0+side*(8+39*sin(t*PI)),317+t*116,.009);
   chasedLine33(a,12,.008);
   for(let k=1;k<11;k++){
    const p=a(k/12);
    leaf31(...p,side*(k%2?-.032:.042),.044,.013)
   }
 }
 // The central moulding meets at an intentional split.
 for(let [a,b] of [[[488,201],[488,387]],[[433,263],[542,263]]]){
  const p=t=>P(mix(a[0],b[0],t),mix(a[1],b[1],t),.024);
  chasedLine33(p,14,.014,G,light)
 }
 const [kx,ky,kz]=P(504,438,.023);
 oval(kx,ky,kz,.016,.027,.009,G,0xefcb87,.049,8);
 oval(kx,ky+.006,kz+.009,.005,.006,.003,'plain',0x351b14,.04,6);
 box(kx,ky-.012,kz+.013,.006,.017,.002,'plain',0x381e14,.049);
 // Velvet in the embroidered canopy curls over the shoulder and
 // broadens at the corners. The edge trim follows the same arc.
 const trace=t=>{let u=282+t*411,h=dome(u)+12+14*sin(PI*t)**2-7*cos(TAU*t*2);
  return P(u,h,.032+.02*sin(PI*t))
 };
 chasedLine33(trace,35,.014);
 for(let j=0;j<=32;j++){
  const t=j/32,[x,y,v]=trace(t),len=.015+.014*cos(PI*j)**2+.01*cos(PI*j);
  if(!lower31){
    cyl(x,y-len,v,.008,len,'brass',j%3===0?0xffdda3:0xc59353,.077,5,.004);
    cyl(x,y-len-.009,v,.004,.009,G,0xf3cb83,.074,5,.008)
  }
 }
 // Gold base moulding of the drum.
 for(let j=0;j<4;j++)chasedLine33(t=>P(289+397*t,[503,537,562,583][j],.013),26,j===1?.018:.012,G,j===1?light:warm);
}
function lace33(width,top,z,out,drops,e){
 const L=lower31?6:11,count=drops*L;
 const trow=lower31?[0,.31,1]:[0,.094,.344,.753,1];
 function point(j,t){
  const u=j/count,x=width*(u-.5),f=min(1,sin(PI*u)*13);
  const scallop=.5+.5*cos((j/L-.1)*TAU);
  const v=t*(.755+.222*scallop-.044*abs(sin(j/L*PI*3.1))+.021*sin(x*22.2));
  const roll=.012+.014*sin(18*x+.3+t*.4)+.007*sin(39*x-.7)+.003*cos(x*74);
  const depth=out*f*roll*(t+.25*sin(PI*t));
  return [x,top-v*.221,z+depth,j/(20*L),v]
 }
 let prev;
 for(let i=0;i<trow.length;i++){
   let row=[];for(let j=0;j<=count;j++)row.push(point(j,trow[i]));
   if(i)for(let k=1;k<=count;k++){
     let a=prev[k-1],b=prev[k],c=row[k],d=row[k-1];
     let v=(a[0]+b[0])*.5;
     let light=.925+.045*cos(18*v+.3)+.023*sin(v*54);
     const tint=Math.round(249*light);
     const col=(tint<<16)|((tint-1)<<8)|(tint-3);
     sculpt32(a,b,c,d,'guipure33',col,e*.56)
   }
   prev=row
 }
 // Embroidered narrow hem continuous at the front and returns.
 for(let j=1;j<=count;j++){
  let a=prev[j-1],b=prev[j],c=[b[0],b[1]+.004,b[2]+out*.001],d=[a[0],a[1]+.004,a[2]+out*.001];
  quad(a,b,c,d,'plain',0xe8dfd3,e*.59)
 }
}

// Carbonate stone, patina and gilding on the actual altar front.
function sprays33(f){
 const z=-15.81+f*.509;
 const P=(u,v,t)=>[f*u,v,z+f*t];
 // Shallow chased border with a stepped foot and a curved corbel.
 for(let [y,w,h,d,m,c] of [[.432,3.126,.028,.022,'wood',0x925436],[.46,3.119,.014,.025,'brass',0xe8c78b],[.478,3.087,.049,.015,'carvedOak',0x89553a],[.531,3.013,.018,.014,'brass',0xeabf8d]]){
   box(0,y,z,w,h,d,m,c,.042)
 }
 for(let i of [-1,1]){
  const scroll=t=>{
   const a=t*3.6;
   return P(i*(.757-.188*sin(a)),.862+.244*cos(a),.045+.018*sin(a*2))
  };
  chasedLine33(scroll,13,.022);
  for(let j=1;j<9;j++){
   const [x,y,t]=scroll(j/9);leaf31(x,y,t+.017,i*f*.106*cos(j*.45),.112*sin(j*.45),.027)
  }
 }
 if(f<0)return;
 if(!casting14)festoon41();
}
function porcelain33(x,y,z,h,t,r,R,metal){
 if(metal){cyl(x,y+h,z,r,t,'brass',0xd1ae68,.068,20,R);return}
 // Sample the hand-painted flowers on the actual urn. Turn the porcelain
 // in the round and give the foot narrower UVs to fit its stem.
 const seg=lower31?12:24;
 const point=(a,v,b)=>[x+sin(a)*b,y+v,z+cos(a)*b,(476+sin(a)*b*161)/1254,(1082-v*171)/1254];
 for(let i=0;i<seg;i++){
   const a=TAU*i/seg,b=TAU*(i+1)/seg;
   const n=u=>[sin(u),(r-R)/t,cos(u)];
   sculpt32(point(a,h,r),point(b,h,r),point(b,h+t,R),point(a,h+t,R),'highAltar',0xeee6e0,.062,[n(a),n(b),n(b),n(a)])
 }
}
// Cloth-bound JKS prayer books kept on the narrow sloping racks. They are
// part of the architecture, independent of the interactive clue books.
function office33(){
 paint('hymns33',512,768,(c,w,h)=>{
   c.fillStyle='#fff9ea';c.fillRect(0,0,w,h);
   c.globalAlpha=.29;
   if(images.workshop)c.drawImage(images.workshop,652,664,385,490,0,0,w,h);
   c.globalAlpha=1;
   let g=c.createLinearGradient(0,0,462,713);
   for(let [p,col] of [[0,'#614a36'],[.21,'#d7af69'],[.4,'#ffe7a4'],[.54,'#bf9353'],[.72,'#e1ba7a'],[1,'#775438']])g.addColorStop(p,col);
   c.strokeStyle=g;c.fillStyle=g;c.lineWidth=5;
   c.strokeRect(22,29,468,710);c.lineWidth=2;c.strokeRect(32,39,448,690);
   c.textAlign='center';c.font='bold 82px Georgia';c.fillText('J K S',256,210);
   c.fillRect(249,303,14,214);c.fillRect(191,366,130,13);
   c.font='23px Georgia';c.fillText('TRNAVA',256,667);
   let im=c.getImageData(0,0,w,h),a=im.data;
   for(let i=0;i<a.length;i+=4){
    let Y=.279*a[i]+.589*a[i+1]+.132*a[i+2];
    let foil=clamp((a[i]-a[i+2]-18)/42);
    a[i]=mix(.246*Y,a[i],foil);a[i+1]=mix(.101*Y,a[i+1],foil);a[i+2]=mix(.088*Y,a[i+2],foil)
   }
   c.putImageData(im,0,0)
 },false)
}
function choirRail33(x,z,grain,f){
 // A stopped bevel edge with a thin ash lip so the covers cannot slide off.
 if(z>11.8)return;
 const i=plan.pews.indexOf(z),s=x<0?-1:1;
 const c=0xd4b295;
 box(x,.645,z+.338,2.733,.023,.014,'wood',c,.018);
 const which=(i*17+(s+1)*4)%13;
 if(which>6)return;
 let X=x-s*(.52+.457*f);
 const count=which===1||which===3?2:1;
 const old=model;
 for(let j=0;j<count;j++){
  const a=.065*(f-.5)+.01*j;
  model=[X+j*.172*s,0,z,cos(a),sin(a)];
  const cover=which===4||j?0x1d212a:0x541c15;
  function p(u,v,d){return [u,.653+v*.976+d*.21,.309-v*.21+d*.976]}
  const A=.064,B=.184;
  const face=(depth,horiz,high,mat,colour)=>quad(p(-horiz,high,depth),p(horiz,high,depth),p(horiz,0,depth),p(-horiz,0,depth),mat,colour,.037);
  
    face(-.034,A,B,'plain',cover);
    for(let d of [0,-.031]){
     quad(p(-A,B,d),p(A,B,d),p(A,B,d-.003),p(-A,B,d-.003),'plain',cover,.02);
     quad(p(A,0,d),p(A,B,d),p(A,B,d-.003),p(A,0,d-.003),'plain',cover,.02)
    }
    const spine=(y,a)=>p(-A-.009*sin(a),y,-.017+.017*cos(a));
    for(let j=0;j<4;j++){
      const a=j*PI*.25,b=a+PI*.25;
      quad(spine(0,a),spine(B,a),spine(B,b),spine(0,b),'velvet',cover===0x1d212a?0x323346:0xb39472,.047);
      quad(spine(B,a),spine(B,b),p(-A,B,-.017),p(-A,B,-.017),'plain',cover,.03)
    }
  
  for(let k of [-1,1]){
    let m=k===-1?'plain':'plaster';
    quad(p(k*A,0,-.003),p(k*A,B,-.003),p(k*A,B,-.031),p(k*A,0,-.031),m,k===-1?cover:0xd9bf94,.019,.37,.09,.13,.06)
  }
  quad(p(-A,B,-.003),p(A,B,-.003),p(A,B,-.031),p(-A,B,-.031),'plaster',0xd6c6ab,.019,.28,.11,.14,.08);
  face(0,A,B,'hymns33',cover===0x1d212a?0x8798bc:0xfffefd);
  if(!j){
   for(let k of [-1,1])quad(p(.021+k*.0034,B+.0006,-.013),p(.021-k*.0034,B+.0006,-.013),p(.02-k*.0034,B+.001,.001),p(.02+k*.0034,B+.001,.001),'plain',0xa5241a,.038);
   quad(p(.0166,B+.001,.001),p(.0234,B+.001,.001),p(.024,.121,.008),p(.017,.124,.008),'velvet',0xe2846a,.021)
  }
 }
 model=old
}


// Quarter-sawn timber polished along the grain. A separate seed keeps the
// brushed pores and small knocks independent of clue placement.
function polish34(c,n){
 let stamp=41797;
 const ran=()=>((stamp=Math.imul(stamp,1664525)+1013904223>>>0)>>>9)/8388608;
 c.save();
 c.globalAlpha=.16;c.drawImage(images.workshop,638,15,432,442,0,0,n,n);
 c.scale(n/896,n/896);
 for(let i=0;i<3620;i++){
   const x=ran()*990-110,y=ran()*908-8,w=1+ran()**3*105;
   let dy=(ran()-.5)*w*.024;
   c.globalAlpha=.022+ran()*.091;
   c.lineWidth=.21+ran()*.73;
   c.strokeStyle=ran()<.82?'#241505':'#e6b07f';c.beginPath();c.moveTo(x,y);
   c.quadraticCurveTo(x+w*.71,y+dy*.82+(ran()-.5)*.8,x+w,y+dy);c.stroke()
 }
 // Hairline scratches and occasional pits below the lacquer.
 for(let i=0;i<195;i++){
   const x=ran()*896,y=ran()*896;
   const dx=(ran()-.5)*(2+ran()**5*48),dy=(ran()-.5)*(2+ran()**3*18);
   for(let j=0;j<2;j++){
    c.strokeStyle=j?'#eeb977':'#120e0a';
    c.globalAlpha=.09+ran()*.18;c.lineWidth=.46+ran()*.81;
    c.beginPath();c.moveTo(x,y+j*.91);c.lineTo(x+dx,y+dy+j*.91);c.stroke()
   }
 }
 c.restore()
}
function weather34(j,phase,dir){
 if(casting14||quad!==surfaceQuad29)return;
 const list=batch.wood,buf=list.data||list;
 const first=list.length-64;
 for(let i=0;i<6;i++){
   const p=first+12*i,joint=i===0||i===3||i===5;
   const human=(joint?1:-1)*dir>0;
   const n=j-(i===0||i===1||i===3?1:0);
   const uplift=human?phase*.31+.67:.49;
   const shine=n===5||n===4||n===7?1:n===3||n===6||n===8?.55:-.18;
   const d=(shine*.26-.063)*uplift;
   buf[p]*=1+d;buf[p+1]*=1+d*.93;buf[p+2]*=1+d*.86;
 }
}
function cleats34(x,z,seed,walnut,light){
 // A shadow fillet under the rolled top, breadboard ends, and corner
 // cleats joining the seat to the uprights. Keep the floor-level sightline.
 const X0=x-1.355,X1=x+1.355;
 for(let face of [-1,1]){
  const a=(h,t)=>[X0,h,z+.152+(h-.42)*.085+face*t];
  const b=(h,t)=>[X1,h,z+.152+(h-.42)*.085+face*t];
  quad(a(1.019,.044),b(1.019,.044),b(1.019,.077),a(1.019,.077),'wood',0x7d6250,.015,seed+2.25,.04,seed,0);
  quad(a(1.016,.077),b(1.016,.077),b(1.037,.081),a(1.037,.081),'wood',walnut,.018,seed+2.25,.019,seed,0);
  const xC=x+face*1.352;
  const p=(u,v,r)=>[xC-face*u,v,z+.152+(v-.42)*.085-.043-r];
  const h=[.566,.991];
  let prev;
  for(let [u,r,col] of [[-.007,0],[.03,.024,0xb49675],[.043,.021,light],[.047,.004,0x95644b],[.062,0,0x614338]]){
    const c=p(u,h[0],r),d=p(u,h[1],r);
    if(prev)quad(prev[1],d,c,prev[0],'carvedOak',col,.019,u+seed,.38,prev[2]+seed,.03);
    prev=[c,d,u]
  }
  // Mitred nosing on the foot.
  const A=x+face*1.416;
  quad([A-.082,.097,z-.288],[A+.082,.097,z-.288],[A+.078,.14,z-.289],[A-.078,.14,z-.289],'wood',light,.014,.134,.09,.007,.031);
  if(z<11.8) {
   // Cap the exposed end grain of the shelf once it leaves the stile.
   const lip=z+.337;
   const P=(d,y)=>[x+face*(1.357+d),y,lip];
   quad(P(-.018,.585),P(.019,.585),P(.018,.65),P(-.025,.65),'carvedOak',walnut,.014,.06,.148,.02,.08);
  }
  // Restrain the position of screw heads to the true sill plane.
  if(!lower31){
   for(let s of [-1,1]){
    let cx=xC-face*.074,cz=z+(s<0?-.177:.078);
    rod([cx,.396,cz],[cx,.389,cz],.011,.008,'brass',0x7a6648,.016,7)
   }
  }
 }
}
// A physically recessed carved panel generated once from the source relief.
// Keep the boundary flush against the stepped inner bead, even side-on.
let block34;
function blockPrint34(){
 const n=lower31?10:17,S=120;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=S;
 const c=canvas.getContext('2d',{willReadFrequently:true});
 c.drawImage(images.relief17,4,631,619,619,0,0,S,S);
 const pix=c.getImageData(0,0,S,S).data;
 block34=Array.from({length:n+1},(_,j)=>Array.from({length:n+1},(_,i)=>{
   const u=i/n,v=j/n;
   let val=0;
   for(let p=-2;p<=2;p++)for(let q=-2;q<=2;q++){
     const a=4*(clamp(Math.round(u*S)+p,0,S-1)+S*clamp(Math.round(v*S)+q,0,S-1));
     val+=(pix[a]*.6+pix[a+1]*.4)/25
   }
   const d=min(i,j,n-i,n-j);
   return [u,v,.663+clamp(val/126)*.034*min(1,d*.67)]
 }));
 canvas.width=canvas.height=1;
}
function reliefDoor34(x){
 const n=block34.length-1;
 const P=(u,v)=>[x+(u-.5)*.556,.898-.61*v];
 const points=block34.map(row=>row.map(([u,v,z])=>[...P(u,v),z]));
 const normals=points.map((row,j)=>row.map((p,i)=>{
   let d=row[max(0,i-1)],f=row[min(n,i+1)],a=points[max(0,j-1)][i],b=points[min(n,j+1)][i];
   return [(d[2]-f[2])/(f[0]-d[0]),(a[2]-b[2])/(b[1]-a[1]),1]
 }));
 for(let j=0;j<n;j++){
   let a=points[j],b=points[j+1],c=normals[j],d=normals[j+1];
   for(let i=0;i<n;i++){
     quad(a[i],a[i+1],b[i+1],b[i],'acanthus',0xb69066,.02,(i+1)/n,(j+1)/n,i/n,j/n);
     normals29('acanthus',c[i],c[i+1],d[i+1],d[i])
   }
 }
}
function boothMouldings34(){
 // Raised step and projecting toe kick under the four pier bases.
 eased29(0,.001,.083,2.997,.066,1.339,'wood',0x6f5848,.012,.014);
 eased29(0,.066,.081,2.97,.057,1.322,'wood',0x9d816c,.015,.006);
 for(let i of [-1.5,-.5,.5,1.5]){
   eased29(i*.91,.038,.651,.214,.081,.235,'carvedOak',0xbba287,.019,.012);
   eased29(i*.91,2.615,.644,.226,.069,.242,'carvedOak',0xc5a587,.024,.009)
 }
 // Quirk, ogee and raised fillet run around the returns.
 let old;
 for(let [y,side,front,tint,gilded] of [
   [2.615,1.437,.487],[2.617,1.459,.728,0x806454],[2.637,1.461,.734,0xe6b37b],
   [2.65,1.472,.745,0xf6d598,1],[2.667,1.479,.749,0xfacf95,1],
   [2.686,1.476,.742,0x725440],[2.707,1.492,.758,0xd4ad86],
   [2.721,1.518,.775,0xd7b89c],[2.744,1.521,.779,0xd7b092],
   [2.768,1.501,.756,0x8e704c],[2.78,1.536,.796,0xf5c58b,1],
   [2.809,1.541,.799,0xe4b077,1],[2.817,1.526,.786,0xf6daab,1],
   [2.82,1.483,.743,0xf0c9a1],[2.838,1.483,.743,0xceaa8a]
 ]){
    const row=[[-side,y,-.572],[-side,y,front],[side,y,front],[side,y,-.572]];
    if(old)for(let k=0;k<3;k++)quad(old[k],old[k+1],row[k+1],row[k],gilded?'brass':'wood',tint,.044,k===1?2.16:.91,y*.75,0,old[k][1]*.75);
    old=row
 }
 quad(...old,'wood',0xd1ae85,.031,2.1,1.067)
}
function confessional34(){
 // Gathered velvet with a tighter pleat at each ring, a weighted hem and
 // a selvage that follows the drape. Preserve the screen when seen inside.
 const U=lower31?35:63,V=[0,.014,.031,.047,.069,.17,.41,.69,.89,.97,1];
 const point=(u,v)=>{
   const f=u*TAU*7+.32*sin(u*TAU*3+.69)+.18*cos(u*TAU+1.11)*v;
   const sweep=sin(f)+.123*sin(f*2+1.37);
   const sm=.5+.5*cos(f+1.21);
   return [(u-.5)*.65,1.176+.964*v+(.009*sm+.006*cos(4.6*u))*(1-v),.714+(.021+.011*(1-v))*sweep+.007*sin(u*12+v*3)]
 };
 const p=V.map(v=>Array.from({length:U+1},(_,i)=>point(i/U,v)));
 const n=p.map((row,j)=>row.map((a,i)=>{
   const b=row[max(0,i-1)],c=row[min(U,i+1)],d=p[max(j-1,0)][i],e=p[min(j+1,V.length-1)][i];
   return [(b[2]-c[2])/(c[0]-b[0]),(d[2]-e[2])/(e[1]-d[1]),1]
 }));
 const tint=(a,j)=>{
   const l=clamp(.65+6.6*(a[2]-.713)+.12*sin(.41+j*.28),.41,1);
   return Math.round(252*l)*65536+Math.round(222*l)*256+Math.round(214*l)
 };
 for(let j=0;j<V.length-1;j++){
  const a=p[j+1],b=p[j],n0=n[j+1],n1=n[j];
  for(let i=0;i<U;i++){
    const m=j===2?'brass':'velvet';
    const col=j===2?0xd39b59:tint(b[i],j);
    quad(a[i],a[i+1],b[i+1],b[i],m,col,.038,(i+1)/U,1-V[j],i/U,1-V[j+1]);
    normals29(m,n0[i],n0[i+1],n1[i+1],n1[i]);
  }
 }
 for(let sign of [-1,1]){
   const X=.91*sign;
   // Beaded lattice surrounds and beveled sills make the opaque inner return
   // unambiguous against the fold at eye height.
   mitre19(X,1.159,.677,.68,1.021,1,[[0,0],[.011,.025,0x877059],[.019,.029,0xe3bd8f],[.031,.001,0x543d2e]],'wood',.025);
   for(let i=-1;i<=1;i++)for(let j of [-3,0,3]){
     const x=X+.16*i,y=1.645+j*.097;
     rod([x,y,.697],[x,y,.705],.007,.005,'brass',0xbe995d,.034,6)
   }
 }
 // The thumb ring hangs from a forged escutcheon. Recess for the spindle.
 box(.254,1.015,.668,.079,.117,.079,'carvedOak',0xd1a880,.014);
 for(let h of [1.029,1.131]){
   rod([.254,h,.69],[.254,h,.713],.037,.033,'brass',0xb68746,.032,10)
 }
 box(.254,1.018,.708,.057,.118,.008,'brass',0xbf985b,.039);
 for(let h of [1.232,1.981]){
   box(-.362,h,.659,.09,.084,.061,'carvedOak',0x886047,.029);
   cyl(-.355,h,.722,.009,.088,'brass',0xdbb379,.045,7);
   for(let v of [.001,.061])box(-.355,h+v,.704,.041,.016,.042,'brass',0xb28e55,.03)
 }
}




// Add to the nave batch before sanctuary() and the static visibility bakes.
// The fittings use the existing material atlases and never touch gameplay RNG.
function architecture34(){
 const old=model;
 const metal='brass',stone='stone',dark='serpentine32',gilt=0xe5b671;

 // Pairs of gilt figures on the end plinths of the side altars, as seen
 // from the gallery in church.jpg. The four silhouettes below follow the
 // gilded carving studies in the 1254 x 1254 reredos atlas. Each station
 // describes the limits of the robe or head and the lift at the breast.
 const studies=[
  [[540,259,269],[545,251,277],[553,245,279],[563,244,282],[570,241,281],[577,246,280],[582,239,279],[589,224,272],[600,214,287],[611,209,291,.14],[620,207,298,.23],[636,200,302,.12],[653,198,301],[673,198,301],[690,194,298],[713,193,297],[735,190,299],[750,189,301],[767,200,296],[790,196,292],[808,189,292],[822,195,294],[842,197,296],[850,200,297]],
  [[566,458,464],[573,450,470],[580,445,480],[590,446,481],[597,449,482],[604,446,480],[614,432,477],[625,425,489],[635,421,502,.13],[645,420,507,.23],[655,421,510,.09],[669,440,512],[680,437,512],[700,434,503],[722,431,506],[741,432,506],[762,428,501],[781,424,495],[802,423,495],[823,425,498],[844,426,500],[851,425,500]],
  [[571,793,801],[578,785,809],[588,780,812],[596,784,811],[604,784,808],[611,782,815],[621,764,825],[628,755,829],[639,748,830,.13],[652,739,830,.24],[666,739,833,.08],[681,742,829],[700,738,826],[718,736,827],[734,744,830],[751,746,832],[768,745,830],[784,750,827],[807,750,827],[831,751,829],[847,755,829],[851,757,824]],
  [[536,989,999],[543,986,1008],[549,979,1013],[558,977,1015],[567,979,1012],[577,981,1007],[586,984,1022],[597,969,1034],[611,950,1045,.09],[625,946,1048,.23],[637,945,1050,.16],[651,945,1052],[664,959,1053],[685,951,1051],[708,949,1048],[731,959,1045],[746,965,1044],[767,957,1050],[795,960,1049],[810,957,1046],[836,957,1052],[849,960,1055]]
 ];
 function carve(which,height){
  const rows=studies[which],top=rows[0][0],foot=rows[rows.length-1],axis=(foot[1]+foot[2])*.5;
  const s=height/(foot[0]-top),turn=which<2?1:-1,front=13,N=18;
  // More meridians on the lit face. Close the back against the wall
  // with five facets, retaining the silhouette from the adjacent aisle.
  const grid=rows.map(([y,a,b,lift=0])=>{
   const t=(y-top)/(foot[0]-top),mid=(a+b)*.5,w=(b-a)*.5;
   const hem=clamp((t-.3)*4),radius=s*Math.min(36,w*.93);
   return Array.from({length:N},(_,k)=>{
    const r=PI*(k<=front?k/front-.5:.5+(k-front)/(N-front)),u=sin(r),v=cos(r);
    const wave=8*r+1.48*sin(t*4.43+which)+.49*cos(t*9.1);
    const folds=hem*(.099*sin(wave)+.08*cos(1.81*wave+.2));
    const chin=.15*Math.exp(-(((t-.093)/.045)**2+((u*turn-.54)/.28)**2));
    const relief=.34*lift+(.79*lift+chin)*Math.max(0,v);
    return [(mid-axis+w*u*(1+folds*.25))*s,(foot[0]-y)*s-.011,
      radius*((.96+folds)*v+relief)+.043*t*(1-t),
      (mid+w*u*.965)/1254,y/1254]
   })
  });
  const normals=grid.map((row,j)=>row.map((p,k)=>{
   const a=row[(k+N-1)%N],b=row[(k+1)%N],c=grid[Math.max(0,j-1)][k],d=grid[Math.min(j+1,grid.length-1)][k];
   const dx=b[0]-a[0],dz=b[2]-a[2],dy=c[1]-d[1];
   return [-dz*dy,dz*(c[0]-d[0])-dx*(c[2]-d[2]),dx*dy]
  }));
  for(let j=1;j<grid.length;j++)for(let k=0;k<N;k++){
   const l=(k+1)%N,A=grid[j-1],B=grid[j],na=normals[j-1],nb=normals[j];
   sculpt32(A[k],A[l],B[l],B[k],'highAltar',k<front?0xe7d7bd:0x92745b,.066,[na[k],na[l],nb[l],nb[k]])
  }
  // The toe of the carving is bedded in the plinth. Close the crown.
  const head=grid[0],p=[(head[0][0]+head[front][0])*.5,height,0];
  for(let k=0;k<N;k++)quad(head[k],head[(k+1)%N],p,p,metal,0xa27b54,.039)
 }
 for(const [side,z] of plan.altars)for(const sign of [-1,1]){
  const outer=z===-7||z===11,which=sign<0?(outer?0:1):(outer?3:2);
  const a=sign*(outer?.215:.141),depth=.159;
  model=[side*(6.5-depth),6.835,z+side*sign*1.29,-side*sin(a),side*cos(a)];
  // The plinth starts below the sloping cornice. Its neck and top
  // are horizontal, with a returned, water-gilt edge under each figure.
  lathe29(0,0,0,[[-.286,.226],[-.121,.226],[-.108,.258],[-.088,.259],[-.043,.219],[-.031,.247]],dark,0xacc0b6,.048,12);
  lathe29(0,0,0,[[-.031,.247],[-.018,.251],[0,.232],[.001,.001]],metal,gilt,.069,12);
  carve(which,(outer?1.39:1.324)+sign*.027)
 }
 model=null;

 // The two standards flanking the west door use removable candles.
 // Cast collars, fluting, and the scalloped drip pans stay put when the
 // taper is taken. Leave the existing pricket centre and height intact.
 for(const sign of [-1,1]){
  const x=2.11*sign,z=18.95;
  lathe29(x,0,z,[[.001,.203],[.018,.207],[.029,.19,0xf5cc81],[.044,.182],[.059,.155,0x806344],[.085,.15],[.107,.143],[.131,.109],[.138,.118,0xf8cf8e],[.159,.117],[.178,.083],[.242,.077]],metal,0xb88b57,.053,16);
  for(let n=0;n<10;n++){
   const a=n*TAU/10,X=x+cos(a)*.075,Z=z+sin(a)*.075;
   rod([X,.221,Z],[X,1.142,Z],.007,.0045,metal,0xecc888,.044,4)
  }
  lathe29(x,0,z,[[1.128,.074],[1.131,.091],[1.152,.089],[1.157,.081],[1.19,.079],[1.213,.094],[1.227,.113],[1.252,.119],[1.281,.109],[1.308,.086],[1.331,.077],[1.347,.081],[1.355,.092],[1.364,.086],[1.371,.074]],metal,0xe5bb7d,.06,14);
  lathe29(x,0,z,[[.204,.074],[.213,.089],[.223,.092],[.239,.074]],metal,gilt,.058,14);
  const lip=(k,r,y,wave=0)=>[x+r*cos(k*TAU/30),y+wave*cos(k*TAU/3),z+r*sin(k*TAU/30)];
  const pan=[[.073,1.374],[.114,1.401],[.176,1.424,.006],[.182,1.448,.006],[.174,1.453,.006],[.163,1.436,.006],[.103,1.434],[.076,1.449],[.066,1.449]];
  for(let j=1;j<pan.length;j++)for(let k=0;k<30;k++){
   const p=(n,m)=>lip(n,...pan[m]);
   quad(p(k,j-1),p(k+1,j-1),p(k+1,j),p(k,j),metal,j===4?0xffde9d:j===6?0xa58461:gilt,.086,(k+1)/10,j*.047,k/10,(j-1)*.047)
  }
 }

 // Sanded stone nosings on the two shallow steps and a bound carpet
 // return on the last riser. Tone and edge wear vary slab by slab.
 for(const [z,y,mat] of [[-12.585,.11,stone],[-12.76,.21,stone],[-13.105,.332,'velvet']]){
  const wool=mat==='velvet';
  const section=wool?[[-.029,-.002],[-.025,.006,0x764346],[-.017,.009,0xbc8079],[-.009,.008,0xe4c6bc],[-.003,.002,0xeccec1],[0,-.013,0xddb9b1]]:
   [[-.045,-.003],[-.042,.009,0x88695b],[-.036,.016,0xe2bf9e],[-.022,.02,0xc3a88d],[-.014,.019,0xf1d1b3],[-.006,.014,0xffe6c6],[.001,.004,0xffedda],[.001,-.003,0xe9d5bd],[-.003,-.018,0xd4b9a2]];
  const count=wool?1:9;
  for(let slab=0;slab<count;slab++){
   const x0=-4.97+9.94*slab/count,x1=-4.97+9.94*(slab+1)/count;
   const edge=(x,k)=>[x,y+section[k][0],z+section[k][1]];
   const u=slab*.227+z*.44;
   for(let j=1;j<section.length;j++){
    const b=wool?x1:x1-.003;
    quad(edge(x0,j),edge(b,j),edge(b,j-1),edge(x0,j-1),mat,section[j][2],.03,u+(b-x0)*.62,j*.008,u,(j-1)*.008);
    if(!wool)quad(edge(b,j),edge(x1,j),edge(x1,j-1),edge(b,j-1),mat,0x695343,.022,.03,.021)
   }
  }
 }
 model=old
}

// A section of hand-forged railing. The spikes, collars and ogees now
// have real thickness and negative space when seen along the garden path.
function wrought34(mid,w,seed){
 const iron=0x46525b,edge=0x897458,cap=0xa5946e;
 for(let j=0;j<12;j++){
  const f=(j+.5)/12,x=mid+w*(f-.5),h=1.98+.156*sin(PI*f)+.009*cos(seed*8+j);
  box(x,.557,0,.031,h-.557,.032,'plain',iron,.061);
  const n=6;
  cyl(x,h-.048,0,.038,.031,'brass',edge,.076,n,.038);
  cyl(x,h-.017,0,.035,.037,'plain',iron,.061,n,.055);
  cyl(x,h+.02,0,.055,.139,'plain',0x667277,.069,n,.002);
  const p=(u,v)=>[x+u,v,.0];
  if(j<11){
   const dx=w/24;
   for(let s of [-1,1]){
    let A=p(dx,1.26);
    for(const [a,b] of [[.33,1.337],[.87,1.406],[.89,1.492],[.50,1.519],[.29,1.481]]){
     const B=p(dx*(1+a*s),b);
     rod(A,B,.0081,.0081,'plain',iron,.065,4);A=B
    }
   }
   rod(p(dx,1.24),p(dx,1.289),.024,.018,'brass',cap,.082,6)
  }
 }
}
function roots34(trees){
 const draw=roll14(674199);
 for(const [x,z,height] of trees){
  const r=height*(height>11?(z>17.45?.032:.042):.033);
  for(let i=0;i<8;i++){
   const angle=i*TAU/8+draw()*.32,L=r*(1.9+1.66*draw()),curl=draw()-.45;
   const point=(u,k)=>{
    const t=angle+u*curl+.113*sin(5*u+i);
    const d=r*.88+L*u*(z>17.45?.34:1),spread=r*.42*(1-u*.91)*sin(k*PI/6);
    return [x+cos(t)*d+sin(t)*spread,
      -.044+(r*(.67-.65*u)+.059*(1-u))*cos(k*PI/6)-(z>17.45?.22*u:0),
      z+sin(t)*d-cos(t)*spread]
   };
   for(let a=0;a<5;a++)for(let j=-3;j<3;j++){
    const u=a*.2,v=u+.2;
    quad(point(u,j),point(u,j+1),point(v,j+1),point(v,j),'bark23',0xae9981,.049,(j+4)*.154,v,(j+3)*.154,u)
   }
  }
  for(let i=0;i<42;i++){
   const a=draw()*TAU,d=.5+draw()*1.75,X=x+d*sin(a),Z=z+d*cos(a);
   if(X<7.55&&Z> -24.2||X>24.7||Z< -31.14||Z>18.8)continue;
   const t=draw()*TAU,L=.033+.054*draw(),color=[0x865229,0x77542d,0x63412b,0x985e21,0x4a5421][i%5];
   const p=(u,v)=>[X+L*(u*cos(t)-v*sin(t)),.005+L*(.099*u*u+.058*abs(v)+.16*max(.0,u)**3),Z+L*(u*sin(t)+v*cos(t))];
   for(let s of [-1,1]){
    quad(p(-1,0),p(-.34,.476*s),p(.446,.412*s),p(1,0),'fallen34',color,.068,1,.05,.11,.73)
   }
  }
 }
}


// Coordinates are measured from the inner face of the stepped marble pier.
// Keep these independent of movable candles, progression and network IDs.
function fittings34(){
 const old=model,gold=0xf0c184,dark=0x9d775b,br='brass',N=rich34?16:9;
 for(let side of [-1,1])for(const [x,z,y] of [[4.19,-10.32,6.45],[6.06,2,5.47],[6.06,13.96,5.47]]){
  model=[side*x,y,z,0,side];
  const Z=.39;
  rod([0,-.074,-.028],[0,-.074,.042],.17,.155,br,dark,.105,N);
  rod([0,-.074,.042],[0,-.074,.058],.132,.081,br,gold,.196,N);
  const pts=[[.04,-.077],[.121,-.102],[.199,-.201],[.278,-.258],[.352,-.25],[.39,-.202],[.39,-.167]];
  for(let i=1;i<pts.length;i++){
    const [a,b]=pts[i-1],[u,v]=pts[i];
    rod([0,b,a],[0,v,u],.018,.018,br,i%2?gold:0xe9aa5d,.171,7)
  }
  lathe29(0,0,Z,[[-.287,.008],[-.271,.028],[-.242,.022],[-.226,.034],[-.214,.03],[-.181,.128],[-.164,.145],[-.147,.139],[-.126,.099]],br,gold,.195,N);
  lathe29(0,0,Z,[[-.126,.092],[-.104,.118],[-.05,.133],[-.003,.137],[.057,.128],[.087,.108],[.142,.092],[.162,.109],[.168,.101],[.167,.001]],'opal29',0xffd69a,1.42,N);
  lathe29(0,0,Z,[[.15,.095],[.166,.118],[.177,.124],[.183,.109],[.207,.08],[.219,.027],[.249,.013],[.274,.003]],br,0xd3a05f,.202,N);
  if(rich34)for(let k=0;k<6;k++){
    const a=TAU*k/6,at=(r,h)=>[r*cos(a),h,Z+r*sin(a)];
    for(const [a,b,c,d] of [[.135,-.159,.145,-.028],[.145,-.028,.137,.065],[.137,.065,.114,.166]])
     rod(at(a,b),at(c,d),.005,.004,br,gold,.24,4);
  }
  glints.push([...xf([0,0,.53]),1.96,0xffa55a,.428]);
 }
 model=null;
 if(rich34){
  // Thin printed service sheets and short devotional chains left on
  // selected padded seats. No collider or interaction is added.
  for(const [side,i,t,a] of [[1,2,.75,.19],[-1,4,1.08,-.18],[1,8,1.02,-.20],[-1,11,.93,.12],[1,14,1.09,-.13],[-1,15,.84,.17]]){
   const z=plan.pews[i],x=side*(2.849-t);
   model=[x,.599,z-.063,cos(a),sin(a)];
   const corner=(u,v)=>[u*.159,.003+.009*u*u+.011*v*v+.006*u*v+.003*sin(u*5+v),v*.222];
   for(let j=0;j<4;j++)for(let k=0;k<4;k++){
    const a=k/4,b=j/4,f=u=>u-.5;
    const A=corner(f(a),f(b)),B=corner(f(a+.25),f(b)),C=corner(f(a+.25),f(b+.25)),D=corner(f(a),f(b+.25));
    quad(A,B,C,D,'prayer34',0xfff6df,.068,a+.25,b+.25,a,b)
   }
   if(i%2===0){
    const chain=theta=>[.153+.055*cos(theta)+.013*sin(theta*2),.009,.095*sin(theta)];
    for(let k=0;k<36;k++){
     const a=chain(k*TAU/36),b=chain((k+1)*TAU/36),r=k%6?.0065:.0087;
     rod(a,b,.0013,.0013,br,gold,.126,3);
     oval(...a,r,r,r,k%6?'carvedOak':br,k%6?0x73402b:gold,.107,5)
    }
    rod([.105,.007,.023],[.055,.019,.04],.0018,.0018,br,gold,.155,5);
    box(.048,.014,.063,.008,.004,.052,br,gold,.154);
    box(.048,.014,.054,.03,.004,.008,br,gold,.154)
   }
  }
 }
 model=old
}
function service34(){
 paint('prayer34',384,544,(c,w,h)=>{
   c.fillStyle='#efe4c8';c.fillRect(0,0,w,h);
   c.globalAlpha=.16;c.drawImage(images.material17,15,7,580,588,0,0,w,h);c.globalAlpha=1;
   c.strokeStyle='#975d36';c.strokeRect(16,16,w-32,h-32);
   c.textAlign='center';c.fillStyle='#71231a';c.font='bold 22px Georgia';
   c.fillText('BAZILIKA',192,60);c.font='18px Georgia';c.fillText('Vranov nad Topľou',192,88);
   c.drawImage(images.devotional17,6,6,610,610,60,106,264,264);
   c.font='italic 20px Georgia';c.fillText('Narodenie Panny Márie',192,403);
   c.fillStyle='#453527';c.font='18px Georgia';c.fillText('Modlitba na večer',192,442);
   c.fillRect(190,459,4,39);c.fillRect(181,471,22,4)
 },false)
}
// Bell-shaped blades with a pronounced midrib, folded edges and a twisting
// tip. Normals and vein coordinates follow the blade through the entire turn.
function foliage39(){
 paint('friarLeaf',512,512,c=>{
  const random=roll14(8509);
  // A full-width wash for the pleated blades. Shape and curl come from
  // the mesh. The lower half is reserved for pinnate fronds and soil.
  for(let sp=0;sp<2;sp++){
   c.save();c.translate(sp*256,0);c.beginPath();c.rect(0,0,256,256);c.clip();
   const g=c.createLinearGradient(0,0,256,3);
   for(const [a,s] of [[0,'#a2a475'],[.11,'#ebefd7'],[.32,'#d7e6d9'],[.48,'#a2aa85'],[.5,'#67755d'],[.555,'#bcc2a8'],[.72,'#e1e4d7'],[.95,'#bdc9b3'],[1,'#858d73']])g.addColorStop(a,s);
   c.fillStyle=g;c.fillRect(0,0,256,256);
   for(let i=0;i<420;i++){
    const x=random()*256;
    c.lineWidth=.2+random()*1.34;c.strokeStyle=i%2?'#253f2212':'#eee7c31c';
    c.beginPath();c.moveTo(x,256);c.bezierCurveTo(x-3,154,x+2,83,x+random()*6-3,0);c.stroke()
   }
   for(let sign of [-1,1]){
    for(let i=0;i<19;i++){
     let v=i*16+12+random()*5;
     c.beginPath();c.moveTo(128,v);c.bezierCurveTo(128+sign*24,v-6,128+sign*72,v-9,128+sign*134,v-44);
     c.strokeStyle='#27381867';c.lineWidth=2.84;c.stroke();
     c.beginPath();c.moveTo(128,v-1);c.bezierCurveTo(128+sign*24,v-7.5,128+sign*72,v-10.5,128+sign*134,v-46);
     c.strokeStyle='#f6ffc888';c.lineWidth=1.21;c.stroke()
    }
    if(sp){
     for(let j=0;j<20;j++){
      const x=128+sign*(103+random()*23);
      c.fillStyle='#ffdf757c';c.beginPath();c.moveTo(x,256);c.bezierCurveTo(x-sign*6,186,x-sign*12,60,x-sign*random()*21,0);c.lineTo(x+2,0);c.fill()
     }
    }
   }
   const shade=c.createLinearGradient(0,0,0,256);
   for(let [d,t] of [[0,'#ffec8939'],[.055,'#b7d08b10'],[.44,'#efffff16'],[.72,'#142d1417'],[1,'#10180dae']])shade.addColorStop(d,t);
   c.fillStyle=shade;c.fillRect(0,0,256,256);
   c.fillStyle='#ffffbdcb';c.beginPath();c.moveTo(125,256);c.lineTo(128,11);c.lineTo(132,256);c.fill();
   c.restore()
  }
  c.save();c.translate(128,256);c.lineCap='round';
  c.strokeStyle='#e7e1a9';c.lineWidth=4;c.beginPath();c.moveTo(0,254);c.lineTo(0,8);c.stroke();
  for(let i=0;i<16;i++)for(let s of [-1,1]){
   const y=25+14.1*i+2*s,dx=s*(19+88*Math.pow(sin((i+.75)*.172),.7))*(.91+.18*random()),dy=-14-10*random();
   const wash=c.createLinearGradient(0,y,dx,y+dy);
   wash.addColorStop(0,'#8e9863');wash.addColorStop(.59,i%3?'#d4e4d9':'#bccaa3');wash.addColorStop(1,'#e2dfa3');
   c.fillStyle=wash;c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(dx*.52,y-11,dx,y+dy);c.quadraticCurveTo(dx*.68,y+6,0,y+3);c.fill();
   c.strokeStyle='#4857358c';c.lineWidth=.9;c.beginPath();c.moveTo(0,y+1);c.quadraticCurveTo(dx*.63,y-2,dx,y+dy);c.stroke()
  }
  c.restore();
  c.save();c.translate(256,256);
  c.fillStyle='#37221b';c.fillRect(0,0,256,256);
  for(let i=0;i<2800;i++){
   c.fillStyle=['#a0927466','#211516dd','#6049328f','#2b1d1999','#95664264'][i%5];
   c.beginPath();c.ellipse(6+random()*246,6+random()*246,1+random()*5,1+random()*2,random()*PI,0,TAU);c.fill()
  }
  const soil=c.createRadialGradient(128,128,4,128,128,130);
  soil.addColorStop(0,'#110e0db0');soil.addColorStop(.61,'#24130000');soil.addColorStop(1,'#10100cc9');
  c.fillStyle=soil;c.fillRect(0,0,256,256);c.restore()
 },false)
}
function planter39(x,y,z,r,h,clay,cream){
 // Shaded inner lip and concave collar above the actual soil, plus a catch saucer.
 const n=lower31?11:17,edge=cream?0xeed6aa:0xce8056,shade=cream?0x967f63:0x813e2d;
 lathe29(x,y,z,[[0,.814],[.051,.862],[.072,.852,edge],[.078,.704,shade],[.12,.668],[.733,.904],[.758,.958,edge],[.79,.941,shade],[.816,.989],[.963,1],[1,.968,edge],[1,.872],[.923,.85,shade]].map(([a,b,col])=>[a*h,b*r,col]),'plaster',clay,.079,n);
 // Use a continuous disk below all the shoots, with one UV island for the loam.
 const v=(a,d)=>[x+r*d*cos(a),y+h*.93,z+r*d*sin(a),.75+.248*d*cos(a),.75+.248*d*sin(a)];
 for(let j=0;j<n;j++){
  const a=TAU*j/n,b=TAU*(j+1)/n;
  const m=v(0,0);
  sculpt32(v(a,.87),v(b,.87),m,m,'friarLeaf',0xf3dec9,.046)
 }
}
function leaves39(x,y,z,S,seed,species){
 const r=roll14(seed*9511+98231),fern=species===2,sword=species===1,compact=lower31||!rich34;
 const count=(compact?15:21)+(sword?6:0),steps=compact?5:8;
 const colors=fern?[0x608139,0x829e4e,0x3b7638,0x468046]:sword?[0x679255,0x859d52,0x7b923d,0x528965]:[0x45734a,0x3f7137,0x548442,0x426e43];
 const origin=r()*TAU;
 // Older outer leaves droop over the rim. New leaves uncurl near the crown.
 for(let i=0;i<count;i++){
  const t=(i+.45)/count,a=origin+i*2.399963+r()*.29,cs=cos(a),sn=sin(a);
  const reach=fern?.58-.34*t:sword?.449-.326*t:.49-.37*t;
  const length=(fern?.692:sword?1.09:1.04)*(.53+.47*t)*(.81+.24*r());
  const height=length*(fern?.82:sword?.96:.92);
  const spread=reach*(.86+.25*r()),fall=fern?.45*(1-t):sword?.113*(1-t):.363*(1-t);
  const twist=1.75*r()-.845,sway=r()*.22-.105;
  const half=(fern?.107:sword?.042:.098)*(.66+.51*r())*(1-.18*t);
  const point=(u,k)=>{
   const shape=sword?(.385+.66*sin(PI*u)**.8)*(1-.97*u**6):(.035+.965*(sin(PI*u)**.72))*(1-.76*u**5);
   const v=k*half*(fern?1:shape)*(1+.036*sin(23*u+a));
   const roll=twist*(.48+u)+.14*sin(6*u+a),side=v*cos(roll)+sway*sin(PI*u)*u;
   const d=.057+spread*(.142+u*(1-.142))+.039*sin(PI*u);
   const root=sword?.05:fern?.21:.188;
   const h=height*(root+(1-root)*u)-fall*u*u+.035*sin(PI*u)+abs(v)*.36+v*sin(roll)+.0035*sin(14*u+a)*u;
   const offset=sn*d+cs*side;
   return [x+S*(cs*d-sn*side),y+S*h,z+S*(offset<0?.74*offset:offset)]
  };
  const b=point(0,0);
  rod([x+S*.054*cs,y-S*.014,z+S*.054*sn],b,S*.006,S*.004,'plain',0x4f693a,.051,3);
  const col=colors[i%4],start=sword?.5:0,band=fern?.5:0;
  let previous;
  for(let j=0;j<=steps;j++){
   const u=j/steps,v=band+.492-.483*u;
   const row=[-1,0,1].map(k=>{
    const p=point(u,k),b=point(Math.max(0,u-.023),k),e=point(Math.min(1,u+.023),k);
    const n=norm([0,0,0],e.map((v,i)=>v-b[i]),point(u,k+.1).map((v,i)=>v-p[i]));return {p,n}
   });
   if(previous)for(let k=0;k<2;k++){
    const L=row[k],R=row[k+1],A=previous[k+1],B=previous[k];
    quad(L.p,R.p,A.p,B.p,'friarLeaf',col,fern?.114:.096,start+.25+.241*k,v+.483/steps,start+.009+.241*k,v);
    normals29('friarLeaf',L.n,R.n,A.n,B.n)
   }
   previous=row
  }
 }
 // Pale spathes wrapping a golden spadix among the broad lanceolate leaves.
 if(species===0)for(let j=0;j<3;j++){
  const angle=origin+2.32*j,cs=cos(angle),sn=sin(angle),face=angle+j*.86-.29;
  const p=(u,v)=>{
   const width=.055*u*(.026+.974*sin(PI*v)**.655),d=.166+.085*v+.027*u*u*sin(PI*v)+.023*sin(PI*v);
   return [x+S*(cs*d-sin(face)*width),y+S*(.682+.092*cos(angle)+.163*v),z+S*(sn*d+cos(face)*width)]
  };
  const stem=p(0,0);
  rod([x,y,z],stem,S*.005,S*.003,'plain',0x729344,.07,3);
  rod(stem,[stem[0]+S*cs*.073,stem[1]+S*.083,stem[2]+S*sn*.073],.01*S,.006*S,'plain',0xe8c75c,.091,5);
  for(let j=0;j<5;j++)for(let k=-1;k<=0;k++){
   let l=j/5,b=(j+1)/5;
   quad(p(k,b),p(k+1,b),p(k+1,l),p(k,l),'friarLeaf',0xfffdee,.125,.25+k*.241+.241,.492-.483*l,.25+k*.241,.492-.483*b)
  }
 }
}
function bouquet39(x,y,z,seed){
 if(!casting14)posy41(x,y+.288,z,x<0?-1:1,.685,4,seed)
}

// The walls, door centres and glass remain the datum for all these meshes.
// Swept profiles have consistent texture scale along the run, including returns.
function sweep35(n,section,point,mat='plaster',e=.04,du=.12){
 let prev;
 for(let i=0;i<=n;i++){
  const row=section.map(([a,b])=>point(i/n,a,b));
  if(i)for(let k=1;k<row.length;k++){
   const [a,b,col,m]=section[k],L=section[k-1],s=.73*hypot(a-L[0],b-L[1]);
   quad(prev[k-1],row[k-1],row[k],prev[k],m||mat,col,e,du*i,.17+s,du*(i-1),.17)
  }
  prev=row
 }
}

// Each rectangular bay is cut from two intersecting elliptical barrels.
// Split the ribs at the boss, with the wide end bedded in the impost.
function groins35(w,length,stations,tone){
 const breaks=[-length/2,...stations.slice().sort((a,b)=>a-b),length/2];
 const W=w/2;
 for(let b=1;b<breaks.length;b++){
  const lo=breaks[b-1],hi=breaks[b],D=(hi-lo)*.5,Z=lo+D;
  const little=D<.95;
  const rise=(u,v)=>{
   let a=u*u,t=v*v,span=little?a:.92*min(a,t)+.08*max(a,t);
   return 3.47+.625*sqrt(max(0,1-span))
  };
  const n=7,rows=[];
  for(let j=-n;j<=n;j++){
   const row=[],v=sin(PI*j/(2*n));
   for(let i=-n;i<=n;i++){
    const u=sin(PI*i/(2*n)),h=rise(u,v),dx=(rise(u+.001,v)-rise(u-.001,v))*500/W,dz=(rise(u,v+.001)-rise(u,v-.001))*500/D;
    row.push([u*W,h,Z+v*D,u*W*.43,(Z+v*D)*.43,[dx,-1,dz]])
   }
   rows.push(row)
  }
  for(let j=0;j<2*n;j++)for(let i=0;i<2*n;i++){
   const p=[rows[j][i],rows[j][i+1],rows[j+1][i+1],rows[j+1][i]];
   if((i<n)!==(j<n))p.push(p.shift());
   sculpt32(...p,'plaster',tone,.047,p.map(q=>q[5]))
  }
  if(little)continue;
  crossRibs35(0,Z,W,D,rise,false);
  lathe29(0,3.966,Z,[[0,.001],[.001,.115],[.016,.138],[.029,.146,0xb19069],[.048,.169],[.059,.197],[.089,.204],[.142,.232]],'plaster',0xe8cda5,.051,12)
 }
}
function crossRibs35(x,z,W,D,height,cut){
 const length=hypot(W,D),section=[[-.103,.033],[-.086,-.041,0xc0a37f],[-.048,-.052,0xf1dfc5],
  [-.026,-.086,0xd4b488],[.026,-.086,0xf3dcbb],[.048,-.052,0xd2af85],[.086,-.041,0xf3dfc5],[.103,.033,0xc5ac91]];
 for(const a of [-1,1])for(const b of [-1,1]){
  let end=.993;
  if(cut&&a===1&&b===1)end=Math.min(end,Math.max((-7.03-x)/W,(-10.035-z)/D)+.011);
  const point=(t,u,h)=>{
   const r=end*sin(.5*PI*t),w=u*(.87+.28*r);
   const dx=r*W-w*D/length,dz=r*D+w*W/length;
   return [x+a*dx,height(dx/W,dz/D)+h,z+b*dz]
  };
  sweep35(9,section,point,'plaster',.049,length*.056)
 }
}
function vestryRibs35(x,z,w,d,y,r,cut,roll){
 const old=model;model=null;
 crossRibs35(x,z,w,d,(u,v)=>y+r*roll(u,v),cut);
 lathe29(x,y+r,z,[[-.128,.001],[-.122,.144],[-.102,.157],[-.086,.16],[-.071,.216],[-.054,.227],[-.013,.228],[.04,.245]],'milk32',0xead8b9,.049,16);
 model=old
}

// The arch carries its own soffit, dressed stone voussoirs and a tapered
// central key. Both faces return into the plaster above the opening.
function pier35(w,alt){
 const W=w*.5,profile=[[-.075,.069],[-.07,.15,0xc4a788],[-.052,.167,0xffe6bf],[-.026,.166,0xd6b180],
  [-.013,.146,0x806248],[.006,.17,0xe6c9a8],[.101,.17,0xe0c7a4],[.12,.148,0xb49071],
  [.137,.195,0xe1b790],[.153,.201,0xffe8c1],[.181,.119,0xd4b590]];
 const p=(a,d,v)=>[(W-.065+d)*cos(a),2.72+(1.116+d)*sin(a),v];
 const n=21;
 for(let j=0;j<n;j++){
  const A=j*PI/n,B=(j+1)*PI/n;
  quad(p(A,-.075,-.069),p(B,-.075,-.069),p(B,-.075,.069),p(A,-.075,.069),'stone',0xd3b998,.043,.19,.087);
  for(let side of [-1,1]){
   const T=.117*side,a=p(A,-.016,T),b=p(B,-.016,T);
   quad(a,b,[b[0],4.117,T],[a[0],4.117,T],'plaster',0xe6d6c1,.029,(j+1)*.178,.44,j*.178,0);
   const key=j===10,depth=key?.052:.005*(j%3);
   const pt=(t,r,d)=>p(A+t*(B-A),r+(key?r*.15-.02:0),side*(d+depth));
   const bands=key?[[-.075,.076],[-.086,.167,0xc69e72],[-.061,.193,0xf5dfb9],[.193,.193,0xe7c69a],[.217,.164,0xffe6bf],[.216,.058,0xb2845b]]:profile;
   sweep35(1,bands,pt,'stone',.047,.138);
   for(const t of [0,1])quad(pt(t,bands[0][0],.083),pt(t,bands[0][0],.174),pt(t,bands.at(-1)[0],.188),pt(t,bands.at(-1)[0],.081),'stone',0x937558,.03,.19,.068)
  }
 }
 for(const s of [-1,1]){
  const u=s*(W-.042),rock=alt?0xb4816d:0xc2a390;
  box(u,.011,0,.191,2.714,.338,'stone',rock,.048);
  const base=[[.005,.168],[.122,.168,0xa38470],[.144,.158,0xe7d2af],[.168,.147,0xcb9e75],
    [.189,.132,0xe4c3a0],[.214,.157,0xeecead],[.237,.151,0xcead89],[.28,.116,0x9e7d5e],[.311,.092,0xf6debc]];
  const top=[[2.45,.089],[2.48,.117,0xc89b6e],[2.498,.121,0xffe4bd],[2.522,.106,0x9a7454],
   [2.615,.147,0xc5a283],[2.632,.163,0xefdabb],[2.654,.159,0x97795c],[2.688,.186,0xeccba5],[2.714,.21,0xc8a380],[2.769,.21,0xf9e0be],[2.778,.075,0xb29676]];
  for(const rows of [base,top]){
   const corners=(t,h,r)=>t===0?[u+s*.093,h,-r-.066]:t===1?[u-s*r,h,-r-.066]:t===2?[u-s*r,h,r+.066]:[u+s*.093,h,r+.066];
   sweep35(3,rows,(t,h,r)=>corners(Math.round(t*3),h,r),'plaster',.05,.185)
  }
  // Sunk reeds with polished arrises along the pier face.
  const mould=[[-.162,.095],[-.142,.117,0xc8ac8a],[-.116,.123,0xf5dfc2],[-.103,.105,0x967357]];
  for(let j=0;j<3;j++){
   const k=-.102+j*.068;
   mould.push([k+.008,.12,0xffe9d1],[k+.033,.107,rock],[k+.061,.12,0xd9b89d],[k+.068,.105,0xa18160])
  }
  mould.push([.116,.123,0xefd1a8],[.142,.117,0xffdfb8],[.162,.095,rock]);
  sweep35(1,mould,(t,v,r)=>[u-s*r,.291+2.202*t,v],'stone',.047,1.121)
 }
}

// Different profiles for the deep, curved sacristy reveals and the
// straight, shallower casements set above the gallery wainscot.
function casement35(w,h,niche,x,z){
 const R=w*.5,grain=0xc39d7b,lip=0xf5dfbe;
 const roll=niche?
   [[.144,.516],[.158,.551,0xbd9d7d],[.174,.563,lip],[.186,.565,0xffeed9],[.193,.556,0xc0a482],[.212,.559,0xe6caac],[.219,.571,lip],[.248,.57,0xffecd4],[.262,.534,0xc4af97]]:
   [[.122,.317],[.137,.35,0xc0a285],[.151,.365,lip],[.17,.363,0xf6e5cf],[.188,.337,0xb09272],[.221,.341,0xe9cdab],[.237,.36,lip],[.265,.366,0xffe6c6],[.282,.32,grain],[.283,.095,0xb09d85]];
 for(const side of [-1,1]){
  const P=(u,a,d)=>[side*(R+a),-.061+(h+.134)*u,d];
  sweep35(1,roll,P,niche?'milk32':'stone',.045,1.14);
  if(!niche){
   box(side*(R+.21),-.057,.281,.185,.092,.181,'stone',0xd1b998,.052);
   box(side*(R+.216),h+.013,.245,.201,.066,.274,'plaster',lip,.045)
  }
 }
 if(niche){
  sweep35(24,roll,(u,a,d)=>[(R+a)*cos(u*PI),h+.073+(.327+a-.17)*sin(PI*u),d],'milk32',.05,.076)
 }else{
  const edge=[[.07,.228],[.076,.37,0xf6d8b7],[.108,.375,0xffefce],[.116,.335,0xb3936f],[.142,.347,lip],[.157,.387,0xe9ceb2],[.175,.388,0xfff0d7],[.182,.098,0xc8ad8c]];
  sweep35(1,edge,(u,a,d)=>[(u*2-1)*(R+.323),h+a,d],'plaster',.049,w*.49);
  for(const s of [-1,1])box(s*(R+.307),h+.073,.227,.03,.105,.27,'stone',0xd9baa2,.043);
  // Return the ledge to the adjacent wainscot. In the corridor a metal
  // tie holds the inner sash at each corner.
  const sill=[[-.181,.119],[-.148,.35,0x806248],[-.129,.362,0xaa8569],[-.124,.405,0xbb926a],[-.109,.416,0xf2cc9c],[-.066,.41,0xcaa788],[-.054,.369,0xffdeb1],[-.061,.334,0xbc956d]];
  sweep35(1,sill,(u,a,d)=>[(u*2-1)*(R+.236),a,d],'wood',.044,w*.74);
  for(const side of [-1,1]){
   box(side*(R+.218),-.159,.272,.039,.096,.266,'wood',0xb58a67,.052);
   const y=.051,X=side*(R-.135);
   box(X,y,.253,.164,.028,.011,'brass',0x886840,.062);
   box(X+.056*side,y,.254,.024,.111,.011,'brass',0xa8865d,.062)
  }
 }
}

// Three-sided door cases. The inside edge never crosses the moving leaf,
// locks, or labels. Read the actual jamb width and both wall orientations.
function upright41(g,s,d,h,path){
 // Run the UVs continuously around the moulded edges, from one piece of
 // vertical-grain oak. A matching pair of rails can use different stock.
 let u=.17+.29*s+.091*d+.346*model[0]+.163*model[2];
 for(let k=1;k<path.length;k++){
  const [a,p]=path[k-1],[b,q,c]=path[k],v=u+.98*hypot(a-b,p-q);
  const x=s*(g+a),y=s*(g+b);
  quad([x,h,d*p],[y,h,d*q],[y,.01,d*q],[x,.01,d*p],'carvedOak',c,.027,v,1.69,u,.03);
  u=v
 }
}
function portal35(w,h,arch,quiet=false){
 const g=w/2,M=arch?'stone':'wood';
 const section=quiet?
  [[.024,.125],[.037,.159,0xe4c3a2],[.069,.164,0xcfa986],[.095,.148,0x936a49],[.15,.152,0xd7b18b],[.187,.183,0xe3bd91],[.205,.179,0xf4ca9a],[.215,.096,0x745134]]:
  [[.044,.15],[.061,.192,0xf5cf9e],[.087,.197,0xdcb98d],[.113,.172,0xa47756],[.148,.19,0xe2be92],[.179,.191,0xf6ddb9],[.188,.176,0xd0a17b],[.198,.099,0x83674b]];
 for(const d of [-1,1]){
  for(const s of [-1,1]){
   if(arch)sweep35(1,section,(t,x,q)=>[(g+x)*s,t*h,d*q],M,.049,1.28);
   else upright41(g,s,d,h,section);
   box(s*(g+.116),.001,d*.149,.196,.24,.135,'stone',0xd1b29a,.053);
   box(s*(g+.116),.222,d*.155,.209,.029,.141,'stone',0xf3dbba,.049);
   if(arch)box(s*(g+.108),h-.059,d*.154,.262,.074,.164,'plaster',0xdfc2a3,.048)
  }
  if(arch){
   const arc=[[.006,.17],[.019,.203,0xffdfb1],[.039,.213,0xf1d6b1],[.064,.196,0xb68863],[.128,.201,0xe5c59f],[.149,.226,0xf6dec3],[.164,.214,0xd4b191],[.17,.095,0xa98663]];
   sweep35(20,arc,(t,r,q)=>[(g+r)*cos(PI*t),h+(.713+r)*sin(PI*t),q*d],'stone',.046,.102);
   const key=[[-.032,.176],[.001,.247,0xcdab84],[.16,.268,0xedd0a4],[.2,.224,0xffe1b4],[.202,.091,0xc19d78]];
   sweep35(1,key,(t,r,q)=>[(2*t-1)*(.09+.193*r),h+.713+r,q*d],'stone',.061,.139);
   for(const s of [-1,1])box(s*.104,h+.711,d*.174,.041,.19,.139,'stone',0xc5ab87,.046)
  }else{
   const cap=[[.011,.124],[.025,.211,0xe4ba89],[.054,.207,0xffd5a5],[.064,.175,0x8e6949],[.117,.179,0xc7956c],[.136,.221,0xf4d4a0],[.151,.23,0xd5a577],[.171,.213,0xf1ce9b],[.182,.099,0x825c40]];
   sweep35(1,cap,(t,r,q)=>[(2*t-1)*(g+.231),h+r,q*d],M,.047,1.43);
   for(const s of [-1,1])box(s*(g+.215),h+.025,d*.16,.033,.146,.11,'wood',0xae8761,.043);
   if(quiet){
    // The oak overdoor is recessed below a segmental stone cornice.
    const radius=g+.192,arch=(u,q)=>[radius*u,h+.166+.28*(1-u*u),q*d];
    for(let i=0;i<16;i++){
     const a=i/8-1,b=a+.125;
     quad(arch(a,.154),arch(b,.154),[b*radius,h+.144,.154*d],[a*radius,h+.144,.154*d],'carvedOak',0xaa8667,.041,b,.31,a,0)
    }
    sweep35(16,[[0,.121],[.007,.205,0xd7ad80],[.021,.211,0xffd19a],[.042,.193,0xb88c5d],[.063,.232,0xe6c79c],[.092,.232,0xf4d8b4],[.11,.087,0xbd9974]],
     (t,r,q)=>{const a=arch(t*2-1,q);a[1]+=r;return a},'stone',.045,.066);
    box(0,h+.197,d*.163,.021,.206,.021,'brass',0xf5d58d,.062);
    box(0,h+.319,d*.163,.139,.02,.021,'brass',0xe8c785,.067)
   }
  }
 }
}
function vestryPortal35(){
 // West face of the original sanctuary door. The control panel remains
 // accessible to its right. Recesses have their own darker stone returns.
 const rail=[[.892,.309],[.909,.343,0xbba68c],[.92,.351,0xffe9d8],[.941,.35,0xf8e3cc],[.963,.33,0x9b8162],[.977,.359,0xffefd7],[1.026,.361,0xd9c8b3],[1.04,.345,0xbfa788],[1.059,.361,0xf6dcbd],[1.094,.364,0xfff1d4],[1.113,.297,0xc5a581]];
 for(const side of [-1,1]){
  sweep35(1,rail,(t,r,q)=>[side*r,.338+t*2.444,-q],'stone',.045,1.22);
  for(const [y,w,h,r,c] of [[.33,.242,.163,.391,0xcab59c],[.493,.253,.036,.411,0xead5b6],[.528,.239,.026,.389,0xffe5bf],[2.688,.241,.045,.379,0xffe9ca],[2.732,.267,.076,.404,0xd6bda1]])box(side*1.005,y,-.294,w,h,2*(r-.294),'stone',c,.049);
 }
 sweep35(1,rail,(t,r,q)=>[(2*t-1)*r,1.888+r,-q],'stone',.047,1.07);
 const lip=[[2.955,.321],[2.974,.401,0xc5ab8d],[3.002,.418,0xf1dfbb],[3.024,.412,0xe6ceb9],[3.051,.438,0xc9a686],[3.064,.441,0xfff3d9],[3.085,.325,0xf2dabf]];
 sweep35(1,lip,(t,r,q)=>[(2*t-1)*1.188,r,-q],'stone',.051,1.26)
}

// A stucco cartouche set opposite the wall light in the long gallery.
// The Nativity painting comes from the same devotional atlas as the chapel.
function roundel35(){
 if(!images.saints23)return;
 swatch('nativity35','saints23',631,5,616,616);
 const old=model;model=[-10.55,2.185,8.29,0,1];
 const ring=(t,r,d)=>{
  const a=TAU*t,x=cos(a),y=sin(a);
  const wave=r>=.086?(.029*cos(8*a)+.027*cos(4*a))*clamp((r-.086)/.048):0;
  return [x*(.58+r+wave),y*(.603+r+wave),d]
 };
 const N=48,center=[0,0,.149,.5,.5],p=t=>[...ring(t,0,.149),.5+.486*cos(TAU*t),.5-.486*sin(TAU*t)];
 for(let j=0;j<N;j++)sculpt32(p(j/N),p((j+1)/N),center,center,'nativity35',0xdfd5c6,.065);
 const section=[[0,.146],[.013,.167,0xfdd48d,'brass'],[.028,.168,0xa97344,'brass'],[.037,.151,0x67452e,'wood'],[.056,.174,0xd7a567,'brass'],[.074,.193,0xf0cd88,'brass'],[.086,.16,0xba8a5e],[.112,.169,0xffebcf],[.14,.176,0xd8bc98],[.177,.222,0xe3cfb5],[.203,.214,0xf9e3be],[.236,.091,0xc5aa8b]];
 sweep35(N,section,ring,'plaster',.048,.053);
 for(const side of [-1,1])for(let n=0;n<5;n++){
  const a=.219+n*.248;
  leaf31(side*.022,.762,.173,.286*side*sin(a),.248*cos(a),.052,'brass',side)
 }
 oval(0,.758,.198,.064,.071,.044,'brass',0xe5b068,.054,8);model=old
}


// The new work uses the old coordinate system and collision envelope.
// Geometry is static and grouped by the engine's spatial mesh packer.

const dies37={};
function diesBuild37(){
 const atlas=images.carvings37;
 const stamps=['acanthus37','putto37','rosette37','stuccoShell37'];
 const canvas=document.createElement('canvas'),size=97;
 canvas.width=canvas.height=size;
 const c=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
 for(let k=0;k<4;k++){
   const name=stamps[k],i=k%2,j=k>>1;
   let a=i*627+4,b=j*627+4;
   swatch(name,'carvings37',a,b,618,618);
   sheen[name]=[33,1,5,1][k];
   c.drawImage(atlas,a,b,618,618,0,0,size,size);
   const v=c.getImageData(0,0,size,size).data;
   dies37[name]=(u,w)=>{
    const x=Math.round(u*(size-1)),y=Math.round(w*(size-1)),q=(x+y*size)*4;
    return (v[q]+v[q+1]*2+v[q+2])/1020
   }
 }
 canvas.width=canvas.height=1;
}
// Four dies modelled with a smooth support under a finer beaten surface.
// The heights go to zero at the jambs. Filtered derivatives steer the gloss.
function repoussee37(name,x,y,z,w,h,depth,tint,emission,budget=22){
 if(casting14)return;
 const nx=rich34?budget:3,ny=rich34?Math.max(8,Math.round(nx*h/w)):3;
 const f=dies37[name];if(!f)return;
 const g=(i,j)=>{
   const u=i/nx,v=j/ny,r=2*u-1,t=2*v-1,rad=r*r+t*t;
   let v1=f(u,v),relief=Math.max(0,1-rad);
   const foot=Math.min(1,Math.max(0,(1-Math.max(Math.abs(r),Math.abs(t)))*5));
   if(name==='putto37')relief=.86*Math.exp(-5.4*r*r-3.1*(t+.11)**2)+.32*Math.exp(-11*(t+.11+.32*r*r)**2)+.48*(v1-.635);
   else if(name==='rosette37')relief=.42*relief+.5*Math.exp(-19*rad)+.55*v1;
   else if(name==='acanthus37')relief=.19+.89*v1+.16*Math.exp(-30*r*r);
   else relief=.12+.21*relief+.85*(v1-.38);
   return [x+r*w*.5,y-t*h*.5,z+depth*Math.max(0,relief)*foot,u,v]
 };
 const rows=Array.from({length:ny+1},(_,j)=>Array.from({length:nx+1},(_,i)=>g(i,j)));
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const at=(a,b)=>rows[Math.min(ny,Math.max(0,b))][Math.min(nx,Math.max(0,a))][2];
   const r=(at(i-1,j)-at(i+1,j))*nx*.5/w;
   const t=(at(i,j+1)-at(i,j-1))*ny*.5/h;
   rows[j][i].N=[r,t,1]
 }
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
   const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],d=rows[j+1][i];
   sculpt32(a,b,c,d,name,tint,emission,[a.N,b.N,c.N,d.N])
 }
}
function atelier35(){
 diesBuild37();
 texture('vaultMadonna35',images.quadro35,false);
 texture('vaultDove35',images.dove35,false);sheen.vaultDove35=1;scans34.vaultDove35=2;
 swatch('coquille35','carvings37',4,4,618,618);
 swatch('aurum35','museum35',632,6,616,614,true);
 swatch('rouge35','museum35',5,632,616,616,true);
 swatch('stucco35','museum35',632,631,616,616,true);
 Object.assign(sheen,{vaultMadonna35:1,coquille35:4,aurum35:5,rouge35:1,stucco35:1,cosmati35:2});
 Object.assign(scans34,{vaultMadonna35:2,coquille35:7,aurum35:6,rouge35:3,stucco35:2,cosmati35:3});
 Object.assign(scans34,{rouge35:13,serpentine32:14,lawn23:15,apse23:15,court23:15,oak:16,velvet:17,silk32:17,aurum35:18,coquille35:19,marble32:20,quilt19:17});
 // Four metres of cut stone. Joint and bevel dimensions are shared with the
 // slab normal calculation. Select separate pieces of veining for each tile.
 const S=rich34?200:96,M=S*8;
 let state=44516;
 const roll=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 paint('cosmati35',M,M,c=>{
  c.fillStyle='#534338';c.fillRect(0,0,M,M);
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   c.save();c.translate((i+.5)*S,(j+.5)*S);c.scale(S,S);
   c.rotate(Math.floor(roll()*4)*PI/2);
   const v=roll(),odd=(i+j)%2;
   const slab=images.marmi37;
   const square=326+roll()*164;
   const marble=(col,row)=>c.drawImage(slab,627*col+12+roll()*(596-square),627*row+11+roll()*(596-square),square,square,-.5,-.5,1,1);
   marble(0,odd?0:1);
   c.globalAlpha=odd?.163:.135;
   c.drawImage(images.material17,6+roll()*192,10+roll()*199,410,410,-.5,-.5,1,1);
   c.globalAlpha=1;
   c.globalCompositeOperation='multiply';
   c.fillStyle=odd?(v<.22?'#aea6ab':'#c5b5b4'):(v<.22?'#e1dddb':'#fff9f9');
   c.fillRect(-.5,-.5,1,1);
   c.globalCompositeOperation='source-over';
   for(let k=0;k<4;k++){
    c.rotate(PI*.5);
    c.fillStyle='#594d41';c.fillRect(-.5,-.5,1,.0055);
    c.fillStyle=k%2?'#ffffff65':'#56473964';c.fillRect(-.5,-.494,1,.006);
    const corner=(a,b=0)=>{c.beginPath();c.moveTo(-.5+b,-.5+b);c.lineTo(-.5+a,-.5+b);c.lineTo(-.5+b,-.5+a);c.closePath()};
    c.save();corner(.207);c.clip();marble(1,0);c.fillStyle='#18192045';c.fillRect(-.5,-.5,.21,.21);c.restore();
    for(let [edge,ink,thick] of [[.205,'#382b20',.009],[.186,'#deb575',.009]]){
      c.beginPath();c.moveTo(-.5+edge,-.5);c.lineTo(-.5,-.5+edge);c.strokeStyle=ink;c.lineWidth=thick;c.stroke()
    }
    corner(.099);c.fillStyle='#120f0c77';c.fill();
    c.save();corner(.079);c.clip();marble(1,1);c.restore();
    corner(.046);c.fillStyle='#5e3530';c.fill();
   }
   c.restore()
  }
  if(rich34)walked36(c,S,8)
 });
 // Narrow scroll of nested diamonds. Every piece has a separate cut.
 sheen.listello37=2;scans34.listello37=3;
 const width=rich34?156:78,len=width*10;
 paint('listello37',width,len,c=>{
  c.scale(width,width);
  for(let i=0;i<10;i++){
   c.save();c.translate(.5,i+.5);if(i&1)c.rotate(PI);
   const piece=(a,b)=>c.drawImage(images.marmi37,627*a+9+roll()*234,627*b+6+roll()*267,341,341,-.51,-.51,1.02,1.02);
   piece(1,0);
   c.fillStyle='#181e22a9';c.fillRect(-.5,-.501,1,1.002);
   for(const [w,h,a,b] of [[.383,.505,0,1],[.325,.432,0,0],[.252,.346,1,0],[.111,.165,1,1]]){
    c.save();
    c.beginPath();c.moveTo(-w,0);c.lineTo(0,h);c.lineTo(w,0);c.lineTo(0,-h);c.closePath();
    c.strokeStyle='#3d271f';c.lineWidth=.024;c.stroke();c.clip();piece(a,b);c.restore()
   }
   for(let p of [-1,1]){
    c.fillStyle='#d5ad6a';c.fillRect(p*.398-.009,-.503,.018,1.007);
    c.fillStyle='#eedac2';c.fillRect(p*.468-.02,-.503,.04,1.007);
    c.fillStyle='#452b22';c.fillRect(-.5,-.501,1,.013)
   }
   c.restore()
  }
 })
}
function inlay35(){
 for(let n=0;n<10;n++){
  const z=-20+n*4,u=n%2?.5:0;
  quad([-1,0,z],[1,0,z],[1,0,z+4],[-1,0,z+4],'cosmati35',0xfff9f1,0,u+.5,1,u,0)
 }
}
// Local +Z points into the room. Build half-round, bellied engaged shafts
// with fluted arrises. Flute edges turn in the light as the player walks by.
function shaft35(x,z,r,base,h,deep,slices){
 const n=slices|| (rich34?54:15);
 const levels=rich34?[[0,1,0],[.016,1,.39],[.043,1,1],[.25,1.022,1],[.61,.987,1],[.935,.917,1],[.985,.91,.62],[1,.91,0]]:[[0,1,0],[.38,1.025,0],[1,.93,0]];
 function p(j,k){
  const [v,s,f]=levels[k],a=j*PI/n,groove=rich34?.5-.5*cos(a*18):0;
  const ds=groove*.081*f,d=r*(s-ds);
  const tangent=rich34?.62*f*sin(a*18):0;
  return [[x+d*cos(a),base+v*h,z+deep*d*sin(a)],[cos(a)-sin(a)*tangent,.021,sin(a)+cos(a)*tangent]]
 }
 for(let k=1;k<levels.length;k++)for(let j=0;j<n;j++){
  const [A,U]=p(j,k),[B,V]=p(j+1,k),[C,W]=p(j+1,k-1),[D,Q]=p(j,k-1);
  quad(A,B,C,D,'rouge35',j%6===3?0xe5d6c6:white,.054,.04+.91*(j+1)/n,1-levels[k-1][0],.04+.91*j/n,1-levels[k][0]);
  normals29('rouge35',U,V,W,Q)
 }
}
function order35(){
 const marble='rouge35',g='brass',cream=0xffecc9;
 for(const side of [-1,1]){
  for(const z of plan.piers.concat([-10.32,-17.48])){
   const apse=z< -10,x=apse?4.81:6.68;
   model=[side*x,0,z,0,side];
   if(rich34){pilaster37(side,z,apse);continue}
   // A narrow return keeps the new half-column within the passage line.
   const f=.351;
   shaft35(0,f,.354,1.26,5.276,.78);
   for(const [h,r,u,c,m] of [[1.094,.409,.084,0xd7b490,'stone'],[1.178,.389,.053,cream,g],[1.231,.348,.052,0xe9a583,marble],[6.489,.327,.055,cream,g],[6.544,.342,.071,0xf5c591,'plaster'],[6.604,.349,.036,0xe1b671,g]]){
    lathe29(0,h,f,[[0,r*.87],[u*.15,r*.96],[u*.45,r],[u*.77,r*.99],[u,r*.83]],m,c,.083,rich34?22:10)
   }
   // The flaring capital is genuinely curved around the pilaster.
   const N=rich34?20:9;
   const top=(j,h)=>{let a=j/N*PI,r=.35+.134*h*h;return [-r*cos(a),6.618+.74*h,.348+r*sin(a)]};
   for(let k=0;k<3;k++)for(let j=0;j<N;j++){
    const a=k/3,b=(k+1)/3;quad(top(j,b),top(j+1,b),top(j+1,a),top(j,a),'aurum35',white,.094,(j+1)/N,1-a,j/N,1-b)
   }
   for(let t of [-1,1]){
    const u=t*.403;
    if(rich34){
     rod([u,7.156,.375],[u,7.156,.569],.132,.124,g,0xca8b45,.103,13);
     const volute=k=>{const a=TAU*1.48*k/22,r=.12-.105*k/22;return [u+t*r*cos(a),7.156+r*sin(a),.578]};
     for(let k=0;k<22;k++)rod(volute(k),volute(k+1),.017,.017,g,cream,.133,5);
    }
    box(t*.418,1.19,.367,.046,5.414,.051,'plaster',cream,.058);
    box(t*.407,1.19,.394,.021,5.414,.014,g,0xba7c47,.067)
   }
   box(0,7.345,.54,1.14,.095,.643,marble,white,.069);
   box(0,7.44,.55,1.225,.059,.71,g,0xdbad72,.073);
   box(0,7.494,.541,1.29,.135,.763,'plaster',cream,.057);
   box(0,7.628,.52,1.37,.104,.844,marble,white,.068);
   if(rich34)for(let k=-4;k<=4;k++)box(.144*k,7.49,.918,.081,.134,.081,'plaster',cream,.049)
  }
  // Multifoil architraves, deeply returned at the clerestory. Keep the
  // window centres clear all the way down to the carved sills.
  for(const mid of [-7,-1,5,11]){
   model=[side*6.92,0,mid,0,side];
   const edge=[[2.47,.014],[2.46,.176,'rouge35'],[2.418,.24,'plaster'],[2.37,.262,'brass'],[2.36,.237,'plaster'],[2.285,.268,'stucco35'],[2.215,.29,'rouge35'],[2.188,.31,'brass'],[2.182,-.006,'plaster']];
   const n=rich34?34:18;
   const place=(j,k)=>{const a=j*PI/n,[r,d]=edge[k];return [r*cos(a),6.14+r*sin(a),d]};
   for(let k=1;k<edge.length;k++)for(let j=0;j<n;j++){
     quad(place(j,k-1),place(j+1,k-1),place(j+1,k),place(j,k),edge[k][2],0xffebce,.061,(j+1)*7/n,.91,j*7/n,.16)
   }
   for(let k of [-1,1]){
    box(k*2.319,5.974,.1,.326,.168,.33,'rouge35',white,.085);
    box(k*2.334,6.118,.135,.394,.058,.332,'brass',cream,.062)
   }
  }
 }
 model=null
}
function frieze35(z,r){
 // Scalloped gilded intrados. Every voussoir has its own shoulders,
 // bevels and recessed pattern. Darker joints keep the silhouette sharp.
 const count=r<6?19:25, n=rich34?4:2;
 function at(a,rim,d){return [cos(a)*(r-rim),8.8+.78*(r-rim)*sin(a),z+d]}
 for(let k=0;k<count;k++){
  const f=(j,r0,t)=>at((k+.015+.97*j/n)*PI/count,r0,t);
  const key=k===(count-1)/2;
  let R=key?.664:.51;
  for(let j=0;j<n;j++){
   const kMat=key||k%2===0?'aurum35':'stucco35';
   quad(f(j,R,.306),f(j+1,R,.306),f(j+1,R,-.306),f(j,R,-.306),kMat,white,.068,(j+1)/n,1,j/n,0);
   for(let s of [-1,1]){
    quad(f(j,R,s*.306),f(j+1,R,s*.306),f(j+1,.414,s*.344),f(j,.414,s*.344),'brass',0xe8c274,.061);
    if(key||rich34)quad(f(j,.302,s*.615),f(j+1,.302,s*.615),f(j+1,.113,s*.62),f(j,.113,s*.62),'rouge35',white,.065,1,.8,0,.2)
   }
  }
  for(const j of [0,n])quad(f(j,.419,.327),f(j,R,.306),f(j,R,-.306),f(j,.419,-.327),'plaster',0xd3a373,.052)
 }
}
function carving35(x,z,sign,phase){
 if(!rich34&&sign===Math.sign(x))return;
 const prev=model;
 model=[x+sign*.068,0,z,0,-sign];
 // Raised relief, beaded frame, medallion and turned finial on each stile.
 const wood='wood',g='brass',shade=0x92674e;
 const lip=[[.191,.141,.003],[.184,.134,.018,wood,0xd19c70],[.178,.128,.021,g,0xa67641],[.168,.118,.008,wood,shade]];
 let last;
 for(const [w,h,d,m,c] of lip){
  const rim=[[-w,.596+h,d],[w,.596+h,d],[w,.596-h,d],[-w,.596-h,d]];
  if(last)for(let k=0;k<4;k++){const l=(k+1)%4;quad(last[k],last[l],rim[l],rim[k],m,c,.031,.173,.091,.002,.071)}
  last=rim
 }
 quad(...last,'coquille35',0xf3dbbe,.052);
 const u=-sign*.173;
 rod([u,.955,.002],[u,.955,.021],.055,.052,wood,shade,.048,12);
 rod([u,.955,.021],[u,.955,.028],.049,.043,g,0xba8745,.071,12);
 oval(u,.955,.029,.028,.028,.011,g,0xffd68c,.066,6);
 if(rich34&&sign!==Math.sign(x)){
  lathe29(u,1.096,-.068,[[0,.047],[.017,.063],[.032,.06],[.044,.034],[.057,.029],[.067,.041],[.088,.054],[.11,.056],[.129,.048],[.154,.019],[.158,.006]],wood,0xbd9674,.042,10);
  cyl(u,1.121,-.068,.064,.009,g,0xdcad6f,.054,12);
 }
 model=prev
}
function ornament35(){
 order35();
 entry35();
 triumph35();
 model=null
}
function entry35(){
 for(let side of [-1,1]){
  const X=2.42*side;
  for(let k=0;k<4;k++){
   const a=k*PI*.5;
   model=[X,0,14.67,Math.round(cos(a)),Math.round(sin(a))];
   wall(0,.098,.469,.925,1.027,'rouge35',0xf3ddcc,.046);
   wall(0,1.338,.434,.767,1.043,'stucco35',white,.086);
   repoussee37('acanthus37',0,.506,.477,.69,.716,.056,0xffe6c6,.065,17);
   repoussee37('stuccoShell37',0,1.839,.443,.6,.938,.026,0xffeddb,.075,15);
   repoussee37('rosette37',0,1.019,.479,.147,.147,.018,0xf6daab,.06,9);
   for(const u of [-1,1]){
    box(u*.388,.12,.476,.057,1,.031,'brass',0xe8c08f,.053);
    box(u*.351,1.334,.454,.058,1.075,.061,'rouge35',white,.064);
    box(u*.312,1.342,.441,.017,1.015,.035,'brass',0xfcd889,.085);
   }
   for(const h of [.139,.894,1.308,2.351])box(0,h,.452,.815,.035,.086,'brass',0xe6bc82,.072);
   wall(0,.942,.474,.711,.157,'aurum35',white,.086)
  }
  model=null;
  for(let i of [-1,1])for(let j of [-1,1]){
   const x=X+i*.399,z=14.67+j*.407;
   lathe29(x,1.3,z,[[0,.079],[.054,.103],[.11,.092],[.133,.075],[.929,.074],[.95,.093],[.993,.104],[1.087,.078]],'rouge35',white,.068,rich34?14:7);
   for(let h of [1.315,1.402,2.226,2.327])cyl(x,h,z,.107,.026,'brass',0xf1bc81,.067,rich34?16:7)
  }
 }
}
function triumph35(){
 model=null;
 for(const [id,title] of [['ave35','AVE  MARIA'],['gratia35','GRATIA  PLENA']]){
  paint(id,1024,144,(c,w,h)=>{
   c.drawImage(images.museum35,7,640,604,114,0,0,w,h);
   c.fillStyle='rgba(16, 29, 42,.88)';c.fillRect(0,0,w,h);
   c.textAlign='center';c.textBaseline='middle';c.font='96px Georgia, serif';
   const gap=(w-103)/title.length;
   for(let j=0;j<title.length;j++){
    const u=51.5+gap*(j+.5),v=h*.535;
    c.lineWidth=3.1;c.strokeStyle='#150e08';c.strokeText(title[j],u+1,v+4);
    c.fillStyle='#b1773a';c.fillText(title[j],u,v+3);
    c.fillStyle='#ffe19e';c.fillText(title[j],u,v);
   }
  },false);sheen[id]=1
 }
 const n=rich34?84:44;
 const at=(a,r,d)=>[r*sin(a),8.8+.78*r*cos(a),-10.08+d];
 const profile=[[4.94,.27],[4.99,.619,'brass'],[5.049,.67,'rouge35'],[5.11,.638,'plaster'],[5.146,.709,'brass'],[5.216,.719,'brass'],[5.249,.664,'rouge35'],[5.848,.667,'stucco35'],[5.89,.733,'brass'],[5.941,.737,'brass'],[5.997,.667,'rouge35'],[6.109,.611,'plaster'],[6.17,.54,'rouge35'],[6.211,.61,'brass'],[6.314,.557,'plaster'],[6.421,.10,'rouge35'],[6.45,-.21,'plaster']];
 for(let i=1;i<profile.length;i++)for(let j=0;j<n;j++){
  const p=profile[i-1],q=profile[i],a=PI*(j/n-.5),b=PI*((j+1)/n-.5),m=q[2],r=i===7?18:8;
  quad(at(a,...q),at(b,...q),at(b,...p),at(a,...p),m,0xffedcd,.119,r*(j+1)/n,.975,r*j/n,.025);
 }
 for(let side of [-1,1]){
  const L=side<0?-1.068:.108;
  for(let j=0;j<24;j++){
   const a=L+.96*j/24,b=a+.04;
   quad(at(a,5.854,.674),at(b,5.854,.674),at(b,5.236,.674),at(a,5.236,.674),side<0?'ave35':'gratia35',white,.239,(j+1)/24,1,j/24,0);
  }
  for(const v of [1.146,1.304,1.46]){
   const [x,y,z]=at(v*side,5.56,.716);
   oval(x,y,z,.15,.166,.071,'brass',0xffd675,.19,9);
   if(rich34)for(let k=0;k<8;k++){
    const a=TAU*k/8,dx=cos(a),dy=sin(a);
    rod([x+dx*.028,y+dy*.028,z+.077],[x+.223*dx,y+.223*dy,z+.027],.031,.057,'brass',0xdeac6f,.146,6)
   }
  }
 }
 // The gilded nimbus and the deep red enamel boss are separate solids.
 const cy=13.015,Z=-9.15;
 if(rich34)keystone37(cy,Z);
 for(let j=0;j<40;j++){
  const a=TAU*j/40,dx=cos(a),dy=sin(a),r=j%2?.791:.941;
  const point=(d,u,depth)=>[dx*d+dy*u,cy+dy*d*.95-dx*u,Z+depth];
  for(let w of [-1,1])quad(point(.322,0,.026),point(.51,w*.039,-.069),point(r,0,-.064),point(.59,0,.046),'brass',j%3?0xffce6a:0xe78f43,.244)
 }
 for(const [d,r,t,m,c] of [[-.432,.487,.484,'rouge35',white],[-.008,.498,.462,'brass',0xffca71],[.049,.438,.392,'brass',0xfff1b8]]){
  rod([0,cy,Z+d],[0,cy,Z+d+(d<-.1?.434:.061)],r,t,m,c,.198,40)
 }
 oval(0,cy,Z+.058,.411,.409,.103,'rouge35',0x940d20,.257,19);
 box(0,cy-.245,Z+.166,.059,.56,.056,'brass',0xffd378,.363);
 box(0,cy+.049,Z+.166,.36,.065,.063,'brass',0xffd06a,.362)
}



// A local seed keeps mineral streaks and oxidation independent of item spawns.
function cameFinish36(){
 paint('came36',128,128,(c,w,h)=>{
  const im=c.createImageData(w,h),a=im.data;
  for(let j=0;j<w*h;j++){
   const x=j%w,y=Math.floor(j/w);
   const m=191+17*cos(x*TAU/16+.53*sin(y*TAU/32))+28*sin(j*4103.32)+11*cos(j*j*.013);
   a[j*4]=m*.93;a[j*4+1]=m*.975;a[j*4+2]=m;a[j*4+3]=255
  }
  c.putImageData(im,0,0)
 });
 sheen.came36=89
}
function glassRunoff36(c,w,h){
 let seed=3412;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 c.save();
 for(let i=0;i<164;i++){
  const x=random()*w,y=random()*h,h0=8+random()**3*136;
  c.beginPath();c.moveTo(x,y);
  c.bezierCurveTo(x+.73,y+h0*.57,x-1.6,y+h0*.33,x+random()*2-1,y+h0);
  c.lineWidth=.25+1.86*random();c.strokeStyle=i%3?'#53658116':'#080a1b33';c.stroke()
 }
 c.restore()
}

// Each sheet bows by a few millimetres. Share vertices across adjacent
// pieces while retaining a different normal at each side of a lead joint.
function glassSheet36(x,y,z,w,h,mat,tint,e,n,m,phase,top=0){
 let prev;
 const fx=TAU/w,fy=TAU/h;
 for(let j=0;j<=m;j++){
  const t=j/m,line=[];
  for(let i=0;i<=n;i++){
   const u=i/n,l=TAU*(u*1.83+t*.52)+phase,a=TAU*(t*3.13-u*.37)+phase*.48;
   const bend=.0011*sin(l)+.0017*cos(a),gx=.002*cos(l)+.00063*sin(a),gy=.00057*cos(l)-.0053*sin(a);
   const pt=[x+(u-.5)*w,y+(1-t)*h,z+bend,u,top+(1-top)*t,[-fx*gx,fy*gy,1]];
   line.push(pt);
   if(!prev||!i)continue;
   const slant=.022*sin(i*3.633+j*7.7+phase),tilt=.026*cos(i*19.7-j*3.87+phase);
   const normal=p=>[p[5][0]+slant,p[5][1]+tilt,1];
   const A=prev[i-1],B=prev[i],C=pt,D=line[i-1];
   sculpt32(A,B,C,D,mat,tint,e,[normal(A),normal(B),normal(C),normal(D)])
  }
  prev=line
 }
}

// A rolled ribbon has rounded edges, with a tighter radius on the face.
// The varying depth at each soldered joint controls what the strip reflects.
function came36(path,n,r,tint=0x5e6062){
 let last;
 for(let i=0;i<=n;i++){
  const t=i/n,P=path(t),A=path(max(0,t-.005)),B=path(min(1,t+.005));
  const dx=B[0]-A[0],dy=B[1]-A[1],s=1/max(.000001,hypot(dx,dy)),u=dy*s,v=-dx*s;
  const L=[P[0]-r*u,P[1]-r*v,P[2]],R=[P[0]+r*u,P[1]+r*v,P[2]];
  const N=[-u,-v,.73],M=[u,v,.73];
  if(i){
   quad(last[0],last[1],R,L,'came36',tint,.021,.081,t,.027,(i-1)/n);
   normals29('came36',last[2],last[3],M,N)
  }
  last=[L,R,N,M]
 }
}
function leadedLights36(x,y,z,w,h,tint,e){
 const seed=(model?model[2]:x)*3.107;
 glassSheet36(x,y,z,w,h,'leadglass',tint,e,8,29,seed);
 // Coordinates are taken directly from naveGlass(), including the traceried
 // border and iron saddle ties between sets of four rectangular lights.
 const point=(u,v,q=0)=>[x+w*(u-276)/128,y+h*(744-v)/644,z+.005+q];
 for(let j=1;j<24;j++){
  if(!(j%4))continue;
  const v=216+j*21.915;
  came36(t=>point(230+t*92,v+.14*sin(t*9+j),.0014*cos(t*7+j)),4,.0047,0x535961)
 }
 for(let i=1;i<=4;i++){
  const u=215+24.4*i;
  came36(t=>point(u+.14*sin(t*17+2*i),215+515*t,.0009*sin(t*15)),14,.0061)
 }
 for(const side of [-1,1]){
  for(const u of [46.5,60]){
   came36(t=>point(276+side*u,211+520*t),6,.006);
   came36(t=>point(276+side*u*t*(2-t),112+74*t+25*t*t+(54-u)*(1-t)),14,.0061)
  }
 }
 for(const r of [30.4,24.8,10.5])came36(t=>point(276+r*cos(t*TAU),169+r*sin(t*TAU)),28,r>30?.009:.0051);
 for(let j=0;j<12;j++){
  const a=j*PI/6;
  came36(t=>point(276+(10+15*t)*sin(a),169+(10+15*t)*cos(a)),1,.0046,0x5a5a58)
 }
 for(let j=0;j<7;j++){
  const v=216+j*87.66;
  const L=point(215,v,.014),R=point(337,v,.014);
  rod(L,R,.014,.014,'came36',0x474949,.016,7);
  for(let i of [-1,1]){
   const x=276+i*54;
   rod(point(x,v,.002),point(x,v,.036),.023,.018,'came36',0x74706b,.028,7);
   rod(point(x,v,.035),point(x,v,.039),.019,.001,'brass',0x948368,.025,7)
  }
 }
}

// A single compound profile takes the place of the two overlapping
// surrounds. Coordinates along the jamb are measured from the glazing
// rebate out to the weathered edge of the limewash.
function glazedStone36(y,z,w,h){
 const sx=w/554,sy=h/939,cx=-sx,b=y+196*sy,H=y+729*sy,r=61*sx;
 leadedLights36(cx,y+195*sy,z+.017,128*sx,644*sy,0xffffff,0);
 const seed=model[2]*1.437;
 const inner=[[-.006,.015],[.001,.043,0x563e2d],[.019,.051,0xbf9269],[.036,.058,0xdeaf7b],[.047,.048,0x67472e],[.051,.039,0x674d3a]];
 const outer=[[.295,.252],[.309,.274,0xf1dfc4],[.323,.264,0xd3b696],[.345,.233,0x916b53],
  [.378,.221,0xdfc3a0],[.412,.231,0xf0d4ae],[.439,.219,0xf7e3c1],[.494,.154,0xd0b28f],
  [.523,.137,0x987456],[.538,.154,0xe6cfb2],[.566,.151,0xe3c7a6],[.594,.106,0xc6a589],[.707,.072,0xbba087],[.744,.018,0xa68768]];
 for(const side of [-1,1]){
  for(const arch of [false,true]){
   const run=arch?1.32:H-b+.31,num=arch?6:9;
   const point=(t,a,d)=>{
    const foot=b-min(.367,.011+1.162*max(.0,a-.045));
    if(!arch)return [cx+side*(r+a),foot+(H-foot)*t,z+d];
    return [cx+side*(r+a)*(1-t*t),H+(134*t-27*t*t)*sy+a*t,z+d]
   };
   sweep35(arch?18:1,inner,point,'wood',.039,run*.61/(arch?18:1));
   sweep35(arch?18:1,outer,point,'plaster',.043,run*.61/(arch?18:1));
   // The string courses die into a single mitre at the apex. A hairline
   // mortar bed is continuous behind the bevel of every dressed stone.
   const stops=Array.from({length:num+1},(_,i)=>(i+(i&&i<num?.117*sin(i*7.713+side+seed):0))/num);
   for(let j=0;j<num;j++){
    const lo=stops[j],hi=stops[j+1],q=seed+7.13*j+side*2.7;
    const wobble=.0054*sin(q),face=.005*cos(7.7*q),wear=.003*(1.3+sin(q*14));
    const stone=[0xd9bea1,0xedd3b6,0xe1c7a9,0xc9ac91][Math.floor(2+1.99*sin(12.45*q))];
    const ash=[[.045,.04],[.059,.064,0x92755e],[.072,.075,0xd4b496],[.176,.208,stone],
     [.187,.234,0xffe6c6],[.203,.239,0xfbe0b8],[.22,.224,0x9d775a],[.239,.236,0xc7a586],
     [.253,.27,0xd3b89a],[.268,.279,0xf9dfbb],[.291,.272,stone],[.309,.243,0xae8d6a]];
    const rows=arch?[0,.036,.5,.964,1]:[0,.021,.973,1];
    let prev;
    for(let i=0;i<rows.length;i++){
     const a=rows[i],t=lo+(hi-lo)*a,end=i===0||i===rows.length-1,bevel=end?.009+wear:0;
     const row=ash.map(([r,d],k)=>{
      const s=sin(PI*k/(ash.length-1)),edge=sin(a*PI);
      return point(t,r+s*edge*wobble,d+s*(face-bevel+wear*.34*cos(8*k+q)*edge))
     });
     if(prev)for(let k=1;k<row.length;k++){
      const v0=ash[k-1][0],v1=ash[k][0];
      quad(prev[k-1],row[k-1],row[k],prev[k],'stone',end?0xb3977e:i===1?0xf9e4c4:ash[k][2],.04,t*run*.73,v1*1.63,(lo+(hi-lo)*rows[i-1])*run*.73,v0*1.63)
     }
     prev=row
    }
   }
  }
 }
 // Wide sloping sill with radiused front edge, chipped limestone and
 // undercut drip groove. The same section returns into the lower jambs.
 const seat=[[.002,.013],[-.015,.043,0x997458],[-.28,.267,0xd8c1a8],[-.296,.302,0xe6ceb0],[-.304,.358,0xffebcc],[-.318,.371,0xefd3ac],[-.347,.373,0xdebea0],[-.364,.363,0xb39174],[-.371,.341,0x8e6d55],[-.383,.333,0xc4a88e],[-.408,.342,0xf4d9b8],[-.438,.315,0xe0c2a4],[-.453,.19,0xb49278],[-.513,.133,0xdac0a6],[-.521,.024,0x967459]];
 const ledge=(t,a,d)=>{
  const wear=sin(PI*t)*(.0029*cos(41*t+seed)+.0018*sin(83*t+seed));
  const width=r+.361+.194*min(1,-a/.28);
  return [cx+width*(2*t-1),b+a+wear,z+d+wear*.64]
 };
 sweep35(14,seat,ledge,'stone',.042,.105);
 for(let side of [0,1]){
  for(let i=1;i<seat.length;i++){
   const a=ledge(side,...seat[i-1]),c=ledge(side,...seat[i]);
   quad(a,c,[c[0],c[1],z+.008],[a[0],a[1],z+.008],'stone',0xb49577,.032,.16,.058)
  }
 }
}

function casementLights36(w,h,bar,seed){
 glassSheet36(0,0,.159,w,h,'blackGlass',0xd9e8ff,.479,8,10,seed);
 // Soldered diamond quarries sit against the oak cames. The small
 // variations in the pinch of each curve are visible at arm's length.
 const P=(u,v,d)=>[w*(u/8-.5),h*(1-v/10),.164+d];
 for(let j=0;j<10;j++)for(let i=0;i<=8;i++){
  if((i+j)%2)continue;
  const strain=.036*sin(j*4.77+i*3.11+seed);
  for(let f of [-1,1]){
   if(i+f<0||i+f>8)continue;
   const line=t=>{
    const b=t*(1-t),u=3*b*(.18*(1-t)+.69*t)+t**3+strain*b;
    const v=3*b*(.53*(1-t)+.49*t)+t**3;
    return P(i+f*u,j+v,.0011*cos(PI*t))
   };
   came36(line,3,.0067,0x52585d)
  }
  if(j===0||i===0||i===4||i===8)continue;
  const at=(u,v)=>P(i+u*.066,j+v*.067,.0027);
  quad(at(-1,0),at(0,-1),at(1,0),at(0,1),'came36',0x898686,.033,.16,.17,.12,.13)
 }
 // The putty bed runs all the way around each light. A dull seam on the
 // inside edge sits between the wet glass and the varnished fillet.
 for(const sign of [-1,1])for(const upper of [false,true]){
  const x=sign*w*.25,l=w*.25-.041,lo=upper?bar+.045:.044,hi=upper?h-.047:bar-.046;
  const rim=(k,a,d)=>[x+([-1,1,1,-1][k%4])*(l+a),k%4<2?hi+a:lo-a,d];
  const bands=[[-.014,.156],[-.008,.176,0x988b74,'plaster'],[-.001,.188,0xcbbb9e,'plaster'],
    [.002,.211,0x714e39],[.012,.224,0xb69472],[.022,.231,0xd7b58b],[.026,.217,0x6a4834]];
  sweep35(4,bands,(t,a,d)=>rim(Math.round(t*4),a,d),'wood',.039,.567)
 }
}

function chapelSash36(i){
 for(const a of [-1,1]){
  const depth=a<0?-.295:-.111;
  const section=[[1.398,0],[1.407,.015,0x664c39],[1.419,.023,0xd3a675],[1.432,.027,0xffddb4],[1.454,.006,0xdcb98a],[1.474,-.012,0x8b664b]];
  sweep35(1,section,(t,x,d)=>[x*i,.812+2.655*t,depth+a*d],'wood',.047,1.413)
 }
}

function gardenLights36(x,y,depth,w,height,top){
 glassSheet36(x,y,depth,w,height,'lancet31',0xffffff,.037,5,9,x+y,top);
 for(const s of [-1,1]){
  const u=x+w*.25*s;
  came36(t=>[u+.002*sin(t*11+x),y+height*t,depth+.005],7,.006);
 }
 // Drip throat and weathered projecting hood. Water falls back from the
 // iron bar to the worn edge of the stone without a horizontal open seam.
 const section=[[-.208,.024],[-.189,.079,0x827565],[-.14,.167,0xb29d85],[-.13,.205,0xe2ceb1],[-.103,.237,0xb7a58d],[-.026,.237,0xe3d2bc],[-.011,.218,0xffebcc],[-.018,.083,0xc3b29d]];
 sweep35(1,section,(t,a,d)=>[x+(w+.5)*(t-.5),y+a,depth+d],'stone',.037,w*.62);
 for(let s of [-1,1])box(x+s*(w*.5+.237),y-.143,depth+.12,.028,.131,.224,'stone',0xb7a58a,.042)
}



// A continuous section, with the tangents split only at actual arrises.
// The V coordinate is developed length along the timber blank. A complete
// texture over each 3 mm lip used to leave bands around the turning.
function turn36(x,y,z,profile,m,col,e,n,face=false,seed=0){
 let prev,dist=seed;
 const ring=circlePoints(n),segments=[];
 let full=0;
 for(let i=1;i<profile.length;i++){
   const [a,r]=profile[i-1],[b,s]=profile[i],len=hypot(b-a,s-r)||.00001;
   full=max(full,r,s);segments.push([(b-a)/len,(r-s)/len,len])
 }
 const w=max(.083,TAU*full*.8);
 const tangent=(a,b)=>a&&a[0]*b[0]+a[1]*b[1]>.61?[a[0]+b[0],a[1]+b[1]]:b;
 const point=(a,b,c)=>face?[x+a,y+c,z+b]:[x+a,y+b,z+c];
 const normal=([u,v],[p,q])=>face?[u*p,v*p,q]:[u*p,q,v*p];
 for(let j=0;j<profile.length;j++){
   const [a,r,c,l]=profile[j],row=ring.map(([u,v])=>point(r*u,a,r*v));
   if(j){
     const tangent0=tangent(segments[j-2],segments[j-1]),tangent1=tangent(segments[j],segments[j-1]);
     const d=dist+.93*segments[j-1][2];
     for(let k=0;k<n;k++){
       quad(row[k],row[k+1],prev[k+1],prev[k],m,c??col,l??e,
          seed+w*(k+1)/n,dist,seed+w*k/n,d);
       normals29(m,normal(ring[k],tangent1),normal(ring[k+1],tangent1),normal(ring[k+1],tangent0),normal(ring[k],tangent0))
     }
     dist=d
   }
   prev=row
 }
}

// The mitres and the central floating board are sawn from different stock.
// Vary the stain at the joint. The grain stays with each separate member.
function panel36(x,b,z,w,h,depth,tint,seed,beech=false){
 let last;
 const a=min(.039,.124*w,.126*h),mat=beech?'beech':'carvedOak';
 const path=[[0,.006],[.095,.12,0x563d2e],[.23,.71,tint],[.31,.86,0xe5c6a9],[.434,.8,tint],
   [.586,.18,0x856453],[.68,.161,0x604533],[1,.62,tint]];
 for(const [f,d,col] of path){
   const t=a*f,L=x-w*.5+t,R=x+w*.5-t,A=b+t,B=b+h-t,Z=z+d*depth;
   const current=[[L,A,Z],[R,A,Z],[R,B,Z],[L,B,Z]];
   if(last)for(let k=0;k<4;k++){
     const j=(k+1)%4,v=seed+.319*k;
     if(k&1)quad(last[k],current[k],current[j],last[j],mat,col,.023,v+t,v+h*.718,v+t-.006,v);
     else quad(last[k],last[j],current[j],current[k],beech?'beech':'wood',col,.023,v+w*.849,v+t,v,v+t-.006)
   }
   last=current
 }
 quad(...last,mat,tint,.037,seed+w*.877,.5*seed+h*.762,seed,.5*seed)
}

function carving36(x,z,sign,phase){
 const old=model,inside=sign!==Math.sign(x),u=-sign*.164;
 model=[x+sign*.068,0,z,0,-sign];
 panel36(0,.448,.0006,.368,.264,.013,phase<.26?0xa78a74:0xb8a090,phase+z*.57);
 if(inside||z===plan.pews[0]||z===plan.pews[plan.pews.length-1]){
   repoussee37('acanthus37',0,.58,.0095,.303,.199,.0115,0xf3ddcc,.045,14);
   // A narrow brass fillet sits in the rebate and catches the light at grazing angles.
   for(const k of [-1,1]){
    box(k*.152,.478,.0095,.003,.204,.0027,'brass',0xe8c07e,.032);
    box(0,.579+k*.101,.0095,.307,.003,.0027,'brass',0xf3c488,.032)
   }
 }
 if(inside){
   // A flush cast washer over the bolt, within the routed edge.
   turn36(u,.951,.0002,[[0,.03],[.002,.03],[.004,.027,0x945b32],[.004,.022],[.001,.02],
     [.002,.015,0x6a4628],[.005,.014],[.006,.010],[.006,.0001]],'brass',0xc29562,.035,22,true,phase);
   const a=phase*PI+.17*z,C=cos(a),S=sin(a);
   const p=(s,d)=>[u+s*C-d*S,.951+s*S+d*C,.0065];
   quad(p(-.008,-.0012),p(.008,-.0012),p(.008,.0012),p(-.008,.0012),'plain',0x543520,.026);
   // Only the two terminal benches of a bank have a turned end cap.
   if(z===plan.pews[0]||z===plan.pews[plan.pews.length-1]){
     turn36(-sign*.188,1.093,-.068,[[0,.047],[.017,.053],[.021,.053],[.025,.049],[.026,.041],
       [.029,.038],[.034,.036],[.04,.037],[.046,.042],[.054,.046],[.065,.047],[.073,.046],
       [.081,.043],[.09,.035],[.096,.026],[.1,.014],[.101,.00001]],'carvedOak',0xc6b09b,.025,30,false,phase)
   }
 }
 model=old
}

function stile36(point,rows,tint,offset){
 const last=rows.length-1,paths=[[],[0],[0]];
 for(let k of [1,2])for(let i=1;i<=last;i++){
   const a=rows[i-1],b=rows[i];
   paths[k].push(paths[k][i-1]+hypot(a[0]-b[0],a[k]-b[k]))
 }
 const t=last,HP=paths[1][t],HQ=HP+rows[t][2]-rows[t][1];
 paths[2]=paths[2].map(d=>HQ+paths[2][t]-d);
 function side(i,k,b=0,t=0){
   if(i===last)return [b*t,1,0];
   const a=rows[max(0,i-1)],c=rows[min(last,i+1)],d=hypot(c[k]-a[k],c[0]-a[0]),s=k===1?-1:1;
   return [b*t,(a[k]-c[k])*s/d,(c[0]-a[0])*s/d]
 }
 for(let i=1;i<=last;i++)for(let k of [1,2]){
   const L=offset+paths[k][i-1],H=offset+paths[k][i],m='carvedOak';
   quad(point(i,k,-1),point(i,k,1),point(i-1,k,1),point(i-1,k,-1),m,tint,.017,offset+.111,L,offset,H);
   normals29(m,side(i,k,-1,.21),side(i,k,1,.21),side(i-1,k,1,.21),side(i-1,k,-1,.21));
   for(let b of [-1,1]){
     const a=point(i,k,b),c=point(i-1,k,b);
     const U=offset+(b>0?.111:0);
     quad(a,point(i,k,b,true),point(i-1,k,b,true),c,m,tint,.02,U+.015*b,L,U,H);
     normals29(m,side(i,k,b,.375),side(i,k,b,2),side(i-1,k,b,2),side(i-1,k,b,.375))
   }
 }
 const cap=(b,r)=>[b*r,1,0];
 for(let b of [-1,1]){
   const U=offset+(b>0?.111:0);
   quad(point(t,1,b),point(t,1,b,true),point(t,2,b,true),point(t,2,b),'carvedOak',tint,.02,U+.015*b,offset+HQ,U,offset+HP);
   normals29('carvedOak',cap(b,.375),cap(b,2),cap(b,2),cap(b,.375))
 }
 quad(point(t,1,-1),point(t,1,1),point(t,2,1),point(t,2,-1),'carvedOak',tint,.017,offset+.111,offset+HQ,offset,offset+HP);
 normals29('carvedOak',cap(-1,.21),cap(1,.21),cap(1,.21),cap(-1,.21))
}

function settled36(x,z,span,offset,s,t,phase,tint){
 // Keep the seat at the original 598 mm where it holds a key or missal.
 const row=plan.pews.indexOf(z+.07),paper=[2,4,8,11,14,15].includes(row);
 const point=(u,v)=>{
   const a=.5+.5*cos(u*10*PI+phase*.746),w=u*(1-u)*4;
   const h=v*(1-v)*4;
   return [x+span*(2*u-1),.598-.0047*h*w*(a+.36)*((paper||abs(u-.5)>.301)?.08:1),
           z-.144+v*.295]
 };
 let prev;
 for(let j=0;j<=4;j++){
   const line=[],v=j*.25;
   for(let i=0;i<=24;i++){
     const u=i/24,p=point(u,v);
     p.n=norm(p,point(u,v+.0001),point(u+.0001,v));line.push(p);
     if(j&&i){
       const A=prev[i-1],B=prev[i],C=p,D=line[i-1];
       quad(A,B,C,D,'velvet',tint,.013,offset+2.2*u,mix(s,t,v),offset+2.2*(u-1/24),mix(s,t,v-.25));
       normals29('velvet',A.n,B.n,C.n,D.n)
     }
   }
   prev=line
 }
}

function pressPull36(n,w){
 const u=-n*(w*.5-.073);
 for(let h of [1.035,1.149]){
   turn36(u,h,.022,[[0,.016],[.003,.018],[.006,.017],[.008,.01],[.018,.008],[.041,.008]],
      'brass',0x9e7546,.061,10,true);
   box(-n*.019,h,.022,.03,.046,.006,'brass',0x876b46,.061)
 }
 turn36(u,1.021,.063,[[0,.0001],[.002,.01],[.005,.011],[.013,.011],[.022,.008],
    [.12,.008],[.129,.011],[.137,.011],[.14,.01],[.142,.0001]],'brass',0xd6ac6a,.09,10);
 if(n===1){
   const h=.992;
   turn36(u,h,.022,[[0,.015],[.004,.016],[.007,.014],[.008,.0001]],'brass',0xad8a5b,.061,10,true);
   wall(u,h-.0012,.0307,.017,.0024,'plain',0x342721,.016)
 }
}
function pressLeaf36(x,b,z,w,h,sign,dark){
 const aged=dark?0xa2856e:0xe6ceb3,offset=x*.796+z*.048+model[2]*.419;
 const width=w-.179;
 if(width<.124)return;
 if(h>1.3){
   panel36(x,b+.09,z,width,.718,.015,aged,offset,true);
   panel36(x,b+.923,z,width,h-1.024,.016,aged,.17+offset,true)
 }else{
   panel36(x,b+.084,z,width,h-.168,.015,aged,.45+offset,true)
 }
 // The fine fillet is part of the leaf and swings with the existing pivot.
 box(x-sign*(w*.5-.014),b+.012,z+.001,.009,h-.024,.004,'beech',dark?0x866447:0xb38a5f,.033)
}
function bevelPress36(x,w,h,body){
 const hasTop=h>1.8;
 if(hasTop){
   const Z=.408;
   const profile=[[h-.078,Z-.045],[h-.061,Z+.003,0x806344],[h-.047,Z+.006,body],[h-.039,Z+.018,body],
      [h-.03,Z+.026,0xf5dfbd],[h-.021,Z+.028,body],[h-.018,Z+.017,0x705038],
      [h-.013,Z+.029,0xe6c6a9],[h,Z+.029,body],[h+.001,Z-.041,body]];
   for(let j=1;j<profile.length;j++){
    const [a,p]=profile[j-1],[b,q,c]=profile[j],v=x+h*.81,left=x-w*.499,right=x+w*.499;
    quad([left,b,q],[right,b,q],[right,a,p],[left,a,p],'beech',c,.041,v+w*.7,a,v,b);
    for(let k of [left,right])quad([k,b,.34],[k,b,q],[k,a,p],[k,a,.34],'beech',c,.039,.334,b,.265,a)
   }
 }
 for(let side of [-1,1]){
   const X=x+side*(w*.5-.017);
   box(X,.136,.395,.022,h-.218,.011,'beech',body,.049);
   box(X+side*.013,.136,.398,.006,h-.218,.008,'beech',0x907359,.035)
 }
 box(x,.039,.346,w-.096,.019,.016,'beech',0x7d6142,.023)
}
function cupPlate36(x,y,z){
 // Three forms have the same maximum extents as their original collider.
 const j=Math.round(abs(x/.337+z*13+y*3+model[2]*7))%3;
 const a=j===0?.73:j===1?.92:1,b=j===0?.015:j===1?-.012:0;
 const c=j===1?0xd4cabe:j===0?0xc68a42:0xeac381;
 const bowl=[[0,.098],[.006,.099],[.009,.096],[.012,.084],[.021,.078],[.027,.058],
  [.036,.041],[.048,.027],[.059,.022],[.067,.014],[.086,.014],[.091,.02],
  [.095,.032],[.102,.037],[.111,.036],[.119,.029],[.124,.016],[.149+b,.016],
  [.155+b,.028],[.162+b,.027],[.181+b,.046*a],[.194+b,.058*a],[.218,.069*a],
  [.251,.077*a],[.298,.081*a],[.303,.083*a],[.306,.083*a],[.31,.081*a],[.31,.078*a],
  [.299,.077*a],[.242,.073*a],[.218,.064*a],[.191+b,.048*a],[.176+b,.00001]];
 for(let i=1;i<bowl.length;i++){
   const inner=i>27,rim=[2,10,14,18,25,26].includes(i);
   bowl[i].push(inner?0x965c2d:rim?0xf9d89d:c,inner?.034:rim?.138:.086)
 }
 turn36(x,y,z,bowl,'brass',c,.081,18,false,x*.137)
}
function folds36(x,y,z,s,i,color){
 // A folded edge is rounded. The other end exposes two pressed layers.
 const delta=.027*sin(16*x+3*z+.913*i),p=(u,v,t)=>{
   let k=u*(.499*s-.004*t*t),h=y+.0145+.014*t+.0013*cos(5.61*u+i);
   return [x+k+delta*v,h,z+v-delta*k]
 };
 let prev;
 for(let j=0;j<=4;j++){
   const a=PI*j/4,W=.134+.015*sin(a),h=cos(a),row=[];
   for(let n=0;n<=4;n++){
     const u=n*.5-1,P=p(u,W,h);row.push(P);
     if(j&&n){
       quad(prev[n-1],prev[n],P,row[n-1],'friarLinen',color,.066,n*.12,j*.018,(n-1)*.12,(j-1)*.018);
       const A=[0,cos(a-PI/4),sin(a-PI/4)],B=[0,cos(a),sin(a)];
       normals29('friarLinen',A,A,B,B)
     }
   }
   prev=row
 }
 for(let q of [-1,1]){
   for(let n=0;n<4;n++){
     const u=n*.5-1;
     quad(p(u,-.142,q),p(u+.5,-.142,q),p(u+.5,.134,q),p(u,.134,q),'friarLinen',color,.06,u*.22+.11,.39,u*.22,.115)
   }
   for(const v of [-1,0])quad(p(q,-.142,v),p(q,.134,v),p(q,.134,v+.92),p(q,-.142,v+.92),'friarLinen',color,.032,.3,.026,.1,.019)
 }
 quad(p(-1,-.142,1),p(1,-.142,1),p(1,-.142,-1),p(-1,-.142,-1),'friarLinen',color,.036,.42,.04)
}

// Tiny edge losses are painted only once, at the resolution of each plate.
// Neither these edge chips nor the fine hairlines affect the gameplay seed.
function walked36(c,S,n){
 let r=712321+n;
 const next=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296);
 c.save();c.scale(S,S);c.globalAlpha=1;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   c.save();c.translate(i+.5,j+.5);
   c.beginPath();c.rect(-.5,-.5,1,1);c.clip();
   for(let f=0;f<4;f++){
     c.rotate(PI*.5);
     for(let q=0;q<10;q++){
       const x=next()*.95-.48,d=.006+.019*next()**4,w=.008+.047*next()**3;
       if(n===8&&abs(x)>.23)continue;
       c.fillStyle=q%3?'#3f29175b':'#79675263';
       c.beginPath();c.moveTo(x,-.499);c.lineTo(x+w*.16,d-.501);
       c.lineTo(x+w*.7,d*.65-.498);c.lineTo(x+w,-.498);c.fill();
       if(q%2){c.lineWidth=.004;c.strokeStyle='#ffefbe55';c.stroke()}
     }
   }
   for(let k=0;k<8;k++){
     const x=next()-.5,y=next()-.5,a=next()*TAU,r=.037+.364*next()**5;
     c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+.34*r*cos(a+.121),y+.34*r*sin(a+.121),x+r*cos(a),y+r*sin(a));
     c.lineWidth=.0011+.0033*next();c.strokeStyle=k%2?'#3621114a':'#ffe6b452';c.stroke()
   }
   c.restore()
 }
 c.restore()
}



// A raised ridge with a rolled lip. Sweep in the local XY plane with
// perspective depth supplied by the path. UV distance follows the curve.
function coil37(path,n,w,m='brass',light=0xecc173,dark=0x9b622f){
 const rail=[[-1,-.38],[-.836,.08],[-.437,.42],[.112,.549],[.524,.46],[.86,.161],[1,-.364]];
 let prev,travel=0,old;
 for(let j=0;j<=n;j++){
   const t=j/n,p=path(t),L=path(max(0,t-.002)),H=path(min(1,t+.002));
   const dx=H[0]-L[0],dy=H[1]-L[1],d=hypot(dx,dy)||1;
   const c=dy/d,s=-dx/d,r=w*(p[3]??1);
   const line=rail.map(([u,z])=>[p[0]+c*u*r,p[1]+s*u*r,p[2]+z*r]);
   line.ns=rail.map(([u,z],i)=>{
     const a=rail[max(0,i-1)],b=rail[min(rail.length-1,i+1)],rise=(a[1]-b[1])/(b[0]-a[0]);
     return [c*rise,s*rise,1]
   });
   if(prev){
    const v=travel+.728*hypot(p[0]-old[0],p[1]-old[1],p[2]-old[2]);
    for(let k=1;k<line.length;k++){
      const shade=k===1||k===6?dark:light;
      quad(prev[k-1],prev[k],line[k],line[k-1],m,shade,.063,k*w*.36,v,(k-1)*w*.36,travel);
      normals29(m,prev.ns[k-1],prev.ns[k],line.ns[k],line.ns[k-1])
    }
    travel=v
   }
   prev=line;old=p
 }
}

// Each feather has a raised quill, an arched vane, and a narrow returned
// edge. The two rows overlap like the gilded wings beneath the icon.
function wing37(x,y,z,side,S,elevation){
 const a=cos(elevation),b=sin(elevation);
 function pt(u,v,d){return [x+side*S*(a*u-b*v),y+S*(b*u+a*v),z+S*d]}
 const gold=0xf5c777,shade=0xab6c35;
 for(let layer=0;layer<=1;layer++){
   const n=layer?7:11;
   for(let j=0;j<n;j++){
     const t=j/(n-1),q=layer?.754:1;
     const u0=.038+.217*t,v0=.023+.267*t;
     const u1=q*(.478+.52*t+.094*sin(t*PI)),v1=q*(-.501+.974*t+.056*sin(t*PI));
     const width=(layer?.082:.112)*(.77+.225*t);
     const curve=(u,k)=>{
       const r=width*(.036+.963*max(.001,sin(PI*u))**.61);
       const h=.169*sin(PI*u);
       const X=mix(u0,u1,u)+.123*sin(PI*u),Y=mix(v0,v1,u)+h;
       const dx=u1-u0+.386*cos(PI*u),dy=v1-v0+.531*cos(PI*u);
       const d=max(.072,hypot(dx,dy)),K=k*r/d;
       return pt(X-K*dy,Y+K*dx,.076+.124*t+.086*layer-.087*u*u+.025*sin(PI*u)
        +r*(.384-.391*abs(k)+.209*(k===.05))+.019*k)
     };
     let prev;
     const seg=layer?7:10;
     for(let i=0;i<=seg;i++){
       const u=i/seg,line=[-1,-.11,.05,.22,1].map(k=>curve(u,k));
       line.ns=line.map((v,k)=>{
         const next=line[min(k+1,4)],last=line[max(0,k-1)];
         const n=norm(last,next,curve(u<1?u+.001:u-.001,[-1,-.11,.05,.22,1][k]));
         return n[2]<0?n.map(t=>-t):n
       });
       if(i)for(let k=1;k<5;k++){
         const c=k===1?0xb78046:k===4?0xc09554:k===2?gold:0xffdd97;
         quad(prev[k-1],prev[k],line[k],line[k-1],'brass',c,.067,k*.034,i*.045,(k-1)*.034,(i-1)*.045);
         normals29('brass',prev.ns[k-1],prev.ns[k],line.ns[k],line.ns[k-1])
       }
       prev=line
     }
   }
 }
 coil37(t=>pt(.028+.728*t,.012+.542*sin(2.08*t),.195+.014*t,.85-.739*t),17,.077*S,'brass',gold,shade);
 for(let i=0;i<5;i++){
   const t=i*.21,p=pt(.049+.264*t,.089+.343*t,.239);
   leaf31(...p,side*(.124+.089*t)*S,(-.17+.162*t)*S,.051*S)
 }
}

// Gilt sheet, folded to a sharp central ridge. The smaller radiants are
// tucked behind the major points, with air between the tips.
function glory37(y,z,inner,span,count,phase,shape){
 const r=inner;
 for(let j=0;j<count;j++){
   const a=TAU*(j+phase)/count,c=cos(a),s=sin(a),v=j%3;
   const radius=shape?r*1.079/max(abs(c),1.216*abs(s)):r;
   const end=span*(v===0?1:v===1?.851:.716)*(.967+.04*cos(3*a+.48));
   const point=(u,w,d)=>[c*u-s*w,y+s*u+c*w,z+d];
   const W=(shape?1.091:.716)*PI*inner/count;
   const steps=[[radius,.72,-.03],[mix(radius,end,.26),1.28,.021],[mix(radius,end,.77),.428,.012],[end,.017,-.052]];
   let prev;
   for(const [d,b,h] of steps){
     const row=[point(d,-b*W,h),point(d,0,h+.062*b),point(d,b*W,h-.007)];
     if(prev)for(let k=0;k<2;k++){
       quad(prev[k],prev[k+1],row[k+1],row[k],'brass',k?0xb37237:0xf9cf7c,.076,.085,d,.035,d-.134)
     }
     prev=row
   }
   if(v!==0)continue;
   const d=a+PI/count,dx=cos(d),dy=sin(d),u=.88*end;
   const p=(r,q,h)=>[dx*r-dy*q,y+dy*r+dx*q,z+h];
   for(let k of [-1,1])quad(p(radius,0,-.077),p(u*.806,.049*k,-.079),p(u,0,-.054),p(u*.783,0,-.033),
        'brass',k===1?0x9d7036:0xf3cb79,.063)
 }
}

// Recessed paired scrolls on the gilt door rails, the crown of the window
// and the shoulder of each marble pedestal.
function volute37(x,y,z,sign,w,h,angle,r,material='brass'){
 const c=cos(angle),s=sin(angle);
 const path=t=>{
   const a=t*7.617,d=1-.872*t,U=d*cos(a),V=d*sin(a);
   return [x+sign*w*(c*U-s*V),y+h*(s*U+c*V),z+.733*r*sin(PI*t),1.08-.673*t]
 };
 coil37(path,23,r,material);
 const p=path(1);
 oval(...p.slice(0,3),r*.754,r*.754,r*.537,'brass',0xe1b469,.068,7)
}

function reredos37(at){
 const R=at(.213),I=at(.473),T=at(.04),G='brass',S='serpentine32',cream=0xf6d598,old=0x946435;
 // The small upper glory sits just below the cap of the lunette.
 glory37(T,-19.245,.199,.821,24,.13,false);
 turn36(0,T,-19.51,[[0,.203],[.182,.208],[.232,.244],[.267,.22],[.279,.207],[.243,.17],[.24,.001,0x6b4228]],G,cream,.074,28,true);
 for(let k=0;k<6;k++){
   const a=k*TAU/6;
   leaf31(0,T,-19.232,.139*cos(a),.143*sin(a),.054)
 }
 glory37(R,-19.269,.596,1.996,57,.041,false);
 turn36(0,R,-19.308,[[-.184,.524],[-.153,.546],[0,.553],[.068,.6],[.093,.622],[.101,.657],[.077,.68],[.071,.701]],G,0xf4cb88,.083,56,true);
 for(let j=0;j<20;j++){
   const a=TAU*j/20,x=.759*cos(a),y=R+.759*sin(a);
   oval(x,y,-19.227,.113,.109,.081,'silver41',j%3===0?0xa38f79:0xc2b7a5,.059,8);
   if(j%2===0)oval(x+.046,y+.078,-19.2,.068,.071,.061,G,cream,.058,6)
 }
 glory37(I,-19.389,.422,1.207,33,.52,true);
 // Place the icon inside an open arch with reverse curves at the shoulders.
 for(let k of [-1,1]){
   for(let j=0;j<3;j++){
     const sx=.348+.034*j;
     coil37(t=>[k*sx,mix(I-.441,I+.352,t),-19.278+.023*cos(t*PI)],3,.024,G,j?cream:old);
     coil37(t=>[k*sx*(1-t),I+.352+.183*sin(t*PI*.5)**1.747+.031*j,-19.282+.036*t],10,.024,G,j?cream:old);
   }
   volute37(k*.425,I+.357,-19.269,k,.133,.122,-1.044,.026);
   for(let j=0;j<3;j++)leaf31(k*.384,I+.449,-19.251,k*(.045+.076*j),.264-.112*j,.044);
 }
 box(0,I-.431,-19.298,.873,.053,.133,G,cream,.065);
 for(let f of [-1,1]){
   // Upper wings extend clear of the paired kneeling figures.
   wing37(3.83*f,9.375,-19.381,f,.884,-.068);
   wing37(1.948*f,8.921,-19.389,f,.724,.138);
   // Inner reveals of the curved canopy, and turned drop finials.
   const arch=t=>[f*t*1.217,I+1.346-t*t*.627+.061*sin(t*TAU),-19.386+.062*cos(t*PI)];
   for(let j=0;j<2;j++)coil37(t=>{
     const [a,b,c]=arch(t);return [a,b+.069*j-.028,c+.049-.031*j]
   },21,j?.057:.034,j?S:G,j?0xb89c6d:cream);
   for(let u of [.127,.412,.67,.91]){
     const [x,y,z]=arch(u),H=.101+.087*u;
     turn36(x,y,z,[[0,.047],[.017,.043],[.054,.031],[H-.021,.026],[H,.021],[H+.008,.006]],
         G,0xf1c688,.078,8)
   }
   coil37(t=>[1.23*f,I+.712-t*1.786,-19.401,.938-.217*t],4,.083,S,0xb6a384);
   coil37(t=>[1.202*f,I+.712-t*1.786,-19.332,.938-.217*t],4,.027);
   volute37(1.202*f,I+.709,-19.344,-f,.121,.168,.726,.034);
   // The broken pediment curls upward at the ends. Project its courses
   // out over the actual columns. The opening below remains clear.
   const rail=t=>[f*(3.073+1.606*t),8.56+.981*t-.428*sin(PI*t)+.157*cos(TAU*t),-19.208+.179*sin(t*PI)];
   const courses=[[-.326,-.158],[-.315,-.041,S,0x868379],[-.242,.003,S,0xc0ad8a],
      [-.189,.068,G,0xd4a76d],[-.148,.06,G,0xe5bd73],[-.134,.028,S,0x968673],
      [-.055,.128,S,0xcebfac],[.034,.201,S,0xeee2ca],[.067,.237,G,0xe9bc7a],[.092,.236,G,cream],[.117,.067,S,0x877668]];
   let previous;
   for(let j=0;j<=24;j++){
     const [x,y,z]=rail(j/24),row=courses.map(([h,d])=>[x,y+h,z+d]);
     if(j)for(let k=1;k<row.length;k++){
       const [h,d,m,c]=courses[k];
       quad(previous[k-1],row[k-1],row[k],previous[k],m,c,.066,j/18,h,(j-1)/18,courses[k-1][0])
     }
     if(!j||j===24)for(let k=1;k<row.length;k++)
       quad(row[k-1],row[k],[x,row[k][1],-19.718],[x,row[k-1][1],-19.718],S,0xad9981,.044);
     previous=row
   }
   // Outboard carved jamb. The gold return ends above the socle.
   const ap={x:f*4.391,z:-19.326};
   for(let j=0;j<2;j++){
     const X=ap.x+.018*f*j,Z=ap.z+.061*j;
     coil37(t=>[X+.102*f*cos(13.13*t),3.326+4.745*t,Z+.142*sin(t*PI),.64+.42*sin(t*PI)],39,.118-j*.056,j?G:S,j?0xe5bd7c:0xb4a28b);
   }
   for(let j=0;j<3;j++){
     const h=3.538+1.446*j;
     volute37(f*4.427,h+.77,-19.115,f,.194,.356,-1.74,.061);
     leaf31(f*4.488,h+.097,-19.104,f*.119,.565,.104);
     leaf31(f*4.431,h+1.126,-19.115,-f*.118,.39,.09)
   }
   volute37(3.912*f,8.196,-18.942,f,.527,.448,1.228,.092);
   volute37(1.798*f,7.777,-19.021,-f,.327,.278,1.689,.054);
   for(let j=0;j<5;j++){
     leaf31((3.661+.084*j)*f,8.094,-18.91,f*(.152-.064*j),.293+.134*sin(1.6*j),.079);
     leaf31((1.633+.081*j)*f,7.708,-19.032,f*(.076-.032*j),.172+.07*cos(1.44*j),.063)
   }
   // Water-gilt cuffs on the tall columns with a relief plaque on the base.
   for(let inner of [0,1]){
     const x=f*(inner?1.9503:3.8214),z=inner?-19.341:-19.332,top=at(inner?.357:.298),band=at(inner?.563:.543);
     for(let [y,r] of [[band-.215,.324],[band+.202,.325],[top,.316],[3.269,.343]]){
       turn36(x,y,z,[[-.032,r-.025],[-.019,r+.019],[.005,r+.023],[.019,r+.019],[.027,r-.02]],G,0xe4b370,.062,24)
     }
     for(let k of [-1,1]){
       const u=x+.267*k;
       volute37(u,top+.424,-18.933,k,.174,.189,-1.349,.051);
       leaf31(x+.079*k,top+.04,-18.999,.177*k,.402,.109);
       leaf31(x+.154*k,top+.358,-18.931,-.098*k,.225,.071);
       const X=x+k*.321;
       coil37(t=>[X+.039*k*cos(t*TAU),1.504+t*1.148,z+.245],12,.031);
       volute37(x+k*.195,2.668,z+.241,k,.193,.161,1.347,.045);
       volute37(x+k*.204,1.625,z+.245,-k,.159,.138,1.757,.047);
       leaf31(X,1.552,z+.262,k*.081,.271,.053)
     }
     turn36(x,2.135,z+.218,[[0,.233],[.022,.23],[.048,.214],[.058,.198],[.062,.182],[.025,.165]],G,0xdead6a,.053,28,true);
     for(let a of [-1,1])leaf31(x,2.055,z+.235,.133*a,.124,.053);
     leaf31(x,2.052,z+.25,.001,.198,.064)
   }
   // Tabernacle supporters emerge from the sides of each cantilever.
   const x=f*1.277;
   volute37(x,3.187,-18.964,f,.226,.139,-1.10,.047);
   for(let j=0;j<5;j++)leaf31(x+(j-2)*.044,3.028,-18.979,(j-2)*.081,.253,.061);
 }
}
function ciborium37(y,z){
 for(let s of [-1,1]){
   wing37(s*1.015,y+1.188,z+.091,s,.773,-.202);
   // Pearl-edged lobes on the socket follow the cap of the cabinet.
   coil37(t=>[s*t*.724,y+1.534+.23*cos(t*PI*.85),z+.411-.316*t*t],14,.038);
   for(let k=0;k<4;k++){
     const d=.365+.059*k;
     leaf31(s*d,y+.21,z+.393-d*.179,s*(.092+.015*k),.137+.031*k,.046)
   }
 }
}

// The nave photograph shows paired, square scagliola returns and a broad
// stepped impost. The colour of the polish varies from bay to bay.
function pilaster37(side,z,apse){
 const seed=.329*z+.19*side,cream=0xfff0d9,pink=0xecc2aa,plum=0xc99177;
 const profile=[
  [.332,.489,.489],[.426,.512,.513,pink],[.459,.509,.516,cream],
  [.493,.485,.489,plum],[.515,.489,.516,cream],[.548,.493,.528,pink],
  [.581,.477,.499,0xcca78f],[.941,.478,.495,0xffdbbd],[.964,.498,.514,0xb88872],
  [.987,.52,.553,0xe4c3ac],[1.034,.519,.559,cream],[1.065,.511,.543,0xca9185],
  [1.093,.501,.529,0xb88883],[1.106,.497,.518,cream],[1.15,.473,.492,pink],
  [1.171,.472,.486,0xc38972],[1.211,.469,.487,cream],[1.228,.45,.457,0x977164],
  [6.9,.45,.457,0xe8c0a9],[6.951,.473,.483,0x8c6450],[6.995,.49,.517,0xfde5cb],
  [7.017,.494,.531,0xc3866a],[7.038,.513,.563,0xedc4a4],[7.077,.517,.578,cream],
  [7.098,.486,.554,0xb28261],[7.147,.478,.536,0x9f7158],[7.308,.484,.531,pink],
  [7.339,.516,.568,0x9e6654],[7.362,.524,.574,cream],[7.415,.538,.592,pink],
  [7.472,.602,.686,0xe4b69d],[7.522,.633,.752,pink],[7.537,.657,.787,cream],
  [7.561,.64,.76,0xb48e75],[7.606,.661,.794,0xe5ccbb],[7.633,.679,.828,cream],
  [7.677,.681,.83,0xc89483],[7.727,.654,.801,0xb37e6b],[7.879,.673,.818,pink],
  [7.912,.644,.795,0xeecfba],[8.013,.65,.794,0xe6b69d],[8.061,.709,.859,0xdbb596],
  [8.102,.734,.895,cream],[8.174,.743,.897,0xe9b99d],[8.187,.748,.901,cream],
  [8.216,.671,.62,pink]
 ];
 let prev;
 for(let j=0;j<profile.length;j++){
   const [y,w,d,c]=profile[j];
   const p=[[w,-.026],[w,d-.127],[w-.009,d-.108],[w-.061,d-.091],[w-.071,d-.038],[w-.084,d-.013],[w-.11,d]];
   const row=p.map(([u,v])=>[-u,y,v]).concat(p.slice().reverse().map(([u,v])=>[u,y,v]));
   if(prev){
     const vertical=j===18,marble=vertical||j===7||j===26||j===38||j===40;
     const mt=vertical&&apse?'shaft':marble?'rouge35':'stone';
     const col=vertical?(apse?0xffead0:0xffe6d3):c;
     let u=seed;
     for(let k=1;k<row.length;k++){
       const A=row[k-1],B=row[k],C=prev[k],D=prev[k-1];
       const t=u+hypot(B[0]-A[0],B[2]-A[2])*.649;
       const tint=k===2||k===12?0xb78667:col;
       if(mt==='shaft'){
         quad(A,B,C,D,mt,0xffe5cb,.086,k/13,.904,(k-1)/13,.061)
       }else{
         quad(A,B,C,D,mt,tint,.071,t,seed+C[1]*.417,u,seed+A[1]*.417);
       }
       u=t
     }
   }
   prev=row
 }
 // Cast shell and two rolled leaves set into the marble impost.
 // The ribs taper away from the bead and turn back under the cornice.
 if(!casting14){
   const cap='plaster',gold='brass';
   for(const axis of [-1,1]){
     const a=axis*.31;
     for(let i=0;i<5;i++){
       const u=i/5,theta=PI*(.02+.455*u);
       leaf31(a,7.134,.574,.304*axis*sin(theta),.36*cos(theta),.044,cap);
     }
     for(let k=0;k<15;k++){
       const t=k=>{
         const v=k/15,ang=-.789+v*7.7,r=.134-.113*v;
         return [axis*(.291+r*cos(ang)),7.285+r*sin(ang),.632+.019*v]
       };
       rod(t(k),t(k+1),.027-k*.0011,.026-(k+1)*.0011,cap,k<7?0xf9dfc2:0xe9c69e,.061,5)
     }
     box(axis*.245,7.011,.573,.545,.015,.022,gold,0xeca963,.068)
   }
   for(let j=-4;j<=4;j++){
     const k=j/4,L=.291-.067*abs(k);
     leaf31(0,7.075,.625,.223*k,.069+L*sqrt(1-.8*k*k),.029,j%2?'plaster':'brass')
   }
   oval(0,7.114,.636,.067,.053,.045,gold,0xf7cb84,.065,7);
   for(let k=-5;k<=5;k++){
     const X=k*.116;
     box(X,7.749,.818,.084,.103,.057,'plaster',0xe8c5a5,.066);
     box(X,7.746,.829,.093,.017,.068,'stone',0xffe6ce,.06)
   }
 }
 // Cream arrises around the inset central panel. The paired bases stop
 // short of the aisle and sit under the standing lamps already present.
 for(let t of [-1,1]){
   const X=t*.309;
   box(X,1.173,.454,.047,5.739,.021,'plaster',0xd6ac91,.076);
   box(X+t*.017,1.174,.467,.009,5.74,.011,'stone',0xffe6c6,.068);
   box(X-t*.02,1.176,.464,.008,5.74,.009,'stone',0x895f46,.041);
 }
 const w=.568;
 // Deep brass rebate between the rosy facing slabs and the pale arrises.
 for(let sign of [-1,1]){
   box(sign*.277,1.261,.466,.009,5.576,.009,'brass',0xc38f4b,.043);
   box(sign*.264,1.261,.465,.006,5.576,.004,'stone',0xffddbe,.047)
 }
 for(let h of [1.222,6.835])box(0,h,.463,w,.036,.023,'stone',cream,.061);
 for(let q=0;q<4;q++){
   const y=1.258+1.394*q;
   const V=(q+2)*.173+seed,U=seed+q*.219;
   const A=w*.5,Y=y+1.3935;
   quad([-A,Y,.464],[A,Y,.464],[A,y,.464],[-A,y,.464],'rouge35',q%2?0xf9dfc1:0xffe9cf,.073,U+.414,V+.678,U,V);
 }
}
function keystone37(y,z){
 // Shaped scrolled shoulders supporting the existing enamel boss.
 for(let i of [-1,1]){
   volute37(.719*i,y-.063,z-.085,i,.343,.285,.351,.099,'plaster');
   coil37(t=>[i*(.25+1.389*t),y-.447+.178*sin(5.471*t)+.104*t,z-.038-.16*t,1-.741*t],
       19,.147,'plaster',0xffebce,0xb49571);
   for(let j=0;j<8;j++){
     const t=j/8;
     leaf31(i*(.412+.87*t),y-.237-.223*t-.035*cos(t*PI),z-.082-.063*t,i*(.094+.181*t),.236*(1-t)-.193*t,.079)
   }
   for(let j=0;j<4;j++)leaf31(i*(.131+j*.083),y+.251,z-.088,i*(.04+.053*j),.421-.034*j,.099,'plaster')
 }
}

function pulpit37(x,z){
 const old=model;
 // Carved gilt cheeks at the step return, around the canopy and the
 // basket's profiled lower bowl. Keep the landing entirely open.
 for(let i=0;i<8;i++){
   const a=TAU*(i+.5)/8;
   model=[x,0,z,cos(a),sin(a)];
   const cheek=t=>[.115*sin(t*PI),5.474+.737*t,1.02-.987*t+.111*sin(PI*t),.92-.37*t];
   coil37(cheek,12,.083,'brass',0xe8b573);
   for(let k=1;k<5;k++){
     const t=.147*k,[u,y,w]=cheek(t);
     leaf31(u,y,w-.002,(k%2?1:-1)*.144,.167,.074)
   }
   for(let k of [-1,1])leaf31(.038*k,5.222,1,k*.26,.13,.073);
   leaf31(0,1.238,.336,.014,.339,.122);
   coil37(t=>[.023,1.199+t*.602,.306+.529*t*t,.7+.36*t],9,.051);
 }
 model=null;
 turn36(x,5.129,z,[[-.128,.074],[-.103,.21],[-.081,.284],[-.06,.402],[-.044,.499],[-.025,.661],[0,.852]],
       'aurum35',0xe6c184,.097,24);
 for(let k=0;k<8;k++){
   const a=TAU*k/8,dx=cos(a),dz=sin(a);
   rod([x+.081*dx,4.996,z+.081*dz],[x+.414*dx,5.058,z+.414*dz],.024,.012,'brass',0xdbb16f,.062,6)
 }
 model=old
}

function linen37(){
 // Keep the crossing of the runner clear for the crucifix and the two
 // pairs of movable tapers. The top receives the same lift as the mensa.
 const old=model;
 const V='velvet',G='brass',L='flax32',cream=0xffedd0;
 // A book bound in wine-red leather with an inset brass cross and three
 // ribbon markers. All six sides are closed for the reverse view.
 model=[.687,1.441,-15.908,cos(-.128),sin(-.128)];
 for(let y of [0,.064]){
   edge29(0,y,0,.249,.007,.344,.012,.002,V,0x9a8b7c,0,.041)
 }
 edge29(.003,.007,0,.227,.057,.331,.009,.002,L,0xe4cba3,0,.041);
 for(let j=0;j<11;j++){
   const v=.009+.005*j;
   box(.003,v,.165,.218,.0018,.0018,'plain',j%3===0?0xc99a60:0xc2aa87,.021);
   box(.116,v,0,.0018,.0014,.314,'plain',0xc6a981,.024)
 }
 const spine=(a,z)=>[-.112-.019*sin(a),.0355-.0355*cos(a),z];
 for(let j=0;j<9;j++){
   const p=j*PI/9,q=(j+1)*PI/9;
   quad(spine(p,-.172),spine(q,-.172),spine(q,.172),spine(p,.172),V,0xb58a6d,.042,q*.11,.392,p*.11,.051);
   for(let z of [-.141,-.118,-.078,.081,.128,.139]){
     const A=spine(p,z),B=spine(q,z);
     rod(A,B,.0018,.0018,G,0xeec985,.052,4)
   }
 }
 for(let t of [-1,1])for(let u of [.012,.017]){
   box((.124-u)*t,.071,0,.0017,.001,.344-u*2,G,0xd1a65f,.058);
   box(0,.071,(.172-u)*t,.248-u*2,.001,.0017,G,0xd1a65f,.058)
 }
 for(let k of [-1,0,1]){
   const a=.026*k,H=.036+k*.014;
   const curve=t=>[a+.008*sin(3*t+k),H*(1-t)**3+.003*t,.159+t*(.098+k*.018)];
   for(let j=1;j<=6;j++){
     const A=curve((j-1)/6),B=curve(j/6);
     quad(A,[A[0]+.012,A[1],A[2]],[B[0]+.012,B[1],B[2]],B,'plain',k===1?0xc59644:k?0x29414a:0x912826,.042)
   }
 }
 box(0,.071,0,.014,.0021,.137,G,cream,.071);
 box(0,.071,.025,.089,.0021,.014,G,cream,.071);
 model=null;
 // Free-hanging lace returns with gold couching and restrained shadows.
 for(let s of [-1,1]){
   const X=1.23*s;
   const p=(j,t)=>{
     const u=j/24,v=.23*sin(17*u+.87*t)+.175*cos(12*u-t);
     const depth=.047*min(1,5*t)+t*(.049*v+.007*sin(u*47+t));
     return [X+(u-.5)*.298,1.436-t*(.529+.033*cos(u*TAU)), -15.189+depth]
   };
   let prev;
   const steps=[0,.036,.106,.376,.549,.876,.897,.931,.945,1];
   for(let t of steps){
     const line=[];
     for(let k=0;k<=24;k++){
       const A=p(k,t);line.push(A);
       if(prev&&k){
         const trim=t===.897||t===.945||k===2||k===23;
         quad(prev[k-1],prev[k],A,line[k-1],trim?G:'silk32',trim?0xe8ca8b:0xc9d9c0,.053,
           k/24,t,(k-1)/24,prev.t)
       }
     }
     line.t=t;prev=line
   }
   for(let j=0;j<24;j++){
     const A=p(j,1),B=p(j+1,1),h=.048+.006*cos(4.63*j);
     quad(A,B,[B[0]-.002,B[1]-h,B[2]],[A[0]+.001,A[1]-h,A[2]],G,j%2?0xe2be76:0xb78a55,.067);
     const C=p(j,0),D=p(j+1,0);
     const border=j===1||j===22;
     quad(C,D,[D[0],1.441,-15.366],[C[0],1.441,-15.366],border?G:'silk32',border?0xe8ca8b:0xcad4c4,.061,(j+1)/24,.952,j/24,.725)
   }
   // Stitch the motif directly to the creased surface. Each span uses
   // the exact endpoints of its strip, including the scallop at the hem.
   const knot=(j,t)=>{
     let k=1;while(t>steps[k])k++;
     const a=steps[k-1],b=steps[k],m=(t-a)/(b-a);
     const A=p(j,a),B=p(j,b);
     return [A[0],mix(A[1],B[1],m),mix(A[2],B[2],m)+.0017]
   };
   for(let j=8;j<16;j++){
     const stem=j===11||j===12;
     const low=stem?.708:.517;
     const high=stem?.389:.471;
     quad(knot(j,high),knot(j+1,high),knot(j+1,low),knot(j,low),G,0xe9c281,.057)
   }
 }
 model=old
}

// The landing screen is two glazed leaves inside a fixed walnut fanlight.
// Local +X follows the wall towards the priests' rooms, +Z faces the stair.
let landingScreen44;
function frameLanding44(d){
 landingScreen44=d;
 const prev=model,base=groundAt(d.x,d.z,d.f);
 model=[d.x,base,d.z,0,1];
 const nut=0x875d49,edge=0xb88f71,recess=0x594032,pale=0xfff4e3;
 const R=1.613,rise=1.15,spring=2.48,half=d.w*.5;
 const ring=(q,t,z)=>[(R-t)*cos(q),spring+(rise-t)*sin(q),z];
 const mould=[[0,.096,pale],[.033,.079,0xe3d3bb],[.044,.023,recess],[.056,.067,edge],[.071,.069,nut],[.147,.068,nut],[.165,.046,edge],[.183,.043,recess]];
 for(const i of [-1,1]){
  // Plastered returns wrap into the timber jamb.
  box(i*(1.68+R)*.5,-.01,0,1.68-R+.004,4.145,.192,'lime',pale,.049);
  box(i*(R-.105),0,0,.138,spring,.123,'wood',nut,.048);
  box(i*(half+.067),0,0,.136,spring,.142,'wood',nut,.051);
  box(i*(half+.338),0,0,.53,.187,.109,'wood',nut,.044);
  box(i*(R-.152),0,0,.14,.187,.109,'wood',nut,.044);
  for(const face of [-1,1]){
   for(let j=1;j<mould.length;j++){
    const [u,p]=mould[j-1],[v,t,c]=mould[j];
    const A=(h,x,z)=>[i*(R-x),h,face*z];
    quad(A(spring,u,p),A(spring,v,t),A(0,v,t),A(0,u,p),'wood',c,.048,.077,1.92);
   }
   box(i*(half+.122),.17,.071*face,.033,2.156,.027,'wood',edge,.046);
   box(i*(half+.013),0,.072*face,.029,2.338,.022,'wood',0x886047,.058)
  }
  // The machined side lights have a narrow curved pane. Each board returns
  // to the glazing bead with a small chamfer along its lower edge.
  const left=half+.115;
  const lip=y=>left+.176+.38*(1-sqrt(max(0,1-clamp((y-1.727)/.541)**2)));
  const P=(u,y,v)=>[u*i,y,v];
  for(let n=0;n<30;n++){
   const y=.174+n*.072,t=y+.072,a=lip(y),b=lip(t);
   for(const f of [-1,1]){
    const uv=(n%9)*.088;
    quad(P(left,t,f*.031),P(b,t,f*.031),P(a,y+.009,f*.038),P(left,y+.009,f*.038),'wood',0x865b44,.049,uv+.43,.073,uv,0);
    quad(P(left,y+.009,f*.038),P(a,y+.009,f*.038),P(a,y,f*.031),P(left,y,f*.031),'wood',recess,.035,uv+.43,.01,uv,0);
    quad(P(a-.036,y,f*.055),P(a+.008,y,f*.055),P(b+.008,t,f*.055),P(b-.036,t,f*.055),'wood',0xb18565,.053,.058,.081);
    quad(P(a+.008,y,f*.055),P(a+.02,y,f*.034),P(b+.02,t,f*.034),P(b+.008,t,f*.055),'wood',nut,.04,.034,.081)
   }
   quad(P(a+.016,y,.035),P(a+.016,y,-.035),P(b+.016,t,-.035),P(b+.016,t,.035),'wood',recess,.036);
  }
  for(const f of [-1,1]){
   const centre=i*(half+R)*.5;
   box(centre,.15,.067*f,.63,.055,.031,'wood',0xa4755b,.044);
   box(centre,.904,.088*f,.754,.139,.028,'wood',0xc18a6b,.065);
   for(const sign of [-1,1]){
    const x=centre+.377*sign;
    rod([x,.973,.073*f],[x,.973,.102*f],.07,.066,'wood',0xc18a6b,.067,10);
    const cap=(u,v)=>[x+u,.973+v,.102*f];
    for(let n=0;n<5;n++){
     const a=PI*(n/5-.5),b=a+PI/5;
     quad(cap(0,0),cap(.066*sign*cos(a),.066*sin(a)),cap(.066*sign*cos(b),.066*sin(b)),cap(0,0),'wood',0xc18a6b,.06)
    }
    box(x,.964,.105*f,.016,.018,.006,'brass',0xe8c898,.23)
   }
  }
 }
 box(0,.001,0,d.w,.019,.214,'stone',0xd1c2a8,.044);
 box(0,2.324,0,2*R-.127,.159,.149,'wood',nut,.052);
 for(const f of [-1,1]){
  box(0,2.326,.075*f,2*R-.175,.021,.022,'wood',edge,.044);
  box(0,2.443,.076*f,2*R-.235,.026,.018,'wood',0xb2856a,.048)
 }
 // The intrados, plaster arch, wood and rebate share one elliptical profile.
 for(let j=0;j<30;j++){
  const a=PI*j/30,b=PI*(j+1)/30;
  for(const f of [-1,1]){
   const A=ring(a,0,.096*f),B=ring(b,0,.096*f);
   quad(A,B,[B[0],4.135,B[2]],[A[0],4.135,A[2]],'lime',pale,.049,(j+1)*.059,.44,j*.059,0);
   for(let k=1;k<mould.length;k++){
    const [u,p]=mould[k-1],[v,q,col]=mould[k];
    quad(ring(a,u,p*f),ring(b,u,p*f),ring(b,v,q*f),ring(a,v,q*f),k<3?'lime':'wood',col,.05,(j+1)*.12,.1,j*.12,0)
   }
  }
  quad(ring(a,.183,.043),ring(b,.183,.043),ring(b,.183,-.043),ring(a,.183,-.043),'wood',recess,.044)
 }
 // Deep rectangular mullions form the V in the fanlight.
 for(let s of [-1,1]){
  const point=(t,i,f)=>[s*(.825*t+i*.054),2.48+.814*t-i*.041,.053*f];
  for(let i of [-1,1]){
   quad(point(0,i,1),point(1,i,1),point(1,i,-1),point(0,i,-1),'wood',recess,.045,.87,.13);
   quad(point(0,-1,i),point(1,-1,i),point(1,1,i),point(0,1,i),'wood',nut,.055,.87,.13)
  }
 }
 // A soft-sided paper sack resting against the corridor side of the jamb.
 model=[d.x+.253,base,d.z-half-.185,-.11,.994];
 const folds=[[.012,.186,.121,0],[.063,.192,.129,.014],[.174,.164,.099,-.003],
    [.333,.142,.085,.008],[.408,.162,.065,-.013],[.425,.139,.042,-.01],
    [.467,.167,.041,.013],[.49,.104,.003,.026]];
 const bag=(j,k)=>{
  const [y,rx,rz,x]=folds[j],t=k*TAU/14,wrinkle=1+.09*sin(t*5+j*.91)+.046*sin(t*3+j*.67);
  return [x+rx*cos(t)*wrinkle,y+(j?.012:0)*cos(3*t+j*.61),rz*sin(t)*wrinkle+y*.168]
 };
 for(let j=1;j<folds.length;j++)for(let k=0;k<14;k++)
  quad(bag(j,k),bag(j,k+1),bag(j-1,k+1),bag(j-1,k),'flax32',j===5?0xc6b79f:0xfff8ed,.064,(k+1)/14,j*.097,k/14,(j-1)*.097);
 for(const [u,v] of [[.18,.4],[.59,.66],[.82,.85]]){
  for(let k=8;k<13;k++){
   const ink=(i,t)=>[0,1,2].map(c=>mix(bag(2,i)[c],bag(3,i)[c],t)-(c===2?.003:0));
   quad(ink(k,v),ink(k+1,v),ink(k+1,u),ink(k,u),'plain',0x536795,.052)
  }
 }
 model=prev
}

function hingeLanding44(d,a,i){
 const w=d.w*.5-.026,k=cos(a),l=sin(a);
 model=[d.x-w*.5*l,groundAt(d.x,d.z,d.f),d.z+i*(w+.014-w*.5*k),i*l,k];
 return w
}
function swingLanding44(d,a){
 const prev=model;
 if(casting14){
  // The secondary light is fixed. Impacts here stay in world space.
  source14=null;
  model=[d.x,groundAt(d.x,d.z,d.f),d.z,0,1];
  for(const i of [-1,1])wall(i*(d.w*.25+.80),0,0,1.61-d.w*.5,2.48,'plain',gold);
  for(let j=0;j<16;j++){
   const t=j*PI/16,u=t+PI/16,x=1.61*cos(t),y=1.61*cos(u);
   quad([x,2.48,0],[y,2.48,0],[y,2.48+1.15*sin(u),0],[x,2.48+1.15*sin(t),0],'plain',gold)
  }
 }
 for(const i of [-1,1]){
  const w=hingeLanding44(d,a,i),nut=0x815b48;
  scarPanel14(d,i);
  if(casting14){wall(0,.023,0,w,2.296,'plain',gold);continue}
  for(const s of [-1,1]){
   box(s*(w-.087)*.5,.023,0,.087,2.294,.076,'wood',nut,.054);
   for(const f of [-1,1])box(s*(w*.5-.088),.187,.04*f,.026,2.052,.017,'wood',0xab8063,.054)
  }
  if(i<0)box(w*.5+.012,.025,.018,.027,2.292,.036,'wood',0x6a4836,.041);
  for(const [y,h] of [[.023,.166],[.952,.097],[2.233,.084]])
    box(0,y,0,w-.163,h,.074,'wood',nut,.047);
  for(const v of [.258,1.976])cyl(i*(w/2+.007),v,.046,.017,.127,'brass',0xbb8a55,.093,6);
  for(const f of [-1,1]){
   box(0,.951,.053*f,w-.038,.12,.038,'wood',0xaa7653,.061);
   box(0,1.057,.069*f,w-.052,.009,.009,'wood',0xe0b691,.082);
   if(i===1)lever19(-i*(w/2-.063),1.121,.04*f,i,f)
  }
 }
 model=prev
}

// Only the highlights go through the additive pass. Visible space behind
// the door remains the live scene, also when the leaves turn.
function landingGlass44(cam){
 const d=landingScreen44;
 if(!d||abs(cam.x-d.x)>22||abs(cam.z-d.z)>9||abs(cam.y-upperY-1.66)>4.4||
   !visibleSphere(d.x,upperY+1.72,d.z,2.72))return;
 const prev=model,y=groundAt(d.x,d.z,d.f);
 const view=Math.hypot(cam.z-d.z,cam.x-d.x)||.1;
 const shine=.044+.11*(1-abs(cam.x-d.x)/view)**2+.046*clamp(cam.lamp||0);
 const lateral=clamp((cam.z-d.z)/view,-1,1)*.29;
 model=[d.x,y,d.z,0,1];
 for(let j=0;j<16;j++){
  const t=j*PI/16,u=t+PI/16,x=1.46*cos(t),b=1.46*cos(u);
  quad([x,2.455,0],[b,2.455,0],[b,2.481+.99*sin(u),0],[x,2.481+.99*sin(t),0],
       'glow',0xffdaae,shine,.49+b*.22+lateral,.6,.49+x*.22+lateral,.29)
 }
 for(const i of [-1,1]){
  wall(i*1.168,.136,0,.60,2.23,'glow',0xa5c7e4,shine*.92);
  const a=d.angle*d.angle*(3-2*d.angle)*1.555+(d.judder||0)*.24*abs(sin(time*47));
  const w=hingeLanding44(d,a,i);
  const glass=w*.5-.06;
  const blend=lateral*cos(a)+i*.22*sin(a);
  quad([-glass,2.24,0],[glass,2.24,0],[glass,.162,0],[-glass,.162,0],
    'glow',0xacd4ff,shine*1.37,.74+blend,.73,.11+blend,.32);
  model=[d.x,y,d.z,0,1]
 }
 model=prev
}


// The gallery at the head of the monastery stair. The sloping timber
// handrails below are part of staircase(), as are the collision volumes.
function stairLanding44(){
 const old=model,stone=0xeeddbf,shade=0xc6ad8c;
 const rand=roll14(4491);
 const slab=(x,y,w,h,d,c)=>box(x,y,0,w,h,d,'stone',c,.058);
 const post=x=>{
  slab(x,0,.305,.18,.305,shade);
  slab(x,.17,.265,.68,.265,stone);
  slab(x,.83,.3,.065,.30,shade);
  slab(x,.89,.34,.155,.34,stone)
 };
 function rail(length,n){
  // Visible fascia under the balustrade closes the ends of the dressed slab.
  slab(0,-.183,length+.001,.183,.218,shade);
  slab(0,-.214,length+.013,.048,.29,stone);
  slab(0,-.251,length+.015,.044,.23,shade);
  for(const [y,h,d,c] of [[0,.1,.25,shade],[.098,.041,.27,stone],[.139,.027,.236,shade],[.851,.036,.242,shade],[.887,.115,.281,stone],[1.002,.027,.3,0xffebcc]])
   slab(0,y,length-.252,h,d,c);
  const turned=[[.201,.102],[.237,.106],[.257,.083,shade],[.34,.063],[.424,.076],[.475,.122],[.539,.131],[.588,.121],[.714,.054],[.744,.069,shade],[.774,.093],[.804,.099]];
  for(let i=0;i<n;i++){
   const x=(length-.29)*((i+.5)/n-.5);
   slab(x,.165,.214,.038,.214,stone);
   turn36(x,0,0,turned,'stone',stone,.061,lower31?8:14,false,.39*x);
   slab(x,.801,.216,.05,.216,stone)
  }
 }
 // Grounded stems, folded pointed leaves and short trailing clusters.
 // All anchors sit on the cap. The hanging stems clear its rounded edge.
 function ivy(a,b,side){
  const count=Math.ceil((b-a)*(lower31?12:18)),parts=lower31?3:5;
  let previous;
  for(let i=0;i<=count;i++){
   const u=mix(a,b,i/count),z=side*(.071+.058*rand()),y=1.044+.022*rand();
   const anchor=[u,y,z];
   if(previous)rod(previous,anchor,.013,.012,'plain',0x465330,.073,4);
   previous=anchor;
   for(let j=0;j<3;j++){
    const c=[0x5b8440,0x6a8e44,0x467039,0x536e31,0x688b52][(i+j)%5];
    const down=j===0&&i%3!==0;
    const dx=(j===1?-1:1)*(.052+.136*rand()),rise=down?-.063-rand()*.168:.023+rand()*.096;
    const reach=side*(down?.113:rand()*.195-.15),half=.029+.028*rand();
    const A=down?[u+.017*rand(),1.049,side*.174]:anchor;
    if(down)rod(anchor,A,.009,.006,'plain',0x496532,.072,4);
    const angle=Math.atan2(reach,dx),cs=cos(angle),sn=sin(angle),curl=.8*rand()-.4;
    const pt=(t,k)=>{
     const width=half*((.023+.977*sin(PI*t)**.79)*(1-.5*t**3)),d=width*k;
     const h=A[1]+rise*t+.046*sin(PI*t)-.014*t*t;
     return [A[0]+dx*t-(down?.67:sn)*d,h+d*curl+abs(d)*.46,
       A[2]+reach*t+(down?.34:cs)*d,.25+k*.241,.492-.483*t]
    };
    let last=[pt(0,-1),pt(0,0),pt(0,1)];
    for(let k=1;k<=parts;k++){
     const t=k/parts,row=[pt(t,-1),pt(t,0),pt(t,1)];
     for(let q=0;q<2;q++)sculpt32(row[q],row[q+1],last[q+1],last[q],'friarLeaf',c,.105);
     last=row
    }
   }
  }
 }
 // The outer edges of the flight and gallery share a single continuous rail.
 // No transverse rail crosses the open well above the descending handrail.
 model=[-44.75,upperY,13.8,1,0];rail(8.5,20);post(-4.25);post(4.25);
 model=[-41.61,upperY,16.3,1,0];rail(2.22,5);post(1.11);ivy(-.95,.96,1);
 model=[-45.86,upperY,19.61,1,0];rail(6.28,14);post(-3.14);
 solid(-45.86,19.61,6.28,.302,1.04);
 model=[-49,upperY,17.955,0,-1];rail(3.31,7);post(1.655);
 solid(-49,17.955,.302,3.31,1.04);
 // The forward return meets the long railing at a right angle. Leave the
 // wide passage on its south side open for the turn to the upper treads.
 model=[-42.72,upperY,17.955,0,-1];
 rail(3.31,7);post(-1.655);post(1.655);ivy(-1.379,1.55,1);
 solid(-42.72,17.955,.313,3.55,1.04);solid(-42.28,18.88,.45,.83,.44);solid(-42.28,16.91,.37,.38,.32);
 for(const [u,h,k] of [[-1.11,.369,1],[-.665,.234,0],[1.049,.276,2]]){
  planter39(u,0,.443,h*.62,h,0xb3835c,false);
  leaves39(u,h,.443,h*2.7,6421+k,k)
 }
 const light=-1.52;
 lathe29(light,1.039,0,[[0,.106],[.029,.11],[.061,.077]],'brass',0x815329,.1,8);
 cyl(light,1.096,0,.078,.164,'plain',0xffde86,1.32,10);
 for(const a of [-1,1])for(const b of [-1,1])cyl(light+a*.065,1.093,b*.065,.008,.17,'brass',0x664737,.08,6);
 lathe29(light,1.26,0,[[0,.119],[.02,.108],[.066,.022],[.088,.016]],'brass',0xcaa569,.101,8);
 glints.push([...xf([light,1.193,.08]),.66,0xffba70,.222]);
 model=[-40.5,upperY,15.05,0,-1];
 rail(2.5,5);ivy(-1.079,1.11,1);
 // Brass votive with a small luminous core above the leaves.
 const x=-1.24;
 lathe29(x,1.045,0,[[0,.106],[.03,.102],[.049,.078]],'brass',0x886339,.12,8);
 cyl(x,1.094,0,.071,.165,'plain',0xffd697,.99,8);
 for(const d of [-.055,.055])for(const w of [-.055,.055])
  cyl(x+d,1.094,w,.009,.165,'brass',0x654927,.13,5);
 lathe29(x,1.259,0,[[0,.105],[.02,.105],[.068,.022],[.084,.018]],'brass',0xcda067,.093,8);
 glints.push([...xf([x,1.18,.087]),.53,0xffba70,.174]);
 model=[0,upperY,0,1,0];
 for(const [u,z,r,h,s,k] of [[-40.104,16.15,.21,.34,.88,2],[-40.18,13.933,.179,.264,.67,0]]){
  planter39(u,0,z,r,h,0xb27755,false);leaves39(u,h*.94,z,s,483+k,k)
 }
 // Four panes beyond the stairs, in a deep segmental plaster reveal.
 if(!tex.blackGlass)nightGlassMaterials();
 model=[-51,upperY,18.38,0,-1];
 const timber=(x,y,w,h)=>box(x,y,.213,w,h,.073,'wood',0x744837,.062);
 wall(0,.82,.162,1.18,1.37,'blackGlass',0xd9e8ff,.655);
 for(const u of [-.591,0,.591])timber(u,.789,u===0?.053:.081,1.437);
 for(const y of [.786,1.485,2.152])timber(0,y,1.195,y===1.485?.04:.076);
 for(const s of [-1,1]){
  box(s*.707,.777,.197,.153,1.452,.382,'plaster',stone,.062);
  box(s*.784,.778,.4,.06,1.45,.072,'plaster',0xfff6e5,.061);
 }
 box(0,.734,.246,1.727,.063,.527,'stone',0xf3e7d2,.077);
 for(let i=0;i<24;i++){
  const a=PI*i/24,b=PI*(i+1)/24;
  const p=(t,r,d)=>[r*cos(t),2.226+(r-.326)*sin(t),d];
  quad(p(a,.632,.423),p(b,.632,.423),p(b,.632,.028),p(a,.632,.028),'plaster',0xcfbfa8,.057);
  quad(p(a,.632,.422),p(a,.814,.422),p(b,.814,.422),p(b,.632,.422),'plaster',0xfff3e1,.069);
  quad(p(a,.814,.422),p(a,.814,0),p(b,.814,0),p(b,.814,.422),'plaster',stone,.055);
  // Aged lunette following the curvature of the vault.
  const f=t=>[1.54*cos(t),2.756+1.049*sin(t),.127,.5+.5*cos(t),1-.957*sin(t)];
  const A=f(a),B=f(b),center=[0,2.756,.127,.5,1];
  sculpt32(A,B,center,center,'apseVault',0xebd2a4,.126);
  rod(A.slice(0,3),B.slice(0,3),.05,.05,'plaster',stone,.072,6)
 }
 box(0,2.714,.122,3.246,.065,.16,'stone',shade,.073);
 nightWindows.push({x:-51,y:upperY,z:18.38,c:0,s:-1,f:1,w:1.18,h:1.37,sill:.82,r:roomAt(-50.54,18.38,1)});
 pools.push([-50.454,18.38,1,3.36,0,68]);
 glints.push([...xf([0,1.5,.269]),1.65,0x6593f1,.029]);
 // The small Marian print on the pier facing the corridor.
 model=[-41,upperY,16.82,0,-1];
 box(0,1.52,.146,.51,.685,.08,'wood',0x442f23,.054);
 wall(0,1.556,.191,.44,.61,tex.upperMarian?'upperMarian':'joseph17',0xd1e4ff,.165);
 mitre19(0,1.515,.187,.51,.69,1,[[0,.003],[.012,.025,0x815b36],[.024,.033,0xffdda0],[.037,.013,0x5c4234]],'brass',.063);
 model=old
}


// The upper cell corridor. The main barrel meets a shallower transverse
// vault in each bay. Separate normal fields keep the arrises crisp.
function corridorVault44(){
 const saved=model,detail=rich34&&!touch;
 model=[-25,upperY,18,1,0];
 const W=1.914,D=2.184,spring=3.06,rise=.98;
 const lime='milk32',wash=0xfffcf6,iron=0x59483c,collar=0x947758;
 const signs=[-1,1];
 function canopy(X){
  const N=detail?9:6,sub=detail?5:3;
  for(const zSide of [false,true])for(const sx of signs)for(const sz of signs){
   // Each octant starts at the crown and ends in a common spring point.
   // The diagonal is identical on both patches even at the low detail tier.
   let prev;
   for(let i=0;i<=N;i++){
    const a=sin(.5*PI*i/N),row=[];
    for(let j=0;j<=sub;j++){
     const r=a+(1-a)*j/sub;
     const u=sx*(zSide?a:r),v=sz*(zSide?r:a);
     const U=zSide?.54:0,V=1-U;
     const q=sqrt(max(0,1-U*u*u-V*v*v));
     const x=X+u*D,y=spring+rise*q,z=v*W;
     const normal=[-rise*U*u/D,-q,-rise*V*v/W];
     row.push([x,y,z,.33*x,.33*z,normal])
    }
    if(prev)for(let j=0;j<sub;j++){
     const p=[prev[j],prev[j+1],row[j+1],row[j]];
     if((sx===sz)===zSide)p.reverse(),p.push(p.shift());
     sculpt32(...p,lime,zSide?0xf0ebe3:wash,.036,p.map(a=>a[5]))
    }
    prev=row
   }
  }
 }
 function archivolt(x){
  // The return beds into the curved plaster on both sides. A thin quirk
  // under the arris catches the grazing light from a torch down the hall.
  const profile=[[-.125,.023],[-.125,-.036,0xe6ded0],[-.111,-.051,0xfffcf6],
    [-.099,-.051,wash],[-.096,-.058,0xf5ebdf],[.096,-.058,wash],
    [.099,-.051,0xe8ded2],[.111,-.051,wash],[.125,-.036,0xfffaf5],[.125,.023,0xe6ded0]];
  const cuts=detail?24:16;
  const point=([dx,r],a)=>[x+dx,spring+(rise+r)*cos(a),(W+r)*sin(a)];
  for(let i=0;i<cuts;i++){
   const a=PI*(i/cuts-.5),b=PI*((i+1)/cuts-.5);
   for(let j=1;j<profile.length;j++){
    const p=profile[j-1],s=profile[j],dx=s[0]-p[0],dr=s[1]-p[1];
    const n=t=>[dr,-dx*cos(t),-dx*(rise+s[1])/(W+s[1])*sin(t)];
    quad(point(p,a),point(s,a),point(s,b),point(p,b),lime,s[2],.038,
      .39+s[0]*.39,(b+2)*.61,.39+p[0]*.39,(a+2)*.61);
    normals29(lime,n(a),n(a),n(b),n(b))
   }
  }
 }
 // Wall cornices in continuous limewash, with a projecting lip at the spring.
 for(const side of signs){
  const steps=[[.004,2.973],[.046,2.987],[.046,3.008],[.091,3.033],
               [.103,3.038],[.103,3.06],[.093,3.073],[.003,3.073]];
  for(let j=1;j<steps.length;j++){
   const v=(x,k)=>[x,steps[k][1],side*(W-steps[k][0])];
   quad(v(-D*5,j-1),v(D*5,j-1),v(D*5,j),v(-D*5,j),lime,j===3?0xe1d6c6:wash,.037,7.2,.22,0,.21)
  }
 }
 function pendant(x){
  const n=detail?20:12;
  const turn=(profile,c=iron,count=n)=>lathe29(x,0,0,profile,'brass',c,.058,count);
  turn([[3.855,.011],[3.873,.022],[3.89,.019],[3.95,.081],
   [3.966,.091,collar],[3.979,.092],[3.997,.082]],iron,12);
  if(detail){
   // Oval links alternate by a quarter turn, with the last passing through
   // the collar supporting the three stays.
   for(let j=0;j<12;j++){
    const h=3.846-.036*j,a=(j%2?.18:.68)*PI;
    const p=(s,k)=>[x+cos(a)*(.013+k)*sin(s),h+(.024+k)*cos(s),sin(a)*(.013+k)*sin(s)];
    for(let i=0;i<8;i++){
     const a=TAU*i/8,b=TAU*(i+1)/8;
     quad(p(a,-.0031),p(a,.0031),p(b,.0031),p(b,-.0031),'brass',iron,.076)
    }
   }
  }else cyl(x,3.433,0,.007,.427,'brass',iron,.057,5);
  turn([[3.38,.018],[3.405,.033],[3.415,.037,collar],
   [3.429,.019],[3.443,.019],[3.45,.01]],iron,9);
  for(let k=0;k<3;k++){
   const t=k*TAU/3+.26;
   const p=(r,h)=>[x+r*cos(t),h,r*sin(t)];
   rod(p(.195,3.036),p(.022,3.411),.0075,.0067,'brass',iron,.062,5);
   const [u,h,v]=p(.195,3.025);
   cyl(u,h,v,.012,.03,'brass',collar,.054,6)
  }
  // Domed metal cap, rolled rim and a translucent white glass diffuser.
  turn([[2.996,.222],[3.003,.236],[3.018,.236,collar],[3.025,.217],
   [3.038,.171],[3.054,.086],[3.057,.001]]);
  lathe29(x,0,0,[[2.846,.023],[2.857,.081],[2.878,.133],[2.912,.179],
   [2.95,.208],[2.994,.223],[3,.223]],'opal29',0xfff4df,.96,n);
  turn([[2.789,.002],[2.805,.015],[2.828,.014],[2.846,.042],[2.852,.046]],iron,9);
  glints.push([x-25,upperY+2.94,18,1.58,0xff983a,.365]);
  pools.push([x-25,18,1,4.46,177,0])
 }
 for(let i=-2;i<=2;i++)canopy(i*2*D);
 for(let i=-3;i<=3;i+=2){archivolt(i*D);pendant(i*D)}
 model=saved
}


// Upstairs cloister. In this wing the limestone coursing runs uninterrupted
// over both thresholds, with no timber dado or carpet in the long gallery.
function upperHall44(r){return r.f===1&&(r.num===1||r.num===2||r.num===3&&r.z0===16)}
function cloisterStone44(){
 const S=touch?512:1024,R=roll14(440197);
 paint('cloister44',S,S,(c,w,h)=>{
  const im=c.createImageData(w,h),a=im.data;
  const noise=(n)=>{
   const m=Float32Array.from({length:n*n},()=>R()-.5),mask=n-1;
   return (x,y)=>{
    x=x*n/w;y=y*n/h;
    const i=x|0,j=y|0,k=(i+1)&mask,l=((j+1)&mask)*n;
    let u=x-i,v=y-j;u*=u*(3-2*u);v*=v*(3-2*v);
    return mix(m[j*n+i]+u*(m[j*n+k]-m[j*n+i]),m[l+i]+u*(m[l+k]-m[l+i]),v)
   }
  };
  const n=noise(16),s=noise(64),g=noise(256);
  const tiles=Array.from({length:32},()=>[R()*14-7,R()*5-2,R()*20]);
  for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++){
   const X=x*8/w,Y=y*4/h+(X&1)*.5;
   const [shade,sand,angle]=tiles[(X|0)*4+(Y&3)];
   const a0=X%1,b=Y%1,t=s(x,y),z=g(x,y);
   const seam=min(a0,1-a0,2*b,2-2*b)+.0018*z;
   const stria=sin(28*b+angle+2*a0+3*n(x,y)+.57*t);
   const dust=R(),pores=dust<.003?-24:dust<.011?15:0;
   let q=shade+13*n(x,y)+8*t+8*z+stria*1.7+(dust-.5)*8+pores;
   if(seam<.0044)q=-54+23*z+6*t;
   else if(seam<.0098)q+=a0<.01||b<.006?13:-12;
   a[k++]=190+q+sand;a[k++]=172+q;a[k++]=150+q-sand;a[k++]=255
  }
  c.putImageData(im,0,0)
 });
}
// Keep the collision opening at the width of the moving leaves. Cut back
// only the visible wall for the fixed glazed panels of the screen.
function hallSection44(axis,at,a,b){
 const long=axis==='x';
 if(long?!(at===16||at===20||at===22||at===9):!(at===-51||at===-41||at===-36&&a<20))return false;
 if(!long&&at===-36){
  if(abs(b-17.52)<.01)b=16.6;
  if(abs(a-19.04)<.01)a=19.96
 }
 const w=b-a,t=(a+b)*.5;
 model=long?[t,upperY,at,1,0]:[at,upperY,t,0,1];
 box(0,-.013,0,w+.006,4.163,.192,'milk32',0xfffaf0,.042);
 const inside=long?(at===9||at===16?1:-1):at===-51?-1:1;
 for(const i of !long&&(at===-41||at===-36&&a<20)?[1,-1]:[inside]){
  box(0,.001,i*.109,w,.117,.031,'stone',0xb7a692,.04);
  box(0,.113,i*.11,w,.009,.035,'stone',0xd1bb9c,.041);
  if((!long&&at!==-51||long&&at===22)&&!(at===-36&&i<0)){
   box(0,.937,i*.114,w,.151,.044,'wood',0x966448,.05);
   box(0,1.08,i*.123,w,.022,.045,'wood',0xbf8863,.045)
  }
 }
 model=null;return true
}
function archLanding44(d){
 const w=d.w/2;
 model=[d.x,upperY,d.z,0,1];
 for(let j=0;j<28;j++){
  const p=(n,r,t)=>[(w+r)*cos(PI*n/28),2.72+(1.116+r)*sin(PI*n/28),t];
  quad(p(j,0,.118),p(j+1,0,.118),p(j+1,0,-.118),p(j,0,-.118),'milk32',0xe8dfce,.04);
  for(const s of [-1,1]){
   const t=.112*s,A=p(j,0,t),B=p(j+1,0,t);
   quad(A,B,[B[0],4.15,t],[A[0],4.15,t],'milk32',0xfffbf0,.043,(j+1)/11,.45,j/11,0);
   quad(p(j,0,t),p(j+1,0,t),p(j+1,.087,t*1.31),p(j,.087,t*1.31),'milk32',0xfbf4e8,.04);
   quad(p(j,.087,t*1.31),p(j+1,.087,t*1.31),p(j+1,.087,t),p(j,.087,t),'milk32',0xe1d6c6,.033)
  }
 }
 for(const i of [-1,1]){
  box(i*(w+.068),0,0,.145,2.733,.298,'milk32',0xfff8ec,.038);
  box(i*(w+.077),2.632,0,.221,.053,.346,'milk32',0xe7ddce,.04);
  box(i*(w+.077),2.68,0,.241,.052,.372,'milk32',0xfff9ec,.04)
 }
 model=null
}
function cellDoor44(d){
 return d.f===1&&(d.z===20&&d.x< -14&&d.x> -36||d.x===-14&&d.z===18||d.name==='Povala')
}
function casing44(d){
 const along=d.axis==='x',w=d.w,h=d.type==='quiet'?2.449:2.495;
 model=[d.x,upperY,d.z,along?1:0,along?0:1];
 box(0,h,0,w,4.16-h,.192,'milk32',0xfffaf1,.039);
 box(0,.001,0,w,.018,.295,'stone',0x8c8275,.031);
 for(const i of [-1,1]){
  box(i*(w*.5+.016),.021,0,.08,h,.211,'milk32',0xd6c4ac,.044);
  box(i*(w*.5-.015),0,0,.023,h,.097,'wood',0x735b40,.025);
  for(const [a,t,z,c] of [[.038,.124,.108,0xe6d6be],[.084,.018,.127,0xffefd5],[.015,.044,.127,0xf5e7d0],[-.016,.016,.138,0xfff4da]]){
   for(const j of [-1,1])box(j*(w/2+a),.016,z*i,t,h+a+t/2-.016,.028,'milk32',c,.05);
   box(0,h+a-t/2,z*i,w+2*a,t,.028,'milk32',c,.052)
  }
  box(0,h+.103,i*.12,w+.296,.026,.097,'milk32',0xfff2d9,.052)
 }
 model=null
}
function enamelLeaf44(w,h,i,single){
 // Cream enamel with shallow raised fields, shadow lines and offset latch.
 box(0,.024,0,w,h,.076,'milk32',0xe5d6b8,.051);
 if(!single&&i===1)box(-w/2-.008,.026,0,.043,h-.003,.053,'milk32',0xada18d,.034);
 for(const f of [-1,1]){
  for(const [y,u] of [[.162,.395],[.712,h-1.397],[h-.549,.428]]){
   mitre19(0,y,.039*f,w-.168,u,f,[[0,0],[.012,.013,0xfff7dc],[.032,.014,0xf5e4c7],[.045,.001,0x948771],[.062,.003,0xb6a48c],[.078,.011,0xffefd0]],'milk32',.047);
   box(0,y+.078,.045*f,w-.324,u-.156,.011,'milk32',0xe1d0b1,.05)
  }
  if(i===-1){
   const u=w/2-.089;
   box(u,.947,f*.051,.048,.207,.023,'brass',0x8c7e68,.06);
   box(u,.994,f*.065,.012,.033,.01,'plain',0x30271a,.04);
   rod([u,1.107,f*.055],[u,1.107,f*.113],.018,.017,'brass',0xb29b73,.104,7);
   rod([u+.01,1.107,f*.113],[u-.142,1.1,f*.113],.017,.015,'brass',0xaa9273,.115,7)
  }
  for(const y of [.23,2.12])box(i*(w*.5-.007),y,f*.05,.023,.106,.019,'brass',0xad9973,.083)
 }
}
function dressHall44(){
 model=null;
 for(const z of [12.29,18.71]){
  groin(-38.5,z,4.85,6.45,upperY+2.86,1.212,0xfff9ef);
  groin(-43.48,z,4.85,6.45,upperY+2.84,1.214,0xfff2df);
  groin(-48.46,z,5.17,6.45,upperY+2.84,1.214,0xfff2df)
 }
 lampAt(-38.49,18.32,1,.92);lampAt(-46,18.46,1,.69);
 model=[0,upperY,0,1,0];
 // A continuous pair of heating pipes follows the piers, including the
 // small elbows at each change of wall plane.
 const route=[[-35.88,16.158]];
 for(const x of [-35.25,-31.552,-27.184,-22.816,-18.448]){
  const w=x===-35.25?.81:1.04,d=.394;
  box(x,0,16.087+d*.5,w,3.193,d,'milk32',0xfffcf6,.04);
  box(x,0,16.076+d*.5,w+.043,.117,d+.079,'stone',0xb7a692,.036);
  box(x,2.987,16.08+d*.5,w+.1,.061,d+.116,'milk32',0xfff9ec,.039);
  box(x,3.042,16.08+d*.5,w+.139,.074,d+.136,'milk32',0xf5eddf,.039);
  solid(x,16.09+d/2,w,d);
  for(const k of [-1,1]){
   const u=x+k*(w/2+.058);
   if(k===-1)route.push([u,16.158],[u,16.55]);
   else route.push([u,16.55],[u,16.158])
  }
 }
 route.push([-14.14,16.158]);
 for(let j=1;j<route.length;j++){
  const [a,b]=route[j-1],[x,z]=route[j];
  for(const h of [.153,.208]){
   rod([a,h,b],[x,h,z],.017,.017,'brass',h>.19?0xb47c55:0x9b6343,.063,7);
   if(x< -14.2)cyl(x,h-.018,z,.018,.036,'brass',0xa87752,.053,7)
  }
  if(x-a>1.3)for(const m of [.15,.85])box(mix(a,x,m),.127,z-.015,.023,.108,.056,'brass',0x755c44,.046)
 }
 for(const [x,y,w,h,id] of [[-33.846,1.84,.356,.47,'paul17'],[-33.179,1.956,.285,.388,'gabriel17'],[-32.57,1.793,.29,.344,'michael17']]){
  box(x,y,16.124,w,h,.046,'wood',0x553320,.05);
  wall(x,y+.028,16.151,w-.056,h-.056,id,0xfff0d7,.138);
  mitre19(x,y,16.149,w,h,1,[[0,0],[.009,.008,0x5d4527],[.016,.014,0xecc78d],[.023,.008,0x805a30],[.029,.007,0xf4deae]],'brass',.063)
 }
 // The far end stile and returns meet the next hallway without an overlay
 // on the reverse (choir) face of the wall.
 for(const k of [-1,1]){
  box(-14.163,0,18+k*1.325,.145,4.111,1.19,'milk32',0xfffbf0,.043);
  box(-14.243,0,18+k*1.325,.024,.114,1.18,'stone',0xb5a58e,.041);
  box(-14.231,0,18+k*.801,.065,2.524,.134,'milk32',0xeddfc7,.045)
 }
 box(-14.163,2.447,18,.145,1.661,1.462,'milk32',0xfffbf0,.043);
 box(-14.232,2.448,18,.065,.136,1.774,'milk32',0xeddfc7,.045);
 box(-14.246,2.568,18,.075,.033,1.822,'milk32',0xfff0da,.046);
 for(let j=0;j<4;j++){
  const x=-33.25+j*5.5;
  box(x,.002,19.442,1.27,.011,.769,'plain',0x38332f,.031);
  box(x,.013,19.442,1.239,.004,.742,'velvet',j?0x5a5751:0xbf1835,.052);
  box(x+1.092,1.275,19.88,.113,.121,.046,'milk32',0xf4eee2,.053);
  box(x+1.092,1.301,19.853,.071,.074,.023,'plain',0xd1cabc,.046)
 }
 wiring44();linen44(-16.24,16.529,0,1.27);linen44(-41.365,12.554,-PI/2,1.55);
 detailsLanding44();
 model=null
}

function linen44(x,z,a,w){
 model=[x,upperY,z,cos(a),sin(a)];
 solid(x,z,a?.63:w,a?w:.63);
 const paint=0xece0ca,lip=0xfff0d7;
 for(const i of [-1,1])for(const j of [-1,1])
  box(i*(w/2-.121),0,j*.212,.086,.173,.086,'wood',0x907451,.054);
 box(0,.141,0,w,2.095,.6,'milk32',paint,.045);
 box(0,.145,0,w+.062,.073,.64,'milk32',lip,.042);
 box(0,2.196,0,w+.087,.093,.666,'milk32',lip,.047);
 box(0,2.159,0,w+.049,.033,.628,'milk32',0xc2b59b,.041);
 for(const i of [-1,1]){
  const u=i*(w/4-.02);
  box(u,.23,.313,w/2-.051,1.9,.038,'milk32',paint,.04);
  mitre19(u,.323,.334,w/2-.175,1.739,1,[[0,0],[.016,.009,lip],[.031,.02,0xf5ebd6],[.053,.001,0xb4a68f]],'milk32',.033);
  rod([i*.059,1.109,.333],[i*.059,1.109,.386],.024,.033,'brass',0xbc9a77,.11,9)
 }
}
function wiring44(){
 // Cables are wall mounted. Keep the low point clear of opening leaves.
 const wire=(a,b,sag,color=0x594843,r=.006)=>{
  const p=t=>[mix(a[0],b[0],t),mix(a[1],b[1],t)-4*sag*t*(1-t),19.845-.012*sin(PI*t)];
  const N=touch?7:13;
  for(let k=0;k<N;k++)rod(p(k/N),p((k+1)/N),r,r,'plain',color,.045,4)
 };
 const x=-31.378;
 for(let i=-1;i<=1;i++)box(x+i*.053,1.97,19.827,.021,.633,.032,'plain',0x776b5e,.05);
 for(let i=0;i<3;i++){
  const t=2.78+.049*i;
  wire([-35.92,t+.095],[-32.08,t],.122+.085*i,i===0?0x604e40:0x9d8c74);
  wire([-32.08,t],[x,t-.316],.083,0x645d4e);
  wire([x+.068,t-.312],[-29.036,t-.11],.276+.049*i,i===0?0x5e4d44:0xafa088);
  wire([-29.036,t-.11],[-26.44,t+.014],.069+.049*i,i?0xc0ad96:0x816c56);
  wire([-26.44,t],[-23.34,t-.18],.49+.083*i,0xa09381)
 }
 box(-30.21,.021,19.838,.716,1.096,.136,'stone',0xcbbba1,.036);
 box(-30.21,.137,19.747,.586,.912,.052,'plain',0x291e18,.019);
 for(let i=0;i<6;i++)box(-30.21,.16+i*.037,19.709,.556,.017,.043,'brass',0x665342,.043);
 box(-30.21,1.11,19.799,.778,.043,.203,'stone',0xe8d8c0,.048)
}
function detailsLanding44(){
 // Painted soffit on the far side of the arch, with a pair of receding beads.
 model=[-41,upperY,18.55,0,1];
 const point=(k,z,s=0)=>{
  const t=k*PI/32;
  return [(1.27+s)*cos(t),2.72+(1.102+s)*sin(t),z,k/32,(z-.137)*.47]
 };
 for(let k=0;k<32;k++){
  sculpt32(point(k,.132),point(k+1,.132),point(k+1,2.214),point(k,2.214),'apseVault',0xebddc8,.096);
  for(const z of [.147,2.201]){
   const u=point(k,z,-.022),v=point(k+1,z,-.022);
   rod(u.slice(0,3),v.slice(0,3),.042,.042,'stone',0xf3dbba,.065,7)
  }
  for(const z of [.228,2.126])
   rod(point(k,z,-.008).slice(0,3),point(k+1,z,-.008).slice(0,3),.013,.013,'brass',0xb6975b,.094,5)
 }
 for(const s of [-1,1]){
  box(s*1.383,2.692,1.173,.254,.067,2.1,'milk32',0xf5ebd6,.044);
  box(s*1.4,2.749,1.173,.268,.712,2.089,'milk32',0xe8dbc4,.044)
 }
 // Painted spare leaf, the dark mat, parcel, tall plants and the extinguisher.
 model=[-39.41,upperY,21.88,-1,0];
 box(0,.01,0,1.53,2.61,.062,'milk32',0xbfb8a4,.034);
 box(0,.016,.03,1.312,2.47,.049,'milk32',0xe6dec6,.047);
 mitre19(0,.006,.029,1.526,2.601,1,[[0,0],[.034,.036,0xe3ddce],[.074,.042,0xfff1de],[.102,.021,0x928570]],'milk32',.05);
 lever19(.563,1.151,.06,-1,1);
 box(0,.002,.473,1.312,.011,.758,'velvet',0x783132,.064);
 model=[0,upperY,0,1,0];
 for(const [x,z,r,h,s,k] of [[-40.39,21.076,.233,.456,1.71,0],[-36.601,14.126,.31,.492,1.918,1],[-36.642,15.175,.196,.358,1.1,2],[-37.251,21.26,.195,.294,.922,0]]){
  planter39(x,0,z,r,h,0xb67e55,false);leaves39(x,h*.94,z,s,Math.round(z*92),k);
  solid(x,z,1.56*r,1.56*r,h)
 }
 box(-37.92,.004,21.494,.647,.44,.536,'plaster',0xb78e60,.046);
 box(-37.92,.421,21.494,.666,.047,.55,'plaster',0xcdac7d,.047);
 box(-37.92,.014,21.493,.061,.455,.554,'flax32',0xd9bf9f,.06);
 solid(-37.92,21.494,.66,.55,.466);
 const x=-36.395,z=13.622;
 lathe29(x,0,z,[[.012,.094],[.042,.115],[.427,.115],[.463,.107],[.49,.082],[.509,.032]],'plain',0xbb2822,.067,13);
 cyl(x,.011,z,.119,.039,'plain',0x292a2b,.052,12);
 cyl(x,.509,z,.034,.063,'brass',0xb6a27a,.122,8);
 box(x,.554,z,.041,.021,.214,'plain',0x352e27,.046);
 box(x-.113,.213,z,.012,.137,.102,'plain',0xf7ebd8,.059);
 // End panel at the tall landing cupboard. The rail turns into the jamb.
 model=[-41,upperY,12.554,0,-1];
 box(0,.032,.082,1.52,2.149,.047,'milk32',0xe3e0cd,.046);
 box(0,.136,.112,.01,2.044,.01,'plain',0x857867,.043);
 for(const i of [-1,1])rod([i*.081,1.02,.105],[i*.081,1.02,.161],.02,.029,'brass',0x97835c,.074,8);
 box(0,2.168,.069,1.624,.099,.163,'milk32',0xf8f2e5,.05);
 model=null
}


// Winter snowballs. The local view predicts packing, but the host times every
// player's hold, flies the projectile and decides hits on all four guards.
let snowFlights44=[],snowSeq44=0,snowMeshes44=null;
function resetBalls44(){
 snowFlights44=[];snowSeq44=0;
 for(const p of teamPlayers())if(p)Object.assign(p,{snow44:0,snowIntent44:false,toss44:null})
}
function freeSnow44(p){
 return winter26&&!p.tied&&!p.hidden&&!held39(p)&&!p.out26&&!p.lookout&&!p.peeking&&!(p.brace>=0)&&!p.floor
}
function snowControl44(){
 return mode==='play'&&!dialog&&!phoneOpen40()&&!kitOpen()&&feed<0&&escapeStart<0&&freeSnow44(player)
}
function snowStage44(p){return Math.ceil((p.snow44||0)*2)}
function setupSnowButton44(){
 const b=$('snowBtn44');let pointer=null;
 function releaseSnow(){
   pointer=null;held.KeyG=false;
   if(player?.snow44<3)player.snow44=0
 }
 b.onpointerdown=e=>{
   if(e.button!==0||pointer!==null)return;
   e.preventDefault();
   pointer=e.pointerId;
   // A cancelled or emulated pointer can disappear before capture.
   try{b.setPointerCapture(pointer)}catch{}
   held.KeyG=true;pressSnow44()
 };
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>{if(e.pointerId===pointer)releaseSnow()};
 b.oncontextmenu=e=>e.preventDefault();
 window.addEventListener('blur',releaseSnow);
 window.addEventListener('orientationchange',releaseSnow)
}
function snowUI44(){
 const b=$('snowBtn44'),u=player.snow44||0;
 const on=!!(winter26&&snowControl44()&&(u===3||(inPark23(player.x,player.z,player.floor)||court46(player.x,player.z,player.floor))));
 if(b.hidden===on)b.hidden=!on;
 if(!on)return;
 const t=$('snowLabel44'),txt=u===3?'Hodiť guľu':u?'Tvarujem · '+(Math.ceil(10*(3-u))/10).toFixed(1).replace('.',',')+' s':touch?'Guľa · podrž 3 s':'Snehová guľa · podrž 3 s';
 if(txt!==t.textContent)t.textContent=txt;
 b.classList.toggle('ready',u===3);
 const step=Math.round(u*40);
 if(b.step44!==step){b.step44=step;b.style.setProperty('--packing',step/120)}
}
function pressSnow44(){
 if(!winter26||!snowControl44())return;
 const p=player;
 if(p.snow44===3){
   if(guest())broadcast({t:'use',a:'snow44',n:party.round,p:pose(p)});
   else launchSnow44(p);
   p.snow44=0;return
 }
 if(p.snow44||!(inPark23(p.x,p.z,p.floor)||court46(p.x,p.z,p.floor)))return;
 p.item=0;p.lamp=false;resetAim15();
 p.snow44=Number.EPSILON;
 if(guest())sendFrame(true);
 if(readyAudio26())cue26(audio.self,'snow',.18,.88)
}
function requestToss44(p){
 // Store aim at the instant of release. Packet jitter cannot shorten packing.
 if(!freeSnow44(p)||p.item||p.lamp||p.toss44||!(p.snow44>=1.8))return;
 p.toss44={x:p.x,z:p.z,yaw:p.yaw,pitch:p.pitch,crouch:p.crouch,netId:p.netId};
 if(p.snow44>=3)launchSnow44(p)
}
function launchSnow44(p){
 const a=p.toss44||p;
 p.snow44=0;p.toss44=null;p.snowIntent44=false;
 const pitch=a.pitch+.057, v=16*cos(pitch);
 const y=groundAt(a.x,a.z,0)+(a===player?height:a.crouch?.77:1.6)-.114;
 const b={id:++snowSeq44,owner:a.netId,x:a.x,y,z:a.z,vx:v*sin(a.yaw),vy:16*sin(pitch),vz:-v*cos(a.yaw),age:0,end:-1,hit:0};
 snowFlights44.push(b);snowSound44(b,false)
}
function snowSound44(b,end){
 if(end&&b.hit&&b.owner===player.netId)notice((b.hit===2?'Kňaz':'Kostolník')+' · omráčený na 3 s',1.8);
 if(readyAudio26())cue26(soundPoint26(b),end?'snow':'sleeve',end?.54:.27,end?1.31:1.17)
}
function tickBalls44(dt){
 if(!winter26)return;
 for(const p of teamPlayers()){
   const local=p===player;
   if(!local&&guest())continue;
   const pending=!!p.toss44;
   const heldDown=local?held.KeyG&&snowControl44():p.snowIntent44&&time-p.lastPose<1.6;
   const x=local?p.x:p.tx??p.x,z=local?p.z:p.tz??p.z;
   if(!freeSnow44(p)||p.item||p.lamp||(!local&&!heldDown&&!pending)){
     p.snow44=0;p.toss44=null;continue
   }
   if(p.snow44===3)continue;
   if(!pending&&(!heldDown||!(inPark23(x,z,p.floor)||court46(x,z,p.floor))||local&&!p.snow44)){p.snow44=0;continue}
   const was=p.snow44||0,u=was+dt;
   p.snow44=u>=3-1e-8?3:u;
   if(local&&Math.floor(p.snow44*2)>Math.floor(was*2)&&readyAudio26())cue26(audio.self,'snow',p.snow44===3?.24:.12,.95+.11*p.snow44);
   if(pending&&p.snow44===3)launchSnow44(p)
 }
 for(let i=snowFlights44.length-1;i>=0;i--){
   const b=snowFlights44[i];
   if(b.end>=0){b.end+=dt;if(b.end>.64)snowFlights44.splice(i,1);continue}
   // Substeps are shorter than the ball diameter, including on slow phones.
   const n=Math.ceil(dt*240),h=dt/n;
   for(let j=0;j<n;j++){
     b.age+=h;b.x+=b.vx*h;b.z+=b.vz*h;b.y+=(b.vy-4.9*h)*h;b.vy-=9.8*h;
     if(guest())continue;
     const above=b.y-groundAt(b.x,b.z,0);
     if(above<.076||b.age>1.8||above>3.9&&!(inPark23(b.x,b.z)||court46(b.x,b.z))||!clearAt(b.x,b.z,.071,above-.071,0)){b.end=0}
     else if(keeperVisible)for(const g of squad42){
       if(g.floor||g.stunUntil>time)continue;
       const head=b.y-groundAt(g.x,g.z,0)-(g.sitting?1.47:1.9);
       if(head>.07||hypot(b.x-g.x,b.z-g.z)>(head>-.27?.258:.409))continue;
       const owner=teamPlayers().find(a=>a.netId===b.owner);
       rise(g);if(owner)g.remember26(owner,owner.x,owner.z);
       Object.assign(g,{stunLength24:3,stunUntil:time+3,stunYaw:Math.atan2(b.vx,-b.vz),hitWeapon15:1,
         exam:null,caught:false,caughtPlayer:null,_witness:null,_prev:null,prey:null,_path:[],_target:null,
         speed:0,mode:'patrol',alert:0,inspection:0,checking:''});
       b.hit=g.isPriest?2:1;b.end=0;break
     }
     if(b.end>=0){snowSound44(b,true);break}
   }
   if(b.age>2.3)snowFlights44.splice(i,1)
 }
}
function snowState44(){
 return snowFlights44.length?snowFlights44.map(b=>[b.id,b.owner,quant(b.x),quant(b.y),quant(b.z),quant(b.vx),quant(b.vy),quant(b.vz),quant(b.age),quant(b.end),b.hit]):undefined
}
function readSnow44(rows,initial){
 const prev=snowFlights44;snowFlights44=[];
 if(!winter26||!Array.isArray(rows))return;
 for(const row of rows.slice(0,12)){
   if(!Array.isArray(row)||row.length!==11||!row.every(Number.isFinite))continue;
   const [id,owner,x,y,z,vx,vy,vz,age,end,hit]=row;
   const b={id,owner,x,y,z,vx,vy,vz,age,end,hit};
   const old=prev.find(a=>a.id===id);
   if(!initial&&(!old||old.end<0&&end>=0))snowSound44(b,end>=0);
   snowFlights44.push(b)
 }
}
function drawBalls44(cam){
 if(!snowFlights44.length)return;
 const old=model;model=null;
 for(const b of snowFlights44){
   if(b.end<0){
     oval(b.x,b.y,b.z,.075,.073,.076,'plain',0xe8f7ff,.27,9);
     continue
   }
   const t=b.end;
   if(t>.36)continue;
   const r=.024*(1-t/.36);
   for(let i=0;i<13;i++){
     const a=i*2.399,wide=(.92+(i%6)*.18)*t;
     oval(b.x+wide*cos(a)-.019*b.vx*t,b.y+.019+t*(.4+i%4*.53-4.9*t),b.z+wide*sin(a)-.019*b.vz*t,r,r*.79,r,'plain',0xe3f2ff,.31,4)
   }
 }
 model=old
}
// Three cached first-person meshes. The same foreground shader used by the
// electric unit picks up cloth grain, moonlight and lightning.
function buildHands44(){
 const was=batch,origin=model,live=streaming,fig=figureMaterial,mat='knitBall44',parts={};
 if(!tex[mat]){
   const grain=roll14(320044);
   paint(mat,256,256,(c,w,h)=>{
     const map=c.createImageData(w,h),d=map.data;
     for(let i=0;i<d.length;i+=4){d[i+1]=20+grain()*230;d[i+3]=255}
     c.putImageData(map,0,0)
   })
 }
 sheen[mat]=10;
 batch={};model=null;streaming=false;figureMaterial=false;
 const lump=(x,y,z,w,h,d,c,n=11)=>oval(x,y,z,w,h,d,mat,c,0,n);
 const line=(a,b,u,v,c)=>rod(a,b,u,v,mat,c,0,11);
 try{
   const rnd=roll14(8144);
   const n=39,h=23,grid=[];
   for(let i=0;i<=h;i++){
     const lat=(i/h-.5)*Math.PI;
     for(let j=0;j<n;j++){
       const a=j*2*Math.PI/n;
       const r=.079+.0014*sin(a*5+lat*3)*cos(lat)+.0011*cos(lat*7+cos(a*3)*cos(lat))+(rnd()-.5)*.0026*cos(lat);
       grid.push([r*cos(lat)*sin(a),r*sin(lat)*.97,r*cos(lat)*cos(a)])
     }
   }
   for(let i=0;i<h;i++)for(let j=0;j<n;j++){
     const a=i*n+j,b=i*n+(j+1)%n;
     const pts=[grid[a+n],grid[b+n],grid[b],grid[a]];
     quad(...pts,mat,0xffffff,-1);
     normals29(mat,...pts)
   }
   parts.ball=flush({},true);
   for(const i of [-1,1]){
     const glove=0x524640,leather=0x433832,stitch=0x847060;
     const palm=[i*.094,-.046,.009],wrist=[i*.153,-.127,.099];
     line([i*.27,-.28,.232],wrist,.081,.057,0x263344);
     line([i*.174,-.154,.121],[i*.142,-.114,.088],.06,.049,0x303c49);
     line([i*.147,-.121,.094],[i*.144,-.117,.09],.051,.051,0x738091);
     line(wrist,palm,.044,.039,leather);
     lump(...palm,.042,.068,.063,glove,16);
     for(let j=0;j<4;j++){
       const y=.023-j*.026;
       const a=[i*(.096-j*.003),y-.009,-.007],b=[i*(.081-j*.005),y,-.05],c=[i*(.048-j*.005),y-.001,-.07];
       line(a,b,.016,.014,glove);line(b,c,.014,.012,leather);
       for(const xyz of [a,b,c])lump(...xyz,.014,.014,.015,glove,8)
     }
     const thumb=[i*.086,-.035,.059],pad=[i*.045,.003,.071];
     line(thumb,pad,.024,.016,leather);lump(...thumb,.024,.026,.023,glove);
     lump(...pad,.017,.017,.016,glove);
     line([i*.083,-.031,.081],[i*.053,-.001,.088],.0011,.001,stitch);
     for(let j=0;j<6;j++){
       const x=i*(.054+.005*j);
       lump(x,.011-j*.004,.082,.002,.0016,.0019,0xc0d6df,5)
     }
     parts[i]=flush({},true)
   }
 }finally{batch=was;model=origin;streaming=live;figureMaterial=fig}
 return parts
}
function drawHands44(aspect){
 if(!snowMeshes44)snowMeshes44=buildHands44();
 const t=player.snow44/3,reduce=watchReducedMotion?.matches;
 const ready=clamp((t-.856)/.144),r=ready*ready*(3-2*ready);
 const bob=reduce?0:sin(time*2.43)*.002+cos(2*step)*.004*clamp(player.speed/3);
 const squeeze=reduce?0:(1-r)*sin(t*12*Math.PI)*.009;
 const x=.14*min(1,aspect)*r,y=-.174-.014*r+bob+squeeze*.48,z=-.462;
 const size=.59+.41*t,zoom=1.48-.36*clamp(1.05-aspect);
 gl.depthRange(0,.006);
 gl.uniform3f(loc.front,0,0,-1);gl.uniform3f(loc.right,1,0,0);gl.uniform3f(loc.up,0,1,0);
 gl.uniform2f(loc.focus,zoom/aspect,zoom);
 gl.uniform3f(loc.fill40,(inPark23(player.x,player.z)||court46(player.x,player.z))?1.7:1.04,.037,.025);
 gl.uniform2f(loc.coil43,0,0);gl.uniform1i(loc.add,0);gl.uniform1f(loc.lamp,.25);
 function at(key,X,Y,Z){gl.uniform3f(loc.eye,-X,-Y,-Z);draw(snowMeshes44[key])}
 at('ball',x/size,y/size,z/size);
 at(1,x-.044*(1-size)+squeeze,y,z);
 if(r<.98)at(-1,x+.044*(1-size)-squeeze-r*.21,y-squeeze-.24*r,z);
 gl.depthRange(0,1)
}

