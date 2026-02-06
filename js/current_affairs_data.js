/**
 * AI Teacher - Current Affairs Data
 * Exam-oriented: SSC, Railway, Banking, RPSC (RAS, REET, Police, Patwar)
 * Format: Q&A only. Tag: exactly one from [SCHEMES, RPSC EXAMS, ECONOMY, SPORTS, AWARDS, SCIENCE]
 * Language: Simple Hindi; English only for standard terms (GDP, RBI, Repo Rate, etc.)
 */

const CA_TAGS = ['SCHEMES', 'RPSC EXAMS', 'ECONOMY', 'SPORTS', 'AWARDS', 'SCIENCE'];

/** Daily Current Affairs: date -> array of { question, answer, tag } */
const CURRENT_AFFAIRS_DAILY = [
  {
    date: '2026-02-03',
    items: [
      { question: 'RAS 2024 Mains ke liye re-totaling window kab tak khuli hai?', answer: 'RPSC ne 29 Jan se 6 Feb 2026 tak re-totaling window open rakhi hai.', tag: 'RPSC EXAMS', explain: 'Re-totaling matlab marks dubara jodna. Agar candidate ko lagta hai copy check me galti hui hai to wo is window me apply karke apne marks re-totaling karwa sakta hai. RPSC Rajasthan Public Service Commission hai — RAS exam yahi conduct karti hai.' },
      { question: 'PM SVANidhi scheme ka mukhya uddeshya kya hai?', answer: 'Street vendors ko micro-credit aur working capital dena taaki wo apna vyavasay badha sakein.', tag: 'SCHEMES', explain: 'Street vendors = footpath/road par bechne wale (phulwari, sabzi, chai, etc.). Micro-credit = chhota loan bina zyada collateral ke. Isse wo saman kharid kar vyavasay chalate hain. Central govt ki yojana hai; Rajasthan me bhi chal rahi hai.' },
      { question: 'RBI ne Repo Rate february 2026 me kya rakha?', answer: 'RBI ne policy rate stable rakha; inflation target ke hisaab se decision liya.', tag: 'ECONOMY', explain: 'Repo Rate = woh rate jis par RBI commercial banks ko loan deti hai. Stable rakhene ka matlab badla nahi. Inflation target (usually 4% ± 2%) ke andar rakhne ke liye RBI rate kam ya zyada karti hai. Exam me RBI = Reserve Bank of India, MPC = Monetary Policy Committee yaad rakhein.' },
      { question: 'Rajasthan me Jal Swavlamban 2.0 kis cheez par focus karta hai?', answer: 'Traditional water bodies (Bawdi, Tanka) ka punarjeevan aur pani bachao abhiyan.', tag: 'SCHEMES', explain: 'Bawdi = purani gehri kuan jisme barish ka pani ikattha hota tha. Tanka = underground tank jo rainwater store karta hai. Rajasthan me pani kami hai isliye in purane structures ko dobara kaam layak banana aur naye banwana is yojana ka hissa hai. State govt ki scheme.' },
      { question: 'NeVA (National e-Vidhan Application) Rajasthan Assembly me kab shuru hua?', answer: 'Rajasthan Vidhan Sabha, Jaipur me NeVA center sthaapit kiya gaya paperless proceedings ke liye.', tag: 'SCIENCE', explain: 'NeVA = Digital India ke under Vidhan Sabhas ko paperless banana. MLAs ko bills, reports tablet/laptop par dikhte hain; voting bhi digital. Rajasthan Assembly (Jaipur) me bhi ye system lag chuka hai. e-Vidhan = electronic Vidhan Sabha.' }
    ]
  },
  {
    date: '2026-02-02',
    items: [
      { question: 'RAS 2024 re-totaling apply karne ki last date kya hai?', answer: '6 February 2026 tak unsuccessful Mains candidates apply kar sakte hain.', tag: 'RPSC EXAMS', explain: 'Jo candidates RAS 2024 Mains me pass nahi hue, unhe agar marks me doubt hai to 6 Feb 2026 tak re-totaling ke liye apply karna hai. Iske baad window band ho jayegi. RPSC ki official site par form bharna hota hai.' },
      { question: 'PM SVANidhi kis ministry ki yojana hai?', answer: 'Ministry of Housing and Urban Affairs (Central Govt).', tag: 'SCHEMES', explain: 'Yeh ministry sheharon me rehne, urban development aur shehri yojanaon ko dekhti hai. Street vendors bhi shehri hissa hain isliye PM SVANidhi isi ministry ke under aati hai. Exam me ministry name aur scheme link karke yaad karein.' },
      { question: 'Rajasthan me Prashasan Gaon Ke Sang abhiyan kya hai?', answer: 'Good Governance Week ke dauran gramin janata tak sarkari yojanaon ka camp.', tag: 'SCHEMES', explain: 'Prashasan = administration. Gaon ke sang = gaon ke sath. Matlab sarkar gaon tak jakar yojanaon ka registration, complaints sunna, documents dena — sab ek camp me. Good Governance Week December me manaya jata hai; isi dauran ye camps lagte hain.' },
      { question: 'RBI ka monetary policy committee (MPC) kya decide karta hai?', answer: 'Repo Rate aur inflation target ke hisaab se policy rate fix karta hai.', tag: 'ECONOMY', explain: 'MPC = 6 members (RBI Governor + 3 RBI + 3 Govt-nominated). Ye committee har 2 mahine meet karti hai aur decide karti hai Repo Rate badhana hai ya kam karna. Repo upar = bank loan mehenga = inflation control. Repo neeche = sasta loan = growth. Exam me MPC full form aur kaam yaad rakhein.' },
      { question: 'RAS 2024 me total kitni vacancies thi?', answer: '1,096 posts; state government ne vacancy badhayi thi.', tag: 'RPSC EXAMS', explain: 'RAS = Rajasthan Administrative Service. 2024 batch me pehle kam posts thi, baad me state ne badha kar 1,096 kar di. Prelims → Mains → Interview ke baad inhi posts par posting hoti hai. Number exam me direct puchha ja sakta hai.' }
    ]
  },
  {
    date: '2026-01-29',
    items: [
      { question: 'RAS 2024 Mains re-totaling ke liye apply karne ki last date kya hai?', answer: '6 February 2026 tak unsuccessful candidates re-totaling ke liye apply kar sakte hain.', tag: 'RPSC EXAMS' },
      { question: 'PM SVANidhi scheme kis ministry ke under aata hai?', answer: 'Ministry of Housing and Urban Affairs (Central Govt).', tag: 'SCHEMES' },
      { question: 'GDP growth rate Q3 2025-26 me kya raha?', answer: 'India ki GDP growth rate robust rahi; RBI ne projection di.', tag: 'ECONOMY' },
      { question: 'Rajasthan me Prashasan Gaon Ke Sang abhiyan kis week se joda gaya?', answer: 'Good Governance Week celebrations ke dauran Prashasan Gaon Ke Sang follow-up camps.', tag: 'SCHEMES' },
      { question: 'Teachers Day par Rajasthan me kitne teachers ko state-level awards mile?', answer: '50 teachers ko state-level awards diye gaye digital innovation aur shiksha me utkrishta ke liye.', tag: 'AWARDS' }
    ]
  },
  {
    date: '2026-01-15',
    items: [
      { question: 'PM SVANidhi Credit Card scheme ke labhak kon hain?', answer: 'Street vendors jo PM SVANidhi scheme me registered hain; Rajasthan me bhi labharthi.', tag: 'SCHEMES' },
      { question: 'RAS 2024 interview ka pehla phase kahan hua?', answer: 'RPSC headquarters, Ajmer me RAS 2024 Mains qualified candidates ke interviews huye.', tag: 'RPSC EXAMS' },
      { question: 'Repo Rate badhane se kya asar padta hai?', answer: 'Loan mehenga hota hai, inflation control me madad milti hai.', tag: 'ECONOMY' },
      { question: 'Rajasthan me Tribal Welfare Fund ka mukhya focus kya hai?', answer: 'Southern Rajasthan ke tribal areas me shiksha aur swasthya infrastructure.', tag: 'SCHEMES' },
      { question: 'Rajasthan Diwas par Viksit Rajasthan 2047 kya hai?', answer: 'State ki long-term vikas yojana; Rajasthan Diwas par isi par focus raha.', tag: 'SCHEMES' }
    ]
  },
  {
    date: '2025-12-01',
    items: [
      { question: 'RAS 2024 interview kab shuru hue?', answer: 'December 2025 me RPSC, Ajmer me pehla phase shuru hua.', tag: 'RPSC EXAMS' },
      { question: 'Good Governance Week me Rajasthan me kaun sa camp lagaya gaya?', answer: 'Prashasan Gaon Ke Sang follow-up camps lagaye gaye.', tag: 'SCHEMES' },
      { question: 'Mahila Nidhi scheme kis din launch hua tha?', answer: 'International Women\'s Day (8 March) par Mahila Nidhi se SHGs ko low-interest loan.', tag: 'SCHEMES' },
      { question: 'RAS 2024 Prelims me kitne candidates Mains ke liye qualify hue?', answer: '21,539 candidates RAS 2024 Mains ke liye qualify hue.', tag: 'RPSC EXAMS' },
      { question: 'Heatwave Action Plan Rajasthan me kis department ne chalaya?', answer: 'Disaster Management department ne; jab temperature 46°C se upar gaya.', tag: 'SCHEMES' }
    ]
  },
  {
    date: '2025-10-08',
    items: [
      { question: 'RAS 2024 Mains result kab declare hua?', answer: 'October 2025 me RPSC ne Mains result declare kiya; successful candidates interview ke liye.', tag: 'RPSC EXAMS' },
      { question: 'Gandhi Jayanti par Rajasthan me Khadi par rebate kitna tha?', answer: '50% special rebate Khadi products par local artisans ke liye.', tag: 'ECONOMY' },
      { question: 'Jal Swavlamban 2.0 me Bawdi kya hai?', answer: 'Traditional rainwater harvesting structure; is campaign me Bawdi punarjeevan par focus.', tag: 'SCHEMES' },
      { question: 'NeVA kis cheez ke liye use hota hai?', answer: 'Paperless Vidhan Sabha proceedings aur MLAs ke liye digital training.', tag: 'SCIENCE' },
      { question: 'RAS 2024 me total vacancies kitni thi?', answer: '1,096 posts; state government ne vacancy badhayi thi.', tag: 'RPSC EXAMS' }
    ]
  },
  {
    date: '2025-09-05',
    items: [
      { question: 'Teachers Day par Rajasthan me awards kis adhar par diye gaye?', answer: 'Shiksha me utkrishta aur digital innovation ke adhar par 50 teachers ko.', tag: 'AWARDS' },
      { question: 'Rajasthan me naye districts ki review committee kisne ghoshi ki?', answer: 'CM Bhajan Lal Sharma ne Independence Day par administrative efficiency review ke liye.', tag: 'RPSC EXAMS' },
      { question: 'World Population Day par Rajasthan me kaun sa abhiyan?', answer: 'Health Department ne family planning schemes par state-wide awareness drive chalaya.', tag: 'SCHEMES' },
      { question: 'RAS 2024 Mains exam kahan-kahan hua?', answer: '7 divisional headquarters par June 17-18 ko; difficulty moderate to difficult.', tag: 'RPSC EXAMS' },
      { question: 'Surya Namaskar world record kis department ne banwaya?', answer: 'Rajasthan Education Department ne saari schools me massive Surya Namaskar event karke.', tag: 'SPORTS' }
    ]
  },
  {
    date: '2025-03-30',
    items: [
      { question: 'Rajasthan Diwas kab manaya jata hai?', answer: '30 March; is din cultural events Janpath, Jaipur me hote hain.', tag: 'AWARDS' },
      { question: 'Mahila Nidhi scheme ke tahat loan kis ko diya jata hai?', answer: 'SHGs (Self Help Groups) ko low-interest loan International Women\'s Day par.', tag: 'SCHEMES' },
      { question: 'RAS 2024 Prelims result kab aaya?', answer: 'February 2025 me; cut-off pehle saal se zyada tha.', tag: 'RPSC EXAMS' },
      { question: 'Earth Day par Rajasthan me kaun sa jal abhiyan?', answer: 'Jal Swavlamban 2.0 ke tahat Bawdi rejuvenation aur water conservation.', tag: 'SCHEMES' },
      { question: 'RBI ka full form aur uska mukhya kaam?', answer: 'Reserve Bank of India; monetary policy, inflation control, banking regulation.', tag: 'ECONOMY' }
    ]
  }
];

