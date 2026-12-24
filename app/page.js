'use client';
import {useEffect,useMemo,useState} from 'react';
import catalog from '../data/catalog.json';

const bases={tiktok:process.env.NEXT_PUBLIC_TIKTOK_VIDEO_BASE_URL||'',instagram:process.env.NEXT_PUBLIC_INSTAGRAM_VIDEO_BASE_URL||''};
const keyOf=v=>`${v.platform}:${v.path}`;
const urlOf=v=>bases[v.platform]?`${bases[v.platform].replace(/\/$/,'')}/${v.path.split('/').map(encodeURIComponent).join('/')}`:'';

export default function Home(){
 const [tab,setTab]=useState('tiktok'),[q,setQ]=useState(''),[character,setCharacter]=useState(''),[status,setStatus]=useState('todos');
 const [marks,setMarks]=useState({}),[open,setOpen]=useState('');
 useEffect(()=>{try{setMarks(JSON.parse(localStorage.getItem('qsv-marks')||'{}'))}catch{}},[]);
 function save(next){setMarks(next);localStorage.setItem('qsv-marks',JSON.stringify(next));}
 function toggle(v,field){const k=keyOf(v);save({...marks,[k]:{...marks[k],[field]:!marks[k]?.[field]}});}
 const characters=useMemo(()=>[...new Set(catalog.filter(v=>v.platform===tab).map(v=>v.character))].sort(),[tab]);
 const all=catalog.filter(v=>v.platform===tab);
 const used=all.filter(v=>marks[keyOf(v)]?.used).length;
 const list=all.filter(v=>{
   const m=marks[keyOf(v)]||{};
   if(q&&!`${v.title} ${v.character} ${v.name}`.toLowerCase().includes(q.toLowerCase()))return false;
   if(character&&v.character!==character)return false;
   if(status==='usados'&&!m.used)return false;
   if(status==='nao-usados'&&(m.used||v.discarded))return false;
   if(status==='favoritos'&&!m.favorite)return false;
   if(status==='descartados'&&!v.discarded)return false;
   if(status==='todos'&&v.discarded)return false;
   return true;
 });
 function next(){const pool=all.filter(v=>!v.discarded&&!marks[keyOf(v)]?.used);if(!pool.length)return alert('Nenhum vídeo não usado nesta aba.');const v=pool[Math.floor(Math.random()*pool.length)];setQ(v.name);setCharacter('');setStatus('todos');setOpen(keyOf(v));}
 async function logout(){await fetch('/api/logout',{method:'POST'});location.href='/login';}
 return <main className="wrap">
  <header className="top"><div><h1>quem sai vivo</h1><p className="sub">sistema privado de vídeos</p></div><button className="btn" onClick={logout}>Sair</button></header>
  <nav className="tabs"><button className={tab==='tiktok'?'on':''} onClick={()=>{setTab('tiktok');setCharacter('')}}>TikTok · 204</button><button className={tab==='instagram'?'on':''} onClick={()=>{setTab('instagram');setCharacter('')}}>Instagram · 68</button></nav>
  <section className="filters"><input placeholder="Buscar duelo, personagem ou arquivo" value={q} onChange={e=>setQ(e.target.value)}/><select value={character} onChange={e=>setCharacter(e.target.value)}><option value="">Todos os personagens</option>{characters.map(c=><option key={c}>{c}</option>)}</select><select value={status} onChange={e=>setStatus(e.target.value)}><option value="todos">Todos</option><option value="nao-usados">Não usados</option><option value="usados">Usados</option><option value="favoritos">Favoritos</option><option value="descartados">Descartados</option></select><button className="btn" onClick={next}>Pegar próximo não usado</button></section>
  <div className="stats"><span>{list.length} exibidos</span><span>{all.filter(v=>!v.discarded).length} no catálogo</span><span>{used} usados</span><span>{all.filter(v=>!v.discarded).length-used} restantes</span></div>
  {!bases[tab]&&<p className="err">Armazenamento de vídeos ainda não conectado nesta aba. Configure a variável de ambiente correspondente para prévia e download.</p>}
  <section className="grid">{list.map(v=>{const k=keyOf(v),m=marks[k]||{},url=urlOf(v);return <article className="card" key={k}><div className="meta">{v.character}{v.part?` · parte ${v.part}`:' · completo'}</div><h3>{v.title}</h3><div className="meta">{v.name}</div>{v.discarded&&<p className="err">{v.discard_reason}</p>}{open===k&&url&&<video className="video" src={url} controls playsInline/>}<div className="actions"><button onClick={()=>setOpen(open===k?'':k)} disabled={!url}>Prévia</button>{url&&<a href={url} download>Baixar</a>}<button className={m.used?'on':''} onClick={()=>toggle(v,'used')}>{m.used?'Usado':'Marcar usado'}</button><button className={m.favorite?'on':''} onClick={()=>toggle(v,'favorite')}>{m.favorite?'★ Favorito':'☆ Favoritar'}</button></div></article>})}</section>
 </main>;
}
