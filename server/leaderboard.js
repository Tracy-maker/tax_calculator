import { questions, scoreQuiz } from '../domain/quiz.js'
export function validateSubmission(body) {
 const answers = body?.answers
 if (!answers || typeof answers !== 'object' || Array.isArray(answers) ||
 Object.keys(answers).length !== questions.length ||
 !questions.every(q => Number.isInteger(answers[q.id]) && answers[q.id] >= 0 && answers[q.id] < q.options.length)) throw new Error('Invalid answers')
 return {nickname:'Koala', score:scoreQuiz(answers)}
}
export function createLeaderboard({url,key,fetcher=fetch}={}) {
 if (!url || !key) return null
 const endpoint = new URL('/rest/v1/quiz_scores',url)
 if(endpoint.protocol !== 'https:') throw new Error('Invalid database URL')
 const headers = {apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'}
 async function request(method,body) {
 const target = new URL(endpoint)
 if(method==='GET') target.search='select=nickname,score&order=score.desc,created_at.asc&limit=20'
 const response=await fetcher(target,{method,headers,body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(5000)})
 if(!response.ok) throw new Error('Database request failed')
 return method==='GET'?response.json():null
 }
 return {list:()=>request('GET'),submit:entry=>request('POST',entry)}
}
