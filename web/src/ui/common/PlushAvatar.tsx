import {useSettings} from '../../data/settings';
export function PlushAvatar({large=false}:{large?:boolean}){const {plushPhoto}=useSettings();return plushPhoto?<img className={'plush-avatar'+(large?' large':'')} src={plushPhoto} alt="あなたのぬいぐるみ"/>:null;}
