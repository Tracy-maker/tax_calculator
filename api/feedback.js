import {validateFeedback} from '../server/feedback.js'
import {createMailer} from '../server/mail.js'
export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'})
 let feedback
 try {feedback=validateFeedback(req.body)} catch {return res.status(400).json({error:'Invalid feedback'})}
 const send=createMailer({key:process.env.KOKO_MAIL_KEY,from:process.env.KOKO_MAIL_FROM,to:process.env.KOKO_MAIL_TO})
 if(!send)return res.status(503).json({error:'Feedback delivery is not configured'})
 // Keep external delivery disabled until abuse controls are configured.
 if(process.env.KOKO_FEEDBACK_ENABLED!=='true')return res.status(503).json({error:'Feedback delivery is disabled'})
 try{await send(feedback);return res.status(200).json({ok:true})}catch{return res.status(503).json({error:'Feedback delivery unavailable'})}
}
