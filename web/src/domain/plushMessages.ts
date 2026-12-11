import {levelOf} from './stressLevel';
const MESSAGES={
 LOW:['今のペースで、ゆっくりいこう ♡','ほっとひと息。そばにいるよ ♡','心地よく過ごせますように ♡'],
 MID:['肩の力を、ふわっと抜いてみよう ♡','少し手を休めてもいいんだよ ♡','ゆっくり息をしてみよう ♡'],
 HIGH:['いったんひと休みしよう ♡','無理しすぎず、自分のペースでね ♡','ひと息つく時間をつくろう ♡'],
};
export function plushMessage(score:number,variant:number){const choices=MESSAGES[levelOf(score)];return choices[((Math.trunc(variant)%choices.length)+choices.length)%choices.length];}
