// Deterministic derivatives of the client-supplied raster; no tracing or lettering changes.
import sharp from 'sharp';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
(async () => {
  const {data, info} = await sharp('public/images/johnsonrich-logo-gold.png').removeAlpha().raw().toBuffer({resolveWithObject:true});
  const {width:w,height:h}=info;
  const rgba=Buffer.alloc(w*h*4);
  const foreground=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&Math.min(...data.subarray((y*w+x)*3,(y*w+x)*3+3))<245;
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
    const i=(y*w+x)*3,o=(y*w+x)*4;
    if(!foreground(x,y)) continue;
    let solid=true;
    for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++) if(!foreground(x+dx,y+dy)) solid=false;
    let a=1, edgeColor=null;
    if(!solid || Math.min(...data.subarray(i,i+3))>180) {
      // Estimate edge coverage against nearby opaque artwork and remove the white matte.
      let best=null, distance=Infinity;
      for(let dy=-3;dy<=3;dy++) for(let dx=-3;dx<=3;dx++) {
        const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;
        const j=(yy*w+xx)*3;
        if(Math.min(...data.subarray(j,j+3))<(data[i]-data[i+2]>15?100:35)&&dx*dx+dy*dy<distance){best=j;distance=dx*dx+dy*dy;}
      }
      if(best===null && Math.min(...data.subarray(i,i+3))>180) continue;
      if(best!==null){let n=0,d=0;for(let c=0;c<3;c++){n+=(255-data[i+c])*(255-data[best+c]);d+=(255-data[best+c])**2;}a=Math.max(0.01,Math.min(1,n/d));if(a<0.99)edgeColor=data.subarray(best,best+3);}
    }
    for(let c=0;c<3;c++)rgba[o+c]=edgeColor ? edgeColor[c] : data[i+c];
    rgba[o+3]=Math.round(a*255);
  }
  const full=await sharp(rgba,{raw:{width:w,height:h,channels:4}}).extract({left:125,top:128,width:1004,height:878}).png({compressionLevel:9}).toBuffer();
  const emblem=await sharp(rgba,{raw:{width:w,height:h,channels:4}}).extract({left:352,top:128,width:544,height:632}).png({compressionLevel:9}).toBuffer();
  fs.writeFileSync('public/images/johnsonrich-lockup-gold.png',full);
  fs.writeFileSync('public/images/johnsonrich-emblem-gold.png',emblem);
  const inverse=Buffer.from(rgba);
  for(let i=0;i<inverse.length;i+=4) {
    if(inverse[i]-inverse[i+2]<30) inverse[i]=inverse[i+1]=inverse[i+2]=255;
  }
  await sharp(inverse,{raw:{width:w,height:h,channels:4}}).extract({left:352,top:128,width:544,height:632}).png({compressionLevel:9}).toFile('public/images/johnsonrich-emblem-white-gold.png');
  const icon=async(size,bg)=>sharp(emblem).resize(size- Math.round(size*.08),size-Math.round(size*.08),{fit:'contain',background:bg}).extend({top:Math.floor(Math.round(size*.08)/2),bottom:Math.ceil(Math.round(size*.08)/2),left:Math.floor(Math.round(size*.08)/2),right:Math.ceil(Math.round(size*.08)/2),background:bg}).flatten({background:bg}).ensureAlpha().png().toBuffer();
  fs.writeFileSync('src/app/icon.png',await icon(512,'#f5f5f1'));
  fs.writeFileSync('src/app/apple-icon.png',await icon(180,'#f5f5f1'));
  const sizes=[16,32,48], frames=await Promise.all(sizes.map(s=>icon(s,'#f5f5f1')));
  const header=Buffer.alloc(6+16*frames.length);header.writeUInt16LE(1,2);header.writeUInt16LE(frames.length,4);let offset=header.length;
  frames.forEach((f,i)=>{const n=6+i*16;header[n]=sizes[i];header[n+1]=sizes[i];header.writeUInt16LE(1,n+4);header.writeUInt16LE(32,n+6);header.writeUInt32LE(f.length,n+8);header.writeUInt32LE(offset,n+12);offset+=f.length;});
  fs.writeFileSync('src/app/favicon.ico',Buffer.concat([header,...frames]));
  // Patch only the old monogram's rectangle; preserve all existing OG lettering and pixels outside it.
  const original=execFileSync('git',['show','HEAD:public/og.png']);
  const bg={r:245,g:245,b:241,alpha:1};
  const patch=await sharp(emblem).resize(96,116,{fit:'contain',background:bg}).flatten({background:bg}).flatten({background:bg}).ensureAlpha().png().toBuffer();
  await sharp(original).composite([{input:patch,left:74,top:49}]).png().toFile('public/og.png');
})();
