import {motion} from 'motion/react'

// 18 × 18 点阵，每个笔画由一组像素坐标组成。
const letters = {
  '你': [
    [4,0,3,3,0,7], [2,6,2,16], [8,0,7,3,5,6],
    [8,3,16,3,16,5,15,6], [11,6,11,16,9,16],
    [8,9,7,12,5,14], [14,9,15,12,16,14]
  ],
  '好':[
    [3,0,2,5,0,10,3,11,6,14], [0,4,6,4,6,7,5,11,3,14,0,16],
    [9,1,16,1,16,2,12,6,12,16,9,16], [8,8,16,8]
  ],
  '，':[[1,12,2,12,2,14,0,16]],
  '我':[
    [1,2,4,1,7,0], [4,2,4,16,2,16], [0,5,16,5],
    [0,12,4,11,7,10], [9,0,10,7,11,11,13,14,15,16,16,16,16,13],
    [15,8,13,11,10,14,7,16], [13,0,15,2]
  ],
  '是':[
    [2,0,14,0,14,6,2,6,2,0], [3,3,13,3], [0,9,16,9],
    [8,9,8,15], [9,12,15,12], [4,12,3,14,0,16], [4,13,6,15,10,16,16,16]
  ],
  '张':[
    [0,1,5,1,5,6,1,6,0,10,5,10,5,15,4,16,1,16],
    [8,0,8,16,12,15], [15,0,13,3,11,5], [7,7,16,7],
    [11,8,12,11,14,14,16,16]
  ],
  '三':[[1,1,15,1], [2,8,14,8], [0,15,16,15]]
}
function ink(points) {
  let path=''
  let [x,y,...ends]=points
  for(let i=0;i<ends.length;i+=2){
    const dx=ends[i]-x,dy=ends[i+1]-y
    const n=Math.max(Math.abs(dx),Math.abs(dy))
    for(let k=0;k<=n;k++) path+='M'+Math.round(x+dx*k/n)+' '+Math.round(y+dy*k/n)+'h2v2h-2z'
    x+=dx;y+=dy
  }
  return path
}
const title='你好，我是张三'
const glyphs=[...title].map(c=>letters[c].map(ink).join(''))
export function Greeting({active}){
  return <h1 className="greeting" tabIndex={-1}>
    <span className="reader">{title}</span>
    <svg viewBox="0 0 150 18" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
      {glyphs.map((d,i)=><motion.path key={i} d={d} transform={'translate('+[0,22,43,53,75,97,119][i]+' 0)'}
        className={i>4?'lime':''} initial={{opacity:0}} animate={{opacity:1}}
        transition={{duration:active?.055:0,delay:active?.19+i*.064:0}}/>)}
      <path className="cursor lime" d="M141 15h9v3h-9z"/>
    </svg>
  </h1>
}

