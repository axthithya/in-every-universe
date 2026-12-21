// Approved Phase 03 brief. Triples are Crimm, Siman, combined.
export const wrapped={
  entries:{Roblox:[5221,5321,10542],Instagram:[40464,37734,78198],Combined:[45685,43055,88740]},
  platformShare:[11.88,88.12],personShare:[51.48,48.52],
  text:{Roblox:[5221,5321,10542],Instagram:[39542,35049,74591],Total:[44763,40370,85133]},
  nonText:3607,robloxLead:100,overallLead:2630,
  words:{Roblox:35303,Instagram:336121,Crimm:202448,Siman:168976,combined:371424,characters:1784834,novel:75000},
  bro:[4706,1366,6072],bestBro:[28,86,114],
  emoji:{Crimm:[['cry',1229],['skull',164],['flame',57],['rose',56],['smile',47]],Siman:[['lightHand',332],['cry',94],['hand',76],['laugh',38],['heart',20]],hands:408,total:2669},
  nicknames:[['OLDIE',0,125],['OLD MAN',2,22],['GRANDPA',6,13],['CRIM / CRIMM',8,143],['COLETTE',32,7],['SIMAN',66,10]],
  omg:[1165,5],
  typing:[['All caps (3+ uppercase letters)',2777,2503],['Containing a question mark',2888,2196],['Containing an exclamation mark',9,103],['Single-word messages',7035,8169],['Longest message (words)',255,150]],
  median:3,
  media:[['Photos',506,906,1412],['Audio',10,540,550],['GIFs',155,416,571],['Reels',58,274,332],['Other videos',46,240,286],['Other media/link entries',29,115,144]],
  months:[['August',1190,1190],['September',18653,19363],['October',35633,37084],['November',20274,21097],['December',9383,10006]],
  calendar:{active:121,bothText:120,streak:116,bothPlatforms:66,share:90.3},
  peak:{date:'October 10, 2026',entries:2697,days:[['October 10',2605],['October 9',2324],['October 12',2205],['September 22',2026],['October 6',2016]],robloxDate:'September 1',roblox:642},
  midnight:{texts:20433,share:24},
  ordinary:[['Goodnight club',289,'matched goodnight variations'],['Good morning club',37,'matched good morning variations'],['Laughing together',1199,'matched laughter expressions'],['The little thank-yous',334,'matched expressions of thanks'],['What game?',94,'matched game-selection phrases'],['11:11',21,'exact mentions of 11:11']],
  gaming:{texts:10542,chatDays:88,invites:31,roblox:290,arena:33,teamed:83,friend:'Siman'},
} as const

const w=wrapped
export const awards=[
  ['BRO LORD','Crimm',w.bro[0],'bro variations','type'],
  ['BEST BRO CERTIFIED','Siman',w.bestBro[1],'best bro mentions','heart'],
  ['PROFESSIONAL CRIER','Crimm',w.emoji.Crimm[0][1],'crying emojis','cry'],
  ['PROFESSIONAL DISRESPECTER','Siman',w.emoji.hands,'middle-finger variants','hand'],
  ['PODCAST QUEEN','Siman',w.media[1][2],'audio entries','tape'],
  ['PROFESSIONAL YAPPERS','',w.text.Total[2],'combined text messages','bubble'],
  ['ACCIDENTAL AUTHORS','',w.words.combined,'words exchanged','book'],
  ['MIDNIGHT SURVIVORS','',w.midnight.texts,'texts in the midnight window','moon'],
  ['DUO OF THE YEAR','',w.gaming.teamed,'days teamed up','game'],
  ['THE DAILY DUO','',w.calendar.streak,'consecutive recorded days','calendar'],
  ['CERTIFIED OLDIE','',w.nicknames[0][2],'Oldie mentions','clock'],
  ['OMG ADDICT','Crimm',w.omg[0],'matched OMG variations','type'],
] as const

export const emojiNames={
  cry:'Crying face',skull:'Skull',flame:'Fire',rose:'Wilted flower',smile:'Smiling face',
  lightHand:'Middle finger, light skin tone',hand:'Middle finger',laugh:'Laughing face',heart:'Broken heart',
}
export const number=(value:number)=>value.toLocaleString('en-US')
