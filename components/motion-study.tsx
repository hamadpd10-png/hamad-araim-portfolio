'use client'

import { useEffect, useState } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

const ink = '#202023'
const steel = '#dadadd'

function Wheel({x, angle}:{x:number;angle:number}){
  return <g transform={`translate(${x} 0) rotate(${angle})`}>
    <circle r="24" fill="#fafafa" stroke={ink} strokeWidth="2"/>
    {Array.from({length:8},(_,i)=><path key={i} d="M0 -11V-19" stroke={ink} strokeWidth="4" transform={`rotate(${45*i})`}/>)}
    <circle r="6" fill={ink}/>
  </g>
}

function Robot({distance:d}:{distance:number}){
  const down = (d>=12 && d<37)||(d>=47 && d<57)
  const x=160+d*7
  return <>
    <path d="M24 218H636" stroke="#bbb"/>
    {[12,37,47,57].map(n=><path key={n} d={`M${160+n*7} 210v42`} stroke="#aaa" strokeDasharray="2 4"/>)}
    {[[12,37],[47,57]].map(([a,b])=><path key={a} d={`M${160+a*7} 216h${7*Math.max(0,Math.min(b,d)-a)}`} stroke={ink} strokeWidth="4"/>)}
    <g transform={`translate(${x} 184)`}>
      <rect x="-133" y="-56" width="139" height="33" rx="6" fill={steel} stroke={ink}/>
      <path d="M-114 -57v-24h59v24M-105 -81v-7h35v7" fill={ink}/>
      <path d="M-110 -69h50M-110 -64h50" stroke="white" strokeDasharray="2 3"/>
      <path d="M-75 -82Q-47 -117 -23 -64" fill="none" stroke={ink} strokeWidth="2"/>
      <rect x="-139" y="-32" width="123" height="64" rx="32" fill={ink}/>
      <rect x="-135" y="-28" width="115" height="56" rx="28" stroke="#aaa" strokeDasharray="2 5" strokeDashoffset={-d*7} fill="none"/>
      {[-107,-48].map(n=><Wheel key={n} x={n} angle={d*7*180/Math.PI/32}/>)}
      <g transform={`translate(0 ${down?0:-19})`}>
        <path d="M-6 -80h12v100l-6 12 -6 -12Z" stroke={ink} strokeWidth="2" fill="white"/>
        <rect x="-7" y="-85" width="14" height="15" rx="3" fill={ink}/>
        <path d="M-4 25h8l-4 7Z" fill={ink}/>
        <path d="M-10 -57v42" stroke={ink} strokeWidth="7" strokeDasharray="3 2"/>
      </g>
      <g transform={`translate(-26 -46) rotate(${down?85:0})`}><circle r="14" fill={ink} stroke={ink} strokeWidth="4" strokeDasharray="4 3"/><path d="M-7 0h14" stroke="white" strokeWidth="2"/></g>
    </g>
    <g fontSize="13" textAnchor="middle" fill="#58585d">
      {['12 cm','25 cm','10 cm','10 cm'].map((t,i)=><text key={t} x={[202,331.5,454,524][i]} y="265">{t}<tspan x={[202,331.5,454,524][i]} dy="20">{['Travel','Draw','Lift','Draw'][i]}</tspan></text>)}
    </g>
    <text x="330" y="46" textAnchor="middle" fontSize="16" fill={ink}>{d===65?'Sequence complete':down?'Marker down':'Marker raised'}</text>
  </>
}

function Opener({progress:p}:{progress:number}){
  const slide=Math.min(1,p/25)
  const angle=180*Math.max(0,p-25)/75
  return <>
    <g transform="translate(330 248)" stroke={ink} strokeWidth="1.5" strokeLinejoin="round">
      <path d="M-216 0a216 216 0 0 1 432 0" fill="none" stroke="#c1c1c6" strokeDasharray="3 6"/>
      <path d="M-175 29h154L-7 0H7V45H-175Z" fill={steel}/>
      <rect x="-212" y="20" width="94" height="47" rx="9" fill={ink}/>
      {Array.from({length:15},(_,i)=><path key={i} d={`M${-207+i*6} 29v29`} stroke="#777" strokeWidth="1"/>)}
      <g transform={`rotate(${-angle})`}>
        <rect x="-14" y="-14" width="230" height="28" rx="13" fill="white"/>
        <rect x="100" y="-6" width="97" height="12" rx="6" fill={steel}/>
        <g transform={`translate(${slide*69} 0)`}>
          <rect x="-25" y="-18" width="56" height="36" rx="4" fill={ink}/>
          {[0,5,10].map(n=><path key={n} d={`M${n} -10v20`} stroke="#aaa"/>)}
        </g>
      </g>
      {slide>.68&&<circle r="7" fill={steel}/>}
    </g>
    <text x="330" y="21" fill={ink} fontSize="15" textAnchor="middle">{p===0?'Sleeve locked':p<25?'Release the sleeve':p===100?'Folded for storage':'Pivot the handle'}</text>
  </>
}

export default function MotionStudy({robot}:{robot:boolean}){
  const [p,setP]=useState(0)
  const [playing,play]=useState(false)
  const [cad,showCad]=useState(false)
  const max=robot?65:100
  useEffect(()=>{
    if(!playing)return
    const start=performance.now()
    let frame:number
    const step=(now:number)=>{
      const next=Math.min(max,p+(now-start)*max/(robot?6500:3000))
      setP(next)
      if(next<max)frame=requestAnimationFrame(step)
      else play(false)
    }
    frame=requestAnimationFrame(step)
    return ()=>cancelAnimationFrame(frame)
  },[playing,robot,max])
  const label=robot?'Travel':'Fold sequence'
  const value=robot?p.toFixed(1)+' cm':Math.round(p)+'%'
  return <div className="mechanism">
    <div className="demo-toolbar"><span>Explore the mechanism</span><div className="view-toggle">
      <button aria-pressed={!cad} onClick={()=>showCad(false)}>Interactive</button>
      <button aria-pressed={cad} onClick={()=>{play(false);showCad(true)}}>Actual CAD</button>
    </div></div>
    {cad?<div className="demo-cad"><img src={robot?'/projects/robot-5.webp':'/projects/opener-1.webp'} alt={robot?'Tracked robot assembly':'Folding opener assembly'}/></div>:<>
      <div className="demo-canvas study-grid">
        <svg viewBox="0 0 660 330" role="img" aria-label={robot?'Tracked robot lifting and lowering its marker between strokes':'Locking sleeve sliding away from the hinge to release the handle'}>
          {robot?<Robot distance={p}/>:<Opener progress={p}/>}
        </svg>
      </div>
      <div className="demo-controls">
        <label>{label}<span>{value}</span><input aria-label={label} aria-valuetext={value} type="range" min="0" step=".1" max={max} value={p} onChange={e=>{play(false);setP(Number(e.target.value))}}/></label>
        <button className="demo-action" onClick={()=>{if(p>=max)setP(0);play(!playing)}}>
          {playing?<Pause size={15}/>:p>=max?<RotateCcw size={15}/>:<Play size={15}/>}
          {playing?'Pause':p>=max?'Replay':p>0?'Resume':robot?'Draw':'Fold'}
        </button>
      </div>
    </>}
    <p className="demo-note">{cad?'Original CAD assembly':robot?'Illustrated motion using target distances.':'Illustrated hinge motion. Drag the slider to unfold.'}</p>
  </div>
}
