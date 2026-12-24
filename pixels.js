// RGB frames, row-major viewed from front. WLED in 1D mode.
function frame(w,h,mode,t=0,art=[],level=8){
 if(!Number.isInteger(w)||!Number.isInteger(h)||Math.min(w,h)<1||w*h>4096)throw RangeError('Grid');
 const out=new Uint8Array(w*h*3);level=Math.max(0,Math.min(255,level));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const i=y*w+x,j=y*w+(y%2?w-1-x:x),d=Math.abs(x-(w-1)/2);
 let c=0;
 switch(mode){
 case 'Tree':c=y===0&&d<=.5?0xffce35:y>=h-2?(d<=1?0xb75a12:0):d<=y*w/h*.52?((i*17+t)%13===0?0xff2244:0x00cb51):0;break;
 case 'Snow':c=(y+17*h-(t%(17*h))+x*x*7+x*3)%17===0?0xbcdeff:0;break;
 case 'Candy cane':c=(x+y+t)%6<3?0xff0010:0xffdfbc;break;
 case 'Test':c=j===t%(w*h)?0xff0000:0;break;
 case 'Art':c=art[i]||0;break;
 }
 for(let k=0;k<3;k++)out[3*j+k]=Math.round(((c>>(16-8*k))&255)*level/255);
 }return out;
}
function packets(rgb){const list=[];for(let i=0;i<rgb.length;i+=1200){const part=rgb.slice(i,i+1200),b=new Uint8Array(10+part.length),v=new DataView(b.buffer);b.set([i+part.length===rgb.length?65:64,0,1,1]);v.setUint32(4,i);v.setUint16(8,part.length);b.set(part,10);list.push(b)}return list}
if(typeof module!=='undefined')module.exports={frame,packets};