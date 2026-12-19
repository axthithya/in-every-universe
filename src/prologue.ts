export const cut = {
  dialogue: 2.25, approach: 36, riding: 44, dance: 49, skate: 54,
  sunrise: 59, crossing: 64, lands: 72.5, rooms: 77.5, arena: 83.5,
  expansion: 89.5, quote: 95, blackout: 101, title: 102,
} as const

export const messages = [
  { id: 'family', start: 2.6, done: 8.2, end: 12.3, sender: 'Siman', text: 'But like no matter what i become i want my mom to be my mom and sister to be my sister and my dad to become my dad idc lets not even talk about it i will start CRYING ISTG' },
  { id: 'included', start: 12.3, done: 14.9, end: 17.8, sender: 'Crimm', text: 'btw u forgot me to add but np i added it anyway, no worries' },
  { id: 'I36806', start: 17.8, done: 21.3, end: 24.6, sender: 'Siman', text: 'Yeah you too i wanna play roblox in next life too and meet you in freaking ability arena' },
  { id: 'I36811', start: 24.6, done: 27.5, end: 30.1, sender: 'Crimm', text: 'nah trust me in every universe we prolly did meet somehow' },
  { id: 'I36816', start: 30.1, done: 33.1, end: 36, sender: 'Siman', text: 'Yeahhh what if in another universe you are girl and i am boy Ahahahahahahhahha' },
] as const

export const motifStart = messages[3].done
export const loadCue = { appear: 81.15, open: 82.38 } as const

export const captions = [
  { start: cut.riding + .42, end: cut.dance, text: 'maybe in some universe we be riding horses' },
  { start: cut.dance + .42, end: cut.skate, text: 'Maybe in another one, me be admiring those moves.' },
  { start: cut.skate + .42, end: cut.sunrise, text: 'Or in another one, we be more cool.', emphasis: 'Skating.' },
  { start: cut.sunrise + .5, end: cut.crossing, text: 'And somewhere, spending the last moments as beautiful as it was.' },
  { start: cut.crossing + 1.1, end: cut.lands, text: 'But little did we know…' },
  { start: cut.lands + .55, end: loadCue.appear, text: 'In this universe, something special got us together.' },
  { start: cut.arena + 1.25, end: cut.quote, text: 'and who know? maybe somehow the magic worked in every other unviverse too' },
]

export function shotAt(t: number) {
  if(t < cut.approach) return 'dialogue'
  if(t < cut.riding) return 'approach'
  if(t < cut.dance) return 'riding'
  if(t < cut.skate) return 'dance'
  if(t < cut.sunrise) return 'skate'
  if(t < cut.crossing) return 'sunrise'
  if(t < cut.lands) return 'crossing'
  if(t < cut.rooms) return 'lands'
  if(t < cut.arena) return 'rooms'
  if(t < cut.expansion) return 'arena'
  if(t < cut.blackout) return 'expansion'
  return t < cut.title ? 'blackout' : 'title'
}
