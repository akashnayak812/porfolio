import React from 'react'
import {Sprout,Plane,Store,HeartPulse,ShoppingCart,ScanEye,ShieldCheck,Car,House,CalendarDays,Ticket,Landmark,Code2} from 'lucide-react'

const designs = {
  agro360:[Sprout,'#76efae','fields'],
  'roamly-ai':[Plane,'#58ccff','route'],
  kiraanam:[Store,'#ffa761','bars'],
  triage:[HeartPulse,'#ff8197','pulse'],
  frictionfix:[ShoppingCart,'#ac92ff','bars'],
  lensguard:[ScanEye,'#65eee8','scan'],
  nyra:[ShieldCheck,'#78bcff','bars'],
  'luxe-cars':[Car,'#ff7056','road'],
  'airbnb-stayfinder':[House,'#ff93aa','fields'],
  'calendar-booklet':[CalendarDays,'#ffc771','scan'],
  eventra:[Ticket,'#d897ff','pulse'],
  'bank-platform':[Landmark,'#81dbff','bars'],
  'hackindia-unfazed':[Code2,'#ffb644','scan']
}

export default function ProjectArt({project}){
  const [Symbol,color,scene]=designs[project.id] || [Code2,'#ffb644','scan']
  return <div className="projectArt" style={{color}}>
    <svg viewBox="0 0 640 360" role="img" aria-label={project.title} fill="none" stroke="currentColor">
      <g opacity=".46">
        {scene==='fields' && Array.from({length:24},(_,i)=>
          <path key={i} d={`M-10 ${165+i*10} Q140 ${68+i*7} 320 ${210+i*6} T660 ${144+i*11}`}/>)}
        {scene==='road' && Array.from({length:25},(_,i)=>
          <path key={i} d={`M320 155 L${i*84-688} 360 M0 ${155+i*i/3}h640`}/>)}
        {scene==='route' && <path className="flightPath" strokeWidth="3" strokeDasharray="9 10" d="M-20 253 Q100 23 164 123 T104 141 T361 166 T531 97 T670 231"/>}
        {scene==='bars' && Array.from({length:32},(_,i)=>{
          const h=40+Math.abs(Math.sin(i*3.67))*105+i*3
          return <rect key={i} x={i*20+3} y={320-h} width="12" height={h} rx="4" fill="currentColor" fillOpacity=".35"/>
        })}
        {scene==='pulse' && Array.from({length:85},(_,i)=>{
          const h=8+Math.pow(Math.sin(i*.135),4)*95*Math.abs(Math.cos(i*.33))
          return <path key={i} strokeWidth="4" strokeLinecap="round" d={`M${i*8} ${166-h}v${2*h}`}/>
        })}
        {scene==='scan' && Array.from({length:18},(_,i)=>
          <rect key={i} width={190+i*29} height={150+i*14} x={225-i*14.5} y={91-i*7} rx="24" transform={`rotate(${i*3} 320 166)`}/>)}
      </g>
      <circle cx="320" cy="166" r="108" strokeDasharray="1 8" strokeWidth="4" opacity=".7"/>
      <circle className="artOrbit" cx="320" cy="166" r="94" strokeWidth="3" strokeDasharray="67 81"/>
      <circle cx="320" cy="166" r="81" fill="#101219"/>
      <Symbol x="272" y="118" width="96" height="96" strokeWidth={1.25}/>
    </svg>
  </div>
}
