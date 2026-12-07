export const questions = [
 {id:'tfn',question:'What is a TFN used for?',options:['Tax identification','Visa approval','Bank card PIN'],answer:0,explanation:'A TFN identifies you in the Australian tax system.'},
 {id:'residency',question:'Does permanent residency automatically determine tax residency?',options:['Yes','No'],answer:1,explanation:'Tax residency is assessed separately from immigration status.'},
 {id:'payg',question:'What is PAYG withholding?',options:['A visa fee','Tax withheld from payments','A super fund'],answer:1,explanation:'Employers generally withhold tax from employee payments.'},
 {id:'deductions',question:'Can you claim an expense reimbursed by your employer?',options:['Generally yes','Generally no'],answer:1,explanation:'You generally cannot claim expenses that were reimbursed.'},
 {id:'super',question:'What is superannuation primarily for?',options:['Retirement savings','Rent payments','Income tax refunds'],answer:0,explanation:'Superannuation is primarily retirement savings.'}
]
export function scoreQuiz(answers) {
 return questions.reduce((score,q)=>score+Number(answers?.[q.id]===q.answer),0)
}
