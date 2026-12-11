import {useEffect,useState} from 'react';
import {useSettings} from '../../data/settings';
import {plushMessage} from '../../domain/plushMessages';
import {PlushAvatar} from './PlushAvatar';
export function PlushCompanion({score}:{score:number}){
 const {plushPhoto}=useSettings(),[variant,setVariant]=useState(()=>Math.floor(Math.random()*3));
 useEffect(()=>{if(!plushPhoto)return;const timer=setInterval(()=>setVariant(v=>(v+1)%3),45000);return()=>clearInterval(timer);},[plushPhoto]);
 if(!plushPhoto)return null;
 return <div className="plush-companion"><PlushAvatar/><div className="plush-bubble">{plushMessage(score,variant)}</div></div>;
}
