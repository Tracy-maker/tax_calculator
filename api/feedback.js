import {validateFeedback} from '../server/feedback.js'
export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'})
 try {validateFeedback(req.body)} catch {return res.status(400).json({error:'Invalid feedback'})}
 return res.status(503).json({error:'Feedback delivery is not configured'})
}
