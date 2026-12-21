import { useEffect,useRef } from 'react'
import { Pixels } from './pixels'

function hand(p:Pixels,light:boolean) {
  const c=light?8:6
  p.poly([[3,15],[3,8],[5,7],[6,10],[6,2],[7,1],[9,1],[10,2],[10,8],[12,7],[14,8],[15,11],[14,15],[12,17],[6,17]],c)
  p.line([6,10],[6,13],5);p.line([10,8],[10,11],5);p.line([12,8],[12,11],5)
}
export function drawIcon(p:Pixels,icon:string,x:number,y:number,size=1){
  p.frame(()=>{
    switch(icon){
      case 'cry':case 'smile':case 'laugh':
        p.oval(9,9,8,8,4);p.oval(9,8,7,7,7)
        p.line([4,6],[7,7],3);p.line([11,7],[14,6],3)
        if(icon==='smile')p.line([6,11],[12,11],4)
        else {p.oval(9,11,4,3,2);p.box(7,10,5,1,8)}
        if(icon==='cry'){p.box(3,8,2,7,8);p.box(13,8,2,7,8)}
        break
      case 'hand':case 'lightHand':hand(p,icon==='lightHand');break
      case 'skull':
        p.oval(9,7,7,6,7);p.box(5,10,9,5,7)
        p.oval(6,7,2,2,2);p.oval(12,7,2,2,2);p.box(9,9,1,2,3)
        for(const xx of [6,9,12])p.box(xx,13,1,2,4)
        break
      case 'flame':
        p.poly([[8,17],[3,13],[3,8],[6,11],[6,6],[10,1],[10,7],[13,5],[15,10],[14,15]],6)
        p.poly([[8,16],[6,13],[9,8],[10,12],[12,10],[12,14]],8);break
      case 'rose':
        p.line([6,16],[10,4],5,2);p.line([8,11],[4,9],5,2)
        p.oval(12,5,4,3,6);p.box(8,3,6,2,7);p.box(13,7,2,3,4);break
      case 'heart':
        p.poly([[9,5],[5,2],[2,3],[1,7],[4,12],[9,16],[14,12],[17,7],[16,3],[13,2]],7)
        p.line([10,5],[7,9],2);p.line([7,9],[11,10],2);p.line([11,10],[9,15],2);break
      case 'tape':
        p.box(1,4,16,10,6);p.box(3,6,12,5,3)
        p.oval(6,8,2,2,7);p.oval(12,8,2,2,7);p.box(6,12,6,1,4);break
      case 'book':
        p.box(3,1,12,16,6);p.box(4,2,2,14,3);p.box(7,5,6,2,8);p.box(7,8,4,1,4);break
      case 'moon':
        p.oval(9,9,7,7,7);p.oval(13,6,6,6,0);break
      case 'calendar':
        p.box(2,3,14,13,6);p.box(2,3,14,4,4);p.box(5,1,2,4,8);p.box(11,1,2,4,8)
        for(let i=0;i<6;i++)p.box(5+i%3*3,9+Math.floor(i/3)*3,2,2,3);break
      case 'clock':
        p.oval(9,9,7,7,6);p.oval(9,9,6,6,2);p.line([9,9],[9,4],8);p.line([9,9],[12,10],7);break
      case 'game':
        p.poly([[5,5],[13,5],[16,7],[17,13],[14,15],[11,12],[7,12],[4,15],[1,13],[2,7]],6)
        p.box(4,7,1,4,3);p.box(3,8,4,1,3);p.box(12,8,2,2,8);break
      case 'photo':
        p.box(1,2,16,15,7);p.box(3,4,12,9,3)
        p.poly([[3,12],[6,8],[9,12],[12,7],[15,11],[15,13],[3,13]],5);p.box(6,5,2,2,8);break
      case 'film':
        p.box(1,2,16,14,7);p.box(4,5,10,8,3)
        for(let i=0;i<4;i++){p.box(2+i*4,3,2,1,3);p.box(2+i*4,14,2,1,3)}
        break
      case 'phone':
        p.box(5,0,9,18,6);p.box(6,2,7,13,3);p.box(7,5,5,1,7);p.box(8,7,4,1,5);break
      case 'watch':
        p.box(7,0,5,18,4);p.oval(9,9,5,5,7);p.oval(9,9,4,4,2);p.line([9,9],[9,6],8);p.line([9,9],[12,9],7);break
      case 'bowl':
        p.oval(9,7,8,3,7);p.poly([[1,7],[17,7],[13,14],[5,14]],6);p.box(5,7,8,1,4);break
      case 'planet':
        p.oval(9,9,6,6,6);p.line([0,11],[17,7],8);p.line([1,12],[16,8],5);break
      case 'paw':
        p.oval(9,12,5,4,6);for(let i=0;i<4;i++)p.oval(3+i*4,5+Math.abs(i-1.5),1.5,2,7);break
      case 'star':
        p.box(8,1,2,16,7);p.box(1,8,16,2,7);p.box(6,6,6,6,5);p.box(8,8,2,2,8);break
      case 'type':
        p.box(1,4,16,11,6);p.box(3,6,12,7,2);p.box(5,8,2,2,7);p.box(9,8,2,2,7);p.box(5,11,8,1,5);break
      default:
        p.box(1,3,16,11,6);p.box(2,4,14,9,3);p.poly([[4,13],[4,17],[9,13]],6)
        p.box(4,6,9,1,7);p.box(4,9,6,1,5)
    }
  },x,y,size)
}
export function EmojiIcon({icon}:{icon:string}){
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{if(ref.current)drawIcon(new Pixels(ref.current),icon,0,0)},[icon])
  return <canvas ref={ref} className="wrapped-icon" width="18" height="18" aria-hidden="true"/>
}
