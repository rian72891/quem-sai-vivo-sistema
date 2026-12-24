'use client';
import {useState} from 'react';
export default function Login(){
 const [password,setPassword]=useState('');const [error,setError]=useState('');
 async function submit(e){e.preventDefault();const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});if(r.ok)location.href='/';else setError((await r.json()).error||'Não foi possível entrar.');}
 return <main className="login"><form className="box" onSubmit={submit}><h1>quem sai vivo</h1><p className="sub">Sistema privado de vídeos</p><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Senha do dono" autoFocus/><button>Entrar</button>{error&&<p className="err">{error}</p>}</form></main>;
}
