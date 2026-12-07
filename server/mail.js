export function createMailer({key,from,to,fetcher=fetch}={}) {
 if(!key||!from||!to)return null
 return async feedback=>{
 const response=await fetcher('https://api.resend.com/emails',{
 method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
 body:JSON.stringify({from,to:[to],subject:'Koko feedback: '+feedback.category,text:feedback.message,...(feedback.email?{reply_to:feedback.email}:{})}),
 signal:AbortSignal.timeout(5000)})
 if(!response.ok)throw new Error('Mail delivery failed')
 }
}
