"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./HomeStory.module.css";

export function RocketStage(){
  const mount=useRef<HTMLDivElement>(null);
  const [ready,setReady]=useState(false);
  const [spin,setSpin]=useState(false);
  const rotating=useRef(false);
  const yaw=useRef(0);
  const tilt=useRef(0);
  useEffect(()=>{rotating.current=spin},[spin]);
  useEffect(()=>{
    const host=mount.current;
    if(!host)return;
    let gone=false,frame=0,visible=true;
    let dispose=()=>{};
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    setSpin(!reduced.matches);
    const observer=new IntersectionObserver(([item])=>{visible=item.isIntersecting});
    observer.observe(host);
    async function load(node:HTMLDivElement){
      const [T,{GLTFLoader}]=await Promise.all([import("three"),import("three/examples/jsm/loaders/GLTFLoader.js")]);
      if(gone)return;
      const gltf=await new GLTFLoader().loadAsync("/saturn-v-nasa.glb");
      if(gone)return;
      const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,1,.1,40);
      const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
      renderer.toneMapping=T.ACESFilmicToneMapping;
      renderer.toneMappingExposure=1.3;
      camera.position.z=6;
      const model=gltf.scene;
      const size=new T.Box3().setFromObject(model).getSize(new T.Vector3());
      if(size.x>size.y && size.x>=size.z)model.rotation.z=Math.PI/2;
      else if(size.z>size.y && size.z>=size.x)model.rotation.x=-Math.PI/2;
      const bounds=new T.Box3().setFromObject(model);
      model.position.sub(bounds.getCenter(new T.Vector3()));
      const body=new T.Group(),pivot=new T.Group();
      body.add(model);body.scale.setScalar(2.95/bounds.getSize(new T.Vector3()).y);
      pivot.add(body);scene.add(pivot);
      scene.add(new T.HemisphereLight(0xffffff,0x749fea,1.8));
      const sun=new T.DirectionalLight(0xffffff,3.2),rim=new T.DirectionalLight(0x3f95ff,5);
      sun.position.set(-3,3,4);rim.position.set(3,1,-2);scene.add(sun,rim);
      const resize=()=>{const w=node.clientWidth,h=node.clientHeight;if(!w||!h)return;
        renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
        pivot.scale.setScalar(Math.min(1.05,camera.aspect*1.2))};
      const ro=new ResizeObserver(resize);ro.observe(node);resize();
      node.appendChild(renderer.domElement);
      let last=performance.now();
      const tick=(time:number)=>{
        if(gone)return;
        frame=requestAnimationFrame(tick);
        const dt=Math.min(50,time-last);last=time;
        if(!visible)return;
        if(rotating.current)yaw.current+=dt*.00042;
        body.rotation.y=yaw.current;
        pivot.rotation.z=-.56+tilt.current;
        pivot.rotation.x=.12+Math.sin(yaw.current)*.11;
        renderer.render(scene,camera);
      };
      dispose=()=>{ro.disconnect();model.traverse(obj=>{
        if(obj instanceof T.Mesh){obj.geometry.dispose();
          const materials:import("three").Material[]=Array.isArray(obj.material)?obj.material:[obj.material];
          materials.forEach(m=>{Object.values(m).forEach(v=>{if(v instanceof T.Texture)v.dispose()});m.dispose()})}
      });renderer.dispose();renderer.domElement.remove()};
      tick(last);setReady(true);
    }
    load(host).catch(()=>{if(!gone)setReady(false)});
    return()=>{gone=true;observer.disconnect();cancelAnimationFrame(frame);dispose()};
  },[]);
  const drag=useRef<[number,number]|null>(null);
  return <figure className={styles.stage}>
    <div className={styles.scope} aria-hidden="true"/>
    {!ready&&<svg className={styles.blueprint} viewBox="0 0 300 300" aria-hidden="true"><g transform="rotate(32 150 150)" fill="none" stroke="currentColor"><path d="M150 8V30L144 47V74L135 97V237L125 264H175L165 237V97L156 74V47L150 30M135 132H165M135 140H165M135 191H165M135 201H165M135 230H165M144 74H156M133 264L130 277H170L167 264"/></g></svg>}
    <div ref={mount} className={styles.viewer} tabIndex={0} role="group" aria-label="Saturn V model. Drag or use the arrow keys to turn it."
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag.current=[e.clientX,e.clientY];setSpin(false)}}
      onLostPointerCapture={()=>{drag.current=null}}
      onPointerMove={e=>{if(!drag.current)return; yaw.current+=(e.clientX-drag.current[0])*.025;
        tilt.current=Math.max(-.3,Math.min(.9,tilt.current+(e.clientY-drag.current[1])*.006));drag.current=[e.clientX,e.clientY]}}
      onKeyDown={e=>{if(!e.key.startsWith("Arrow"))return;e.preventDefault();setSpin(false);
        if(e.key==="ArrowLeft"||e.key==="ArrowRight")yaw.current+=e.key==="ArrowLeft"?-.3:.3;
        else tilt.current=Math.max(-.3,Math.min(.9,tilt.current+(e.key==="ArrowUp" ? .1 : -.1)))}}/>
    <figcaption><span>Saturn V {ready?" / drag to turn":""}</span>{ready&&<button onClick={()=>setSpin(!spin)}>{spin?"Pause spin":"Spin"}</button>}</figcaption>
  </figure>;
}
