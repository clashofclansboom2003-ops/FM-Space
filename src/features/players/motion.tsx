'use client';
import {useState} from 'react';

export function Stadium(){
  const [paused,setPaused]=useState(false);
  return <div className="stadium">
    <div className={paused?'ball paused':'ball'} />
    <button type="button" onClick={()=>setPaused(!paused)}><span aria-hidden="true">{paused?'▶':'Ⅱ'}</span> {paused?'Play':'Pause'}</button>
  </div>;
}
