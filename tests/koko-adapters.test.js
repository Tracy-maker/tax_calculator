import test from 'node:test'
import assert from 'node:assert/strict'
import {validateSubmission,createLeaderboard} from '../server/leaderboard.js'
import {createMailer} from '../server/mail.js'
test('server computes score and ignores supplied identity and score',()=>{
 assert.deepEqual(validateSubmission({answers:{tfn:0,residency:1,payg:1,deductions:1,super:0},score:99,nickname:'private'}),{nickname:'Koala',score:5})
 assert.throws(()=>validateSubmission({answers:{tfn:0}}))
})
test('database adapter is optional and restricts public fields',async()=>{
 assert.equal(createLeaderboard(),null)
 const store=createLeaderboard({url:'https://example.invalid',key:'test',fetcher:async(url,options)=>{
 assert.equal(options.method,'GET');assert.equal(url.searchParams.get('select'),'nickname,score')
 return {ok:true,json:async()=>[]}
 }})
 assert.deepEqual(await store.list(),[])
})
test('mail adapter is optional and sends plain text to configured recipient',async()=>{
 assert.equal(createMailer(),null)
 const send=createMailer({key:'test',from:'a@example.invalid',to:'b@example.invalid',fetcher:async(url,options)=>{
 const body=JSON.parse(options.body);assert.deepEqual(body.to,['b@example.invalid']);assert.equal(body.text,'hello world');return {ok:true}
 }})
 await send({category:'bug',message:'hello world'})
})
