export type Point = readonly [number, number]
const colors = ['#000000','#080808','#181818','#303030','#505050','#777777','#A5A5A5','#D2D2D2','#F4F4F4',
  '#72501D','#C99231','#F7C850','#FFF1B4']
export const gold = { ember:9, trail:10, ray:11, core:12 } as const
export const mix = (a: number,b: number,p: number) => a+(b-a)*p
export function seed(i: number) {
  const n=Math.sin(i*127.1+311.7)*43758.5453
  return n-Math.floor(n)
}

export class Pixels {
  readonly ctx: CanvasRenderingContext2D
  private x=0
  private y=0
  private sx=1
  private sy=1

  constructor(canvas: HTMLCanvasElement) {
    this.ctx=canvas.getContext('2d',{alpha:false})!
    this.ctx.imageSmoothingEnabled=false
  }

  frame(draw: () => void, x=0,y=0,sx=1,sy=sx) {
    const [ox,oy,ax,ay]=[this.x,this.y,this.sx,this.sy]
    this.x+=x*ax; this.y+=y*ay; this.sx*=sx; this.sy*=sy
    draw()
    this.x=ox; this.y=oy; this.sx=ax; this.sy=ay
  }

  alpha(value: number, draw: () => void) {
    if(value<=0)return
    if(value>=1){draw();return}
    const old=this.ctx.globalAlpha
    this.ctx.globalAlpha=old*Math.max(0,Math.min(1,value))
    draw()
    this.ctx.globalAlpha=old
  }

  box(x: number,y: number,w: number,h: number,c: number|string) {
    const a=Math.round(this.x+x*this.sx), b=Math.round(this.y+y*this.sy)
    this.ctx.fillStyle=typeof c==='number'?colors[c]:c
    this.ctx.fillRect(a,b,Math.round(this.x+(x+w)*this.sx)-a,Math.round(this.y+(y+h)*this.sy)-b)
  }

  poly(points: readonly Point[], c: number|string) {
    const ys=points.map(([,y])=>y)
    for(let row=Math.floor(Math.min(...ys));row<Math.ceil(Math.max(...ys));row++) {
      const intersections: number[]=[]
      const y=row+.5
      for(let i=0;i<points.length;i++) {
        const [a,b]=points[i], [d,e]=points[(i+1)%points.length]
        if((b>y)!==(e>y)) intersections.push(Math.round(a+(d-a)*(y-b)/(e-b)))
      }
      intersections.sort((a,b)=>a-b)
      for(let i=0;i<intersections.length;i+=2) {
        this.box(intersections[i],row,intersections[i+1]-intersections[i],1,c)
      }
    }
  }

  oval(x: number,y: number,rx: number,ry: number,c: number|string) {
    for(let row=-Math.floor(ry);row<=ry;row++) {
      const half=Math.round(rx*Math.sqrt(1-(row/ry)**2))
      this.box(x-half,y+row,2*half+1,1,c)
    }
  }

  line(a: Point,b: Point,c: number|string,width=1) {
    if(width===1){
      if(a[1]===b[1]){
        this.box(Math.min(a[0],b[0]),a[1],Math.abs(b[0]-a[0])+1,1,c)
        return
      }
      if(a[0]===b[0]){
        this.box(a[0],Math.min(a[1],b[1]),1,Math.abs(b[1]-a[1])+1,c)
        return
      }
    }
    const steps=Math.max(1,Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))))
    for(let i=0;i<=steps;i++) {
      this.box(mix(a[0],b[0],i/steps),mix(a[1],b[1],i/steps),width,width,c)
    }
  }

  sprite(rows: readonly string[],x: number,y: number) {
    rows.forEach((row,iy)=>{
      for(let ix=0;ix<row.length;ix++) {
        if(row[ix]!=='.') this.box(x+ix,y+iy,1,1,Number(row[ix]))
      }
    })
  }
}
