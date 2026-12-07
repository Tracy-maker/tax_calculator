import { questions } from '../domain/quiz.js'

// Public educational content only; never send user financial details to a model.
const topics = [
 ['tfn', /\btfn\b|tax file number|税号/i],
 ['residency', /residen|税务居民/i],
 ['payg', /payg|withhold|预扣/i],
 ['deductions', /deduct|reimburs|抵扣|报销/i],
 ['super', /superannuation|retirement|养老金/i]
]
export function knowledgeAnswer(question) {
 const match = topics.find(([, pattern]) => pattern.test(question))
 const entry = questions.find(q => q.id === match?.[0])
 return { mode: 'knowledge-base', answer: entry?.explanation ?? 'This knowledge base covers TFN, tax residency, PAYG, deductions and superannuation. Consult the ATO for personal circumstances.', source: 'https://www.ato.gov.au/' }
}
export function validateQuestion(body) {
 if (typeof body?.question !== 'string' || !body.question.trim() || body.question.length > 500) throw new Error('Invalid question')
 return body.question.trim()
}
