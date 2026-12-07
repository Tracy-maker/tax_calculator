import { knowledgeAnswer } from './knowledge.js'

// Only fixed public topic identifiers cross the provider boundary.
const topics = ['tfn','residency','payg','deductions','super']
const tool = {type:'function',function:{name:'lookup_tax_topic',description:'Look up public Australian tax education',parameters:{type:'object',properties:{topic:{type:'string',enum:topics}},required:['topic'],additionalProperties:false}}}

export function createOpenRouter({key,model,fetcher=fetch}={}) {
 if (!key || typeof model !== 'string' || !model.endsWith(':free')) return null
 return async function answer(topic) {
  if (!topics.includes(topic)) throw new Error('Unsupported topic')
  const messages=[{role:'system',content:'Choose the public tax topic lookup tool. Do not provide personal advice.'},{role:'user',content:topic}]
  const response=await fetcher('https://openrouter.ai/api/v1/chat/completions',{
   method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
   body:JSON.stringify({model,messages,tools:[tool],tool_choice:'required',max_tokens:150}),
   signal:AbortSignal.timeout(8000)
  })
  if (!response.ok) throw new Error('Provider unavailable')
  const calls=(await response.json())?.choices?.[0]?.message?.tool_calls
  if (!Array.isArray(calls)||calls.length!==1||calls[0]?.function?.name!=='lookup_tax_topic') throw new Error('Invalid tool call')
  const args=JSON.parse(calls[0].function.arguments)
  if (args?.topic!==topic || Object.keys(args).length!==1) throw new Error('Invalid tool arguments')
  return {...knowledgeAnswer(topic==='super'?'superannuation':topic),mode:'ai-tool',source:'https://www.ato.gov.au/'}
 }
}