/** Scheme-based Current Affairs: objective, beneficiaries, ministry, keyFeature + Q&A */
const CURRENT_AFFAIRS_SCHEMES = [
  {
    schemeName: 'PM SVANidhi',
    ministry: 'Ministry of Housing and Urban Affairs',
    objective: 'Street vendors ko collateral-free loan dena aur unhe formal economy me lana.',
    beneficiaries: 'Street vendors (sabzi, phal, chai, etc. bechne wale).',
    keyFeature: 'Micro-credit, working capital; Rajasthan me bhi chal raha hai.',
    items: [
      { question: 'PM SVANidhi scheme ka mukhya uddeshya kya hai?', answer: 'Street vendors ko collateral-free loan dena aur unhe formal economy me lana.', tag: 'SCHEMES' },
      { question: 'PM SVANidhi ke labhak kon hain?', answer: 'Street vendors jo sabzi, phal, chai wagaira bechte hain.', tag: 'SCHEMES' },
      { question: 'PM SVANidhi kis ministry ke under hai?', answer: 'Ministry of Housing and Urban Affairs (Central Govt).', tag: 'SCHEMES' },
      { question: 'PM SVANidhi ki ek mukhya visheshta batao.', answer: 'Micro-credit aur working capital bina collateral ke; Rajasthan me bhi.', tag: 'SCHEMES' }
    ]
  },
  {
    schemeName: 'Jal Swavlamban 2.0',
    ministry: 'Rajasthan Government (Water Resources)',
    objective: 'Panchayati jal sroton ka punarjeevan aur pani bachao.',
    beneficiaries: 'Gramin kshetra, kisan, pani kami wale ilake.',
    keyFeature: 'Bawdi, Tanka punarjeevan; Earth Day par shuru.',
    items: [
      { question: 'Jal Swavlamban 2.0 ka uddeshya kya hai?', answer: 'Panchayati jal sroton ka punarjeevan aur pani bachao abhiyan.', tag: 'SCHEMES' },
      { question: 'Jal Swavlamban 2.0 ke labhak kon hain?', answer: 'Gramin kshetra, kisan aur pani kami wale ilake.', tag: 'SCHEMES' },
      { question: 'Jal Swavlamban 2.0 kis sarkar ki yojana hai?', answer: 'Rajasthan Sarkar (Water Resources).', tag: 'SCHEMES' },
      { question: 'Jal Swavlamban 2.0 me Bawdi kya hai?', answer: 'Traditional rainwater harvesting structure; isme Bawdi/Tanka punarjeevan par focus.', tag: 'SCHEMES' }
    ]
  },
  {
    schemeName: 'Mahila Nidhi',
    ministry: 'Rajasthan Government (Women & Child)',
    objective: 'Mahilao ko low-interest loan SHGs ke through dena.',
    beneficiaries: 'Self Help Groups (SHGs) ki mahilayen.',
    keyFeature: 'International Women\'s Day par special disbursement.',
    items: [
      { question: 'Mahila Nidhi scheme ka uddeshya kya hai?', answer: 'Mahilao ko SHGs ke through low-interest loan dena.', tag: 'SCHEMES' },
      { question: 'Mahila Nidhi ke labhak kon hain?', answer: 'SHGs (Self Help Groups) ki mahilayen.', tag: 'SCHEMES' },
      { question: 'Mahila Nidhi kis department se related hai?', answer: 'Rajasthan Women & Child / Rural Development.', tag: 'SCHEMES' },
      { question: 'Mahila Nidhi ki ek visheshta batao.', answer: 'International Women\'s Day par special loan disbursement.', tag: 'SCHEMES' }
    ]
  }
];

// Browser: expose on window so current_affairs.js can read
if (typeof window !== 'undefined') {
  window.CA_TAGS = CA_TAGS;
  window.CURRENT_AFFAIRS_DAILY = CURRENT_AFFAIRS_DAILY;
  window.CURRENT_AFFAIRS_SCHEMES = CURRENT_AFFAIRS_SCHEMES;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CURRENT_AFFAIRS_DAILY, CURRENT_AFFAIRS_SCHEMES, CA_TAGS };
}
