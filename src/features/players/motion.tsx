'use client';

import {useEffect, useRef, useState} from 'react';
import {GlassButton} from '@/components/ui/glass-button';

export function Stadium(){
  const video=useRef<HTMLVideoElement>(null);
  const [action,setAction]=useState<'Play'|'Pause'|'Replay'>('Play');
  const [failed,setFailed]=useState(false);

  useEffect(()=>{
    const player=video.current;
    if(!player) return;
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop=()=>{if(preference.matches) player.pause();};
    preference.addEventListener('change',stop);
    if(!preference.matches) void player.play().catch(()=>setAction('Play'));
    return ()=>preference.removeEventListener('change',stop);
  },[]);

  function toggle(){
    const player=video.current;
    if(!player) return;
    if(!player.paused) player.pause();
    else {
      if(player.ended) player.currentTime=0;
      void player.play().catch(()=>setAction('Play'));
    }
  }

  return <div className="stadium">
    <video ref={video} className="ball" muted playsInline preload="none" aria-hidden="true"
      poster="/football/kickoff.jpg"
      onPlay={()=>setAction('Pause')} onPause={()=>setAction(video.current?.ended?'Replay':'Play')}
      onEnded={()=>setAction('Replay')} onError={()=>setFailed(true)}>
      <source media="(max-width: 530px), (min-width: 760px) and (max-width: 900px)" src="/football/kickoff-mobile.mp4" type="video/mp4" />
      <source src="/football/kickoff.mp4" type="video/mp4" />
    </video>
    {!failed && <GlassButton className="glass-button-control stadium-glass-control" size="sm" type="button" onClick={toggle} aria-label={action+' stadium video'}>
      <span aria-hidden="true">{action==='Pause'?'Ⅱ':action==='Replay'?'↻':'▶'}</span> {action}
    </GlassButton>}
  </div>;
}
