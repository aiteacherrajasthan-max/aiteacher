// Common JavaScript for Dashboard Pages

// --- 0. OFFICIAL WEBSITES DATABASE (Global) ---
const OFFICIAL_WEBSITES = {
    // Sub-categories = सभी papers/posts जिसका Agriculture Dept. में exam होता है (RPSC Agri. Dept. Exam 2024, Agriculture Officer, AAE, RSMSSB Krishi Paryavekshak)
    "Agriculture Department (खेती, किसान)": {
        url: "https://agriculture.rajasthan.gov.in",
        search_query: "Rajasthan Agriculture Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Agronomy (कृषि विज्ञान)' },
            { id: 'c2', name: 'Agriculture Chemistry (कृषि रसायन)' },
            { id: 'c3', name: 'Entomology (कीट विज्ञान)' },
            { id: 'c4', name: 'Plant Pathology (पादप रोग विज्ञान)' },
            { id: 'c5', name: 'Horticulture (उद्यान विज्ञान)' },
            { id: 'c6', name: 'Botany / Agri. Botany (वनस्पति विज्ञान)' },
            { id: 'c7', name: 'Animal Husbandry (पशुपालन)' },
            { id: 'c8', name: 'Agriculture Officer (कृषि अधिकारी)' },
            { id: 'c9', name: 'Asst. Agriculture Officer (सहायक कृषि अधिकारी)' },
            { id: 'c10', name: 'Statistical Officer (Agri. Dept.) (सांख्यिकी)' },
            { id: 'c11', name: 'Assistant Agriculture Engineer (सहायक कृषि अभियंता)' },
            { id: 'c12', name: 'Krishi Paryavekshak / Agri. Supervisor (कृषि पर्यवेक्षक)' }
        ]
    },
    // Sub-categories = सिर्फ वही 3 posts जिसका इस विभाग में exam होता है (RPSC Veterinary Officer 2025, RSMSSB Pashudhan Sahayak, RSSB Pashu Parichar) — कोई गलत add न करें
    "Animal Husbandry (पशुपालन, डेयरी)": {
        url: "https://animalhusbandry.rajasthan.gov.in",
        search_query: "Rajasthan Animal Husbandry official syllabus notification",
        courses: [
            { id: 'c1', name: 'Veterinary Officer (वैटनरी अधिकारी)' },
            { id: 'c2', name: 'Pashudhan Sahayak / Livestock Assistant (पशुधन सहायक)' },
            { id: 'c3', name: 'Pashu Parichar / Animal Attendant (पशु परिचर)' }
        ]
    },
    // Sub-categories = सिर्फ वही 2 posts जिसका इस विभाग में exam होता है (RPSC Exploration & Excavation Officer / Curator Exam 2023) — कोई गलत add न करें
    "Archaeology & Museums (पुरातत्व, संग्रहालय)": {
        url: "https://museumsrajasthan.gov.in",
        search_query: "Rajasthan Archaeology Museums official syllabus notification",
        courses: [
            { id: 'c1', name: 'Exploration and Excavation Officer (अन्वेषण एवं उत्खनन अधिकारी)' },
            { id: 'c2', name: 'Curator (क्यूरेटर / संग्रहालय अध्यक्ष)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका इस विभाग में exam होता है (RPSC + RSSB + Directorate of Ayurved) — सही और पूरी लिस्ट
    "Ayurveda Department (आयुष सेवाएँ)": {
        url: "https://ayurved.rajasthan.gov.in",
        search_query: "Rajasthan Ayurveda Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Lecturer (Ayurved Dept.) (आयुर्वेद लेक्चरर)' },
            { id: 'c2', name: 'Ayush Officer (आयुष अधिकारी)' },
            { id: 'c3', name: 'Yoga & Prakritik Chikitsa Adhikari (योग एवं प्राकृतिक चिकित्सा अधिकारी)' },
            { id: 'c4', name: 'Compounder / Nurse Jr. Grade (कम्पाउंडर / नर्स जूनियर)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका School Education विभाग में exam होता है (REET, RSSB 3rd Grade, RPSC Sr. Teacher, School Lecturer, Librarian)
    "School Education (स्कूली शिक्षा)": {
        url: "https://education.rajasthan.gov.in",
        search_query: "Rajasthan School Education REET syllabus notification",
        courses: [
            { id: 'c1', name: 'REET (राजस्थान शिक्षक पात्रता परीक्षा)' },
            { id: 'c2', name: '3rd Grade Teacher (तृतीय श्रेणी शिक्षक)' },
            { id: 'c3', name: 'Senior Teacher Grade II / 2nd Grade (वरिष्ठ शिक्षक ग्रेड II)' },
            { id: 'c4', name: 'School Lecturer (स्कूल लेक्चरर)' },
            { id: 'c5', name: 'Librarian Grade II (School Edu.) (पुस्तकालय अध्यक्ष)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Higher Education (College Education) विभाग में exam होता है (RPSC)
    "Higher Education (उच्च शिक्षा)": {
        url: "https://hte.rajasthan.gov.in",
        search_query: "Rajasthan Higher Education official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Professor (College Education) (सहायक प्रोफेसर)' },
            { id: 'c2', name: 'Librarian (College Education) (पुस्तकालय अध्यक्ष)' },
            { id: 'c3', name: 'PTI / Physical Training Instructor (College Edu.) (शारीरिक शिक्षा प्रशिक्षक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Home Department (Police, Jail) में exam होता है (RPSC, RSMSSB, Police Recruitment Board)
    "Home Department (गृह विभाग पुलिस)": {
        url: "https://home.rajasthan.gov.in",
        search_query: "Rajasthan Home Department Police official syllabus notification",
        courses: [
            { id: 'c1', name: 'Police Constable (पुलिस कांस्टेबल)' },
            { id: 'c2', name: 'Sub Inspector (SI) / Platoon Commander (उप निरीक्षक)' },
            { id: 'c3', name: 'Deputy Jailor (उप जेलर)' },
            { id: 'c4', name: 'Assistant Jailor (सहायक जेलर)' },
            { id: 'c5', name: 'Jail Prahari / Jail Warder (जेल प्रहरी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Finance Department (DTA, Treasury) में exam होता है (RPSC, DTA)
    "Finance Department (वित्त विभाग)": {
        url: "https://finance.rajasthan.gov.in",
        search_query: "Rajasthan Finance Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Accountant (लेखाकार)' },
            { id: 'c2', name: 'Junior Accountant (जूनियर लेखाकार)' },
            { id: 'c3', name: 'Treasury Officer / TRA (कोषाध्यक्ष / टीआरए)' },
            { id: 'c4', name: 'Assistant Accounts Officer - AAO (सहायक लेखा अधिकारी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Medical & Health विभाग में exam होता है (RSMSSB NHM, RPSC Medical Edu.)
    "Medical & Health (स्वास्थ्य सेवाएँ)": {
        url: "https://rajswasthya.nic.in",
        search_query: "Rajasthan Medical Health official syllabus notification",
        courses: [
            { id: 'c1', name: 'Community Health Officer - CHO (सामुदायिक स्वास्थ्य अधिकारी)' },
            { id: 'c2', name: 'Nurse / Staff Nurse (नर्स / स्टाफ नर्स)' },
            { id: 'c3', name: 'Medical Lab Technician (मेडिकल लैब तकनीशियन)' },
            { id: 'c4', name: 'Pharma Assistant (फार्मा सहायक)' },
            { id: 'c5', name: 'Female Health Worker (महिला स्वास्थ्य कार्यकर्ता)' },
            { id: 'c6', name: 'Assistant Professor (Medical Education) (सहायक प्रोफेसर मेडिकल)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Personnel DOP (कार्मिक विभाग) में exam होता है (RSMSSB)
    "Personnel DOP (कार्मिक विभाग)": {
        url: "https://dop.rajasthan.gov.in",
        search_query: "Rajasthan DOP Personnel official syllabus notification",
        courses: [
            { id: 'c1', name: 'LDC / Lower Division Clerk (निम्न श्रेणी लिपिक)' },
            { id: 'c2', name: 'Junior Assistant / Clerk Grade-II (जूनियर सहायक / क्लर्क)' },
            { id: 'c3', name: 'Stenographer (स्टेनोग्राफर)' },
            { id: 'c4', name: 'Personal Assistant Grade II (निजी सहायक ग्रेड II)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Revenue Department (राजस्व विभाग) में exam होता है (RSSB, RPSC)
    "Revenue Department (राजस्व विभाग)": {
        url: "https://revenue.rajasthan.gov.in",
        search_query: "Rajasthan Revenue Department Patwari syllabus notification",
        courses: [
            { id: 'c1', name: 'Patwari (पटवारी)' },
            { id: 'c2', name: 'Naib Tehsildar (नायब तहसीलदार)' },
            { id: 'c3', name: 'Revenue Officer Grade II (राजस्व अधिकारी ग्रेड II)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Social Justice & Empowerment Dept. (SJE) में exam होता है (RPSC DPSWO, SJE संस्थानों में Principal/Lecturer/Librarian/Lab Assistant)
    "Social Justice (सामाजिक न्याय)": {
        url: "https://sje.rajasthan.gov.in",
        search_query: "Rajasthan Social Justice official syllabus notification",
        courses: [
            { id: 'c1', name: 'District Probation Cum Social Welfare Officer - DPSWO (जिला परिवीक्षा एवं सामाजिक कल्याण अधिकारी)' },
            { id: 'c2', name: 'Principal (SJE Institutions) (प्राचार्य)' },
            { id: 'c3', name: 'Lecturer (SJE Institutions) (लेक्चरर)' },
            { id: 'c4', name: 'Librarian (SJE Institutions) (पुस्तकालय अध्यक्ष)' },
            { id: 'c5', name: 'Lab Assistant (SJE Institutions) (प्रयोगशाला सहायक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Women & Child Development विभाग में exam होता है (RPSC Protection Officer, CDPO; RSMSSB/RSSB Supervisor; WCD Anganwadi Worker/Assistant)
    "Women & Child Dev. (महिला एवं बाल विकास)": {
        url: "https://wcd.rajasthan.gov.in",
        search_query: "Rajasthan Women Child Development official syllabus notification",
        courses: [
            { id: 'c1', name: 'Protection Officer (रक्षण अधिकारी)' },
            { id: 'c2', name: 'Child Development Project Officer - CDPO (बाल विकास परियोजना अधिकारी)' },
            { id: 'c3', name: 'Supervisor / Lady Supervisor (WCD) (पर्यवेक्षक)' },
            { id: 'c4', name: 'Anganwadi Worker (आंगनवाड़ी कार्यकर्ता)' },
            { id: 'c5', name: 'Anganwadi Assistant / Helper (आंगनवाड़ी सहायक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Local Self Government (Urban/Municipal) विभाग में exam होता है (RPSC LSG Exam 09/2022-23, RSMSSB, CMAR/Municipal)
    "Local Self Government (स्थानीय निकाय)": {
        url: "https://lsg.urban.rajasthan.gov.in",
        search_query: "Rajasthan Local Self Government official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Town Planner (सहायक नगर नियोजक)' },
            { id: 'c2', name: 'Revenue Officer Grade II (LSG) (राजस्व अधिकारी ग्रेड II)' },
            { id: 'c3', name: 'Executive Officer Grade IV (कार्यकारी अधिकारी ग्रेड IV)' },
            { id: 'c4', name: 'Assistant Engineer (Civil) - LSG (सहायक अभियंता - नागरिक)' },
            { id: 'c5', name: 'Revenue Inspector / Asst. Revenue Inspector (LSG) (राजस्व निरीक्षक)' },
            { id: 'c6', name: 'Sanitary Inspector / Safai Nirikshak (स्वच्छता निरीक्षक)' },
            { id: 'c7', name: 'Fireman / Assistant Fire Officer (अग्निशामक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका PWD (निर्माण विभाग) में exam होता है (RPSC Assistant Engineer Combined 2024, RSMSSB Junior Engineer - PWD)
    "Public Works PWD (निर्माण विभाग)": {
        url: "https://pwd.rajasthan.gov.in",
        search_query: "Rajasthan PWD Public Works official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Engineer (Civil) - PWD (सहायक अभियंता - नागरिक)' },
            { id: 'c2', name: 'Assistant Engineer (Electrical) - PWD (सहायक अभियंता - विद्युत)' },
            { id: 'c3', name: 'Junior Engineer (Civil) - PWD (जूनियर अभियंता - नागरिक)' },
            { id: 'c4', name: 'Junior Engineer (Electrical) - PWD (जूनियर अभियंता - विद्युत)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Water Resources (WRD) विभाग में exam होता है (RPSC AE Combined 2024, RSMSSB JE - WRD Civil/Mechanical)
    "Water Resources (जल संसाधन)": {
        url: "https://water.rajasthan.gov.in",
        search_query: "Rajasthan Water Resources official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Engineer (Civil) - WRD (सहायक अभियंता - नागरिक)' },
            { id: 'c2', name: 'Assistant Engineer (Mechanical) - WRD (सहायक अभियंता - यांत्रिक)' },
            { id: 'c3', name: 'Junior Engineer (Civil) - WRD (जूनियर अभियंता - नागरिक)' },
            { id: 'c4', name: 'Junior Engineer (Mechanical) - WRD (जूनियर अभियंता - यांत्रिक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Energy (ऊर्जा/बिजली) विभाग में exam होता है (RPSC Assistant Electrical Inspector, AE/JE Electrical - Energy/RSEB)
    "Energy Department (ऊर्जा एवं बिजली)": {
        url: "https://energy.rajasthan.gov.in",
        search_query: "Rajasthan Energy Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Electrical Inspector (सहायक विद्युत निरीक्षक)' },
            { id: 'c2', name: 'Assistant Engineer (Electrical) - Energy / RSEB (सहायक अभियंता - विद्युत)' },
            { id: 'c3', name: 'Junior Engineer (Electrical) - Energy / RSEB (जूनियर अभियंता - विद्युत)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Tourism (पर्यटन) विभाग में exam होता है (RPSC/RSMSSB when advertised — staff pattern: Assistant Director, Deputy Director, Tourist Officer, Guide, Clerk)
    "Tourism Department (पर्यटन विभाग)": {
        url: "https://tourism.rajasthan.gov.in",
        search_query: "Rajasthan Tourism Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Director (Tourism) (सहायक निदेशक - पर्यटन)' },
            { id: 'c2', name: 'Deputy Director / Tourist Officer (उप निदेशक / पर्यटन अधिकारी)' },
            { id: 'c3', name: 'Tourist Guide / Information Officer (पर्यटन गाइड / सूचना अधिकारी)' },
            { id: 'c4', name: 'Clerk / LDC (Tourism Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका IT & Communication (DoITC) विभाग में exam होता है (RPSC Programmer Exam 2024, roster: Programmer, Assistant Programmer, Informatics Assistant, Analyst-cum-Programmer)
    "IT & Communication (सूचना प्रौद्योगिकी)": {
        url: "https://doitc.rajasthan.gov.in",
        search_query: "Rajasthan IT Communication official syllabus notification",
        courses: [
            { id: 'c1', name: 'Programmer (प्रोग्रामर)' },
            { id: 'c2', name: 'Assistant Programmer (सहायक प्रोग्रामर)' },
            { id: 'c3', name: 'Informatics Assistant (सूचना सहायक)' },
            { id: 'c4', name: 'Analyst-cum-Programmer (विश्लेषक-प्रोग्रामर)' },
            { id: 'c5', name: 'System Analyst (सिस्टम विश्लेषक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Panchayati Raj (ग्रामीण विकास) विभाग में exam होता है (RPSC BDO when advertised; RSMSSB Gram Sevak, Panchayat Sachiv, JE Civil/Agriculture-PR)
    "Panchayati Raj (ग्रामीण विकास)": {
        url: "https://panchayat.rajasthan.gov.in",
        search_query: "Rajasthan Panchayati Raj official syllabus notification",
        courses: [
            { id: 'c1', name: 'Block Development Officer - BDO (विकास अधिकारी)' },
            { id: 'c2', name: 'Gram Sevak / Village Development Officer - VDO (ग्राम सेवक / ग्राम विकास अधिकारी)' },
            { id: 'c3', name: 'Panchayat Sachiv (पंचायत सचिव)' },
            { id: 'c4', name: 'Junior Engineer (Civil/Agriculture) - Panchayati Raj (जूनियर अभियंता - पंचायती राज)' },
            { id: 'c5', name: 'Hostel Superintendent Grade II (छात्रावास अधीक्षक ग्रेड II)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Forest (वन एवं पर्यावरण) विभाग में exam होता है (RPSC ACF, RFO; RSMSSB/RSSB Forest Guard, Forester, Surveyor)
    "Forest Department (वन एवं पर्यावरण)": {
        url: "https://forest.rajasthan.gov.in",
        search_query: "Rajasthan Forest Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Conservator of Forest - ACF (सहायक वन संरक्षक)' },
            { id: 'c2', name: 'Forest Range Officer - RFO / Van Kshetra Adhikari (वन परिक्षेत्र अधिकारी)' },
            { id: 'c3', name: 'Forester / Vanpal (वनपाल)' },
            { id: 'c4', name: 'Forest Guard (वन रक्षक)' },
            { id: 'c5', name: 'Surveyor (Forest Dept.) (सर्वेक्षक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Transport (परिवहन) विभाग में exam होता है (RPSC MVI, AMVI, MVSI; RSMSSB Driver RSRTC, Clerk/LDC when advertised)
    "Transport Dept. (परिवहन विभाग)": {
        url: "https://transport.rajasthan.gov.in",
        search_query: "Rajasthan Transport Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Motor Vehicle Inspector - MVI (मोटर वाहन निरीक्षक)' },
            { id: 'c2', name: 'Assistant Motor Vehicle Inspector - AMVI (सहायक मोटर वाहन निरीक्षक)' },
            { id: 'c3', name: 'Motor Vehicle Sub Inspector - MVSI (मोटर वाहन उप निरीक्षक)' },
            { id: 'c4', name: 'Driver (RSRTC) (चालक)' },
            { id: 'c5', name: 'Clerk / LDC (Transport Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Food & Civil Supplies (रसद विभाग) में exam होता है (RPSC Food Safety Officer 11/2022-23; RSMSSB Supply Inspector, LDC when advertised)
    "Food & Civil Supplies (रसद विभाग)": {
        url: "https://food.rajasthan.gov.in",
        search_query: "Rajasthan Food Civil Supplies official syllabus notification",
        courses: [
            { id: 'c1', name: 'Food Safety Officer (खाद्य सुरक्षा अधिकारी)' },
            { id: 'c2', name: 'Supply Inspector / Civil Supplies Inspector (रसद निरीक्षक)' },
            { id: 'c3', name: 'Assistant Supply Officer (सहायक रसद अधिकारी)' },
            { id: 'c4', name: 'LDC / Clerk (Food & Civil Supplies Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Industries (उद्योग एवं वाणिज्य) विभाग में exam होता है (RPSC/RSMSSB when advertised — staff pattern: Industries Inspector, Assistant Director, Extension Officer, LDC)
    "Industries Dept. (उद्योग एवं वाणिज्य)": {
        url: "https://industries.rajasthan.gov.in",
        search_query: "Rajasthan Industries Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Industries Inspector / Assistant Industries Officer (उद्योग निरीक्षक / सहायक उद्योग अधिकारी)' },
            { id: 'c2', name: 'Assistant Director (Industries) (सहायक निदेशक - उद्योग)' },
            { id: 'c3', name: 'Extension Officer (Industries) (विस्तार अधिकारी - उद्योग)' },
            { id: 'c4', name: 'LDC / Clerk (Industries Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Cooperative (सहकारिता) विभाग में exam होता है (RPSC Assistant/Deputy Registrar; RSMSSB/RCRB Cooperative Inspector, Auditor, LDC)
    "Cooperative Dept. (सहकारिता)": {
        url: "https://cooperative.rajasthan.gov.in",
        search_query: "Rajasthan Cooperative Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Registrar (Cooperative Societies) (सहायक रजिस्ट्रार - सहकारी समिति)' },
            { id: 'c2', name: 'Deputy Registrar (Cooperative) (उप रजिस्ट्रार - सहकारिता)' },
            { id: 'c3', name: 'Cooperative Inspector (सहकारी निरीक्षक)' },
            { id: 'c4', name: 'Auditor (Cooperative Societies) (लेखा परीक्षक)' },
            { id: 'c5', name: 'LDC / Clerk (Cooperative Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Labour (श्रम विभाग) में exam होता है (RPSC Inspector of Factories & Boilers 12/2025-26; Labour Inspector, LDC when advertised)
    "Labor Department (श्रम विभाग)": {
        url: "https://labour.rajasthan.gov.in",
        search_query: "Rajasthan Labour Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Inspector of Factories & Boilers (कारखाना एवं बॉयलर निरीक्षक)' },
            { id: 'c2', name: 'Inspector of Factories (Chemical) (कारखाना निरीक्षक - रासायनिक)' },
            { id: 'c3', name: 'Assistant Labour Commissioner (सहायक श्रम आयुक्त)' },
            { id: 'c4', name: 'Labour Inspector (श्रम निरीक्षक)' },
            { id: 'c5', name: 'LDC / Clerk (Labour Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Mines & Geology (खान एवं भूविज्ञान) विभाग में exam होता है (RPSC Geologist, Assistant Mining Engineer 07/2024-25; Mining Inspector, LDC when advertised)
    "Mines & Geology (खान एवं भूविज्ञान)": {
        url: "https://mines.rajasthan.gov.in",
        search_query: "Rajasthan Mines Geology official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Mining Engineer (सहायक खनन अभियंता)' },
            { id: 'c2', name: 'Geologist (भूविज्ञानी)' },
            { id: 'c3', name: 'Mining Inspector (खनन निरीक्षक)' },
            { id: 'c4', name: 'Junior Geologist (जूनियर भूविज्ञानी)' },
            { id: 'c5', name: 'LDC / Clerk (Mines & Geology Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Technical Education (DTE / Polytechnic) विभाग में exam होता है (RPSC Lecturer Tech. Edu. 05/2020-21, Principal; Workshop Superintendent, Lab Assistant when advertised)
    "Technical Education (तकनीकी शिक्षा)": {
        url: "https://dte.rajasthan.gov.in",
        search_query: "Rajasthan Technical Education DTE official syllabus notification",
        courses: [
            { id: 'c1', name: 'Lecturer (Technical Education) / Polytechnic Lecturer (लेक्चरर - तकनीकी शिक्षा)' },
            { id: 'c2', name: 'Principal (Polytechnic) (प्राचार्य - पॉलिटेक्निक)' },
            { id: 'c3', name: 'Workshop Superintendent (कार्यशाला अधीक्षक)' },
            { id: 'c4', name: 'Lab Assistant / Lab Technician (Polytechnic) (प्रयोगशाला सहायक)' },
            { id: 'c5', name: 'Instructor (Polytechnic) (प्रशिक्षक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Tribal Area Development (TAD / जनजाति विकास) विभाग में exam होता है (RPSC/RSMSSB when advertised; TAD Institutions: Lecturer, Lab Assistant; TAD 2021: Manager, Consultant, LDC)
    "Tribal Area Dev. (जनजाति विकास)": {
        url: "https://tad.rajasthan.gov.in",
        search_query: "Rajasthan Tribal Area Development official syllabus notification",
        courses: [
            { id: 'c1', name: 'Tribal Development Officer / Assistant Commissioner (TAD) (जनजाति विकास अधिकारी)' },
            { id: 'c2', name: 'Extension Officer (Tribal Area Development) (विस्तार अधिकारी - जनजाति विकास)' },
            { id: 'c3', name: 'Lecturer / Senior Teacher (TAD Institutions) (लेक्चरर / वरिष्ठ शिक्षक)' },
            { id: 'c4', name: 'Lab Assistant / Lab Attendant (TAD Institutions) (प्रयोगशाला सहायक)' },
            { id: 'c5', name: 'LDC / Junior Assistant (TAD Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Sanskrit Education (संस्कृत शिक्षा) विभाग में exam होता है (RPSC Sr. Teacher Sanskrit Edu. 14/2023-24, School Lecturer Sanskrit Edu. 2024; RSMSSB 3rd Grade, LDC when advertised)
    "Sanskrit Education (संस्कृत शिक्षा)": {
        url: "https://rajsanskrit.nic.in",
        search_query: "Rajasthan Sanskrit Education official syllabus notification",
        courses: [
            { id: 'c1', name: 'Senior Teacher (Sanskrit Education) (वरिष्ठ शिक्षक - संस्कृत शिक्षा)' },
            { id: 'c2', name: 'School Lecturer (Sanskrit Education) (स्कूल लेक्चरर - संस्कृत शिक्षा)' },
            { id: 'c3', name: 'Principal (Sanskrit College) (प्राचार्य - संस्कृत महाविद्यालय)' },
            { id: 'c4', name: '3rd Grade Teacher (Sanskrit Education) (तृतीय श्रेणी शिक्षक - संस्कृत)' },
            { id: 'c5', name: 'LDC / Clerk (Sanskrit Education Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Science & Technology (DST) विभाग में exam होता है (RPSC Assistant Director DST 2024, Sr. Scientific Officer when advertised; Scientific Officer, Technical Assistant, LDC)
    "Science & Technology (विज्ञान एवं टेक)": {
        url: "https://dst.rajasthan.gov.in",
        search_query: "Rajasthan Science Technology DST official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Director (Science & Technology) (सहायक निदेशक - विज्ञान एवं प्रौद्योगिकी)' },
            { id: 'c2', name: 'Senior Scientific Officer (DST) (वरिष्ठ वैज्ञानिक अधिकारी)' },
            { id: 'c3', name: 'Scientific Officer / Research Officer (DST) (वैज्ञानिक अधिकारी / अनुसंधान अधिकारी)' },
            { id: 'c4', name: 'Technical Assistant (DST) (तकनीकी सहायक)' },
            { id: 'c5', name: 'LDC / Clerk (DST Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Disaster Management & Relief (आपदा प्रबंधन एवं राहत) विभाग में exam होता है (RPSC/RSMSSB when advertised — staff pattern: Assistant Relief Commissioner, Disaster Management Officer, Civil Defence, LDC)
    "Disaster Management (आपदा प्रबंधन)": {
        url: "https://relief.rajasthan.gov.in",
        search_query: "Rajasthan Disaster Management official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Relief Commissioner / Disaster Management Officer (सहायक राहत आयुक्त / आपदा प्रबंधन अधिकारी)' },
            { id: 'c2', name: 'Deputy Relief Commissioner (उप राहत आयुक्त)' },
            { id: 'c3', name: 'Civil Defence Instructor / Officer (नागरिक सुरक्षा प्रशिक्षक)' },
            { id: 'c4', name: 'LDC / Clerk (Disaster Management & Relief Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Minority Affairs (अल्पसंख्यक मामले) विभाग में exam होता है (RPSC/RSMSSB when advertised — roster: District Minority Welfare Officer, Programme Officer, Hostel Warden, LDC)
    "Minority Affairs (अल्पसंख्यक मामले)": {
        url: "https://minority.rajasthan.gov.in",
        search_query: "Rajasthan Minority Affairs official syllabus notification",
        courses: [
            { id: 'c1', name: 'District Minority Welfare Officer (जिला अल्पसंख्यक कल्याण अधिकारी)' },
            { id: 'c2', name: 'Programme Officer (Minority Affairs) (कार्यक्रम अधिकारी)' },
            { id: 'c3', name: 'Assistant Director (Minority Affairs) (सहायक निदेशक - अल्पसंख्यक मामले)' },
            { id: 'c4', name: 'Hostel Warden (Minority Affairs) (छात्रावास वार्डन)' },
            { id: 'c5', name: 'LDC / Junior Assistant (Minority Affairs Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Excise (आबकारी) विभाग में exam होता है (RPSC Excise Inspector when advertised; RSMSSB Preventive Officer, Excise Constable, LDC — Rajasthan Excise Service/Subordinate Service Rules)
    "Excise Department (आबकारी विभाग)": {
        url: "https://rajexcise.gov.in",
        search_query: "Rajasthan Excise Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Excise Inspector (आबकारी निरीक्षक)' },
            { id: 'c2', name: 'Assistant Excise Inspector (सहायक आबकारी निरीक्षक)' },
            { id: 'c3', name: 'Preventive Officer (निवारक अधिकारी)' },
            { id: 'c4', name: 'Excise Constable (आबकारी कांस्टेबल)' },
            { id: 'c5', name: 'LDC / Clerk (Excise Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Election (निर्वाचन) विभाग / CEO में exam होता है (RPSC/RSMSSB when advertised — CEO structure: Assistant CEO, AERO, LDC, Data Entry)
    "Election Dept. (निर्वाचन विभाग)": {
        url: "https://ceorajasthan.nic.in",
        search_query: "Rajasthan Election Commission official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Chief Electoral Officer / Deputy CEO (सहायक मुख्य निर्वाचन अधिकारी)' },
            { id: 'c2', name: 'Assistant Electoral Registration Officer - AERO (सहायक निर्वाचन पंजीकरण अधिकारी)' },
            { id: 'c3', name: 'Election Inspector / Superintendent (निर्वाचन निरीक्षक)' },
            { id: 'c4', name: 'LDC / Clerk (Election Dept.) (लिपिक / एलडीसी)' },
            { id: 'c5', name: 'Data Entry Operator (Election) (डाटा एंट्री ऑपरेटर)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Law (विधि) विभाग में exam होता है (RPSC Assistant Prosecution Officer 2024 - 181 posts, Junior Legal Officer; Public Prosecutor, LDC when advertised)
    "Law Department (विधि विभाग)": {
        url: "https://law.rajasthan.gov.in",
        search_query: "Rajasthan Law Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Prosecution Officer - APO (सहायक अभियोजन अधिकारी)' },
            { id: 'c2', name: 'Junior Legal Officer - JLO (जूनियर विधि अधिकारी)' },
            { id: 'c3', name: 'Public Prosecutor / Deputy Legal Remembrancer (लोक अभियोजक)' },
            { id: 'c4', name: 'Assistant Legal Remembrancer (सहायक विधि स्मरणकार)' },
            { id: 'c5', name: 'LDC / Clerk (Law Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Planning (आयोजना) विभाग में exam होता है (RPSC Statistical Officer 2025 - 113 posts, Planning Dept Economics & Statistics; Assistant Director Planning, LDC when advertised)
    "Planning Dept. (आयोजना विभाग)": {
        url: "https://planning.rajasthan.gov.in",
        search_query: "Rajasthan Planning Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Statistical Officer (Planning Dept.) (सांख्यिकी अधिकारी)' },
            { id: 'c2', name: 'Assistant Director (Planning) (सहायक निदेशक - आयोजना)' },
            { id: 'c3', name: 'Planning Officer (आयोजना अधिकारी)' },
            { id: 'c4', name: 'Research Officer (Planning) (अनुसंधान अधिकारी - आयोजना)' },
            { id: 'c5', name: 'LDC / Clerk (Planning Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Devasthan (देवस्थान) विभाग में exam होता है (RPSC/RSMSSB when advertised — Rajasthan Devasthan State & Subordinate Service Rules 2000)
    "Devesthan Dept. (देवस्थान विभाग)": {
        url: "https://devasthan.rajasthan.gov.in",
        search_query: "Rajasthan Devesthan Department official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Commissioner (Devasthan) (सहायक आयुक्त - देवस्थान)' },
            { id: 'c2', name: 'Deputy Commissioner (Devasthan) (उप आयुक्त - देवस्थान)' },
            { id: 'c3', name: 'Temple Administrator / Manager (मंदिर प्रबंधक)' },
            { id: 'c4', name: 'Accountant (Devasthan Dept.) (लेखाकार)' },
            { id: 'c5', name: 'LDC / Clerk (Devasthan Dept.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका PHED (पेयजल / Public Health Engineering) विभाग में exam होता है (RPSC AE Combined, Junior Chemist PHED 02/2025-26; RSMSSB/RSSB JE Civil/Electrical/Mechanical-PHED, Support Engineer & Chemist 1050 posts)
    "Public Health Eng. PHED (पेयजल)": {
        url: "https://phed.rajasthan.gov.in",
        search_query: "Rajasthan PHED Public Health Engineering official syllabus notification",
        courses: [
            { id: 'c1', name: 'Assistant Engineer (Civil) - PHED (सहायक अभियंता - नागरिक पेयजल)' },
            { id: 'c2', name: 'Junior Engineer (Civil) - PHED (जूनियर अभियंता - नागरिक पेयजल)' },
            { id: 'c3', name: 'Junior Engineer (Electrical/Mechanical) - PHED (जूनियर अभियंता - विद्युत/यांत्रिक पेयजल)' },
            { id: 'c4', name: 'Junior Chemist (PHED) (जूनियर केमिस्ट - पेयजल)' },
            { id: 'c5', name: 'Lab Assistant / Support Engineer (PHED) (प्रयोगशाला सहायक / सहायक अभियंता)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका DIPR (सूचना एवं जनसंपर्क) विभाग में exam होता है (RPSC Public Relations Officer PRO 2024; Information Officer, Assistant Director, Cameraman, LDC when advertised)
    "DIPR (सूचना एवं जनसंपर्क)": {
        url: "https://dipr.rajasthan.gov.in",
        search_query: "Rajasthan DIPR Information Public Relations official syllabus notification",
        courses: [
            { id: 'c1', name: 'Public Relations Officer - PRO (जनसंपर्क अधिकारी)' },
            { id: 'c2', name: 'Information Officer (सूचना अधिकारी)' },
            { id: 'c3', name: 'Assistant Director (Information/Public Relations) (सहायक निदेशक - सूचना/जनसंपर्क)' },
            { id: 'c4', name: 'Cameraman / Photographer (DIPR) (कैमरामैन / फोटोग्राफर)' },
            { id: 'c5', name: 'LDC / Clerk (DIPR) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = RPSC द्वारा आयोजित मुख्य परीक्षाएँ / पद (RAS & Allied Services Combined, RAS, RTS, Grade-I/II)
    "RPSC (RAS & Grade 1/2 Jobs)": {
        url: "https://rpsc.rajasthan.gov.in",
        search_query: "Rajasthan RPSC RAS recruitment syllabus notification",
        courses: [
            { id: 'c1', name: 'RAS & Allied Services Combined (Prelims) (आरएएस एवं सहायक सेवा - प्रारंभिक)' },
            { id: 'c2', name: 'RAS & Allied Services Combined (Mains) (आरएएस एवं सहायक सेवा - मुख्य)' },
            { id: 'c3', name: 'RAS - Rajasthan Administrative Service (राजस्थान प्रशासनिक सेवा)' },
            { id: 'c4', name: 'RTS - Rajasthan Taxation Service (राजस्थान कर सेवा)' },
            { id: 'c5', name: 'Other State Services (Grade-I / Grade-II) (अन्य राज्य सेवाएँ ग्रेड I/II)' }
        ]
    },
    // Sub-categories = RSSB/RSMSSB द्वारा आयोजित मुख्य परीक्षाएँ / पद (REET, Patwari, Police Constable, Gram Sevak, LDC)
    "RSSB (REET, Patwari, Constable)": {
        url: "https://rsmssb.rajasthan.gov.in",
        search_query: "Rajasthan RSSB RSMSSB REET Patwari syllabus notification",
        courses: [
            { id: 'c1', name: 'REET (Rajasthan Teacher Eligibility Test) (राजस्थान शिक्षक पात्रता परीक्षा)' },
            { id: 'c2', name: 'Patwari (पटवारी)' },
            { id: 'c3', name: 'Police Constable (पुलिस कांस्टेबल)' },
            { id: 'c4', name: 'Gram Sevak / Panchayat Sachiv (ग्राम सेवक / पंचायत सचिव)' },
            { id: 'c5', name: 'LDC (Lower Division Clerk) (एलडीसी / निम्न श्रेणी लिपिक)' }
        ]
    },
    "RBSE (10th & 12th Board Exams)": { url: "https://rajeduboard.rajasthan.gov.in", search_query: "Rajasthan RBSE Board Ajmer syllabus notification" },
    // Sub-categories = RPA में संचालित मुख्य प्रशिक्षण कोर्स (Basic Courses: SI, Constable, Platoon Commander; Promotion Cadre)
    "Rajasthan Police Academy": {
        url: "https://rpa.rajasthan.gov.in",
        search_query: "Rajasthan Police Academy training rules syllabus",
        courses: [
            { id: 'c1', name: 'Sub Inspector (Police) - Basic Course (उप निरीक्षक - बुनियादी प्रशिक्षण)' },
            { id: 'c2', name: 'Constable (Police) - Basic Course (कांस्टेबल - बुनियादी प्रशिक्षण)' },
            { id: 'c3', name: 'Platoon Commander (RAC/MBC) - Basic Course (प्लाटून कमांडर - आरएसी/एमबीसी)' },
            { id: 'c4', name: 'Constable (RAC/MBC) - Basic Course (कांस्टेबल - आरएसी/एमबीसी)' },
            { id: 'c5', name: 'Promotion Cadre Courses (SI to Inspector, ASI to SI, etc.) (पदोन्नति कैडर कोर्स)' }
        ]
    },
    // Sub-categories = RKCL द्वारा संचालित मुख्य कोर्स (RS-CIT, RS-FCA, RS-CSEP, Digital Marketing, Basic Python/Web)
    "RKCL (RS-CIT Computer Course)": {
        url: "https://rkcl.in",
        search_query: "Rajasthan RKCL RS-CIT computer course syllabus",
        courses: [
            { id: 'c1', name: 'RS-CIT (Rajasthan State Certificate in IT) (आरएस-सीआईटी)' },
            { id: 'c2', name: 'RS-FCA (Financial Accounting) (आरएस-एफसीए वित्तीय लेखांकन)' },
            { id: 'c3', name: 'RS-CSEP (Spoken English & Personality) (आरएस-सीएसईपी)' },
            { id: 'c4', name: 'Digital Marketing (डिजिटल मार्केटिंग)' },
            { id: 'c5', name: 'Basic Python / Web Designing (पायथन / वेब डिजाइनिंग)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Social Welfare Board (कल्याण योजनाएँ) में exam होता है (RPSC/RSMSSB when advertised — Programme Officer, Field Officer, Counsellor, LDC)
    "Social Welfare Board (Kalyan Yojanayein)": {
        url: "https://swb.rajasthan.gov.in",
        search_query: "Rajasthan Social Welfare Board schemes syllabus",
        courses: [
            { id: 'c1', name: 'Programme Officer (Social Welfare Board) (कार्यक्रम अधिकारी)' },
            { id: 'c2', name: 'Field Officer / Project Officer (SWB) (क्षेत्र अधिकारी / परियोजना अधिकारी)' },
            { id: 'c3', name: 'Counsellor / Social Worker (SWB) (परामर्शदाता / सामाजिक कार्यकर्ता)' },
            { id: 'c4', name: 'Vocational Training Coordinator (SWB) (व्यावसायिक प्रशिक्षण समन्वयक)' },
            { id: 'c5', name: 'LDC / Clerk (Social Welfare Board) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Rajasthan Housing Board (RHB) में exam होता है (RHB 2023: Project Engineer, Junior Engineer, Junior Accountant, Computer Operator, Junior Assistant - 258 posts)
    "Rajasthan Housing Board": {
        url: "https://rhb.rajasthan.gov.in",
        search_query: "Rajasthan Housing Board Makan schemes syllabus",
        courses: [
            { id: 'c1', name: 'Project Engineer (RHB) (परियोजना अभियंता)' },
            { id: 'c2', name: 'Junior Engineer (RHB) (जूनियर अभियंता)' },
            { id: 'c3', name: 'Junior Accountant (RHB) (जूनियर लेखाकार)' },
            { id: 'c4', name: 'Computer Operator / Data Entry Operator (RHB) (कंप्यूटर ऑपरेटर / डाटा एंट्री)' },
            { id: 'c5', name: 'Junior Assistant / LDC (RHB) (जूनियर सहायक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RAJFED (कृषि विपणन) में exam होता है (RCRB/IBPS RAJFED 2024-25: 49 posts - Assistant Manager, Accounts Officer, Junior Accountant, Programmer, Junior Assistant)
    "Rajfed (Krishi Marketing)": {
        url: "https://rajfed.rajasthan.gov.in",
        search_query: "Rajasthan Rajfed agriculture marketing syllabus",
        courses: [
            { id: 'c1', name: 'Assistant Manager (General) (RAJFED) (सहायक प्रबंधक - सामान्य)' },
            { id: 'c2', name: 'Assistant Manager (Quality Control) (RAJFED) (सहायक प्रबंधक - गुणवत्ता नियंत्रण)' },
            { id: 'c3', name: 'Accounts Officer / Junior Accountant (RAJFED) (लेखा अधिकारी / जूनियर लेखाकार)' },
            { id: 'c4', name: 'Programmer / Informatic Assistant (RAJFED) (प्रोग्रामर / सूचना सहायक)' },
            { id: 'c5', name: 'Junior Assistant (RAJFED) (जूनियर सहायक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Rajasthan Tax Board (कर विभाग) में exam होता है (RPSC/RSMSSB when advertised — Member, Registrar, Assistant Commissioner/Commercial Tax Officer, LDC)
    "Rajasthan Tax Board (Kar Vibhag)": {
        url: "https://rtb.rajasthan.gov.in",
        search_query: "Rajasthan Tax Board appeals syllabus",
        courses: [
            { id: 'c1', name: 'Member (Rajasthan Tax Board) (सदस्य - राजस्थान कर बोर्ड)' },
            { id: 'c2', name: 'Registrar / Assistant Registrar (RTB) (रजिस्ट्रार / सहायक रजिस्ट्रार)' },
            { id: 'c3', name: 'Assistant Commissioner / Commercial Tax Officer (RTB) (सहायक आयुक्त / वाणिज्य कर अधिकारी)' },
            { id: 'c4', name: 'LDC / Clerk (Rajasthan Tax Board) (लिपिक / एलडीसी)' },
            { id: 'c5', name: 'Stenographer / PA (RTB) (स्टेनोग्राफर / पीए)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका State Election Commission (SEC - पंचायत/नगर निर्वाचन) में exam होता है (RPSC/RSMSSB when advertised — Joint/Deputy CEO, LDC, Data Entry)
    "State Election Commission": {
        url: "https://sec.rajasthan.gov.in",
        search_query: "Rajasthan State Election Commission Panchayat Chunav syllabus",
        courses: [
            { id: 'c1', name: 'Secretary / Chief Electoral Officer (SEC) (सचिव / मुख्य निर्वाचन अधिकारी)' },
            { id: 'c2', name: 'Joint Chief Electoral Officer (SEC) (संयुक्त मुख्य निर्वाचन अधिकारी)' },
            { id: 'c3', name: 'Deputy Chief Electoral Officer (SEC) (उप मुख्य निर्वाचन अधिकारी)' },
            { id: 'c4', name: 'LDC / Clerk (State Election Commission) (लिपिक / एलडीसी)' },
            { id: 'c5', name: 'Data Entry Operator (SEC) (डाटा एंट्री ऑपरेटर)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Rajasthan State Seed Corporation (Rajseeds/RSSCL) में exam होता है (Seed Officer, Plant Manager, Company Secretary, Assistant Manager, LDC — rajseeds.org Recruitments)
    "Rajasthan State Seed Corp": {
        url: "https://rajseeds.org",
        search_query: "Rajasthan State Seed Corporation Beej syllabus",
        courses: [
            { id: 'c1', name: 'Seed Officer (Rajseeds) (बीज अधिकारी)' },
            { id: 'c2', name: 'Plant Manager (Rajseeds) (प्लांट प्रबंधक)' },
            { id: 'c3', name: 'Company Secretary (Rajseeds) (कंपनी सचिव)' },
            { id: 'c4', name: 'Assistant Manager / Manager (Production/Marketing/QC) (Rajseeds) (सहायक प्रबंधक / प्रबंधक)' },
            { id: 'c5', name: 'Junior Accountant / LDC (Rajseeds) (जूनियर लेखाकार / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RSMML (Rajasthan State Mines & Minerals Ltd.) में exam होता है (Mining Engineer, Geologist, Assistant Manager, Finance/HR, Junior Engineer — rsmm.com Careers)
    "RSMML (Mines & Minerals)": {
        url: "https://rsmm.com",
        search_query: "Rajasthan RSMML Khanij Company syllabus",
        courses: [
            { id: 'c1', name: 'Mining Engineer (RSMML) (खनन अभियंता)' },
            { id: 'c2', name: 'Geologist (RSMML) (भूविज्ञानी)' },
            { id: 'c3', name: 'Assistant Manager (Mining/Mechanical/Electrical/Civil) (RSMML) (सहायक प्रबंधक)' },
            { id: 'c4', name: 'Finance Manager / Junior Accountant (RSMML) (वित्त प्रबंधक / जूनियर लेखाकार)' },
            { id: 'c5', name: 'Junior Engineer / Technician (RSMML) (जूनियर अभियंता / तकनीशियन)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RIICO (Rajasthan State Industrial Development & Investment Corp.) में exam होता है (Assistant Site Engineer Civil 2025-26 - 39 posts GATE; Deputy Manager, JE, Programmer, Junior Assistant — riico.rajasthan.gov.in Recruitment)
    "RIICO (Industrial Development)": {
        url: "https://riico.co.in",
        search_query: "Rajasthan RIICO industrial development syllabus",
        courses: [
            { id: 'c1', name: 'Deputy Manager (Industrial Development/Technical) (RIICO) (उप प्रबंधक - औद्योगिक विकास/तकनीकी)' },
            { id: 'c2', name: 'Assistant Site Engineer (Civil) (RIICO) (सहायक साइट अभियंता - नागरिक)' },
            { id: 'c3', name: 'Junior Engineer (Power) (RIICO) (जूनियर अभियंता - विद्युत)' },
            { id: 'c4', name: 'Programmer / Assistant Programmer (RIICO) (प्रोग्रामर / सहायक प्रोग्रामर)' },
            { id: 'c5', name: 'Junior Assistant / Junior Legal Officer / Stenographer (RIICO) (जूनियर सहायक / जेएलओ / स्टेनोग्राफर)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RTDC (Rajasthan Tourism Development Corporation - होटल/पर्यटन) में exam होता है (RPSC/RSMSSB when advertised — Manager Hotel, Assistant Manager, Accountant, LDC, Hotel Staff)
    "RTDC (Tourism Packages/Hotels)": {
        url: "https://rtdc.tourism.rajasthan.gov.in",
        search_query: "Rajasthan RTDC Tourism Development syllabus",
        courses: [
            { id: 'c1', name: 'Manager (Hotel/Operations) (RTDC) (प्रबंधक - होटल/संचालन)' },
            { id: 'c2', name: 'Assistant Manager (Hotel/Tourism) (RTDC) (सहायक प्रबंधक - होटल/पर्यटन)' },
            { id: 'c3', name: 'Accountant / Junior Accountant (RTDC) (लेखाकार / जूनियर लेखाकार)' },
            { id: 'c4', name: 'Clerk / LDC (RTDC) (लिपिक / एलडीसी)' },
            { id: 'c5', name: 'Hotel Staff / Receptionist (RTDC) (होटल स्टाफ / रिसेप्शनिस्ट)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RajCOMP/RISL (Rajasthan Informatics & Services Ltd - तकनीकी परियोजनाएँ) में exam होता है (RPSC Programmer DoIT&C - 216 posts; Assistant Programmer, System Analyst, LDC when advertised)
    "RajCOMP RISL (Technical Projects)": {
        url: "https://rajcomp.rajasthan.gov.in",
        search_query: "Rajasthan RajCOMP technical projects syllabus",
        courses: [
            { id: 'c1', name: 'Programmer (RajCOMP/RISL) (प्रोग्रामर)' },
            { id: 'c2', name: 'Assistant Programmer (RajCOMP/RISL) (सहायक प्रोग्रामर)' },
            { id: 'c3', name: 'System Analyst / Technical Lead (RajCOMP/RISL) (सिस्टम विश्लेषक / तकनीकी लीड)' },
            { id: 'c4', name: 'Project Manager (Technical) (RajCOMP/RISL) (परियोजना प्रबंधक - तकनीकी)' },
            { id: 'c5', name: 'LDC / Data Entry Operator (RajCOMP/RISL) (एलडीसी / डाटा एंट्री ऑपरेटर)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RSRTC (Rajasthan State Road Transport Corporation - रोडवेज बस सेवा) में exam होता है (RSSB/RSMSSB Driver 2756+, Conductor 500+, Clerk, JE, Mechanic)
    "RSRTC (Roadways Bus Service)": {
        url: "https://transport.rajasthan.gov.in/rsrtc",
        search_query: "Rajasthan RSRTC roadways bus service syllabus",
        courses: [
            { id: 'c1', name: 'Driver (RSRTC) (चालक)' },
            { id: 'c2', name: 'Conductor (RSRTC) (कंडक्टर)' },
            { id: 'c3', name: 'Clerk (RSRTC) (लिपिक)' },
            { id: 'c4', name: 'Junior Engineer (RSRTC) (जूनियर अभियंता)' },
            { id: 'c5', name: 'Technical Assistant / Mechanic (RSRTC) (तकनीकी सहायक / मैकेनिक)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका SIPF (State Insurance & Provident Fund - कर्मचारी भविष्य निधि एवं बीमा) में exam होता है (RPSC/RSMSSB when advertised — AAO, EO/AO, Supervisor, Senior/Junior Assistant, PA/LDC)
    "SIPF (Employees PF & Insurance)": {
        url: "https://sipf.rajasthan.gov.in",
        search_query: "Rajasthan SIPF State Insurance PF syllabus",
        courses: [
            { id: 'c1', name: 'Assistant Administrative Officer - AAO (SIPF) (सहायक प्रशासनिक अधिकारी)' },
            { id: 'c2', name: 'Establishment Officer / Accounts Officer (SIPF) (स्थापना अधिकारी / लेखा अधिकारी)' },
            { id: 'c3', name: 'Supervisor (SIPF) (पर्यवेक्षक)' },
            { id: 'c4', name: 'Senior Assistant / Junior Assistant (SIPF) (वरिष्ठ सहायक / जूनियर सहायक)' },
            { id: 'c5', name: 'Personal Assistant / LDC (SIPF) (निजी सहायक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RSLDC (Rajasthan Skill and Livelihoods Development Corp. - कौशल प्रशिक्षण) में exam होता है (GM, DGM, Manager, Assistant Manager, PA, Clerk — RSLDC 2024: 18 posts)
    "RSLDC (Skill Training)": {
        url: "https://livelihood.rajasthan.gov.in",
        search_query: "Rajasthan RSLDC Skill Livelihood syllabus",
        courses: [
            { id: 'c1', name: 'General Manager / Deputy General Manager (RSLDC) (महाप्रबंधक / उप महाप्रबंधक)' },
            { id: 'c2', name: 'Manager (RSLDC) (प्रबंधक)' },
            { id: 'c3', name: 'Assistant Manager (RSLDC) (सहायक प्रबंधक)' },
            { id: 'c4', name: 'Personal Assistant / Additional PA (RSLDC) (निजी सहायक / अतिरिक्त पीए)' },
            { id: 'c5', name: 'Clerk Grade-I (RSLDC) (लिपिक ग्रेड-I)' }
        ]
    },
    // Sub-categories = संस्कृत शिक्षा निदेशालय के अंतर्गत exam होने वाले papers/posts (same as Sanskrit Education — RPSC Sr. Teacher, School Lecturer, Principal; RSMSSB 3rd Grade, LDC)
    "Directorate of Sanskrit Education": {
        url: "https://rajsanskrit.nic.in",
        search_query: "Rajasthan Sanskrit Education Directorate syllabus",
        courses: [
            { id: 'c1', name: 'Senior Teacher (Sanskrit Education) (वरिष्ठ शिक्षक - संस्कृत शिक्षा)' },
            { id: 'c2', name: 'School Lecturer (Sanskrit Education) (स्कूल लेक्चरर - संस्कृत शिक्षा)' },
            { id: 'c3', name: 'Principal (Sanskrit College) (प्राचार्य - संस्कृत महाविद्यालय)' },
            { id: 'c4', name: '3rd Grade Teacher (Sanskrit Education) (तृतीय श्रेणी शिक्षक - संस्कृत)' },
            { id: 'c5', name: 'LDC / Clerk (Directorate of Sanskrit Edu.) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Rajasthan Waqf Board (वक्फ बोर्ड) में exam होता है (under Dept of Minority Affairs; CEO/ACEO usually Govt deputation; Inspector, Accountant, Assistant Programmer per past recruitment)
    "Rajasthan Waqf Board": {
        url: "https://waqf.rajasthan.gov.in",
        search_query: "Rajasthan Waqf Board properties syllabus",
        courses: [
            { id: 'c1', name: 'Chief Executive Officer - CEO (Waqf Board) (मुख्य कार्यकारी अधिकारी)' },
            { id: 'c2', name: 'Assistant Chief Executive Officer - ACEO (Waqf Board) (सहायक मुख्य कार्यकारी अधिकारी)' },
            { id: 'c3', name: 'Inspector (Waqf Board) (निरीक्षक - वक्फ बोर्ड)' },
            { id: 'c4', name: 'Accountant (Waqf Board) (लेखाकार - वक्फ बोर्ड)' },
            { id: 'c5', name: 'Assistant Programmer (Waqf Board) (सहायक प्रोग्रामर - वक्फ बोर्ड)' },
            { id: 'c6', name: 'LDC / Clerk (Waqf Board) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RSPCB (राजस्थान प्रदूषण नियंत्रण बोर्ड) में exam होता है (JSO/JEE Recruitment 2025-26; typical board cadre)
    "State Pollution Control Board": {
        url: "https://environment.rajasthan.gov.in",
        search_query: "Rajasthan Pollution Control Paryavaran syllabus",
        courses: [
            { id: 'c1', name: 'Junior Scientific Officer - JSO (RSPCB) (जूनियर वैज्ञानिक अधिकारी)' },
            { id: 'c2', name: 'Junior Environmental Engineer - JEE (RSPCB) (जूनियर पर्यावरण अभियंता)' },
            { id: 'c3', name: 'Senior Scientific Officer / Scientist (RSPCB) (वरिष्ठ वैज्ञानिक अधिकारी)' },
            { id: 'c4', name: 'Senior Environmental Engineer (RSPCB) (वरिष्ठ पर्यावरण अभियंता)' },
            { id: 'c5', name: 'Lab Technician / Lab Assistant (RSPCB) (लैब तकनीशियन / सहायक)' },
            { id: 'c6', name: 'LDC / Clerk (RSPCB) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका RREC/RRECL (सौर एवं पवन ऊर्जा) में exam होता है (RRECL recruitment: JE, Junior Accountant, Legal Officer, Junior Chemist, etc.)
    "RREC (Solar & Wind Energy)": {
        url: "https://energy.rajasthan.gov.in/rrec",
        search_query: "Rajasthan RREC Renewable Energy syllabus",
        courses: [
            { id: 'c1', name: 'Junior Engineer (Electrical/Civil) (RREC/RRECL) (जूनियर अभियंता)' },
            { id: 'c2', name: 'Junior Accountant (RREC/RRECL) (जूनियर लेखाकार)' },
            { id: 'c3', name: 'Junior Chemist (RREC/RRECL) (जूनियर रसायनविद)' },
            { id: 'c4', name: 'Legal Officer (RREC/RRECL) (विधि अधिकारी)' },
            { id: 'c5', name: 'Assistant Personnel Officer (RREC/RRECL) (सहायक कार्मिक अधिकारी)' },
            { id: 'c6', name: 'Junior Assistant / Stenographer / LDC (RREC/RRECL) (जूनियर सहायक / स्टेनो)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Rajasthan Madarsa Board (मदरसा बोर्ड) में exam होता है (RMB Recruitment 2023: Education Instructor, Computer Instructor; Dept of Minority Affairs)
    "Madarsa Board": {
        url: "https://madarsaboard.rajasthan.gov.in",
        search_query: "Rajasthan Madarsa Board education syllabus",
        courses: [
            { id: 'c1', name: 'Education Instructor (Madarsa Board) (शिक्षा प्रशिक्षक - मदरसा बोर्ड)' },
            { id: 'c2', name: 'Computer Instructor (Madarsa Board) (कंप्यूटर प्रशिक्षक - मदरसा बोर्ड)' },
            { id: 'c3', name: 'Senior Teacher / Head Teacher (Madarsa) (वरिष्ठ शिक्षक / प्रधान शिक्षक)' },
            { id: 'c4', name: 'Junior Engineer (Madarsa Board) (जूनियर अभियंता)' },
            { id: 'c5', name: 'Junior Accountant (Madarsa Board) (जूनियर लेखाकार)' },
            { id: 'c6', name: 'LDC / Clerk (Madarsa Board) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Rajasthan Livestock Dev. Board (RLDB / पशुपालन विकास बोर्ड) में exam होता है (RSMSSB Livestock Assistant 2025; Animal Husbandry Dept autonomous body)
    "Rajasthan Livestock Dev. Board": {
        url: "https://pashudhan.rajasthan.gov.in",
        search_query: "Rajasthan Livestock Pashupalan Vikas syllabus",
        courses: [
            { id: 'c1', name: 'Livestock Assistant / Pashudhan Sahayak (RLDB) (पशुधन सहायक)' },
            { id: 'c2', name: 'Veterinary Officer / Technical Officer (RLDB) (पशु चिकित्सा अधिकारी / तकनीकी अधिकारी)' },
            { id: 'c3', name: 'Manager / Project Officer (RLDB) (प्रबंधक / परियोजना अधिकारी)' },
            { id: 'c4', name: 'Junior Engineer (RLDB) (जूनियर अभियंता)' },
            { id: 'c5', name: 'Junior Accountant (RLDB) (जूनियर लेखाकार)' },
            { id: 'c6', name: 'LDC / Clerk (RLDB) (लिपिक / एलडीसी)' }
        ]
    },
    // Sub-categories = सभी papers/posts जिसका Child Rights Department / RSCPCR (बाल अधिकार विभाग) में exam होता है (RSCPCR under WCD; Chairperson, Members, Secretary; dca.rajasthan.gov.in)
    "Child Rights Department": {
        url: "https://dca.rajasthan.gov.in",
        search_query: "Rajasthan Child Rights Bal Adhikar syllabus",
        courses: [
            { id: 'c1', name: 'Chairperson / Member (RSCPCR) (अध्यक्ष / सदस्य - बाल अधिकार आयोग)' },
            { id: 'c2', name: 'Secretary / Chief Executive Officer (Child Rights Commission) (सचिव / मुख्य कार्यकारी अधिकारी)' },
            { id: 'c3', name: 'Protection Officer / Child Rights Officer (DCA) (संरक्षण अधिकारी / बाल अधिकार अधिकारी)' },
            { id: 'c4', name: 'Research Officer / Programme Officer (Child Rights) (अनुसंधान अधिकारी / कार्यक्रम अधिकारी)' },
            { id: 'c5', name: 'Legal Officer / Counsellor (Child Rights) (विधि अधिकारी / परामर्शदाता)' },
            { id: 'c6', name: 'LDC / Clerk (DCA) (लिपिक / एलडीसी)' }
        ]
    }
};

// --- Toast Notification ---
let toastT;
window.showToast = (message) => {
    const toastEl = document.getElementById('toast-container');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.style.opacity = '1';
    clearTimeout(toastT);
    toastT = setTimeout(() => { toastEl.style.opacity = '0'; }, 3000);
};

// --- Toast Triggers ---
const initToastTriggers = () => {
    document.querySelectorAll('.toast-trigger').forEach(item => {
        item.addEventListener('click', () => {
            const msg = item.getAttribute('data-msg');
            if (msg) window.showToast(msg);
        });
    });
};

// --- Mobile Menu Toggle ---
const initMobileMenu = () => {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const headerActions = document.getElementById('header-actions');

    if (mobileBtn && headerActions) {
        mobileBtn.addEventListener('click', () => {
            headerActions.classList.toggle('show');
            if (headerActions.classList.contains('show')) {
                mobileBtn.innerText = 'Close ✕';
                mobileBtn.style.background = 'rgba(255, 255, 255, 0.1)';
            } else {
                mobileBtn.innerText = 'More ⬇';
                mobileBtn.style.background = '';
            }
        });
    }
};

// --- User Profile Loading ---
const loadUserProfile = () => {
    const mobile = localStorage.getItem('user_mobile') || '+91 XXXXX XXXXX';
    const name = localStorage.getItem('user_name') || 'Future Officer';

    const profileMobile = document.getElementById('profile-mobile');
    const profileName = document.getElementById('profile-name');

    if (profileMobile) profileMobile.textContent = mobile;
    if (profileName) profileName.textContent = "Namaste, " + name + "!";
};

// --- Render AI Course (Shared) ---
function renderAICourse(data, dept) {
    const cardsContainer = document.getElementById('dashboard-cards-container');
    const trackContainer = document.getElementById('syllabus-track-container');
    const tableBody = document.getElementById('syllabus-table-body');
    const dashboardSection = document.getElementById('your-dashboard');

    if (!cardsContainer && !trackContainer && !tableBody) return;

    const deptKey = data._deptKey || "";
    const courseKey = data._courseKey || "";

    // 1. Dashboard Cards (Home)
    if (cardsContainer) {
        let cardsHtml = '';
        if (data.subjects) {
            const colors = ['var(--secondary)', 'var(--accent)', 'var(--primary)', '#f72585', '#4cc9f0'];
            Object.entries(data.subjects).forEach(([subId, sub], idx) => {
                const color = colors[idx % colors.length];
                cardsHtml += `<div class="tree-item animate-in delay-${(idx % 3) + 1}"><span style="color: ${color}; font-weight: 600;">[${data.name}]</span> ${sub.name}</div>`;
            });
        }
        cardsContainer.innerHTML = cardsHtml;
    }

    // 2. Syllabus Track (Home - Verified Track)
    if (trackContainer) {
        let allTopics = [];
        if (data.subjects) {
            const colors = ['var(--secondary)', 'var(--accent)', 'var(--primary)', '#f72585', '#4cc9f0'];
            Object.entries(data.subjects).forEach(([subId, sub], idx) => {
                const color = colors[idx % colors.length];
                if (sub.chapters) {
                    Object.values(sub.chapters).slice(0, 3).forEach(ch => {
                        allTopics.push({ type: 'chapter', name: ch.name, sub: sub.name, color: color });
                    });
                }
            });
        }

        let trackHtml = '';
        allTopics.slice(0, 40).forEach(item => {
            trackHtml += `<div class="tree-item animate-in" style="border-left: 2px solid ${item.color || 'var(--primary)'}; padding-left: 15px; margin-bottom: 15px;"><div style="color: var(--text-main); font-weight: 500;">${item.name}</div><div style="font-size: 0.7rem; color: var(--text-muted);">${item.sub}</div></div>`;
        });
        trackContainer.innerHTML = trackHtml || '<div style="color: var(--text-muted); padding: 20px;">No verified chapters yet.</div>';
    }

    // 3. Syllabus Table (Syllabus Lock View)
    if (tableBody && data.subjects) {
        let tableHtml = '';
        Object.entries(data.subjects).forEach(([subId, subject], subIdx) => {
            Object.entries(subject.chapters || {}).forEach(([chId, chapter], cIdx) => {
                Object.entries(topic.subtopics || {}).forEach(([tId, topic], tIdx) => {
                    // Note: The original code iterated topics then subtopics, but the nested structure in original code showed:
                    // Object.entries(chapter.topics || {}).forEach(([tId, topic], tIdx) => {
                    //    Object.entries(topic.subtopics || {}).forEach(([stId, sub], sIdx) => {

                    // I need to correct my loop structure to match original
                });
            });
        });
    }
    // Correcting inner loop logic by copying exactly from original source to avoid mistakes
    if (tableBody && data.subjects) {
        let tableHtml = '';
        Object.entries(data.subjects).forEach(([subId, subject], subIdx) => {
            Object.entries(subject.chapters || {}).forEach(([chId, chapter], cIdx) => {
                Object.entries(chapter.topics || {}).forEach(([tId, topic], tIdx) => {
                    Object.entries(topic.subtopics || {}).forEach(([stId, sub], sIdx) => {
                        const microtopics = sub.microtopics || {};
                        let microHtml = '-';
                        if (microtopics) {
                            microHtml = Object.entries(microtopics).map(([mtId, mt]) => {
                                const path = `${deptKey}.${courseKey}.${subId}.${chId}.${tId}.${stId}.${mtId}`;
                                if (mt.lessonContent) {
                                    // Fix quotes for JS string
                                    const safeContent = JSON.stringify(mt.lessonContent).replace(/'/g, "\\'");
                                    return `<span onclick='openLesson("${mt.name}", ${safeContent}, "${subject.name} > ${chapter.name}")' style="color: var(--primary); cursor: pointer; text-decoration: underline; font-weight: 500;">${mt.name} \ud83d\udcd6</span>`;
                                }
                                return `<span onclick='triggerPrioritySync("${mt.name}", "${path}")' style="color: var(--text-muted); cursor: pointer; border-bottom: 1px dashed rgba(255,255,255,0.2);">${mt.name} \u23f3</span>`;
                            }).join(', ');
                        }
                        tableHtml += `<tr><td style="color:var(--text-muted); font-size:0.8rem;">${(subIdx === 0 && cIdx === 0 && tIdx === 0 && sIdx === 0) ? dept : ''}</td><td style="color:var(--primary); font-weight:600;">${(cIdx === 0 && tIdx === 0 && sIdx === 0) ? subject.name : ''}</td><td>${(tIdx === 0 && sIdx === 0) ? chapter.name : ''}</td><td>${sIdx === 0 ? topic.name : ''}</td><td style="color:var(--accent); font-weight:500;">${sub.name}</td><td style="font-size: 0.8rem; max-width: 250px; white-space: normal;">${microHtml}</td><td>${(cIdx === 0 && tIdx === 0) ? '<span style="color:#10b981">\u2713</span>' : ''}</td></tr>`;
                    });
                });
            });
        });
        tableBody.innerHTML = tableHtml;
    }

    if (dashboardSection) {
        // Add a "Now Studying" header if it doesn't exist
        let studyHeader = document.getElementById('current-study-header');
        if (!studyHeader) {
            studyHeader = document.createElement('h2');
            studyHeader.id = 'current-study-header';
            studyHeader.style.color = 'var(--primary)';
            studyHeader.style.marginBottom = '20px';
            studyHeader.style.textAlign = 'center';
            dashboardSection.prepend(studyHeader);
        }
        studyHeader.innerText = `Currently Studying: ${dept} > ${data.name}`;
    }
}

// --- Open Lesson (Shared for Home and Syllabus) ---
function openLesson(title, contentData, crumbs) {
    const modal = document.getElementById('lesson-modal');
    const titleEl = document.getElementById('lesson-title');
    const bodyEl = document.getElementById('lesson-body');
    const crumbsEl = document.getElementById('lesson-crumbs');

    if (!modal) return; // Might not exist on all pages

    let text = "";
    let quiz = null;
    let imgPrompt = null;

    if (typeof contentData === 'object' && contentData !== null) {
        text = contentData.text || "Lesson text missing.";
        quiz = contentData.quiz || null;
        imgPrompt = contentData.image_prompt || null;
    } else {
        text = contentData;
    }

    if (modal && titleEl && bodyEl && crumbsEl) {
        titleEl.innerText = title;
        bodyEl.innerText = text;
        crumbsEl.innerText = crumbs;

        const existingQuiz = document.getElementById('quiz-section');
        if (existingQuiz) existingQuiz.remove();

        const existingVisual = document.getElementById('visual-section');
        if (existingVisual) existingVisual.remove();

        if (imgPrompt) {
            const visualDiv = document.createElement('div');
            visualDiv.id = 'visual-section';
            visualDiv.style.margin = '25px 0';
            visualDiv.style.padding = '20px';
            visualDiv.style.background = 'rgba(0, 212, 255, 0.05)';
            visualDiv.style.border = '1px solid rgba(0, 212, 255, 0.2)';
            visualDiv.style.borderRadius = '16px';
            visualDiv.innerHTML = `
                <h3 style="color: #00d4ff; margin-top: 0; font-size: 0.9rem; text-transform: uppercase;">📸 Visual Concept Map</h3>
                <p style="font-size: 0.85rem; color: var(--text-muted); font-style: italic; margin-bottom: 10px;">"Imagine: ${imgPrompt}"</p>
                <div style="width: 100%; height: 150px; background: rgba(255,255,255,0.03); border: 1px dashed rgba(255,255,255,0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); font-size: 0.7rem;">🖼️ Diagram Generation Alpha</div>
            `;
            bodyEl.parentNode.insertBefore(visualDiv, bodyEl.nextSibling);
        }

        if (quiz && Array.isArray(quiz)) {
            const quizDiv = document.createElement('div');
            quizDiv.id = 'quiz-section';
            quizDiv.style.marginTop = '30px';
            quizDiv.style.padding = '20px';
            quizDiv.style.background = 'rgba(255,255,255,0.03)';
            quizDiv.style.border = '1px solid rgba(255,255,255,0.1)';
            quizDiv.style.borderRadius = '12px';

            let quizHtml = '<h3 style="color: var(--accent); margin-top: 0; font-size: 1.1rem;">Self-Check Quiz (Active Recall)</h3>';
            quiz.forEach((q, i) => {
                quizHtml += `
                    <div style="margin-bottom: 25px;">
                        <p style="font-weight: 600; margin-bottom: 12px; color: white;">${i + 1}. ${q.q}</p>
                        <div style="display: flex; flex-direction: column; gap: 10px;">
                            ${['a', 'b', 'c', 'd'].map(opt => `
                                <button onclick="checkAnswer(this, '${q.ans}', '${opt}')" style="text-align: left; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--text-muted); padding: 12px 15px; border-radius: 8px; cursor: pointer; transition: all 0.2s; font-size: 0.9rem;">
                                    <span style="color: var(--primary); font-weight: 700; margin-right: 8px;">${opt.toUpperCase()}</span> ${q[opt]}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            });
            quizDiv.innerHTML = quizHtml;
            bodyEl.parentNode.insertBefore(quizDiv, bodyEl.nextSibling);
        }

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function checkAnswer(btn, correct, selected) {
    const parent = btn.parentNode;
    const buttons = Array.from(parent.children);

    if (selected === correct) {
        btn.style.background = 'rgba(16, 185, 129, 0.2)';
        btn.style.borderColor = '#10b981';
        showToast("Correct Answer! 🎉");
    } else {
        btn.style.background = 'rgba(239, 68, 68, 0.2)';
        btn.style.borderColor = '#ef4444';
        showToast("Try again! ❌");
    }
}

// --- Close Lesson ---
function closeLesson() {
    const modal = document.getElementById('lesson-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Restore scroll
    }
}

// --- Init Shared ---
window.addEventListener('DOMContentLoaded', () => {
    initToastTriggers();
    initMobileMenu();
    loadUserProfile();

    // Auto-load Locked Course if available (Shared)
    if (typeof DB !== 'undefined') {
        const lockedData = DB.getLockedCourse();
        if (lockedData) {
            // Delay slightly to ensure elements are ready
            setTimeout(() => {
                renderAICourse(lockedData, "Your Verified Track");
            }, 500);
        }
    }

    // --- Populate Available Courses (Home Page) ---
    const courseListUl = document.getElementById('dynamic-course-list');
    const loadingMsg = document.getElementById('courses-loading-msg');

    if (courseListUl && typeof OFFICIAL_WEBSITES !== 'undefined') {
        let listHtml = '';
        const defaultCourses = [
            { id: 'c1', name: 'Officer Grade' },
            { id: 'c2', name: 'Assistant Grade' }
        ];
        Object.entries(OFFICIAL_WEBSITES).forEach(([deptName, data], index) => {
            const courses = data.courses || defaultCourses;

            let subListHtml = '';
            courses.forEach((c, i) => {
                subListHtml += `<div class="sub-course-item" data-dept-id="${index}" data-course-id="${c.id}">${i + 1}. ${c.name}</div>`;
            });

            listHtml += `
            <li class="course-item animate-in delay-${(index % 3) + 1}">
                <div class="course-info">
                    <span class="course-name">${deptName}</span>
                    <svg class="chevron-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 9l6 6 6-6"/>
                    </svg>
                    <div class="sub-course-list" style="display: none;">
                        ${subListHtml}
                    </div>
                </div>
            </li>
            `;
        });

        courseListUl.innerHTML = listHtml;
        if (loadingMsg) loadingMsg.style.display = 'none';
    }
});
