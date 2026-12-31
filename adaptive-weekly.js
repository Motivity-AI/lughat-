(function(root){
  'use strict';
  const GOAL=3;
  const WINDOW_MS=7*24*60*60*1000;
  function summarize(history,now){
    const current=now===undefined||now===null?Date.now():Number(now);
    const timestamp=Number.isFinite(current)&&current>=0?current:Date.now();
    const cutoff=timestamp-WINDOW_MS;
    const rows=(Array.isArray(history)?history:[]).filter(item=>{
      if(!item||typeof item!=='object')return false;
      const finishedAt=Number(item.finishedAt),attempts=Number(item.attempts),correct=Number(item.correct);
      return Number.isFinite(finishedAt)&&finishedAt>=cutoff&&finishedAt<=timestamp&&
        Number.isFinite(attempts)&&attempts>0&&Number.isFinite(correct)&&correct>=0&&correct<=attempts;
    });
    const attempts=rows.reduce((sum,item)=>sum+Number(item.attempts),0);
    const correct=rows.reduce((sum,item)=>sum+Number(item.correct),0);
    const sessions=rows.length;
    return Object.freeze({goal:GOAL,sessions,attempts,correct,
      accuracy:attempts?Math.round(correct/attempts*100):null,
      remaining:Math.max(0,GOAL-sessions),
      progressPercent:Math.min(100,Math.round(sessions/GOAL*100)),
      complete:sessions>=GOAL});
  }
  root.LUGHAT_ADAPTIVE_WEEKLY=Object.freeze({summarize});
})(window);
