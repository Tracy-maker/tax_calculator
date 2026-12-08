import {createRouter,createWebHistory} from 'vue-router'
import HomePage from './pages/HomePage.vue'
import KokoJourney from './components/KokoJourney.vue'
import KokoGuide from './components/KokoGuide.vue'
import KokoQuiz from './components/KokoQuiz.vue'
import TaxCalculator from './pages/TaxCalculator.vue'
import ContactPage from './pages/ContactPage.vue'
import ResultPage from './pages/ResultPage.vue'
import ExtraPage from './pages/ExtraPage.vue'
export default createRouter({history:createWebHistory(),routes:[
{path:'/',component:HomePage,name:'Home'},
{path:'/calculator',component:KokoJourney,name:'TaxCalculator'},
{path:'/legacy-calculator',component:TaxCalculator},
{path:'/guide',component:KokoGuide},
{path:'/quiz',component:KokoQuiz},
{path:'/leaderboard',component:ExtraPage,props:{kind:'leaderboard'}},
{path:'/ask',component:ExtraPage,props:{kind:'ask'}},
{path:'/about',component:ExtraPage,props:{kind:'about'}},
{path:'/help',component:ContactPage,name:'ContactPage'},
{path:'/result/:taxableIncome?/:taxAmount?/:incomeAfterTax?',name:'ResultPage',component:ResultPage,props:r=>({taxableIncome:Number(r.params.taxableIncome)||0,taxAmount:Number(r.params.taxAmount)||0,incomeAfterTax:Number(r.params.incomeAfterTax)||0})}
]})