(function(root){
  'use strict';
  const MIN_SESSIONS=4;
  const MIN_ATTEMPTS=10;
  function summarize(history){
    const rows=(Array.isArray(history)?history:[]).filter(item=>item&&Number.isFinite(Number(item.attempts))&&
      Number(item.attempts)>0&&Number.isFinite(Number(item.correct))&&Number(item.correct)>=0&&
      Number(item.correct)<=Number(item.attempts)).slice(-30).map(item=>({
        attempts:Number(item.attempts),correct:Number(item.correct),
        accuracy:Math.round(Number(item.correct)/Number(item.attempts)*100)
      }));
    const totalAttempts=rows.reduce((sum,item)=>sum+item.attempts,0);
    const totalCorrect=rows.reduce((sum,item)=>sum+item.correct,0);
    const overallAccuracy=totalAttempts?Math.round(totalCorrect/totalAttempts*100):null;
    const ready=rows.length>=MIN_SESSIONS&&totalAttempts>=MIN_ATTEMPTS;
    let changePoints=null,trend='insufficient';
    if(ready){
      const split=Math.floor(rows.length/2);
      const earlier=rows.slice(0,split),later=rows.slice(split);
      const aN=earlier.reduce((sum,item)=>sum+item.attempts,0);
      const aC=earlier.reduce((sum,item)=>sum+item.correct,0);
      const bN=later.reduce((sum,item)=>sum+item.attempts,0);
      const bC=later.reduce((sum,item)=>sum+item.correct,0);
      if(aN&&bN){
        changePoints=Math.round((bC/bN-aC/aN)*100);
        trend=changePoints>=5?'up':changePoints<=-5?'down':'steady';
      }
    }
    return {sessionCount:rows.length,totalAttempts,overallAccuracy,ready,changePoints,trend,recent:rows.slice(-8)};
  }
  root.LUGHAT_ADAPTIVE_TRENDS=Object.freeze({summarize});
})(window);
