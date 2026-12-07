import test from 'node:test'
import assert from 'node:assert/strict'
import { createOpenRouter } from '../server/openrouter.js'

test('missing configuration and paid model fail closed',()=>{
 assert.equal(createOpenRouter(),null)
 assert.equal(createOpenRouter({key:'fake',model:'paid/model'}),null)
})
test('only public topic reaches provider and approved tool returns local answer',async()=>{
 const run=createOpenRouter({key:'fake',model:'example/model:free',fetcher:async(url,options)=>{
  const body=JSON.parse(options.body)
  assert.equal(body.messages[1].content,'tfn')
  return {ok:true,json:async()=>({choices:[{message:{tool_calls:[{function:{name:'lookup_tax_topic',arguments:'{"topic":"tfn"}'}}]}}]})}
 }})
 assert.equal((await run('tfn')).mode,'ai-tool')
 await assert.rejects(()=>run('salary 100000'),/Unsupported topic/)
})
test('unapproved tool and provider failure are rejected',async()=>{
 const run=createOpenRouter({key:'fake',model:'example/model:free',fetcher:async()=>({ok:true,json:async()=>({choices:[{message:{tool_calls:[{function:{name:'delete_data',arguments:'{}'}}]}}]})})})
 await assert.rejects(()=>run('tfn'),/Invalid tool call/)
 const failed=createOpenRouter({key:'fake',model:'example/model:free',fetcher:async()=>({ok:false,status:429})})
 await assert.rejects(()=>failed('tfn'),/Provider unavailable/)
})
