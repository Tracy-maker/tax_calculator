<script setup>
import {ref,computed,onMounted,onUnmounted} from 'vue'
import {useLocale} from '../composables/useLocale.js'
const {locale}=useLocale()
const open=ref(false), question=ref(''), answer=ref(''), busy=ref(false), source=ref('')
const position=ref(null)
let drag=null, moved=false
const clamp=(x,y)=>({x:Math.max(8,Math.min(window.innerWidth-64,x)),y:Math.max(8,Math.min(window.innerHeight-64,y))})
const placement=computed(()=>position.value?{left:position.value.x+'px',top:position.value.y+'px',right:'auto',bottom:'auto'}:{})
const chatPlacement=computed(()=>position.value?{left:Math.max(0,Math.min(window.innerWidth-Math.min(360,window.innerWidth-16)-8,position.value.x))-position.value.x+'px',...(position.value.y>window.innerHeight/2?{bottom:'68px',top:'auto'}:{top:'68px',bottom:'auto'})}:{})
function start(e){if(e.button!==0)return;const b=e.currentTarget.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,left:b.left,top:b.top};moved=false;e.currentTarget.setPointerCapture(e.pointerId)}
function move(e){if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>5)moved=true;if(moved)position.value=clamp(drag.left+dx,drag.top+dy)}
function end(){drag=null}
function toggle(e){if(moved&&e.detail!==0){moved=false;return}moved=false;open.value=!open.value}
function resize(){if(position.value)position.value=clamp(position.value.x,position.value.y)}
onMounted(()=>window.addEventListener('resize',resize))
onUnmounted(()=>window.removeEventListener('resize',resize))
const hour=new Date().getHours()
const greeting=hour<12?'Good morning!':hour<18?'Good afternoon!':'Good evening!'
function help(e){open.value=true;question.value=e.detail||'';answer.value='';source.value=''}
onMounted(()=>window.addEventListener('koko-help',help))
onUnmounted(()=>window.removeEventListener('koko-help',help))
async function ask(){if(busy.value||!question.value.trim())return;busy.value=true;answer.value='';source.value='';try{const r=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:question.value})});if(!r.ok)throw Error();const d=await r.json();answer.value=d.answer||'No answer available.';source.value=d.source==='https://www.ato.gov.au/'?d.source:''}catch{answer.value='Help is temporarily unavailable. Please consult the ATO.'}finally{busy.value=false}}
</script>
<template><aside class="widget" :style="placement"><section v-if="open" class="chat" :style="chatPlacement" aria-label="Koko help"><header><strong>🐨 Ask Koko</strong><button @click="open=false" aria-label="Close help">×</button></header><div class="body"><p>{{locale==='zh'?'你好！有什么税务问题？':locale==='vi'?'Xin chào! Bạn có câu hỏi về thuế?':greeting+' How can I help?'}}</p><small>Knowledge base · General education only. Do not enter personal details or income amounts.</small><form @submit.prevent="ask"><label for="koko-question">Your question</label><textarea id="koko-question" v-model="question" maxlength="500" required rows="3"/><button :disabled="busy">Ask Koko</button></form><p role="status">{{busy?'Looking up your question…':answer}}</p><a v-if="source" :href="source">ATO source</a></div></section><button class="launcher" @pointerdown="start" @pointermove="move" @pointerup="end" @pointercancel="end" @click="toggle" :aria-expanded="open" aria-label="Ask Koko">🐨</button></aside></template>
<style scoped>
.widget{position:fixed;bottom:20px;right:20px;z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:12px}.chat{position:absolute;bottom:68px;right:0;width:min(360px,calc(100vw - 40px));max-height:65vh;overflow:auto;background:white;color:#172d46;border:1px solid #e1ded6;border-radius:16px;box-shadow:0 12px 40px #172d4626}.chat header{background:#172d46;color:white;padding:14px;display:flex;justify-content:space-between;align-items:center}.body{padding:16px;line-height:1.5}.body small{display:block;color:#536477}.body form{display:grid;gap:8px;margin-top:16px}.body textarea{border:1px solid #a8afb6;border-radius:8px;padding:8px;width:100%;color:#172d46}.launcher,.body button{background:#172d46;color:white;border-radius:24px;padding:12px 18px;box-shadow:0 4px 18px #172d4626}.launcher{width:56px;height:56px;padding:0;font-size:30px;touch-action:none;user-select:none;cursor:grab}.launcher:active{cursor:grabbing}.body button:disabled{opacity:.5}.body a{text-decoration:underline}
</style>