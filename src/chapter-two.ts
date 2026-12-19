type Line=readonly [sender:'Crimm'|'Siman',text:string,hold:number,highlight?:true]
function scene(start:number,date:string,lines:readonly Line[]) {
  let next=start
  return {date, lines:lines.map(([sender,text,hold,highlight])=>{
    const at=next
    next+=highlight?hold:Math.max(1.08,.9+text.length/16)
    return {sender,text,at,end:next,highlight}
  }),end:next}
}

const instagram=scene(11.45,'November 22, 2026 · Instagram',[
    ['Siman','thats a bad habit btw',2],
    ['Siman','over sharing',1.6],
    ['Crimm','kinda bad but thats the best thing abt u bro',3.05],
    ['Crimm','atleast for me',1.65],
    ['Crimm','most real person i have ever seen in a very unreal way',7,true],
    ['Siman','so u mean i dont have any otehr best thing',2.8],
    ['Siman','alr thats how it is',1.9],
    ['Crimm','..',1.4],
])

const pullback=instagram.end+.65
export const beats={rewind:2,laptop:4.45,reflections:10.45,pullback,phone:pullback+4.2,field:pullback+10.2} as const
export const calendarCue={start:2.24,interval:.35} as const
const roblox=scene(beats.field+1,'September 18, 2026 · Roblox',[
    ['Siman',"i love to hear people's first impression of me",3],
    ['Crimm','idk thought u were funny smth',2.1],
    ['Crimm','kinda cool',1.4],
    ['Crimm','to be honest',1.4],
    ['Crimm','thats it',1.35],
    ['Siman','bahahahs more more',1.65],
    ['Crimm','like the vibe',1.4],
    ['Crimm','most of the roblox players are npc',2.25],
    ['Crimm','and u were not',1.6],
    ['Siman','reallly',1.35],
    ['Crimm','u felt alive',8.8,true],
    ['Siman','wow',1.8],
])
export const conversations=[instagram,roblox]
export const chapterTwoLength=Math.ceil(roblox.end+4.5)

export function conversationAt(t:number) {
  for(const group of conversations) {
    const line=group.lines.find(line=>t>=line.at&&t<line.end)
    if(line)return {line,group}
  }
}

export const rewindMonths=['December','November','October','September','August'] as const

export const reflectionLine=conversations[0].lines.find(line=>line.highlight)!
export const sunflowerLine=conversations[1].lines.find(line=>line.highlight)!
