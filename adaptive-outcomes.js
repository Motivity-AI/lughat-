(function(root){
  'use strict';
  const ACTIVE_KEY='lughat_adaptive_active_v1';
  const LAST_KEY='lughat_adaptive_last_v1';
  const HISTORY_KEY='lughat_adaptive_history_v1';
  const HISTORY_LIMIT=30;
  function safeStorage(storage){return storage&&typeof storage.getItem==='function'&&typeof storage.setItem==='function'?storage:null;}
  function read(storage,key){try{const value=JSON.parse(storage.getItem(key)||'null');return value&&typeof value==='object'?value:null}catch(error){return null}}
  function cleanHistory(value){
    if(!Array.isArray(value))return [];
    return value.filter(item=>item&&typeof item==='object'&&Number.isFinite(Number(item.finishedAt))&&
      Number.isFinite(Number(item.attempts))&&Number(item.attempts)>0&&
      Number.isFinite(Number(item.correct))&&Number(item.correct)>=0&&Number(item.correct)<=Number(item.attempts))
      .slice(-HISTORY_LIMIT).map(item=>({
        version:1,finishedAt:Number(item.finishedAt),trackedWords:Math.max(0,Number(item.trackedWords)||0),
        attempts:Math.max(0,Number(item.attempts)||0),correct:Math.max(0,Number(item.correct)||0),
        sessionAccuracy:Math.round(Number(item.correct)/Number(item.attempts)*100),
        baselineAccuracy:item.baselineAccuracy!==null&&item.baselineAccuracy!==undefined&&Number.isFinite(Number(item.baselineAccuracy))?Number(item.baselineAccuracy):null,
        changePoints:item.changePoints!==null&&item.changePoints!==undefined&&Number.isFinite(Number(item.changePoints))?Number(item.changePoints):null
      }));
  }
  function begin(steps,state,storage){
    const store=safeStorage(storage);if(!store)return null;
    const words=[...new Set((Array.isArray(steps)?steps:[]).filter(step=>step&&step.type==='vocab'&&typeof step.word==='string').map(step=>step.word))];
    const baseline={version:1,startedAt:Date.now(),words:words.map(word=>{
      const stats=state&&state.srs&&state.srs[word]&&state.srs[word].stats||{};
      return {word,attempts:Math.max(0,Number(stats.attempts)||0),correct:Math.max(0,Number(stats.correct)||0)};
    })};
    try{store.setItem(ACTIVE_KEY,JSON.stringify(baseline));return baseline}catch(error){return null}
  }
  function finish(state,storage){
    const store=safeStorage(storage);if(!store)return null;
    const baseline=read(store,ACTIVE_KEY);if(!baseline||!Array.isArray(baseline.words))return null;
    let attempts=0,correct=0,beforeAttempts=0,beforeCorrect=0,tracked=0;
    for(const item of baseline.words){
      if(!item||typeof item.word!=='string')continue;
      const stats=state&&state.srs&&state.srs[item.word]&&state.srs[item.word].stats||{};
      const beforeA=Math.max(0,Number(item.attempts)||0),beforeC=Math.max(0,Number(item.correct)||0);
      const afterAttempts=Math.max(0,Number(stats.attempts)||0),afterCorrect=Math.max(0,Number(stats.correct)||0);
      const delta=Math.max(0,afterAttempts-beforeA);
      const deltaCorrect=Math.max(0,Math.min(delta,afterCorrect-beforeC));
      if(delta>0)tracked++;
      attempts+=delta;correct+=deltaCorrect;beforeAttempts+=beforeA;beforeCorrect+=beforeC;
    }
    const result={version:1,finishedAt:Date.now(),trackedWords:tracked,attempts,correct,
      sessionAccuracy:attempts?Math.round(correct/attempts*100):null,
      baselineAccuracy:beforeAttempts?Math.round(beforeCorrect/beforeAttempts*100):null,
      changePoints:attempts&&beforeAttempts?Math.round((correct/attempts-beforeCorrect/beforeAttempts)*100):null};
    try{
      store.removeItem(ACTIVE_KEY);
      if(attempts){
        store.setItem(LAST_KEY,JSON.stringify(result));
        const history=cleanHistory(read(store,HISTORY_KEY));
        history.push(result);
        store.setItem(HISTORY_KEY,JSON.stringify(history.slice(-HISTORY_LIMIT)));
      }
    }catch(error){}
    return attempts?result:null;
  }
  function latest(storage){const store=safeStorage(storage);return store?read(store,LAST_KEY):null}
  function history(storage){const store=safeStorage(storage);return store?cleanHistory(read(store,HISTORY_KEY)):[]}
  root.LUGHAT_ADAPTIVE_OUTCOMES=Object.freeze({begin,finish,latest,history});
})(window);
