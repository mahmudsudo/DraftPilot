const DraftPilot=(()=>{
const pool={Mid:[['Ahri','Engage'],['Orianna','Protection'],['Lux','Damage']],Top:[['Garen','Damage'],['Ornn','Engage'],['Camille','Engage']],Jungle:[['Vi','Engage'],['Sejuani','Engage'],['Lee Sin','Damage']],Bot:[['Jinx','Damage'],['Ashe','Engage'],['Ezreal','Damage']],Support:[['Nautilus','Engage'],['Leona','Engage'],['Lulu','Protection']]};
function rank(role,unavailable,need='Any'){
 if(!Object.hasOwn(pool,role))throw Error('Unknown role');
 if(!['Any','Engage','Damage','Protection'].includes(need))throw Error('Unknown team need');
 const bans=unavailable.split(',').map(x=>x.trim().toLowerCase());
 return pool[role].filter(([n])=>!bans.includes(n.toLowerCase())).map(([name,tag])=>({name,tag,score:need==='Any'?0:Number(tag===need)})).sort((a,b)=>b.score-a.score);
}
return {rank};
})();
if(typeof module!=='undefined')module.exports=DraftPilot;
