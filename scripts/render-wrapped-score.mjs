import { writeFile,mkdir } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { emojiCues,nicknameCues,wrappedCuts,wrappedLength } from '../src/wrapped-timeline.ts'
import { fractureAt,quietAt,rounds,winnerAt } from '../src/cussing-cues.ts'

const rate=22050
const count=rate*wrappedLength
const left=new Float32Array(count),right=new Float32Array(count)
const motif=[57,64,62,69]
function voice(at,note,seconds,level,attack=.045,pan=0,wave=.1,slide=0){
  const start=Math.round(at*rate),frames=Math.min(Math.round(seconds*rate),count-start)
  const fundamental=440*2**((note-69)/12)
  let angle=0
  const l=Math.sqrt((1-pan)*.5)*level,r=Math.sqrt((1+pan)*.5)*level
  for(let i=0;i<frames;i++){
    const t=i/rate
    const envelope=Math.min(t/attack,1)*Math.exp(-3.1*t/seconds)*Math.min((frames-i)/(rate*.08),1)
    angle+=2*Math.PI*fundamental*(1-slide*t/seconds)/rate
    const sample=(Math.sin(angle)+wave*Math.sin(angle*3))*envelope
    left[start+i]+=sample*l;right[start+i]+=sample*r
  }
}
const chords=[[33,45,57,64],[29,41,53,60],[36,48,55,67],[31,43,55,62]]
const starts=Object.values(wrappedCuts)
const retime=old=>old<35?old:old>=56&&old<71?old-21:old>=128?old+wrappedCuts.omg-128:old>=87&&old<110?old+wrappedCuts.emoji-87:undefined
for(let old=0,i=0;old<293;old+=3.4,i++){
  const at=retime(old)
  if(at===undefined)continue
  const soft=old<8||old>=224&&old<234||old>=285
  const notes=chords[i%4]
  notes.forEach((note,j)=>voice(at,note,5.2,soft?.045:.062,soft?1.2:.35,(j-1.5)*.29,.17))
  if(!soft){
    for(let j=0;j<8;j++){
      const beat=at+j*.425
      voice(beat,notes[0]+[0,12,0,7][j%4],.38,.093,.025,0,.34,.1)
      if(j%2===0)voice(beat+.19,notes[(j/2)%4]+12,.4,.035,.02,(-1)**j*.35,.19)
      if(j%2)voice(beat,83+(j%3)*2,.082,.014,.003,-.28,.55,.34)
    }
  }
}
for(const at of [3.2,14,62,158,198,224,250,264,286].map(retime))motif.forEach((note,j)=>{
  voice(at+[0,.52,1.35,1.95][j],note,2.3,.061,.11,j%2?.3:-.3,.14)
  voice(at+[0,.52,1.35,1.95][j]+.2,note+12,1.53,.014,.04,j%2?-.3:.3,.26)
})
for(const [i,at] of starts.entries()){
  if(i===0||at===wrappedCuts.cussing||at===wrappedCuts.nicknames)continue
  voice(at+.18,i%4?74:81,.38,.037,.014,.25,.31)
  voice(at+.33,i%4?81:88,.55,.028,.03,-.2,.21)
}
for(const at of [95,163.1,199,212,265.3,...Array.from({length:12},(_,i)=>270.16+i)].map(retime)){
  voice(at,77,.34,.031,.011,-.27,.27)
  voice(at+.11,84,.72,.032,.022,.24,.33)
}
function arcade(at,note,seconds,level=.09,pan=0,slide=0){
  voice(wrappedCuts.cussing+at,note,seconds,level,.009,pan,.38,slide)
}
for(let i=0;i<6;i++)arcade(.27+i*.22,[48,55,60,65,67,72][i],.18,.065)
for(const [i,cue] of rounds.entries()){
  arcade(cue.start+.09,50+i*2,.28)
  arcade(cue.attack-.48,65,.28,.085)
  arcade(cue.attack,76,.14,.048,-.5)
  if(i!==3)arcade(cue.reply-.35,87,.12,.04,.45,.33)
  for(let j=0;j<(i===3?18:12);j++){
    const at=cue.reply+(i===3?1.1:.08)+j*(i===3?.28:i===0?.49:.34)
    if(at>=cue.ko-.12||i===2&&at>=cue.ko-.72)break
    arcade(at,[43,48,40,46][j%4]+(i===3?-8:0),.21,.073,.1,.15)
    arcade(at+.065,(i===1?85:i===2?92:71)+j%4*2,.13,.043,(j%2?.54:-.44),i===1?-.35:.27)
  }
  arcade(cue.ko, i===2?33:40,i===3?.36:.73,.16,0,.3)
  if(i<3)arcade(cue.ko+1,64+i*2,.36,.07)
}
arcade(rounds[2].ko-.41,96,.16,.08,0,.5)
for(const [i,note] of [55,60,64,67,72].entries())arcade(winnerAt+i*.18,note,.7,.083,(i-2)*.18)
arcade(winnerAt+1.15,38,.92,.13,0,.44)
for(let i=0;i<12;i++)arcade(fractureAt+.15+i*.052,91-i%5*4,.28,.027,Math.sin(i)*.65,.12)
for(const [i,note] of motif.entries())voice(wrappedCuts.cussing+quietAt+.58+i*.72,note,1.65,.068,.065,i%2?.25:-.25,.08)
arcade(rounds[3].reply,32,1,.15,0,.42)
arcade(rounds[3].ko+1.35,54,.42,.065,0,.65)
for(const offset of [emojiCues.crimm,emojiCues.siman]){
  for(let i=0;i<5;i++)voice(wrappedCuts.emoji+offset+.34+i*.31,60+i*3,.31,.054,.01,(i-2)*.3,.23)
}
const stamp=wrappedCuts.emoji+emojiCues.stamp
voice(stamp,42,.64,.19,.005,0,.45,.6)
voice(stamp+.08,78,.32,.054,.006,0,.34,.52)
const origin=wrappedCuts.nicknames
for(const [i,offset] of [0,4,8,12,16,20,43,47,51,55,59,63,67].entries()){
  chords[i%4].forEach((note,k)=>voice(origin+offset+k*.13,note,4.85,.049,.48,(k-1.5)*.28,.08))
}
for(let i=0;i<10;i++){
  const at=origin+nicknameCues.map+i*1.6
  for(let j=0;j<3;j++)voice(at+j*.19,motif[(i+j)%4]+12,.79,.037,.04,j*.52-.52)
}
voice(origin+nicknameCues.rat,43,1.3,.13,.05,0,.2,.44)
for(let i=0;i<30;i++){
  const at=origin+nicknameCues.tree+i*(nicknameCues.peak-nicknameCues.tree)/30
  voice(at,[48,55,60,50][i%4],.32,.078,.012,0,.32,.05)
  voice(at+.07,72+i*7%15,.21,.044,.01,i%2?.42:-.42,.22,i%3?-.19:.3)
}
for(const [i,note] of motif.entries()){
  voice(origin+nicknameCues.bro+i*.7,note,2.7,.073,.095,i%2?.24:-.24,.09)
}
voice(origin+nicknameCues.stars+.8,81,1.25,.036,.15,.3)
const pcm=Buffer.alloc(44+count*4)
pcm.write('RIFF',0);pcm.writeUInt32LE(pcm.length-8,4);pcm.write('WAVEfmt ',8);pcm.writeUInt32LE(16,16)
pcm.writeUInt16LE(1,20);pcm.writeUInt16LE(2,22);pcm.writeUInt32LE(rate,24);pcm.writeUInt32LE(rate*4,28)
pcm.writeUInt16LE(4,32);pcm.writeUInt16LE(16,34);pcm.write('data',36);pcm.writeUInt32LE(count*4,40)
for(let i=0;i<count;i++){
  const t=i/rate
  const gain=Math.min(t/.7,(wrappedLength-t)/3,1)
  pcm.writeInt16LE(Math.round(Math.tanh(left[i]*gain)*32767),44+i*4)
  pcm.writeInt16LE(Math.round(Math.tanh(right[i]*gain)*32767),46+i*4)
}
await mkdir('qa/phase03',{recursive:true})
await writeFile('qa/phase03/wrapped-score.wav',pcm)
const ffmpeg=process.env.WRAPPED_FFMPEG??'qa/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const output=spawnSync(ffmpeg,['-hide_banner','-loglevel','error','-y','-i','qa/phase03/wrapped-score.wav','-c:a','libmp3lame','-b:a','80k','src/assets/wrapped-score.mp3'],{stdio:'inherit'})
if(output.status!==0)throw Error('Phase 03 score encoding failed')
