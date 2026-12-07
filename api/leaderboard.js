import {createLeaderboard,validateSubmission} from '../server/leaderboard.js'
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 if(!['GET','POST'].includes(req.method)) return res.status(405).json({error:'Method not allowed'})
 let entry
 if(req.method==='POST') {try{entry=validateSubmission(req.body)}catch{return res.status(400).json({error:'Invalid answers'})}}
 try{
 const store=createLeaderboard({url:process.env.KOKO_SUPABASE_URL,key:process.env.KOKO_SUPABASE_SERVICE_KEY})
 if(!store)return res.status(503).json({error:'Leaderboard not configured'})
 if(entry){await store.submit(entry);return res.status(201).json({score:entry.score})}
 return res.status(200).json({entries:await store.list()})
 }catch{return res.status(503).json({error:'Leaderboard temporarily unavailable'})}
}
