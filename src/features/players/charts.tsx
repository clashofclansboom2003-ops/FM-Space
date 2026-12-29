import {groups,roles,type Player,type Role} from './catalog';

const locations:Record<Role,[number,number]> = {
  GK:[90,192],CB:[90,158],FB:[34,151],DM:[90,131],CM:[90,104],AM:[90,65],W:[34,60],ST:[90,34],
};

export function Charts({player,role}:{player:Player;role?:Role}){
  const stats=Object.entries(player.attributes).filter(([name])=>!groups['Hidden attributes'].some(label=>name===label))
    .sort((a,b)=>b[1]-a[1]).slice(0,6);
  const point=(index:number,value:number)=>{
    const angle=2*Math.PI*index/stats.length;
    return [100+Math.sin(angle)*value*4,100-Math.cos(angle)*value*4];
  };
  return <div className="charts">
    {stats.length>=3 && <section><h3>Attribute radar</h3>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        {[5,10,15,20].map(level=><polygon key={level} points={stats.map((_,i)=>point(i,level).join(',')).join(' ')}/>)}
        {stats.map(([name],i)=><line key={name} x1="100" y1="100" x2={point(i,20)[0]} y2={point(i,20)[1]}/>)}
        <polygon points={stats.map(([,v],i)=>point(i,v).join(',')).join(' ')} className="shape"/>
        {stats.map(([name],i)=><text key={name} x={point(i,23)[0]} y={point(i,23)[1]+5}>{i+1}</text>)}
      </svg>
      <ol>{stats.map(([name,v])=><li key={name}><span>{name} <b>{v}</b></span></li>)}</ol>
    </section>}
    {player.positions.length>0 && <section><h3>Position map</h3>
      <svg viewBox="0 0 180 220" aria-hidden="true">
        <rect x="10" y="10" width="160" height="200" fill="#062839"/>
        <path d="M10 110h160M46 10v32h88V10M66 10v12h48V10M46 210v-32h88v32M66 210v-12h48v12"/>
        <circle cx="90" cy="110" r="24"/>
        {player.positions.map(pos=><g key={pos} transform={'translate('+locations[pos].join(' ')+')'}>
          <circle r="13" fill={pos===role?'#8af3ff':'#15354c'}/><text y="4" style={{fill:pos===role?'#011936':'white'}}>{pos}</text>
        </g>)}
      </svg>
      <p>{player.positions.map(pos=>roles[pos]).join(' / ')}</p>
    </section>}
  </div>;
}
