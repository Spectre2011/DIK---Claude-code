import { useState, useEffect, useRef, useCallback } from "react";

const T = {
  navy:"#0D2B55",navyDeep:"#081d3d",navyMid:"#1a3d6b",
  teal:"#00B5C8",tealLight:"#33C8D8",green:"#4CAF82",
  white:"#FFFFFF",bg:"#F2F5F9",card:"#FFFFFF",border:"#E4E9F0",
  gray1:"#F0F3F7",gray2:"#E2E8F0",gray3:"#CBD5E0",gray4:"#94A3B8",
  gray5:"#64748B",gray6:"#334155",text:"#0F1D2E",red:"#E53E3E",
};

const GS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Playfair+Display:wght@700;800&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    html,body{width:100%;height:100%;overflow:hidden;background:#060e1c;font-family:'Nunito',sans-serif;-webkit-font-smoothing:antialiased;}
    ::-webkit-scrollbar{width:0;height:0;}
    input,textarea,button{font-family:'Nunito',sans-serif;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes slideR{from{transform:translateX(100%);opacity:.3}to{transform:translateX(0);opacity:1}}
    @keyframes slideL{from{transform:translateX(-100%);opacity:.3}to{transform:translateX(0);opacity:1}}
    @keyframes bounceIn{0%{transform:scale(.3);opacity:0}50%{transform:scale(1.1)}70%{transform:scale(.95)}100%{transform:scale(1);opacity:1}}
    @keyframes checkPop{0%{transform:scale(0) rotate(-45deg);opacity:0}60%{transform:scale(1.3) rotate(5deg)}100%{transform:scale(1) rotate(0deg);opacity:1}}
    @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
  `}</style>
);

function Sc({ children, dir="right", bg=T.bg }) {
  const anim = dir==="left"?"slideL":"slideR";
  return (
    <div style={{ position:"absolute",inset:0,background:bg,animation:`${anim} .28s cubic-bezier(.25,.46,.45,.94) both`,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      {children}
    </div>
  );
}

function SBar({ light }) {
  const c = light?"rgba(255,255,255,.95)":T.text;
  return (
    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 22px 2px",flexShrink:0 }}>
      <span style={{ fontSize:13,fontWeight:700,color:c,letterSpacing:".3px" }}>9:41</span>
      <div style={{ display:"flex",gap:5,alignItems:"center" }}>
        <svg width="17" height="12" viewBox="0 0 17 12" fill={c}><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="4.5" y="4.5" width="3" height="7.5" rx="1"/><rect x="9" y="2" width="3" height="10" rx="1"/><rect x="13.5" y="0" width="3" height="12" rx="1"/></svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill={c}><path d="M8 9a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/><path d="M2.5 5.5A7.7 7.7 0 0 1 8 3.3a7.7 7.7 0 0 1 5.5 2.2l1.3-1.3A9.5 9.5 0 0 0 8 1.5a9.5 9.5 0 0 0-6.8 2.7z" opacity=".5"/><path d="M4.8 7.8A4.5 4.5 0 0 1 8 6.5a4.5 4.5 0 0 1 3.2 1.3l1.3-1.3A6.3 6.3 0 0 0 8 4.8a6.3 6.3 0 0 0-4.5 1.7z" opacity=".75"/></svg>
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none"><rect x=".5" y=".5" width="20" height="11" rx="2.5" stroke={c} strokeOpacity=".4"/><rect x="2" y="2" width="15" height="8" rx="1.5" fill={c}/><path d="M22 4v4a2 2 0 0 0 0-4z" fill={c} opacity=".4"/></svg>
      </div>
    </div>
  );
}

function Logo({ size=26, white=false }) {
  return (
    <div style={{ display:"flex",alignItems:"center",gap:7 }}>
      <svg width={size} height={size} viewBox="0 0 44 44">
        <ellipse cx="22" cy="13" rx="9" ry="13" fill={white?"#fff":T.teal} transform="rotate(-18 22 22)" opacity=".95"/>
        <ellipse cx="22" cy="31" rx="9" ry="13" fill={white?"#fff":T.green} transform="rotate(18 22 22)" opacity=".95"/>
      </svg>
      <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:900,fontSize:size*.7,color:white?"#fff":T.navy,letterSpacing:"-.5px" }}>Keralty</span>
    </div>
  );
}

function Btn({ children, onClick, disabled, outline, style: s={} }) {
  const [p,setP]=useState(false);
  return (
    <button onClick={onClick} disabled={disabled}
      onMouseDown={()=>setP(true)} onMouseUp={()=>setP(false)}
      onTouchStart={()=>setP(true)} onTouchEnd={()=>setP(false)}
      style={{ width:"100%",padding:"16px",borderRadius:16,border:outline?`2px solid ${T.navy}`:"none",
        background:outline?"transparent":disabled?T.gray3:T.navy,
        color:outline?T.navy:"#fff",fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,
        transform:p?"scale(.97)":"scale(1)",transition:"transform .12s,background .2s",
        boxShadow:outline||disabled?"none":"0 4px 20px rgba(13,43,85,.3)",
        cursor:disabled?"not-allowed":"pointer",...s }}>
      {children}
    </button>
  );
}

function Input({ icon, placeholder, type="text", value, onChange, right, onRight }) {
  const [f,setF]=useState(false);
  const icons={
    mail:<><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,4 12,13 2,4"/></>,
    lock:<><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
    user:<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    phone:<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6z"/>,
    eye:<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    eyeOff:<><path d="M17.94 17.94A10 10 0 0 1 12 20c-7 0-11-8-11-8a18 18 0 0 1 5.06-5.94M9.9 4.24A9 9 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>,
  };
  return (
    <div style={{ position:"relative",marginBottom:12 }}>
      {icon&&<div style={{ position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",pointerEvents:"none" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={f?T.teal:T.gray4} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</svg>
      </div>}
      <input type={type} value={value} onChange={onChange} placeholder={placeholder}
        onFocus={()=>setF(true)} onBlur={()=>setF(false)}
        style={{ width:"100%",padding:`14px ${right?44:16}px 14px ${icon?44:16}px`,borderRadius:14,border:`2px solid ${f?T.teal:T.border}`,background:T.card,fontSize:15,fontFamily:"'Nunito',sans-serif",color:T.text,outline:"none",transition:"border-color .2s",boxShadow:f?"0 0 0 4px rgba(0,181,200,.1)":"none" }}/>
      {right&&<button onClick={onRight} style={{ position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",background:"none",border:"none" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.gray4} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icons[right]}</svg>
      </button>}
    </div>
  );
}

function BNav({ active, go }) {
  const tabs=[
    {id:"home",label:"Inicio",d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"},
    {id:"notifications",label:"Alertas",d:"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"},
    {id:"saved",label:"Guardados",d:"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"},
    {id:"explore",label:"Explorar",d:"M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"},
  ];
  return (
    <div style={{ display:"flex",background:T.card,borderTop:`1px solid ${T.border}`,paddingBottom:16,paddingTop:6,flexShrink:0 }}>
      {tabs.map(t=>{
        const a=active===t.id;
        return (
          <button key={t.id} onClick={()=>go(t.id)} style={{ flex:1,background:"none",border:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"6px 4px" }}>
            <div style={{ width:32,height:32,borderRadius:10,background:a?T.navy:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={a?"#fff":T.gray4} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={t.d}/></svg>
            </div>
            <span style={{ fontSize:10,fontFamily:"'Nunito',sans-serif",fontWeight:a?800:500,color:a?T.navy:T.gray4 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function OptionRow({ emoji, label, checked, onClick }) {
  return (
    <div onClick={onClick} style={{ display:"flex",alignItems:"center",gap:14,padding:"16px 18px",background:T.card,borderRadius:16,marginBottom:10,cursor:"pointer",border:`2px solid ${checked?T.teal:"transparent"}`,boxShadow:checked?"0 0 0 0 transparent":"0 2px 8px rgba(0,0,0,.04)",transition:"all .15s" }}>
      <span style={{ fontSize:22 }}>{emoji}</span>
      <span style={{ flex:1,fontFamily:"'Nunito',sans-serif",fontSize:15,fontWeight:600,color:T.text }}>{label}</span>
      <div style={{ width:24,height:24,borderRadius:"50%",background:checked?T.navy:"transparent",border:`2.5px solid ${checked?T.navy:T.gray3}`,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s",animation:checked?"checkPop .3s ease":"none" }}>
        {checked&&<svg width="12" height="9" viewBox="0 0 12 9" fill="none"><path d="M1 4.5L4.5 8L11 1" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </div>
    </div>
  );
}

function DarkCard({ emoji, title, subtitle, tags, views, location, onClick }) {
  const [p,setP]=useState(false);
  return (
    <div onClick={onClick} onMouseDown={()=>setP(true)} onMouseUp={()=>setP(false)} onTouchStart={()=>setP(true)} onTouchEnd={()=>setP(false)}
      style={{ background:`linear-gradient(135deg,${T.navy},${T.navyDeep})`,borderRadius:22,padding:"18px 20px",minWidth:268,cursor:"pointer",position:"relative",overflow:"hidden",transform:p?"scale(.97)":"scale(1)",transition:"transform .15s",boxShadow:"0 8px 32px rgba(13,43,85,.3)" }}>
      <div style={{ position:"absolute",top:-30,right:-30,width:120,height:120,borderRadius:"50%",background:"rgba(0,181,200,.06)" }}/>
      <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:14,position:"relative" }}>
        <div style={{ width:44,height:44,borderRadius:12,background:"rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22 }}>{emoji}</div>
        <div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:14,color:"#fff" }}>{title}</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:"rgba(255,255,255,.55)" }}>{subtitle}</div>
        </div>
        <div style={{ marginLeft:"auto" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1.8" strokeLinecap="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
        </div>
      </div>
      <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:14 }}>
        {tags.map((t,i)=><span key={i} style={{ padding:"4px 10px",borderRadius:50,background:"rgba(255,255,255,.1)",color:"rgba(255,255,255,.85)",fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:600 }}>{t}</span>)}
      </div>
      <div style={{ display:"flex",justifyContent:"space-between" }}>
        <span style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:"rgba(255,255,255,.6)" }}>{views}</span>
        <span style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:"rgba(255,255,255,.6)" }}>{location}</span>
      </div>
    </div>
  );
}

function LightCard({ emoji, title, subtitle, views, bg, onClick }) {
  const [p,setP]=useState(false);
  return (
    <div onClick={onClick} onMouseDown={()=>setP(true)} onMouseUp={()=>setP(false)} onTouchStart={()=>setP(true)} onTouchEnd={()=>setP(false)}
      style={{ background:bg||T.gray1,borderRadius:20,padding:"20px 14px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:10,transform:p?"scale(.96)":"scale(1)",transition:"transform .15s",boxShadow:"0 2px 12px rgba(0,0,0,.05)" }}>
      <div style={{ width:54,height:54,borderRadius:"50%",background:"rgba(255,255,255,.7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26 }}>{emoji}</div>
      <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:13,color:T.text,textAlign:"center",lineHeight:1.3 }}>{title}</div>
      <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.gray4,fontWeight:500 }}>{subtitle}</div>
      <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.gray4,fontWeight:500 }}>{views} vistas</div>
    </div>
  );
}

function Socials() {
  return (
    <div style={{ display:"flex",justifyContent:"center",gap:16,marginBottom:20 }}>
      {[["🍎","#000"],["G","#EA4335"],["f","#1877F2"]].map(([l,c],i)=>(
        <button key={i} style={{ width:54,height:54,borderRadius:"50%",border:`2px solid ${T.border}`,background:T.card,display:"flex",alignItems:"center",justifyContent:"center",fontSize:i===0?22:17,fontWeight:800,color:c }}>
          {l}
        </button>
      ))}
    </div>
  );
}

/* ─── DATA ─── */
const CAPS = [
  {id:1,emoji:"🔵",title:"Manifiesto Keralty",subtitle:"Infografía",tags:["Innovación","5 min","Any"],views:"+1300 vistas",location:"California, USA",dark:true},
  {id:2,emoji:"🎙",title:"Podcast Decisiones",subtitle:"Spotify",tags:["Salud","10 min","Any"],views:"+1600 vistas",location:"Bogotá, CO",dark:true},
  {id:3,emoji:"📘",title:"Evento - Decisiones",subtitle:"Facebook",tags:["Evento","25 min","Junior"],views:"+1300 vistas",location:"Seattle, USA",dark:true},
];
const RECS=[
  {id:4,emoji:"🏀",title:"Semiología",subtitle:"Valor en salud",views:"+800",bg:"#FFE8F0"},
  {id:5,emoji:"📘",title:"Evento #1",subtitle:"Facebook",views:"+600",bg:"#E8F0FF"},
  {id:6,emoji:"🏥",title:"Cirugía Electiva",subtitle:"Keralty",views:"+500",bg:"#E8FFE8"},
  {id:7,emoji:"🔍",title:"Diagnóstico",subtitle:"Keralty",views:"+400",bg:"#FFF0E8"},
];
const ALL_CAPS=[
  {id:10,emoji:"🏥",title:"Cirugía electiva",bg:"#F0E8FF"},
  {id:11,emoji:"💡",title:"El valor del diagnóstico",bg:"#E8F8FF"},
  {id:12,emoji:"🫁",title:"Atención EPOC",bg:"#FFE8FF"},
  {id:13,emoji:"🔵",title:"Manifiesto Keralty",bg:"#E8F0FF"},
  {id:14,emoji:"💡",title:"Valor del diagnóstico",bg:"#E8F8FF"},
  {id:15,emoji:"👶",title:"Atención en pediatría",bg:"#FFE8E8"},
  {id:16,emoji:"🦴",title:"Salud Osteomuscular",bg:"#FFF8E8"},
  {id:17,emoji:"💊",title:"Diabetes Liraglutide",bg:"#E8FFE8"},
];

const TIMELINE=[
  {label:"Sesión final",date:"Not yet",done:false,current:false,trophy:true},
  {label:"Porque la salud",date:"29/06/23  02:00 pm",done:false,current:true},
  {label:"Economía de la salud",date:"21/06/23  04:00 pm",done:true},
  {label:"Búsqueda de literatura",date:"12/06/23  10:00 am",done:true},
  {label:"Valor en salud",date:"05/06/23  11:00 am",done:true},
  {label:"Impacto e importancia",date:"25/05/23  09:00 am",done:true},
  {label:"Podcast Decisiones",date:"17/05/23  11:00 am",done:true},
];

/* ══════════════════ SCREEN COMPONENTS ══════════════════ */

function SplashSc({go}) {
  useEffect(()=>{const t=setTimeout(()=>go("onboard0"),2400);return()=>clearTimeout(t);},[]);
  return (
    <Sc bg={T.navyDeep} dir="left">
      <div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:32 }}>
        <div style={{ animation:"bounceIn .8s ease .3s both" }}><Logo size={54} white/></div>
        <div style={{ animation:"fadeUp .6s ease 1s both",textAlign:"center" }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:900,fontSize:11,color:"rgba(255,255,255,.4)",letterSpacing:4,textTransform:"uppercase" }}>IGEC</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:"rgba(255,255,255,.3)",marginTop:4 }}>Instituto Global de Excelencia Clínica</div>
        </div>
        <div style={{ animation:"fadeIn .5s ease 1.5s both",width:32,height:3,borderRadius:99,background:"rgba(255,255,255,.1)",overflow:"hidden" }}>
          <div style={{ width:"100%",height:"100%",backgroundImage:`linear-gradient(90deg,transparent,${T.teal},transparent)`,backgroundSize:"200% 100%",animation:"shimmer 1.4s linear infinite" }}/>
        </div>
      </div>
    </Sc>
  );
}

const SLIDES=[
  {step:0,emoji:"🎉",title:"BIENVENIDO",sub:"El Centro de Evidencia, Investigación e Innovación para Decisiones en Salud (CEIIDS) tiene el gusto de saludarte",next:"onboard1",bg:"#EFF6FF"},
  {step:1,emoji:"💡",title:"Decisiones\nInteligentes",sub:"Es para nosotros un gusto presentar nuestra campaña de decisiones que generan valor en salud",next:"onboard2",bg:"#F0FFF4"},
  {step:2,emoji:"🏥",title:"Propósito",sub:"Posicionar y transferir los conceptos que validan la atención centrada en las personas",next:"onboard3",bg:"#FFF7ED"},
  {step:3,emoji:"🔬",title:"¿Cómo?",sub:"Orientando la toma de decisiones informadas en datos y evidencia científica",next:"welcome",bg:"#F5F3FF"},
];

function OnboardSc({slide,go}) {
  const [v,setV]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setV(true),80);return()=>clearTimeout(t);},[]);
  return (
    <Sc bg={slide.bg}>
      <SBar/>
      <div style={{ display:"flex",justifyContent:"center",padding:"8px 0 4px" }}><Logo size={26}/></div>
      <div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 36px",textAlign:"center",gap:28 }}>
        <div style={{ fontSize:88,animation:v?"bounceIn .6s ease both":"none" }}>{slide.emoji}</div>
        <div style={{ animation:v?"fadeUp .5s ease .2s both":"none" }}>
          <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:26,color:T.text,whiteSpace:"pre-line",lineHeight:1.2,marginBottom:14 }}>{slide.title}</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray5,lineHeight:1.7,fontWeight:500 }}>{slide.sub}</div>
        </div>
        <div style={{ display:"flex",gap:7,animation:v?"fadeUp .5s ease .35s both":"none" }}>
          {[0,1,2,3].map(i=><div key={i} style={{ width:i===slide.step?28:8,height:8,borderRadius:4,background:i===slide.step?T.navy:T.gray2,transition:"all .3s" }}/>)}
        </div>
      </div>
      <div style={{ padding:"0 24px 36px",display:"flex",gap:14,alignItems:"center",animation:v?"fadeUp .5s ease .45s both":"none" }}>
        <button onClick={()=>go("welcome")} style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:15,fontWeight:600,color:T.gray4 }}>Omitir</button>
        <Btn onClick={()=>go(slide.next)}>Siguiente →</Btn>
      </div>
    </Sc>
  );
}

function WelcomeSc({go}) {
  const [v,setV]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setV(true),150);return()=>clearTimeout(t);},[]);
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",justifyContent:"center",padding:"8px 0 4px" }}><Logo size={26}/></div>
      <div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 36px",textAlign:"center",gap:24 }}>
        <div style={{ fontSize:96,animation:v?"bounceIn .7s ease both":"none" }}>🏥</div>
        <div style={{ animation:v?"fadeUp .5s ease .3s both":"none" }}>
          <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:32,color:T.text }}>Bienvenido</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray4,marginTop:8,fontWeight:500 }}>Tu plataforma de cápsulas de conocimiento en salud</div>
        </div>
      </div>
      <div style={{ padding:"0 24px 40px",animation:v?"fadeUp .5s ease .5s both":"none" }}>
        <Btn onClick={()=>go("login")}>Continuar</Btn>
      </div>
    </Sc>
  );
}

function LoginSc({go}) {
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [showP,setShowP]=useState(false);
  const [v,setV]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setV(true),80);return()=>clearTimeout(t);},[]);
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",justifyContent:"flex-end",padding:"8px 20px 0" }}><Logo size={24}/></div>
      <div style={{ flex:1,overflowY:"auto",padding:"16px 24px 24px" }}>
        <div style={{ animation:v?"fadeUp .4s ease both":"none" }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700,marginBottom:4 }}>Decisiones Inteligentes</div>
          <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:26,color:T.text,marginBottom:4 }}>Bienvenido de vuelta 👋</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray4,marginBottom:28,fontWeight:500 }}>Inicia sesión para obtener acceso</div>
          <Input icon="mail" placeholder="E-mail" type="email" value={email} onChange={e=>setEmail(e.target.value)}/>
          <Input icon="lock" placeholder="Password" type={showP?"text":"password"} value={pass} onChange={e=>setPass(e.target.value)} right={showP?"eyeOff":"eye"} onRight={()=>setShowP(!showP)}/>
          <Btn onClick={()=>go("home")} disabled={!email||!pass} style={{ marginTop:6 }}>Log in</Btn>
          <div style={{ textAlign:"center",margin:"16px 0" }}>
            <button onClick={()=>go("forgot")} style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.teal,fontWeight:700 }}>¿Olvidaste la contraseña?</button>
          </div>
          <div style={{ display:"flex",alignItems:"center",gap:12,margin:"8px 0 20px" }}>
            <div style={{ flex:1,height:1,background:T.border }}/><span style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,fontWeight:600 }}>O continúa con</span><div style={{ flex:1,height:1,background:T.border }}/>
          </div>
          <Socials/>
          <div style={{ textAlign:"center" }}>
            <span style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray5 }}>¿No tienes cuenta? </span>
            <button onClick={()=>go("register")} style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.navy,fontWeight:800 }}>Regístrate</button>
          </div>
        </div>
      </div>
    </Sc>
  );
}

function RegisterSc({go}) {
  const [name,setName]=useState("");const[email,setEmail]=useState("");
  const [pass,setPass]=useState("");const[conf,setConf]=useState("");
  const [sp,setSp]=useState(false);const[sc,setSc]=useState(false);
  const valid=name&&email&&pass&&conf&&pass===conf;
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("login")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <Logo size={24}/>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"16px 24px 24px" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700,marginBottom:4 }}>Decisiones Inteligentes</div>
        <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:26,color:T.text,marginBottom:4 }}>Registro 👍</div>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray4,marginBottom:22,fontWeight:500 }}>Regístrate para obtener acceso</div>
        <Input icon="user" placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)}/>
        <Input icon="mail" placeholder="E-mail" type="email" value={email} onChange={e=>setEmail(e.target.value)}/>
        <Input icon="lock" placeholder="Password" type={sp?"text":"password"} value={pass} onChange={e=>setPass(e.target.value)} right={sp?"eyeOff":"eye"} onRight={()=>setSp(!sp)}/>
        <Input icon="lock" placeholder="Confirm Password" type={sc?"text":"password"} value={conf} onChange={e=>setConf(e.target.value)} right={sc?"eyeOff":"eye"} onRight={()=>setSc(!sc)}/>
        {conf&&pass!==conf&&<p style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.red,marginTop:-8,marginBottom:10 }}>Las contraseñas no coinciden</p>}
        <Btn onClick={()=>go("interests")} disabled={!valid} style={{ marginTop:6 }}>Register</Btn>
        <div style={{ display:"flex",alignItems:"center",gap:12,margin:"20px 0" }}>
          <div style={{ flex:1,height:1,background:T.border }}/><span style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,fontWeight:600 }}>O continúa con</span><div style={{ flex:1,height:1,background:T.border }}/>
        </div>
        <Socials/>
        <div style={{ textAlign:"center" }}>
          <span style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray5 }}>¿Ya tienes cuenta? </span>
          <button onClick={()=>go("login")} style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.navy,fontWeight:800 }}>Log in</button>
        </div>
      </div>
    </Sc>
  );
}

function ForgotSc({go}) {
  const [tab,setTab]=useState("email");const[val,setVal]=useState("");
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("login")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <Logo size={24}/>
      </div>
      <div style={{ flex:1,padding:"20px 24px 0" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700,marginBottom:6 }}>Decisiones Inteligentes</div>
        <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:24,color:T.text,marginBottom:8 }}>Olvidaste la contraseña</div>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.gray4,lineHeight:1.7,marginBottom:28,fontWeight:500 }}>Ingresa tu email o número y te enviaremos un código de verificación</div>
        <div style={{ display:"flex",background:T.gray1,borderRadius:14,padding:4,marginBottom:20 }}>
          {[["email","E-mail"],["phone","Mobile Number"]].map(([id,lbl])=>(
            <button key={id} onClick={()=>{setTab(id);setVal("");}} style={{ flex:1,padding:"11px",borderRadius:11,border:"none",background:tab===id?T.card:"transparent",boxShadow:tab===id?"0 2px 8px rgba(0,0,0,.08)":"none",fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:700,color:tab===id?T.text:T.gray4,transition:"all .2s" }}>{lbl}</button>
          ))}
        </div>
        {tab==="email"
          ?<Input icon="mail" placeholder="E-mail" type="email" value={val} onChange={e=>setVal(e.target.value)}/>
          :<Input icon="phone" placeholder="+1 484 2989 335" value={val} onChange={e=>setVal(e.target.value)}/>
        }
      </div>
      <div style={{ padding:"0 24px 40px" }}><Btn onClick={()=>go("verify")} disabled={!val}>Send code</Btn></div>
    </Sc>
  );
}

function VerifySc({go}) {
  const [code,setCode]=useState(["","","",""]);
  const refs=[useRef(),useRef(),useRef(),useRef()];
  const complete=code.every(c=>c!=="");
  const handle=(i,v)=>{
    if(!/^\d?$/.test(v))return;
    const c=[...code];c[i]=v;setCode(c);
    if(v&&i<3)refs[i+1].current.focus();
    if(!v&&i>0)refs[i-1].current.focus();
  };
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("forgot")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <Logo size={24}/>
      </div>
      <div style={{ flex:1,padding:"32px 24px 0",textAlign:"center" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700,marginBottom:16 }}>Decisiones Inteligentes</div>
        <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:26,color:T.text,marginBottom:12 }}>Verify Code</div>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.gray4,marginBottom:48,lineHeight:1.6,fontWeight:500 }}>Ingresa el código enviado a tu email o número de teléfono</div>
        <div style={{ display:"flex",gap:14,justifyContent:"center" }}>
          {code.map((c,i)=>(
            <input key={i} ref={refs[i]} value={c} onChange={e=>handle(i,e.target.value)} maxLength={1}
              style={{ width:62,height:66,borderRadius:18,border:`2.5px solid ${c?T.navy:T.border}`,background:c?"rgba(13,43,85,.06)":T.card,fontFamily:"'Nunito',sans-serif",fontSize:28,fontWeight:800,color:T.navy,textAlign:"center",outline:"none",boxShadow:c?"0 0 0 4px rgba(13,43,85,.1)":"none",transition:"all .2s" }}/>
          ))}
        </div>
        <div style={{ marginTop:24 }}>
          <span style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.gray4,fontWeight:500 }}>¿No recibiste? </span>
          <button style={{ background:"none",border:"none",color:T.teal,fontWeight:700,fontFamily:"'Nunito',sans-serif",fontSize:13 }}>Reenviar</button>
        </div>
      </div>
      <div style={{ padding:"0 24px 40px" }}><Btn onClick={()=>go("resetPass")} disabled={!complete}>Verify</Btn></div>
    </Sc>
  );
}

function ResetSc({go}) {
  const [np,setNp]=useState("");const[snp,setSnp]=useState(false);
  const [cp,setCp]=useState("");const[scp,setScp]=useState(false);
  const valid=np&&cp&&np===cp;
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("verify")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <Logo size={24}/>
      </div>
      <div style={{ flex:1,padding:"24px 24px 0" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700,marginBottom:6 }}>Decisiones Inteligentes</div>
        <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:24,color:T.text,marginBottom:10 }}>Reset Password</div>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.gray4,marginBottom:32,lineHeight:1.6,fontWeight:500 }}>Ingresa y confirma tu nueva contraseña</div>
        <Input icon="lock" placeholder="New Password" type={snp?"text":"password"} value={np} onChange={e=>setNp(e.target.value)} right={snp?"eyeOff":"eye"} onRight={()=>setSnp(!snp)}/>
        <Input icon="lock" placeholder="Confirm New Password" type={scp?"text":"password"} value={cp} onChange={e=>setCp(e.target.value)} right={scp?"eyeOff":"eye"} onRight={()=>setScp(!scp)}/>
        {cp&&np!==cp&&<p style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.red,marginTop:-8,marginBottom:10 }}>Las contraseñas no coinciden</p>}
      </div>
      <div style={{ padding:"0 24px 40px" }}><Btn onClick={()=>go("passOk")} disabled={!valid}>Reset Password</Btn></div>
    </Sc>
  );
}

function PassOkSc({go}) {
  const [v,setV]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setV(true),200);return()=>clearTimeout(t);},[]);
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",justifyContent:"flex-end",padding:"8px 20px 0" }}><Logo size={24}/></div>
      <div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 40px",textAlign:"center",gap:20 }}>
        <div style={{ animation:v?"bounceIn .6s ease both":"none",fontSize:88 }}>✅</div>
        <div style={{ animation:v?"fadeUp .5s ease .3s both":"none" }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700,marginBottom:8 }}>Decisiones Inteligentes</div>
          <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:28,color:T.text,marginBottom:12 }}>Confirmación</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray4,lineHeight:1.7,fontWeight:500 }}>Tu contraseña ha sido cambiada. Inicia sesión con tu nueva contraseña.</div>
        </div>
      </div>
      <div style={{ padding:"0 24px 40px" }}><Btn onClick={()=>go("login")}>Log in</Btn></div>
    </Sc>
  );
}

const INT_ITEMS=[
  {emoji:"🩺",label:"Clínico"},{emoji:"💻",label:"Técnico"},{emoji:"🏢",label:"Administrativo"},
  {emoji:"💰",label:"Financiero"},{emoji:"👔",label:"Gerencial"},{emoji:"⚙️",label:"Otros"},
];
function InterestsSc({go}) {
  const [sel,setSel]=useState([3,4]);
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("login")} style={{ background:"none",border:"none" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        <Logo size={24}/>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"16px 20px 0" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700,marginBottom:6 }}>Decisiones Inteligentes</div>
        <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:22,color:T.text,marginBottom:22 }}>¿Cuáles son tus intereses?</div>
        {INT_ITEMS.map((it,i)=><OptionRow key={i} emoji={it.emoji} label={it.label} checked={sel.includes(i)} onClick={()=>setSel(p=>p.includes(i)?p.filter(x=>x!==i):[...p,i])}/>)}
      </div>
      <div style={{ padding:"12px 20px 36px" }}><Btn onClick={()=>go("timePrefs")} disabled={sel.length===0}>Guardar</Btn></div>
    </Sc>
  );
}

const TIME_ITEMS=[
  {emoji:"⏰",label:"+30 minutos"},{emoji:"🕐",label:"20 minutos"},{emoji:"📋",label:"5 minutos"},
  {emoji:"⚡",label:"1 minuto"},{emoji:"⏱",label:"30 segundos"},
];
function TimePrefsSc({go}) {
  const [sel,setSel]=useState([2,4]);
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("interests")} style={{ background:"none",border:"none" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        <Logo size={24}/>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"16px 20px 0" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700,marginBottom:6 }}>Decisiones Inteligentes</div>
        <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:22,color:T.text,marginBottom:22 }}>¿Cuánto tiempo libre tienes promedio?</div>
        {TIME_ITEMS.map((it,i)=><OptionRow key={i} emoji={it.emoji} label={it.label} checked={sel.includes(i)} onClick={()=>setSel(p=>p.includes(i)?p.filter(x=>x!==i):[...p,i])}/>)}
      </div>
      <div style={{ padding:"12px 20px 36px" }}><Btn onClick={()=>go("home")} disabled={sel.length===0}>Guardar</Btn></div>
    </Sc>
  );
}

function HomeSc({go,onCap}) {
  const [v,setV]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setV(true),100);return()=>clearTimeout(t);},[]);
  const nav=id=>{
    if(id==="notifications")go("notifications");
    else if(id==="explore")go("capsulas");
    else if(id==="saved")go("capsulas");
  };
  return (
    <Sc bg={T.bg} dir="left">
      <SBar/>
      <div style={{ flex:1,overflowY:"auto" }}>
        <div style={{ padding:"12px 20px 0",animation:v?"fadeUp .4s ease both":"none" }}>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:18 }}>
            <div>
              <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.gray4,fontWeight:600 }}>Bienvenido de nuevo!</div>
              <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:22,color:T.text }}>Cristian Camilo 👋</div>
            </div>
            <button onClick={()=>go("settings")} style={{ width:48,height:48,borderRadius:"50%",background:T.navy,border:`3px solid ${T.white}`,boxShadow:"0 2px 12px rgba(0,0,0,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,position:"relative" }}>
              👤
              <div style={{ position:"absolute",top:2,right:2,width:12,height:12,borderRadius:"50%",background:"#FF4757",border:`2px solid ${T.bg}` }}/>
            </button>
          </div>
          <div style={{ display:"flex",gap:10,marginBottom:22 }}>
            <div style={{ flex:1,display:"flex",alignItems:"center",gap:10,background:T.card,borderRadius:14,padding:"12px 16px",boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.gray3} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <span style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray3,fontWeight:600 }}>Tema de interés...</span>
            </div>
            <button style={{ width:46,height:46,borderRadius:14,background:T.navy,border:"none",display:"flex",alignItems:"center",justifyContent:"center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
            </button>
          </div>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14 }}>
            <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,color:T.text }}>Cápsulas vistas</span>
            <button onClick={()=>go("capsulas")} style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700 }}>Ver todo →</button>
          </div>
        </div>
        <div style={{ display:"flex",gap:14,paddingLeft:20,overflowX:"auto",paddingBottom:6,scrollbarWidth:"none",animation:v?"fadeUp .4s ease .1s both":"none" }}>
          {CAPS.map(c=><DarkCard key={c.id} emoji={c.emoji} title={c.title} subtitle={c.subtitle} tags={c.tags} views={c.views} location={c.location} onClick={()=>onCap(c)}/>)}
          <div style={{ minWidth:20 }}/>
        </div>
        <div style={{ padding:"18px 20px 0",animation:v?"fadeUp .4s ease .2s both":"none" }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14 }}>
            <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,color:T.text }}>Cápsulas recomendadas</span>
            <button onClick={()=>go("capsulas")} style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700 }}>Ver todo →</button>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,paddingBottom:20 }}>
            {RECS.map(c=><LightCard key={c.id} emoji={c.emoji} title={c.title} subtitle={c.subtitle} views={c.views} bg={c.bg} onClick={()=>onCap(c)}/>)}
          </div>
        </div>
      </div>
      <BNav active="home" go={nav}/>
    </Sc>
  );
}

function CapsulasSc({go,onCap}) {
  const nav=id=>{
    if(id==="home")go("home");
    if(id==="notifications")go("notifications");
  };
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("home")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:17,color:T.text }}>Cápsulas</span>
        <Logo size={22}/>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"14px 20px" }}>
        {["Popular","Tendencia"].map((sec,si)=>(
          <div key={sec} style={{ marginBottom:22 }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14 }}>
              <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,color:T.text }}>{sec}</span>
              <button style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.teal,fontWeight:700 }}>Ver todo →</button>
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
              {ALL_CAPS.slice(si*4,si*4+4).map(c=>(
                <div key={c.id} onClick={()=>onCap(c)} style={{ background:c.bg,borderRadius:20,padding:"22px 14px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:12,boxShadow:"0 2px 12px rgba(0,0,0,.06)",transition:"transform .15s" }}>
                  <span style={{ fontSize:40 }}>{c.emoji}</span>
                  <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:13,color:T.text,textAlign:"center",lineHeight:1.3 }}>{c.title}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <BNav active="explore" go={nav}/>
    </Sc>
  );
}

function DetailSc({cap,go,onApply}) {
  const [tab,setTab]=useState("Resumen");
  const tabs=["Descripción","Resumen","Anexos","Comentarios"];
  const dark=cap?.dark||!cap?.bg;
  const hbg=dark?`linear-gradient(160deg,${T.navy},${T.navyDeep})`:(cap?.bg||T.gray1);
  return (
    <Sc bg={T.bg}>
      <div style={{ background:hbg,borderRadius:"0 0 30px 30px",flexShrink:0 }}>
        <SBar light={dark}/>
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 20px 14px" }}>
          <button onClick={()=>go("back")} style={{ width:36,height:36,borderRadius:12,background:"rgba(255,255,255,.15)",border:"none",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={dark?"#fff":T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button style={{ width:36,height:36,borderRadius:12,background:"rgba(255,255,255,.15)",border:"none",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={dark?"#fff":T.text} strokeWidth="1.8" strokeLinecap="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
        </div>
        <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:10,textAlign:"center",padding:"0 20px 24px" }}>
          <div style={{ width:74,height:74,borderRadius:"50%",background:"rgba(255,255,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,boxShadow:"0 4px 20px rgba(0,0,0,.2)" }}>{cap?.emoji||"🔵"}</div>
          <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:20,color:dark?"#fff":T.text }}>{cap?.title||"Manifiesto Keralty"}</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:dark?"rgba(255,255,255,.6)":T.gray4,fontWeight:500 }}>{cap?.subtitle||"Infografía"}</div>
          <div style={{ display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center" }}>
            {["Design","Full-Time","Junior"].map((t,i)=><span key={i} style={{ padding:"5px 12px",borderRadius:50,background:"rgba(255,255,255,.15)",color:dark?"rgba(255,255,255,.9)":T.gray5,fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:600 }}>{t}</span>)}
          </div>
          <div style={{ display:"flex",gap:40 }}>
            <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:14,color:dark?"#fff":T.text }}>+1300 vistas</span>
            <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:14,color:dark?"#fff":T.text }}>Seattle, USA</span>
          </div>
        </div>
      </div>
      <div style={{ display:"flex",background:T.card,borderBottom:`1px solid ${T.border}`,flexShrink:0 }}>
        {tabs.map(t=><button key={t} onClick={()=>setTab(t)} style={{ flex:1,padding:"13px 4px",border:"none",background:"none",fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:tab===t?800:500,color:tab===t?T.text:T.gray4,borderBottom:tab===t?`3px solid ${T.navy}`:"3px solid transparent",transition:"all .15s",cursor:"pointer" }}>{t}</button>)}
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"20px 20px 0" }}>
        {tab==="Resumen"&&<>
          <p style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray5,lineHeight:1.8,marginBottom:16,fontWeight:500 }}>El doctor Nicolas Rozo Agudelo debate en este podcast con el ingeniero Cristian Veloza sobre La Conciencia de sostenibilidad del sistema, centrado en la Economía de la salud y su importancia en la toma de decisiones.</p>
          <div style={{ background:T.navy,borderRadius:16,padding:"14px 16px",display:"flex",alignItems:"center",gap:12 }}>
            <div style={{ width:46,height:46,borderRadius:"50%",background:T.gray2,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22 }}>👨‍💼</div>
            <div>
              <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:13,color:"#fff" }}>Cristian Camilo Veloza Garcia</div>
              <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:11,color:"rgba(255,255,255,.55)",fontWeight:500 }}>Profesional Diseño de Innovación · IGEC</div>
            </div>
          </div>
        </>}
        {tab==="Descripción"&&<p style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray5,lineHeight:1.8,fontWeight:500 }}>Una cápsula de conocimiento sobre decisiones informadas en salud, basada en datos y evidencia científica de alta calidad.</p>}
        {tab==="Anexos"&&<p style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray4,fontWeight:500 }}>No hay anexos disponibles.</p>}
        {tab==="Comentarios"&&<p style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.gray4,fontWeight:500 }}>Sé el primero en comentar.</p>}
      </div>
      <div style={{ padding:"16px 20px 32px",flexShrink:0 }}><Btn onClick={onApply}>Ver ahora</Btn></div>
    </Sc>
  );
}

function ApplySc({cap,go}) {
  const [comment,setComment]=useState("");const[f,setF]=useState(false);
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("detail")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:17,color:T.text }}>Apply</span>
        <div style={{ width:22 }}/>
      </div>
      <div style={{ background:T.card,margin:"10px 20px 14px",borderRadius:18,padding:"14px 18px",display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 12px rgba(0,0,0,.06)" }}>
        <div style={{ width:46,height:46,borderRadius:12,background:cap?.bg||"#E8F0FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24 }}>{cap?.emoji||"🟢"}</div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:14,color:T.text }}>{cap?.title||"Podcast 1"}</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,fontWeight:500 }}>Spotify</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.text,fontWeight:700 }}>25 min</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,fontWeight:500 }}>Colombia, CO</div>
        </div>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"0 20px" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,color:T.text,marginBottom:14 }}>Select a profile</div>
        <div style={{ display:"inline-flex",flexDirection:"column",alignItems:"center",gap:8,background:T.card,borderRadius:18,padding:"18px",marginBottom:22,border:`2.5px solid ${T.teal}`,position:"relative",boxShadow:"0 0 0 4px rgba(0,181,200,.1)" }}>
          <div style={{ position:"absolute",top:10,right:10,width:24,height:24,borderRadius:"50%",background:T.teal,display:"flex",alignItems:"center",justifyContent:"center",animation:"checkPop .4s ease" }}>
            <svg width="13" height="9" viewBox="0 0 13 9" fill="none"><path d="M1 4.5L4.5 8L12 1" stroke="white" strokeWidth="2.2" strokeLinecap="round"/></svg>
          </div>
          <div style={{ width:64,height:64,borderRadius:"50%",background:T.gray1,display:"flex",alignItems:"center",justifyContent:"center",fontSize:30 }}>👩</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:14,color:T.text }}>Lina Margarita</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.gray4,fontWeight:500 }}>Profesional Like ✅ Transferencia</div>
        </div>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,color:T.text,marginBottom:12 }}>Perfil seleccionado</div>
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:22 }}>
          <div style={{ width:30,height:30,borderRadius:"50%",background:T.navy,display:"flex",alignItems:"center",justifyContent:"center" }}>
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2.2" strokeLinecap="round"/></svg>
          </div>
          <div style={{ background:T.navy,borderRadius:50,padding:"5px 14px",fontFamily:"'Nunito',sans-serif",fontSize:12,color:"#fff",fontWeight:700 }}>Like</div>
          <span style={{ fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.text,fontWeight:600 }}>Lina Margarita</span>
        </div>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,color:T.text,marginBottom:10 }}>
          Comentario <span style={{ color:T.gray4,fontWeight:500 }}>(Optional)</span>
        </div>
        <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Escribe qué te pareció..."
          onFocus={()=>setF(true)} onBlur={()=>setF(false)}
          style={{ width:"100%",padding:14,borderRadius:14,border:`2px solid ${f?T.teal:T.border}`,background:T.card,fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.text,resize:"none",height:96,outline:"none",boxSizing:"border-box",transition:"border-color .2s",boxShadow:f?"0 0 0 4px rgba(0,181,200,.1)":"none" }}/>
      </div>
      <div style={{ padding:"14px 20px 32px" }}><Btn onClick={()=>go("confirmation")}>Ver ahora</Btn></div>
    </Sc>
  );
}

function ConfirmSc({go}) {
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("apply")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:17,color:T.text }}>Confirmación</span>
        <div style={{ width:22 }}/>
      </div>
      <div style={{ background:T.card,margin:"10px 20px 14px",borderRadius:18,padding:"14px 18px",display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 12px rgba(0,0,0,.06)" }}>
        <div style={{ width:46,height:46,borderRadius:12,background:"#E8FFE8",fontSize:24,display:"flex",alignItems:"center",justifyContent:"center" }}>🟢</div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:14,color:T.text }}>Lista 1</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,fontWeight:500 }}>Spotify</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.text,fontWeight:700 }}>25 min</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,fontWeight:500 }}>Colombia, CO</div>
        </div>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"4px 20px 0" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,color:T.text,marginBottom:18 }}>Track Application</div>
        {TIMELINE.map((item,i)=>(
          <div key={i} style={{ display:"flex",gap:14,position:"relative" }}>
            <div style={{ display:"flex",flexDirection:"column",alignItems:"center" }}>
              <div style={{ width:30,height:30,borderRadius:"50%",background:item.trophy?"transparent":item.done?T.navy:item.current?T.white:T.white,border:item.current?`2.5px solid ${T.navy}`:item.done?"none":item.trophy?"none":`2px solid ${T.gray2}`,display:"flex",alignItems:"center",justifyContent:"center",zIndex:1,flexShrink:0 }}>
                {item.trophy&&<span style={{ fontSize:16 }}>🏆</span>}
                {!item.trophy&&item.done&&<svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2.2" strokeLinecap="round"/></svg>}
                {!item.trophy&&item.current&&<div style={{ width:10,height:10,borderRadius:"50%",background:T.navy }}/>}
              </div>
              {i<TIMELINE.length-1&&<div style={{ width:2,height:28,background:item.done?T.navy:T.gray2,flexShrink:0 }}/>}
            </div>
            <div style={{ paddingTop:4,paddingBottom:16 }}>
              <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:700,fontSize:14,color:T.text }}>{item.label}</div>
              <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,marginTop:2,fontWeight:500 }}>{item.date}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding:"14px 20px 32px" }}><Btn onClick={()=>go("success")}>Confirmar</Btn></div>
    </Sc>
  );
}

function SuccessSc({go}) {
  const [v,setV]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setV(true),200);return()=>clearTimeout(t);},[]);
  return (
    <Sc bg={T.white}>
      <SBar/>
      <div style={{ background:T.card,margin:"14px 20px 0",borderRadius:18,padding:"14px 18px",display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 12px rgba(0,0,0,.06)" }}>
        <div style={{ width:46,height:46,borderRadius:12,background:"#E8FFE8",fontSize:24,display:"flex",alignItems:"center",justifyContent:"center" }}>🎙</div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:14,color:T.text }}>Podcast 1</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,fontWeight:500 }}>Spotify</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.text,fontWeight:700 }}>25 min</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.gray4,fontWeight:500 }}>Colombia, CO</div>
        </div>
      </div>
      <div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 40px",textAlign:"center",gap:20 }}>
        <div style={{ animation:v?"bounceIn .7s ease both":"none",fontSize:88 }}>👩‍💻</div>
        <div style={{ animation:v?"fadeUp .5s ease .3s both":"none" }}>
          <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:800,fontSize:30,color:T.text,marginBottom:12 }}>Successful</div>
          <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:15,color:T.gray4,lineHeight:1.7,fontWeight:500 }}>Te has suscrito a esta línea de podcasts</div>
        </div>
      </div>
      <div style={{ padding:"0 24px 40px",display:"flex",flexDirection:"column",gap:12,animation:v?"fadeUp .5s ease .5s both":"none" }}>
        <Btn onClick={()=>go("home")}>Realizado</Btn>
        <Btn outline onClick={()=>go("capsulas")}>Buscar otra cápsula</Btn>
      </div>
    </Sc>
  );
}

const NOTIFS=[
  {id:1,emoji:"🎙",title:"Dentro de poco",body:"podrás escuchar el podcast de Decisiones. Hoy a las 11:00 am",time:"12 min ago",unread:true},
  {id:2,emoji:"📅",title:"Evento",body:'no te olvides hoy evento de Decisiones informadas "Atención de valor en pediatría"',time:"47 min ago",unread:true},
  {id:3,emoji:"✅",title:"Completado",body:"Terminaste la cápsula Manifiesto Keralty. ¡Buen trabajo!",time:"2 hrs ago",unread:false},
];
function NotifsSc({go}) {
  const [read,setRead]=useState([]);
  const nav=id=>{
    if(id==="home")go("home");
    if(id==="explore")go("capsulas");
  };
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("home")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:17,color:T.text }}>Notificaciones</span>
        <button onClick={()=>setRead(NOTIFS.map(n=>n.id))} style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.teal,fontWeight:700 }}>Leer todo</button>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"14px 20px" }}>
        <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:700,fontSize:12,color:T.gray4,letterSpacing:1.5,textTransform:"uppercase",marginBottom:14 }}>Nueva actividad</div>
        {NOTIFS.map(n=>(
          <div key={n.id} onClick={()=>setRead(r=>[...new Set([...r,n.id])])} style={{ display:"flex",gap:12,background:T.card,borderRadius:18,padding:"14px 16px",marginBottom:12,cursor:"pointer",boxShadow:"0 2px 10px rgba(0,0,0,.04)",border:`2px solid ${!read.includes(n.id)&&n.unread?"rgba(0,181,200,.25)":"transparent"}`,transition:"all .15s" }}>
            <div style={{ width:46,height:46,borderRadius:"50%",background:T.gray1,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0 }}>{n.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.text,lineHeight:1.6,fontWeight:500 }}><strong style={{ fontWeight:800 }}>{n.title}</strong> {n.body}</div>
              <div style={{ display:"flex",alignItems:"center",gap:8,marginTop:6 }}>
                <span style={{ fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.gray4,fontWeight:600 }}>{n.time}</span>
                {n.unread&&!read.includes(n.id)&&<div style={{ width:8,height:8,borderRadius:"50%",background:T.teal }}/>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <BNav active="notifications" go={nav}/>
    </Sc>
  );
}

const PREF_SECTS=[
  {title:"Selecciona tu rol",items:["Médico hospitalario","Ingeniero","Economista","Diseñador gráfico","Full-Stack Developer","Developer"],init:[1,2]},
  {title:"Selecciona tu país",items:["Colombia","USA","México","Venezuela","Peru","Brasil"],init:[1]},
  {title:"Tipo de trabajo",items:["Any","Full-Time","Part-Time"],init:[0]},
  {title:"Oficina",items:["Any","On-Site","Remote"],init:[0]},
];
function JobPrefsSc({go}) {
  const [prefs,setPrefs]=useState(PREF_SECTS.map(s=>s.init));
  const toggle=(si,ii)=>setPrefs(prefs.map((p,i)=>i===si?(p.includes(ii)?p.filter(x=>x!==ii):[...p,ii]):p));
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("home")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:17,color:T.text }}>Job Preferences</span>
        <Logo size={22}/>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"14px 20px" }}>
        {PREF_SECTS.map((s,si)=>(
          <div key={si} style={{ marginBottom:22 }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12 }}>
              <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:15,color:T.text }}>{s.title}</span>
              <button style={{ background:"none",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.teal,fontWeight:700 }}>Ver todo</button>
            </div>
            <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
              {s.items.map((item,ii)=>(
                <button key={ii} onClick={()=>toggle(si,ii)} style={{ padding:"8px 16px",borderRadius:50,border:`2px solid ${prefs[si].includes(ii)?T.navy:T.border}`,background:prefs[si].includes(ii)?T.navy:T.card,color:prefs[si].includes(ii)?"#fff":T.gray5,fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:prefs[si].includes(ii)?700:500,whiteSpace:"nowrap",transition:"all .15s" }}>{item}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding:"0 20px 32px" }}><Btn onClick={()=>go("home")}>Guardar</Btn></div>
    </Sc>
  );
}

function SettingsSc({go}) {
  const APP=[
    {icon:"👤",label:"Profile Visibility",action:()=>go("jobPrefs")},
    {icon:"🔔",label:"Notification"},
    {icon:"🔐",label:"Change Password",action:()=>go("forgot")},
    {icon:"🌐",label:"Language"},
    {icon:"🌙",label:"Theme"},
    {icon:"🗑",label:"Delete Account",red:true},
  ];
  const ABOUT=[
    {icon:"🛡",label:"Privacy"},{icon:"📄",label:"Terms and conditions"},
    {icon:"❓",label:"Help Center"},{icon:"💬",label:"Support"},{icon:"ℹ️",label:"About"},
  ];
  return (
    <Sc bg={T.bg}>
      <SBar/>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 20px 0" }}>
        <button onClick={()=>go("home")} style={{ background:"none",border:"none" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.text} strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></button>
        <span style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:17,color:T.text }}>Settings</span>
        <div style={{ width:22 }}/>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"12px 20px" }}>
        <div style={{ background:T.navy,borderRadius:22,padding:"20px",display:"flex",alignItems:"center",gap:14,marginBottom:24 }}>
          <div style={{ width:56,height:56,borderRadius:"50%",background:"rgba(255,255,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26 }}>👤</div>
          <div>
            <div style={{ fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:16,color:"#fff" }}>Cristian Camilo</div>
            <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:13,color:"rgba(255,255,255,.55)",fontWeight:500 }}>cristian.veloza@keralty.com</div>
          </div>
          <button onClick={()=>go("jobPrefs")} style={{ marginLeft:"auto",padding:"8px 14px",borderRadius:12,background:"rgba(255,255,255,.15)",border:"none",fontFamily:"'Nunito',sans-serif",fontSize:12,color:"#fff",fontWeight:700 }}>Editar</button>
        </div>
        {[["Applications",APP],["About",ABOUT]].map(([sec,items])=>(
          <div key={sec} style={{ marginBottom:20 }}>
            <div style={{ fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.gray4,fontWeight:800,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10 }}>{sec}</div>
            <div style={{ background:T.card,borderRadius:18,overflow:"hidden",boxShadow:"0 2px 12px rgba(0,0,0,.05)" }}>
              {items.map((item,i)=>(
                <button key={i} onClick={item.action} style={{ width:"100%",display:"flex",alignItems:"center",gap:14,padding:"16px 18px",background:"none",border:"none",borderBottom:i<items.length-1?`1px solid ${T.border}`:"none",cursor:"pointer" }}>
                  <span style={{ fontSize:20 }}>{item.icon}</span>
                  <span style={{ flex:1,fontFamily:"'Nunito',sans-serif",fontSize:15,fontWeight:600,color:item.red?T.red:T.text,textAlign:"left" }}>{item.label}</span>
                  {!item.red&&<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={T.gray3} strokeWidth="2.2" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>}
                </button>
              ))}
            </div>
          </div>
        ))}
        <Btn onClick={()=>go("login")} style={{ background:T.red,marginBottom:20,boxShadow:"0 4px 16px rgba(229,62,62,.3)" }}>Cerrar sesión</Btn>
      </div>
    </Sc>
  );
}

/* ══════════════════ ROOT ══════════════════ */
export default function App() {
  const [screen,setScreen]=useState("splash");
  const [cap,setCap]=useState(null);
  const [prevScreen,setPrev]=useState(null);

  const go=useCallback((s)=>{
    setPrev(screen);
    setScreen(s);
  },[screen]);

  const onCap=useCallback((c)=>{
    setCap(c);
    setScreen("detail");
    setPrev(screen);
  },[screen]);

  const render=()=>{
    switch(screen){
      case "splash":       return <SplashSc go={go}/>;
      case "onboard0":     return <OnboardSc slide={SLIDES[0]} go={go}/>;
      case "onboard1":     return <OnboardSc slide={SLIDES[1]} go={go}/>;
      case "onboard2":     return <OnboardSc slide={SLIDES[2]} go={go}/>;
      case "onboard3":     return <OnboardSc slide={SLIDES[3]} go={go}/>;
      case "welcome":      return <WelcomeSc go={go}/>;
      case "login":        return <LoginSc go={go}/>;
      case "register":     return <RegisterSc go={go}/>;
      case "forgot":       return <ForgotSc go={go}/>;
      case "verify":       return <VerifySc go={go}/>;
      case "resetPass":    return <ResetSc go={go}/>;
      case "passOk":       return <PassOkSc go={go}/>;
      case "interests":    return <InterestsSc go={go}/>;
      case "timePrefs":    return <TimePrefsSc go={go}/>;
      case "home":         return <HomeSc go={go} onCap={onCap}/>;
      case "capsulas":     return <CapsulasSc go={go} onCap={onCap}/>;
      case "detail":       return <DetailSc cap={cap} go={(s)=>{ if(s==="back"){go(prevScreen||"home");}else go(s); }} onApply={()=>go("apply")}/>;
      case "apply":        return <ApplySc cap={cap} go={go}/>;
      case "confirmation": return <ConfirmSc go={go}/>;
      case "success":      return <SuccessSc go={go}/>;
      case "notifications":return <NotifsSc go={go}/>;
      case "jobPrefs":     return <JobPrefsSc go={go}/>;
      case "settings":     return <SettingsSc go={go}/>;
      default:             return <HomeSc go={go} onCap={onCap}/>;
    }
  };

  return (
    <>
      <GS/>
      <div style={{ width:"100vw",height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#060e1c" }}>
        <div style={{ width:390,height:844,borderRadius:54,overflow:"hidden",position:"relative",boxShadow:"0 60px 120px rgba(0,0,0,.7),0 0 0 14px #111820,0 0 0 16px #2a3444",background:"#fff",flexShrink:0 }}>
          <div style={{ position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:130,height:36,background:"#060e1c",borderRadius:"0 0 22px 22px",zIndex:999 }}/>
          <div style={{ position:"absolute",inset:0,overflow:"hidden" }}>{render()}</div>
          <div style={{ position:"absolute",bottom:8,left:"50%",transform:"translateX(-50%)",width:134,height:5,borderRadius:99,background:"rgba(0,0,0,.15)",zIndex:999,pointerEvents:"none" }}/>
        </div>
      </div>
    </>
  );
}
