import { knowledgeAnswer, validateQuestion } from '../server/knowledge.js'
export default function handler(req,res) {
 res.setHeader('Cache-Control','no-store')
 if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
 try { return res.status(200).json(knowledgeAnswer(validateQuestion(req.body))) }
 catch { return res.status(400).json({error:'Invalid question'}) }
}
