import React, {useEffect,useRef,useState} from 'react'
import {TorusKnotGeometry, SphereGeometry, TorusGeometry} from 'three'
import {ArrowDownRight,FileText,Github,Linkedin,Mail,Pause,Play,ChevronLeft,ChevronRight} from 'lucide-react'

const models = ['Torus knot','Sphere','Twisted ring']
function geometry(index){
  if(index===0) return new TorusKnotGeometry(1,.34,420,52)
  if(index===1) return new SphereGeometry(1.5,160,110)
  const ring=new TorusGeometry(1.16,.43,64,300)
  const p=ring.attributes.position
  for(let i=0;i<p.count;i++)
    p.setZ(i,p.getZ(i)+.67*Math.sin(3*Math.atan2(p.getY(i),p.getX(i))))
  return ring
}

function Sculpture(){
  const canvas=useRef(null)
  const angle=useRef([.32,-.35])
  const [model,setModel]=useState(0)
  const [playing,setPlaying]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const el=canvas.current, ctx=el.getContext('2d')
    const shape=geometry(model), points=shape.attributes.position.array
    let frame, visible=false, last=0
    function draw(){
      const [a,b]=angle.current
      const c=Math.cos(a),s=Math.sin(a),u=Math.cos(b),v=Math.sin(b)
      const w=el.width,h=el.height, scale=Math.min(w,h)/3.96
      ctx.clearRect(0,0,w,h)
      ctx.globalCompositeOperation='lighter'
      ctx.fillStyle='#ffb446'
      for(let i=0;i<points.length;i+=3){
        const x=points[i],y=points[i+1],z=points[i+2]
        const Y=y*c-z*s,Z=y*s+z*c
        const depth=(Z*u-x*v+2)/4
        const r=(.003+.006*depth)*scale
        ctx.globalAlpha=.09+.87*depth*depth
        ctx.fillRect(w/2+(x*u+Z*v)*scale,h/2+Y*scale,r,r)
      }
    }
    function tick(time){
      if(time-last>=32){
        angle.current[1]+=Math.min(60,time-last)*.00024
        last=time
        draw()
      }
      frame=requestAnimationFrame(tick)
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      cancelAnimationFrame(frame)
      if(visible && playing) frame=requestAnimationFrame(tick)
    })
    observer.observe(el)
    const resize=new ResizeObserver(()=>{
      const d=Math.min(devicePixelRatio,2)
      el.width=el.clientWidth*d
      el.height=el.clientHeight*d
      draw()
    })
    resize.observe(el)
    let previous
    el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);previous=e}
    el.onpointermove=e=>{
      if(!el.hasPointerCapture(e.pointerId)||!previous)return
      angle.current[0]+=(e.clientY-previous.clientY)*.01
      angle.current[1]+=(e.clientX-previous.clientX)*.01
      previous=e
      draw()
    }
    el.onkeydown=e=>{
      if(!e.key.startsWith('Arrow'))return
      e.preventDefault()
      angle.current[Number(['ArrowLeft','ArrowRight'].includes(e.key))]+=['ArrowUp','ArrowLeft'].includes(e.key)?-.15:.15
      draw()
    }
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();shape.dispose()
      el.onpointerdown=el.onpointermove=el.onkeydown=null}
  },[model,playing])
  return <div className="sculpture">
    <canvas ref={canvas} tabIndex={0} aria-label="3D particle model. Drag or use arrow keys to rotate."/>
    <div className="modelControls">
      <button aria-label="Previous model" onClick={()=>setModel((model+2)%3)}><ChevronLeft/></button>
      <span aria-live="polite">0{model+1} / {models[model]}</span>
      <button aria-label="Next model" onClick={()=>setModel((model+1)%3)}><ChevronRight/></button>
      <button aria-label={playing?'Pause rotation':'Play rotation'} onClick={()=>setPlaying(!playing)}>{playing?<Pause/>:<Play/>}</button>
    </div>
    <small>Drag to rotate</small>
  </div>
}

export default function Hero({personal,profiles}){
  return <section id="hero" className="intro">
    <div className="container introGrid">
      <div>
        <div className="eyebrow">Computer Science & Engineering</div>
        <h1>Akash<br/><span>Degavath</span></h1>
        <p>I’m an engineering student at Vasavi College of Engineering, Hyderabad. I build full-stack apps and AI tools for farming, travel, and healthcare.</p>
        <div className="actions">
          <a href="#projects">View projects <ArrowDownRight/></a>
          <a href={personal.resumePath} target="_blank" rel="noreferrer"><FileText/> Résumé</a>
        </div>
        <div className="socials">
          {[Github,Linkedin].map((Icon,i)=><a key={i} href={profiles[i].url} aria-label={profiles[i].name}><Icon/></a>)}
          <a href={'mailto:'+personal.email} aria-label="Email"><Mail/></a>
        </div>
      </div>
      <Sculpture/>
    </div>
  </section>
}
