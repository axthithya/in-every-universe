export const nicknameCues={map:5.5,universe:21.5,rat:24.5,tree:26,peak:40.5,return:43,favourite:49,bro:54,chat:56,end:69} as const
export const emojiCues={crimm:6,siman:12,ban:18,stamp:19.45,end:23} as const
export const emojiLineupX=[240,152,328,71,409] as const
export const emojiLineupOrder=[3,1,0,2,4] as const
export const wrappedCuts={
  intro:0, platforms:17, novels:35, cussing:50, emoji:108, nicknames:131,
  omg:203, typing:213, media:230, city:250, calendar:269, peak:282,
  midnight:298, ordinary:309, gaming:330, cabinet:345, ending:360,
} as const
export const wrappedLength=wrappedCuts.nicknames+nicknameCues.end
export type WrappedShot=keyof typeof wrappedCuts
const ordered=Object.entries(wrappedCuts).reverse() as [WrappedShot,number][]
export function wrappedShot(time:number){
  const [shot,start]=ordered.find(([,start])=>time>=start)??['intro',0]
  return {shot,local:time-start}
}
