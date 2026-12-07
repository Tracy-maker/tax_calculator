export function validateFeedback(body) {
 const categories=['calculation','translation','bug','feature','question','other']
 if(!body || !categories.includes(body.category) || typeof body.message!=='string' || body.message.trim().length<10 || body.message.length>2000) throw new Error('Invalid feedback')
 const email=body.email??''
 if(typeof email!=='string'||email.length>254||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) throw new Error('Invalid email')
 return {category:body.category,message:body.message.trim(),email}
}
