// UI text for every language. Missing keys fall back to English. {n}, {m}, {q}, {g}, {t}, {cat} are filled in by fmt().
export const LANGS = [["en", "English"], ["hi", "हिन्दी"], ["hn", "Hinglish"], ["te", "తెలుగు"], ["kn", "ಕನ್ನಡ"], ["ta", "தமிழ்"], ["mr", "मराठी"]];
export const fmt = (s, v = {}) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");

const en = {
  loading: "Opening today's case...", streak: "Streak", best: "Best", case: "Case",
  info: "Category: {cat}. {q} questions, {g} guesses.", ask: "Ask", left: "left", guess: "Guess",
  askPh: "Is it something you can eat?", guessPh: "I think it's...", btnAsk: "Ask", btnGuess: "Guess",
  solved: "Solved! Questions used: {n}", closed: "Case closed", wasA: "The answer was", share: "Share result", copied: "Copied",
  next: "Next case in", newCase: "Load new case", noQ: "No questions left. Use a guess.",
  unclear: "Couldn't tell what you meant. Rephrase it as a yes/no question.",
  wrong: "Not \"{t}\". {n} left.", howT: "How to play",
  how: "One hidden thing per day, the same for everyone. Ask yes/no questions and the detective answers Yes, No, Sometimes or Not relevant. Name it in as few questions as you can, then share your result. A new case opens at midnight India time.",
  st: { YES: "Yes", NO: "No", SOMETIMES: "Sometimes", IRRELEVANT: "Not relevant" },
  cats: { Object: "Object", Animal: "Animal", Food: "Food", Place: "Place" },
  shareSolved: "Solved in {n}/{m} questions", shareFail: "Didn't crack it", lang: "Language",
};
export const T = {
  en,
  hi: { loading: "आज का केस खुल रहा है...", streak: "स्ट्रीक", best: "सर्वश्रेष्ठ", case: "केस",
    info: "श्रेणी: {cat}। आपके पास {q} सवाल और {g} अंदाज़े हैं।", ask: "पूछें", left: "बाकी", guess: "अंदाज़ा",
    askPh: "क्या यह खाने की चीज़ है?", guessPh: "मुझे लगता है यह...", btnAsk: "पूछें", btnGuess: "बताएँ",
    solved: "हल हो गया! इस्तेमाल हुए सवाल: {n}", closed: "केस बंद", wasA: "जवाब था", share: "नतीजा शेयर करें", copied: "कॉपी हुआ",
    next: "अगला केस", newCase: "नया केस लोड करें", noQ: "सवाल खत्म। अब अंदाज़ा लगाएँ।",
    unclear: "समझ नहीं आया। इसे हाँ/नहीं वाले सवाल में पूछें।", wrong: "\"{t}\" नहीं है। {n} अंदाज़े बाकी।", howT: "कैसे खेलें",
    how: "हर दिन एक छिपी हुई चीज़, सबके लिए वही। हाँ/नहीं वाले सवाल पूछें; जासूस जवाब देगा: हाँ, नहीं, कभी-कभी या असंबंधित। कम से कम सवालों में चीज़ पहचानें और नतीजा शेयर करें। नया केस भारतीय समय के हिसाब से आधी रात को खुलता है।",
    st: { YES: "हाँ", NO: "नहीं", SOMETIMES: "कभी-कभी", IRRELEVANT: "असंबंधित" },
    cats: { Object: "वस्तु", Animal: "जानवर", Food: "खाना", Place: "जगह" },
    shareSolved: "{n}/{m} सवालों में हल", shareFail: "हल नहीं हुआ", lang: "भाषा" },
  hn: { loading: "Aaj ka case khul raha hai...", case: "Case",
    info: "Category: {cat}. Aapke paas {q} sawaal aur {g} guess hain.", ask: "Poochho", left: "baaki",
    askPh: "Kya yeh khane ki cheez hai?", guessPh: "Mujhe lagta hai yeh...", btnAsk: "Poochho",
    solved: "Solve ho gaya! Sawaal use hue: {n}", closed: "Case band", wasA: "Jawab tha", share: "Result share karo", copied: "Copy ho gaya",
    next: "Agla case", newCase: "Naya case load karo", noQ: "Sawaal khatam. Ab guess karo.",
    unclear: "Samajh nahi aaya. Ise haan/na wale sawaal ki tarah poochho.", wrong: "\"{t}\" nahi hai. {n} guess baaki.", howT: "Kaise khelein",
    how: "Roz ek chhupi hui cheez, sabke liye wahi. Haan/na wale sawaal poochho; detective jawab dega: Haan, Na, Kabhi-kabhi ya Irrelevant. Kam se kam sawaalon mein cheez pehchano aur result share karo. Naya case Indian time ke hisaab se raat 12 baje khulta hai.",
    st: { YES: "Haan", NO: "Na", SOMETIMES: "Kabhi-kabhi", IRRELEVANT: "Irrelevant" },
    cats: { Object: "Cheez", Animal: "Janwar", Food: "Khana", Place: "Jagah" },
    shareSolved: "{n}/{m} sawaalon mein solve", shareFail: "Solve nahi hua", lang: "Bhasha" },
  te: { loading: "ఈరోజు కేసు తెరుస్తోంది...", streak: "స్ట్రీక్", best: "ఉత్తమం", case: "కేసు",
    info: "వర్గం: {cat}. మీకు {q} ప్రశ్నలు, {g} ఊహలు ఉన్నాయి.", ask: "అడగండి", left: "మిగిలాయి", guess: "ఊహించండి",
    askPh: "ఇది తినే వస్తువా?", guessPh: "నాకు అనిపిస్తోంది ఇది...", btnAsk: "అడుగు", btnGuess: "చెప్పు",
    solved: "పరిష్కరించారు! వాడిన ప్రశ్నలు: {n}", closed: "కేసు ముగిసింది", wasA: "సమాధానం", share: "ఫలితాన్ని షేర్ చేయండి", copied: "కాపీ అయింది",
    next: "తదుపరి కేసు", newCase: "కొత్త కేసు లోడ్ చేయండి", noQ: "ప్రశ్నలు అయిపోయాయి. ఇప్పుడు ఊహించండి.",
    unclear: "అర్థం కాలేదు. అవును/కాదు ప్రశ్నగా అడగండి.", wrong: "\"{t}\" కాదు. {n} ఊహలు మిగిలాయి.", howT: "ఎలా ఆడాలి",
    how: "ప్రతిరోజూ ఒక దాచిన వస్తువు, అందరికీ ఒకటే. అవును/కాదు ప్రశ్నలు అడగండి; డిటెక్టివ్ చెబుతాడు: అవును, కాదు, కొన్నిసార్లు, లేదా సంబంధం లేదు. తక్కువ ప్రశ్నల్లో కనుక్కుని ఫలితాన్ని షేర్ చేయండి. కొత్త కేసు భారత కాలమానం ప్రకారం అర్ధరాత్రి తెరుచుకుంటుంది.",
    st: { YES: "అవును", NO: "కాదు", SOMETIMES: "కొన్నిసార్లు", IRRELEVANT: "సంబంధం లేదు" },
    cats: { Object: "వస్తువు", Animal: "జంతువు", Food: "ఆహారం", Place: "ప్రదేశం" },
    shareSolved: "{n}/{m} ప్రశ్నల్లో పరిష్కారం", shareFail: "కనుక్కోలేకపోయాను", lang: "భాష" },
  kn: { loading: "ಇಂದಿನ ಕೇಸ್ ತೆರೆಯುತ್ತಿದೆ...", streak: "ಸ್ಟ್ರೀಕ್", best: "ಅತ್ಯುತ್ತಮ", case: "ಕೇಸ್",
    info: "ವರ್ಗ: {cat}. ನಿಮಗೆ {q} ಪ್ರಶ್ನೆಗಳು ಮತ್ತು {g} ಊಹೆಗಳಿವೆ.", ask: "ಕೇಳಿ", left: "ಉಳಿದಿವೆ", guess: "ಊಹಿಸಿ",
    askPh: "ಇದು ತಿನ್ನುವ ವಸ್ತುವೇ?", guessPh: "ನನಗೆ ಅನಿಸುತ್ತದೆ ಇದು...", btnAsk: "ಕೇಳು", btnGuess: "ಹೇಳು",
    solved: "ಬಗೆಹರಿಯಿತು! ಬಳಸಿದ ಪ್ರಶ್ನೆಗಳು: {n}", closed: "ಕೇಸ್ ಮುಗಿಯಿತು", wasA: "ಉತ್ತರ", share: "ಫಲಿತಾಂಶ ಹಂಚಿಕೊಳ್ಳಿ", copied: "ನಕಲಾಯಿತು",
    next: "ಮುಂದಿನ ಕೇಸ್", newCase: "ಹೊಸ ಕೇಸ್ ಲೋಡ್ ಮಾಡಿ", noQ: "ಪ್ರಶ್ನೆಗಳು ಮುಗಿದವು. ಈಗ ಊಹಿಸಿ.",
    unclear: "ಅರ್ಥವಾಗಲಿಲ್ಲ. ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆಯಾಗಿ ಕೇಳಿ.", wrong: "\"{t}\" ಅಲ್ಲ. {n} ಊಹೆಗಳು ಉಳಿದಿವೆ.", howT: "ಹೇಗೆ ಆಡುವುದು",
    how: "ಪ್ರತಿದಿನ ಒಂದು ಅಡಗಿದ ವಸ್ತು, ಎಲ್ಲರಿಗೂ ಒಂದೇ. ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ; ಡಿಟೆಕ್ಟಿವ್ ಉತ್ತರಿಸುತ್ತಾನೆ: ಹೌದು, ಇಲ್ಲ, ಕೆಲವೊಮ್ಮೆ ಅಥವಾ ಸಂಬಂಧವಿಲ್ಲ. ಕಡಿಮೆ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಕಂಡುಹಿಡಿದು ಫಲಿತಾಂಶ ಹಂಚಿಕೊಳ್ಳಿ. ಹೊಸ ಕೇಸ್ ಭಾರತೀಯ ಕಾಲಮಾನದ ಮಧ್ಯರಾತ್ರಿ ತೆರೆಯುತ್ತದೆ.",
    st: { YES: "ಹೌದು", NO: "ಇಲ್ಲ", SOMETIMES: "ಕೆಲವೊಮ್ಮೆ", IRRELEVANT: "ಸಂಬಂಧವಿಲ್ಲ" },
    cats: { Object: "ವಸ್ತು", Animal: "ಪ್ರಾಣಿ", Food: "ಆಹಾರ", Place: "ಸ್ಥಳ" },
    shareSolved: "{n}/{m} ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಬಗೆಹರಿಯಿತು", shareFail: "ಕಂಡುಹಿಡಿಯಲಾಗಲಿಲ್ಲ", lang: "ಭಾಷೆ" },
  ta: { loading: "இன்றைய வழக்கு திறக்கிறது...", streak: "தொடர்", best: "சிறந்தது", case: "வழக்கு",
    info: "வகை: {cat}. உங்களுக்கு {q} கேள்விகளும் {g} யூகங்களும் உள்ளன.", ask: "கேளுங்கள்", left: "மீதம்", guess: "யூகம்",
    askPh: "இது சாப்பிடக்கூடியதா?", guessPh: "இது... என்று நினைக்கிறேன்", btnAsk: "கேள்", btnGuess: "சொல்",
    solved: "கண்டுபிடித்தீர்கள்! பயன்படுத்திய கேள்விகள்: {n}", closed: "வழக்கு முடிந்தது", wasA: "பதில்", share: "முடிவைப் பகிரவும்", copied: "நகலெடுக்கப்பட்டது",
    next: "அடுத்த வழக்கு", newCase: "புதிய வழக்கை ஏற்றவும்", noQ: "கேள்விகள் தீர்ந்துவிட்டன. இப்போது யூகியுங்கள்.",
    unclear: "புரியவில்லை. ஆம்/இல்லை கேள்வியாக கேளுங்கள்.", wrong: "\"{t}\" இல்லை. {n} யூகங்கள் மீதம்.", howT: "எப்படி விளையாடுவது",
    how: "தினமும் ஒரு மறைந்த பொருள், அனைவருக்கும் ஒன்றே. ஆம்/இல்லை கேள்விகளைக் கேளுங்கள்; துப்பறிவாளர் பதிலளிப்பார்: ஆம், இல்லை, சில சமயம், அல்லது தொடர்பில்லை. குறைந்த கேள்விகளில் கண்டுபிடித்து முடிவைப் பகிருங்கள். புதிய வழக்கு இந்திய நேரப்படி நள்ளிரவில் திறக்கும்.",
    st: { YES: "ஆம்", NO: "இல்லை", SOMETIMES: "சில சமயம்", IRRELEVANT: "தொடர்பில்லை" },
    cats: { Object: "பொருள்", Animal: "விலங்கு", Food: "உணவு", Place: "இடம்" },
    shareSolved: "{n}/{m} கேள்விகளில் தீர்வு", shareFail: "கண்டுபிடிக்க முடியவில்லை", lang: "மொழி" },
  mr: { loading: "आजचा केस उघडत आहे...", streak: "स्ट्रीक", best: "सर्वोत्तम", case: "केस",
    info: "प्रकार: {cat}. तुमच्याकडे {q} प्रश्न आणि {g} अंदाज आहेत.", ask: "विचारा", left: "उरले", guess: "अंदाज",
    askPh: "ही खाण्याची गोष्ट आहे का?", guessPh: "मला वाटतं हे...", btnAsk: "विचारा", btnGuess: "सांगा",
    solved: "सुटलं! वापरलेले प्रश्न: {n}", closed: "केस बंद", wasA: "उत्तर होतं", share: "निकाल शेअर करा", copied: "कॉपी झालं",
    next: "पुढचा केस", newCase: "नवा केस लोड करा", noQ: "प्रश्न संपले. आता अंदाज लावा.",
    unclear: "समजलं नाही. होय/नाही प्रश्न म्हणून विचारा.", wrong: "\"{t}\" नाही. {n} अंदाज उरले.", howT: "कसं खेळायचं",
    how: "दररोज एक लपवलेली गोष्ट, सगळ्यांसाठी तीच. होय/नाही प्रश्न विचारा; डिटेक्टिव्ह उत्तर देईल: होय, नाही, कधीकधी किंवा संबंध नाही. कमीत कमी प्रश्नांत ओळखा आणि निकाल शेअर करा. नवा केस भारतीय वेळेनुसार मध्यरात्री उघडतो.",
    st: { YES: "होय", NO: "नाही", SOMETIMES: "कधीकधी", IRRELEVANT: "संबंध नाही" },
    cats: { Object: "वस्तू", Animal: "प्राणी", Food: "खाद्यपदार्थ", Place: "ठिकाण" },
    shareSolved: "{n}/{m} प्रश्नांत सोडवलं", shareFail: "सोडवता आलं नाही", lang: "भाषा" },
};
for (const k of Object.keys(T)) if (k !== "en") T[k] = { ...en, ...T[k], st: { ...en.st, ...T[k].st }, cats: { ...en.cats, ...T[k].cats } };

const STARTERS = {
 "en": [
  "Stuck? Try one:",
  [
   "Is it alive?",
   "Can you eat it?",
   "Is it bigger than a phone?",
   "Is it found in most homes?"
  ]
 ],
 "hi": [
  "शुरुआत के लिए आज़माएँ:",
  [
   "क्या यह जीवित है?",
   "क्या इसे खाया जा सकता है?",
   "क्या यह फ़ोन से बड़ा है?",
   "क्या यह ज़्यादातर घरों में मिलता है?"
  ]
 ],
 "hn": [
  "Shuru karne ke liye try karo:",
  [
   "Kya yeh jeevit hai?",
   "Kya ise khaya ja sakta hai?",
   "Kya yeh phone se bada hai?",
   "Kya yeh zyadatar gharon mein milta hai?"
  ]
 ],
 "te": [
  "మొదలుపెట్టడానికి ఇవి ప్రయత్నించండి:",
  [
   "ఇది సజీవమా?",
   "దీన్ని తినవచ్చా?",
   "ఇది ఫోన్ కంటే పెద్దదా?",
   "ఇది చాలా ఇళ్లలో ఉంటుందా?"
  ]
 ],
 "kn": [
  "ಆರಂಭಿಸಲು ಇವನ್ನು ಪ್ರಯತ್ನಿಸಿ:",
  [
   "ಇದು ಜೀವಂತವೇ?",
   "ಇದನ್ನು ತಿನ್ನಬಹುದೇ?",
   "ಇದು ಫೋನ್‌ಗಿಂತ ದೊಡ್ಡದೇ?",
   "ಇದು ಹೆಚ್ಚಿನ ಮನೆಗಳಲ್ಲಿ ಸಿಗುತ್ತದೆಯೇ?"
  ]
 ],
 "ta": [
  "தொடங்க இவற்றை முயற்சிக்கவும்:",
  [
   "இது உயிருள்ளதா?",
   "இதை சாப்பிடலாமா?",
   "இது போனை விட பெரியதா?",
   "இது பெரும்பாலான வீடுகளில் இருக்குமா?"
  ]
 ],
 "mr": [
  "सुरू करण्यासाठी हे वापरून पहा:",
  [
   "हे सजीव आहे का?",
   "हे खाता येतं का?",
   "हे फोनपेक्षा मोठं आहे का?",
   "हे बहुतेक घरांत असतं का?"
  ]
 ]
};
for (const k of Object.keys(T)) { T[k].starterT = STARTERS[k][0]; T[k].starters = STARTERS[k][1]; }

// Landing page + name prompt
const LAND = {
  en: { tag: "One mystery a day.", sub: "Ask the detective yes/no questions and crack the case in 20.", nameQ: "What should we call you?", namePh: "Your name or nickname",
    start: "Start today's case", back: "Welcome back, {name}!", hi: "Hi, {name}!", s1: "Ask yes/no questions", s2: "Read the detective's stamps", s3: "Name it and share your grid", winsLbl: "Solved" },
  hi: { tag: "रोज़ एक रहस्य।", sub: "जासूस से हाँ/नहीं वाले सवाल पूछें और 20 में केस सुलझाएँ।", nameQ: "हम आपको क्या कहकर बुलाएँ?", namePh: "आपका नाम या उपनाम",
    start: "आज का केस शुरू करें", back: "वापसी पर स्वागत है, {name}!", hi: "नमस्ते, {name}!", s1: "हाँ/नहीं वाले सवाल पूछें", s2: "जासूस के स्टैम्प पढ़ें", s3: "चीज़ पहचानें और ग्रिड शेयर करें", winsLbl: "हल किए" },
  hn: { tag: "Roz ek rahasya.", sub: "Detective se haan/na wale sawaal poochho aur 20 mein case solve karo.", nameQ: "Hum aapko kya keh ke bulayein?", namePh: "Aapka naam ya nickname",
    start: "Aaj ka case shuru karo", back: "Wapas aane par swagat hai, {name}!", hi: "Namaste, {name}!", s1: "Haan/na wale sawaal poochho", s2: "Detective ke stamp padho", s3: "Cheez pehchano aur grid share karo", winsLbl: "Solve hue" },
  te: { tag: "రోజుకో రహస్యం.", sub: "డిటెక్టివ్‌ని అవును/కాదు ప్రశ్నలు అడిగి 20లో కేసును ఛేదించండి.", nameQ: "మిమ్మల్ని ఏమని పిలవాలి?", namePh: "మీ పేరు లేదా ముద్దుపేరు",
    start: "ఈరోజు కేసు మొదలుపెట్టండి", back: "మళ్లీ స్వాగతం, {name}!", hi: "హాయ్, {name}!", s1: "అవును/కాదు ప్రశ్నలు అడగండి", s2: "డిటెక్టివ్ స్టాంపులు చదవండి", s3: "కనుక్కుని గ్రిడ్ షేర్ చేయండి", winsLbl: "పరిష్కరించినవి" },
  kn: { tag: "ದಿನಕ್ಕೊಂದು ರಹಸ್ಯ.", sub: "ಡಿಟೆಕ್ಟಿವ್‌ಗೆ ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆ ಕೇಳಿ 20ರಲ್ಲಿ ಕೇಸ್ ಬಿಡಿಸಿ.", nameQ: "ನಿಮ್ಮನ್ನು ಏನೆಂದು ಕರೆಯಬೇಕು?", namePh: "ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಅಡ್ಡಹೆಸರು",
    start: "ಇಂದಿನ ಕೇಸ್ ಶುರುಮಾಡಿ", back: "ಮತ್ತೆ ಸ್ವಾಗತ, {name}!", hi: "ಹಾಯ್, {name}!", s1: "ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆ ಕೇಳಿ", s2: "ಡಿಟೆಕ್ಟಿವ್ ಸ್ಟ್ಯಾಂಪ್ ಓದಿ", s3: "ಕಂಡುಹಿಡಿದು ಗ್ರಿಡ್ ಹಂಚಿಕೊಳ್ಳಿ", winsLbl: "ಬಗೆಹರಿಸಿದ್ದು" },
  ta: { tag: "தினமும் ஒரு மர்மம்.", sub: "துப்பறிவாளரிடம் ஆம்/இல்லை கேள்விகள் கேட்டு 20-க்குள் வழக்கைத் தீர்க்கவும்.", nameQ: "உங்களை என்னவென்று அழைக்கலாம்?", namePh: "உங்கள் பெயர் அல்லது செல்லப்பெயர்",
    start: "இன்றைய வழக்கைத் தொடங்குங்கள்", back: "மீண்டும் வரவேற்கிறோம், {name}!", hi: "வணக்கம், {name}!", s1: "ஆம்/இல்லை கேள்விகள் கேளுங்கள்", s2: "துப்பறிவாளரின் முத்திரைகளைப் படியுங்கள்", s3: "கண்டுபிடித்து கிரிட்டைப் பகிருங்கள்", winsLbl: "தீர்த்தவை" },
  mr: { tag: "रोज एक रहस्य.", sub: "डिटेक्टिव्हला होय/नाही प्रश्न विचारा आणि २० मध्ये केस सोडवा.", nameQ: "आम्ही तुम्हाला काय म्हणून हाक मारू?", namePh: "तुमचं नाव किंवा टोपणनाव",
    start: "आजचा केस सुरू करा", back: "पुन्हा स्वागत, {name}!", hi: "नमस्कार, {name}!", s1: "होय/नाही प्रश्न विचारा", s2: "डिटेक्टिव्हचे स्टॅम्प वाचा", s3: "ओळखा आणि ग्रिड शेअर करा", winsLbl: "सोडवलेले" },
};
for (const k of Object.keys(T)) Object.assign(T[k], LAND[k]);

// Rate-limit messages (shown when the server limits questions)
const ERR = {
  en: ["Today's question limit is reached. A new case opens at midnight India time.", "Lots of people are playing right now, so the detective needs a break. Try again in a little while."],
  hi: ["आज के सवालों की सीमा पूरी हो गई। नया केस भारतीय समय के हिसाब से आधी रात को खुलेगा।", "अभी बहुत लोग खेल रहे हैं, इसलिए जासूस को थोड़ा आराम चाहिए। थोड़ी देर बाद फिर कोशिश करें।"],
  hn: ["Aaj ke sawaalon ki limit poori ho gayi. Naya case Indian time ke hisaab se raat 12 baje khulega.", "Abhi bahut log khel rahe hain, isliye detective ko thoda aaraam chahiye. Thodi der baad phir try karo."],
  te: ["ఈరోజు ప్రశ్నల పరిమితి పూర్తయింది. కొత్త కేసు భారత కాలమానం ప్రకారం అర్ధరాత్రి తెరుచుకుంటుంది.", "ఇప్పుడు చాలామంది ఆడుతున్నారు, డిటెక్టివ్‌కి కొంచెం విశ్రాంతి కావాలి. కాసేపటి తర్వాత మళ్లీ ప్రయత్నించండి."],
  kn: ["ಇಂದಿನ ಪ್ರಶ್ನೆಗಳ ಮಿತಿ ಮುಗಿದಿದೆ. ಹೊಸ ಕೇಸ್ ಭಾರತೀಯ ಕಾಲಮಾನದ ಮಧ್ಯರಾತ್ರಿ ತೆರೆಯುತ್ತದೆ.", "ಈಗ ತುಂಬಾ ಜನ ಆಡುತ್ತಿದ್ದಾರೆ, ಡಿಟೆಕ್ಟಿವ್‌ಗೆ ಸ್ವಲ್ಪ ವಿಶ್ರಾಂತಿ ಬೇಕು. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
  ta: ["இன்றைய கேள்வி வரம்பு முடிந்துவிட்டது. புதிய வழக்கு இந்திய நேரப்படி நள்ளிரவில் திறக்கும்.", "இப்போது நிறைய பேர் விளையாடுகிறார்கள், துப்பறிவாளருக்கு சிறிது ஓய்வு தேவை. சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்."],
  mr: ["आजची प्रश्नांची मर्यादा संपली. नवा केस भारतीय वेळेनुसार मध्यरात्री उघडेल.", "सध्या खूप लोक खेळत आहेत, त्यामुळे डिटेक्टिव्हला थोडी विश्रांती हवी. थोड्या वेळाने पुन्हा प्रयत्न करा."],
};
for (const k of Object.keys(T)) { T[k].errLimit = ERR[k][0]; T[k].errBusy = ERR[k][1]; }

// Hint, past cases, share image, voice, sound, install
const NEW = {
  en: ["💡 Hint (uses 1 question)", "{n} letters · starts with {c}", "Hint", "Past cases", "Practice case: it won't affect your streak.", "Back to today's case", "Share as image", "Speak", "Sound", "Install app"],
  hi: ["💡 संकेत (1 सवाल लगेगा)", "{n} अक्षर · शुरुआत: {c}", "संकेत", "पिछले केस", "अभ्यास केस: इससे आपकी स्ट्रीक पर असर नहीं पड़ेगा।", "आज के केस पर वापस जाएँ", "इमेज के रूप में शेयर करें", "बोलकर पूछें", "आवाज़", "ऐप इंस्टॉल करें"],
  hn: ["💡 Hint (1 sawaal lagega)", "{n} akshar · shuruaat: {c}", "Hint", "Pichhle case", "Practice case: isse aapki streak par asar nahi padega.", "Aaj ke case par wapas jao", "Image ke roop mein share karo", "Bol kar poochho", "Awaaz", "App install karo"],
  te: ["💡 సూచన (1 ప్రశ్న ఖర్చవుతుంది)", "{n} అక్షరాలు · మొదటి అక్షరం: {c}", "సూచన", "గత కేసులు", "ప్రాక్టీస్ కేసు: ఇది మీ స్ట్రీక్‌ను ప్రభావితం చేయదు.", "ఈరోజు కేసుకు తిరిగి వెళ్లండి", "ఇమేజ్‌గా షేర్ చేయండి", "మాట్లాడండి", "శబ్దం", "యాప్ ఇన్‌స్టాల్ చేయండి"],
  kn: ["💡 ಸುಳಿವು (1 ಪ್ರಶ್ನೆ ಖರ್ಚಾಗುತ್ತದೆ)", "{n} ಅಕ್ಷರಗಳು · ಮೊದಲ ಅಕ್ಷರ: {c}", "ಸುಳಿವು", "ಹಿಂದಿನ ಕೇಸ್‌ಗಳು", "ಅಭ್ಯಾಸ ಕೇಸ್: ಇದು ನಿಮ್ಮ ಸ್ಟ್ರೀಕ್ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುವುದಿಲ್ಲ.", "ಇಂದಿನ ಕೇಸ್‌ಗೆ ಹಿಂತಿರುಗಿ", "ಚಿತ್ರವಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ", "ಮಾತನಾಡಿ", "ಶಬ್ದ", "ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ"],
  ta: ["💡 குறிப்பு (1 கேள்வி செலவாகும்)", "{n} எழுத்துகள் · முதல் எழுத்து: {c}", "குறிப்பு", "முந்தைய வழக்குகள்", "பயிற்சி வழக்கு: இது உங்கள் தொடரைப் பாதிக்காது.", "இன்றைய வழக்குக்குத் திரும்பு", "படமாகப் பகிரவும்", "பேசுங்கள்", "ஒலி", "செயலியை நிறுவவும்"],
  mr: ["💡 सूचना (१ प्रश्न खर्च होईल)", "{n} अक्षरे · पहिलं अक्षर: {c}", "सूचना", "मागील केस", "सराव केस: याचा तुमच्या स्ट्रीकवर परिणाम होणार नाही.", "आजच्या केसकडे परत जा", "इमेज म्हणून शेअर करा", "बोला", "आवाज", "ॲप इन्स्टॉल करा"],
};
for (const k of Object.keys(T)) {
  const [hintBtn, hintTxt, hint, pastT, archiveNote, toToday, shareImg, voice, snd, install] = NEW[k];
  Object.assign(T[k], { hintBtn, hintTxt, pastT, archiveNote, toToday, shareImg, voice, snd, install });
  T[k].st = { ...T[k].st, HINT: hint };
}

// Practice round
const TUT = {
  en: ["Quick practice round", "There's one hidden thing every day, the same for everyone. Ask yes/no questions and name it in as few as you can. Let's practise first, it takes about 30 seconds.", "Start practice",
    "Practice case: an everyday object. Tap two questions to ask the detective.", "The detective answers with stamps: ✅ Yes · ❌ No · 🤔 Sometimes · 💨 Not relevant. Now tap 💡 for a hint. It costs one question.",
    "Now guess it! Type your guess (you get 3 guesses in the real game).", "You cracked it! In the real game you get 20 questions and 3 guesses, and a new case opens every day at midnight India time.",
    "Start today's case", "Step {n} of 4", "Something you sit on.", "Not quite. Clue: it's something you sit on."],
  hi: ["छोटा सा अभ्यास राउंड", "हर दिन एक छिपी हुई चीज़ होती है, सबके लिए वही। हाँ/नहीं वाले सवाल पूछें और कम से कम सवालों में उसे पहचानें। पहले थोड़ा अभ्यास करते हैं, बस 30 सेकंड लगेंगे।", "अभ्यास शुरू करें",
    "अभ्यास केस: रोज़ की एक चीज़। जासूस से दो सवाल पूछने के लिए टैप करें।", "जासूस स्टैम्प से जवाब देता है: ✅ हाँ · ❌ नहीं · 🤔 कभी-कभी · 💨 असंबंधित। अब 💡 संकेत टैप करें। इसमें 1 सवाल लगता है।",
    "अब अंदाज़ा लगाएँ! अपना जवाब लिखें (असली खेल में 3 अंदाज़े मिलते हैं)।", "आपने पहचान लिया! असली खेल में 20 सवाल और 3 अंदाज़े मिलते हैं, और हर दिन भारतीय समय के आधी रात को नया केस खुलता है।",
    "आज का केस शुरू करें", "चरण {n} / 4", "जिस पर आप बैठते हैं।", "सही नहीं। सुराग: यह वह चीज़ है जिस पर आप बैठते हैं।"],
  hn: ["Chhota sa practice round", "Har din ek chhupi hui cheez hoti hai, sabke liye wahi. Haan/na wale sawaal poochho aur kam se kam sawaalon mein use pehchano. Pehle thodi practice karte hain, bas 30 second lagenge.", "Practice shuru karo",
    "Practice case: roz ki ek cheez. Detective se do sawaal poochne ke liye tap karo.", "Detective stamp se jawab deta hai: ✅ Haan · ❌ Na · 🤔 Kabhi-kabhi · 💨 Irrelevant. Ab 💡 hint tap karo. Isme 1 sawaal lagta hai.",
    "Ab guess karo! Apna jawab likho (asli game mein 3 guess milte hain).", "Aapne pehchan liya! Asli game mein 20 sawaal aur 3 guess milte hain, aur har din Indian time ke hisaab se raat 12 baje naya case khulta hai.",
    "Aaj ka case shuru karo", "Step {n} / 4", "Jis par aap baithte ho.", "Sahi nahi. Clue: yeh woh cheez hai jis par aap baithte ho."],
  te: ["చిన్న ప్రాక్టీస్ రౌండ్", "ప్రతిరోజూ ఒక దాచిన వస్తువు ఉంటుంది, అందరికీ ఒకటే. అవును/కాదు ప్రశ్నలు అడిగి వీలైనన్ని తక్కువ ప్రశ్నల్లో కనుక్కోండి. ముందు కొంచెం ప్రాక్టీస్ చేద్దాం, 30 సెకన్లు చాలు.", "ప్రాక్టీస్ మొదలుపెట్టండి",
    "ప్రాక్టీస్ కేసు: రోజువారీ వస్తువు. డిటెక్టివ్‌ని రెండు ప్రశ్నలు అడగడానికి ట్యాప్ చేయండి.", "డిటెక్టివ్ స్టాంపులతో సమాధానమిస్తాడు: ✅ అవును · ❌ కాదు · 🤔 కొన్నిసార్లు · 💨 సంబంధం లేదు. ఇప్పుడు 💡 సూచనను నొక్కండి. దీనికి 1 ప్రశ్న ఖర్చవుతుంది.",
    "ఇప్పుడు ఊహించండి! మీ సమాధానం టైప్ చేయండి (అసలు ఆటలో 3 ఊహలు ఉంటాయి).", "మీరు కనుక్కున్నారు! అసలు ఆటలో 20 ప్రశ్నలు, 3 ఊహలు ఉంటాయి, ప్రతిరోజూ భారత కాలమానం ప్రకారం అర్ధరాత్రి కొత్త కేసు తెరుచుకుంటుంది.",
    "ఈరోజు కేసు మొదలుపెట్టండి", "దశ {n} / 4", "మీరు దానిపై కూర్చుంటారు.", "సరిగ్గా కాదు. ఆధారం: మీరు దానిపై కూర్చునే వస్తువు."],
  kn: ["ಸಣ್ಣ ಅಭ್ಯಾಸ ಸುತ್ತು", "ಪ್ರತಿದಿನ ಒಂದು ಅಡಗಿದ ವಸ್ತು ಇರುತ್ತದೆ, ಎಲ್ಲರಿಗೂ ಒಂದೇ. ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಸಾಧ್ಯವಾದಷ್ಟು ಕಡಿಮೆ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಮೊದಲು ಸ್ವಲ್ಪ ಅಭ್ಯಾಸ ಮಾಡೋಣ, 30 ಸೆಕೆಂಡ್ ಸಾಕು.", "ಅಭ್ಯಾಸ ಶುರುಮಾಡಿ",
    "ಅಭ್ಯಾಸ ಕೇಸ್: ದಿನನಿತ್ಯದ ವಸ್ತು. ಡಿಟೆಕ್ಟಿವ್‌ಗೆ ಎರಡು ಪ್ರಶ್ನೆ ಕೇಳಲು ಟ್ಯಾಪ್ ಮಾಡಿ.", "ಡಿಟೆಕ್ಟಿವ್ ಸ್ಟ್ಯಾಂಪ್‌ಗಳಿಂದ ಉತ್ತರಿಸುತ್ತಾನೆ: ✅ ಹೌದು · ❌ ಇಲ್ಲ · 🤔 ಕೆಲವೊಮ್ಮೆ · 💨 ಸಂಬಂಧವಿಲ್ಲ. ಈಗ 💡 ಸುಳಿವು ಒತ್ತಿ. ಇದಕ್ಕೆ 1 ಪ್ರಶ್ನೆ ಖರ್ಚಾಗುತ್ತದೆ.",
    "ಈಗ ಊಹಿಸಿ! ನಿಮ್ಮ ಉತ್ತರ ಟೈಪ್ ಮಾಡಿ (ನಿಜವಾದ ಆಟದಲ್ಲಿ 3 ಊಹೆಗಳು ಸಿಗುತ್ತವೆ).", "ನೀವು ಕಂಡುಹಿಡಿದಿರಿ! ನಿಜವಾದ ಆಟದಲ್ಲಿ 20 ಪ್ರಶ್ನೆ ಮತ್ತು 3 ಊಹೆಗಳು ಸಿಗುತ್ತವೆ, ಪ್ರತಿದಿನ ಭಾರತೀಯ ಕಾಲಮಾನದ ಮಧ್ಯರಾತ್ರಿ ಹೊಸ ಕೇಸ್ ತೆರೆಯುತ್ತದೆ.",
    "ಇಂದಿನ ಕೇಸ್ ಶುರುಮಾಡಿ", "ಹಂತ {n} / 4", "ನೀವು ಅದರ ಮೇಲೆ ಕುಳಿತುಕೊಳ್ಳುತ್ತೀರಿ.", "ಸರಿಯಲ್ಲ. ಸುಳಿವು: ನೀವು ಕುಳಿತುಕೊಳ್ಳುವ ವಸ್ತು."],
  ta: ["சிறிய பயிற்சி சுற்று", "தினமும் ஒரு மறைந்த பொருள் இருக்கும், அனைவருக்கும் ஒன்றே. ஆம்/இல்லை கேள்விகள் கேட்டு குறைவான கேள்விகளில் கண்டுபிடியுங்கள். முதலில் கொஞ்சம் பயிற்சி செய்வோம், 30 வினாடிகள் போதும்.", "பயிற்சியைத் தொடங்குங்கள்",
    "பயிற்சி வழக்கு: அன்றாடப் பொருள். துப்பறிவாளரிடம் இரண்டு கேள்விகள் கேட்க தட்டுங்கள்.", "துப்பறிவாளர் முத்திரைகளால் பதிலளிப்பார்: ✅ ஆம் · ❌ இல்லை · 🤔 சில சமயம் · 💨 தொடர்பில்லை. இப்போது 💡 குறிப்பைத் தட்டுங்கள். இதற்கு 1 கேள்வி செலவாகும்.",
    "இப்போது யூகியுங்கள்! உங்கள் பதிலை தட்டச்சு செய்யுங்கள் (உண்மையான விளையாட்டில் 3 யூகங்கள் உண்டு).", "கண்டுபிடித்துவிட்டீர்கள்! உண்மையான விளையாட்டில் 20 கேள்விகளும் 3 யூகங்களும் உண்டு, தினமும் இந்திய நேரப்படி நள்ளிரவில் புதிய வழக்கு திறக்கும்.",
    "இன்றைய வழக்கைத் தொடங்குங்கள்", "படி {n} / 4", "நீங்கள் அதன் மேல் உட்காருவீர்கள்.", "சரியில்லை. துப்பு: நீங்கள் உட்காரும் பொருள்."],
  mr: ["छोटा सराव फेरा", "दररोज एक लपवलेली गोष्ट असते, सगळ्यांसाठी तीच. होय/नाही प्रश्न विचारा आणि कमीत कमी प्रश्नांत ओळखा. आधी थोडा सराव करूया, फक्त 30 सेकंद लागतील.", "सराव सुरू करा",
    "सराव केस: रोजची एक वस्तू. डिटेक्टिव्हला दोन प्रश्न विचारण्यासाठी टॅप करा.", "डिटेक्टिव्ह स्टॅम्पने उत्तर देतो: ✅ होय · ❌ नाही · 🤔 कधीकधी · 💨 संबंध नाही. आता 💡 सूचना टॅप करा. यासाठी १ प्रश्न खर्च होतो.",
    "आता अंदाज लावा! तुमचं उत्तर टाइप करा (खऱ्या खेळात ३ अंदाज मिळतात).", "तुम्ही ओळखलं! खऱ्या खेळात २० प्रश्न आणि ३ अंदाज मिळतात, आणि दररोज भारतीय वेळेनुसार मध्यरात्री नवा केस उघडतो.",
    "आजचा केस सुरू करा", "पायरी {n} / 4", "ज्यावर तुम्ही बसता.", "बरोबर नाही. सुगावा: तुम्ही ज्यावर बसता अशी वस्तू."],
};
for (const k of Object.keys(T)) {
  const [tutTitle, tutIntro, tutStart, tutAsk, tutStamps, tutGuess, tutWin, tutGo, tutProg, tutHint, tutTry] = TUT[k];
  Object.assign(T[k], { tutTitle, tutIntro, tutStart, tutAsk, tutStamps, tutGuess, tutWin, tutGo, tutProg, tutHint, tutTry });
}

// Cases instead of days: rules list, progress, new wording
export const BRAND = "The Mystery Game";
const V4 = {
  en: ["Crack the case.", "Every case hides one everyday thing. Ask yes/no questions and name it in as few as you can. Let's practise first, it takes about 30 seconds.",
    "You cracked it! In the real game you get 20 questions and 3 guesses per case. There are 30 cases, no timer, and you can play as many as you like.",
    "You've reached the question limit for now. Please try again a little later.", "Play case {n}", "How to play",
    "Each case hides one everyday thing. Find it.", "Ask yes/no questions. You get 20 per case.", "The detective answers ✅ Yes · ❌ No · 🤔 Sometimes · 💨 Not relevant.",
    "Stuck? A 💡 hint costs 1 question.", "Name it in 3 guesses. Play as many cases as you like. No timer.", "You solved all {m} cases! Well done, detective.", "Try again", "Solved {n} of {m}"],
  hi: ["केस सुलझाइए।", "हर केस में एक रोज़मर्रा की चीज़ छिपी होती है। हाँ/नहीं वाले सवाल पूछें और कम से कम सवालों में उसे पहचानें। पहले थोड़ा अभ्यास करते हैं, बस 30 सेकंड लगेंगे।",
    "आपने पहचान लिया! असली खेल में हर केस में 20 सवाल और 3 अंदाज़े मिलते हैं। कुल 30 केस हैं, कोई टाइमर नहीं, जितने चाहें खेलें।",
    "फ़िलहाल सवालों की सीमा पूरी हो गई है। थोड़ी देर बाद फिर कोशिश करें।", "केस {n} खेलें", "कैसे खेलें",
    "हर केस में एक रोज़ की चीज़ छिपी है। उसे ढूँढिए।", "हाँ/नहीं वाले सवाल पूछें। हर केस में 20 सवाल मिलते हैं।", "जासूस जवाब देता है: ✅ हाँ · ❌ नहीं · 🤔 कभी-कभी · 💨 असंबंधित।",
    "अटक गए? 💡 संकेत में 1 सवाल लगता है।", "3 अंदाज़ों में नाम बताइए। जितने चाहें केस खेलें, कोई टाइमर नहीं।", "आपने सभी {m} केस सुलझा लिए! शाबाश, जासूस।", "फिर से कोशिश करें", "{m} में से {n} हल"],
  hn: ["Case solve karo.", "Har case mein ek roz ki cheez chhupi hoti hai. Haan/na wale sawaal poochho aur kam se kam sawaalon mein use pehchano. Pehle thodi practice karte hain, bas 30 second lagenge.",
    "Aapne pehchan liya! Asli game mein har case mein 20 sawaal aur 3 guess milte hain. Total 30 case hain, koi timer nahi, jitne chaho khelo.",
    "Abhi ke liye sawaalon ki limit poori ho gayi hai. Thodi der baad phir try karo.", "Case {n} khelo", "Kaise khelein",
    "Har case mein ek roz ki cheez chhupi hai. Use dhundho.", "Haan/na wale sawaal poochho. Har case mein 20 milte hain.", "Detective jawab deta hai: ✅ Haan · ❌ Na · 🤔 Kabhi-kabhi · 💨 Irrelevant.",
    "Atak gaye? 💡 Hint mein 1 sawaal lagta hai.", "3 guess mein naam batao. Jitne chaho case khelo, koi timer nahi.", "Aapne saare {m} case solve kar liye! Shabaash, detective.", "Phir se try karo", "{m} mein se {n} solve"],
  te: ["కేసును ఛేదించండి.", "ప్రతి కేసులో ఒక రోజువారీ వస్తువు దాగి ఉంటుంది. అవును/కాదు ప్రశ్నలు అడిగి వీలైనన్ని తక్కువ ప్రశ్నల్లో కనుక్కోండి. ముందు కొంచెం ప్రాక్టీస్ చేద్దాం, 30 సెకన్లు చాలు.",
    "మీరు కనుక్కున్నారు! అసలు ఆటలో ప్రతి కేసుకు 20 ప్రశ్నలు, 3 ఊహలు ఉంటాయి. మొత్తం 30 కేసులు, టైమర్ లేదు, మీకు నచ్చినన్ని ఆడండి.",
    "ప్రస్తుతానికి ప్రశ్నల పరిమితి చేరుకున్నారు. కాసేపటి తర్వాత మళ్లీ ప్రయత్నించండి.", "కేసు {n} ఆడండి", "ఎలా ఆడాలి",
    "ప్రతి కేసులో ఒక రోజువారీ వస్తువు దాగి ఉంది. దాన్ని కనుక్కోండి.", "అవును/కాదు ప్రశ్నలు అడగండి. ప్రతి కేసుకు 20 ఉంటాయి.", "డిటెక్టివ్ చెబుతాడు: ✅ అవును · ❌ కాదు · 🤔 కొన్నిసార్లు · 💨 సంబంధం లేదు.",
    "ఇరుక్కున్నారా? 💡 సూచనకు 1 ప్రశ్న ఖర్చవుతుంది.", "3 ఊహల్లో పేరు చెప్పండి. మీకు నచ్చినన్ని కేసులు ఆడండి, టైమర్ లేదు.", "మీరు మొత్తం {m} కేసులను ఛేదించారు! భేష్, డిటెక్టివ్.", "మళ్లీ ప్రయత్నించండి", "{m} లో {n} పరిష్కరించారు"],
  kn: ["ಕೇಸ್ ಬಿಡಿಸಿ.", "ಪ್ರತಿ ಕೇಸ್‌ನಲ್ಲಿ ಒಂದು ದಿನನಿತ್ಯದ ವಸ್ತು ಅಡಗಿರುತ್ತದೆ. ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಸಾಧ್ಯವಾದಷ್ಟು ಕಡಿಮೆ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಮೊದಲು ಸ್ವಲ್ಪ ಅಭ್ಯಾಸ ಮಾಡೋಣ, 30 ಸೆಕೆಂಡ್ ಸಾಕು.",
    "ನೀವು ಕಂಡುಹಿಡಿದಿರಿ! ನಿಜವಾದ ಆಟದಲ್ಲಿ ಪ್ರತಿ ಕೇಸ್‌ಗೆ 20 ಪ್ರಶ್ನೆ ಮತ್ತು 3 ಊಹೆಗಳು ಸಿಗುತ್ತವೆ. ಒಟ್ಟು 30 ಕೇಸ್‌ಗಳು, ಟೈಮರ್ ಇಲ್ಲ, ಎಷ್ಟು ಬೇಕಾದರೂ ಆಡಿ.",
    "ಸದ್ಯಕ್ಕೆ ಪ್ರಶ್ನೆಗಳ ಮಿತಿ ತಲುಪಿದೆ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", "ಕೇಸ್ {n} ಆಡಿ", "ಹೇಗೆ ಆಡುವುದು",
    "ಪ್ರತಿ ಕೇಸ್‌ನಲ್ಲಿ ಒಂದು ದಿನನಿತ್ಯದ ವಸ್ತು ಅಡಗಿದೆ. ಅದನ್ನು ಹುಡುಕಿ.", "ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ. ಪ್ರತಿ ಕೇಸ್‌ಗೆ 20 ಸಿಗುತ್ತವೆ.", "ಡಿಟೆಕ್ಟಿವ್ ಉತ್ತರಿಸುತ್ತಾನೆ: ✅ ಹೌದು · ❌ ಇಲ್ಲ · 🤔 ಕೆಲವೊಮ್ಮೆ · 💨 ಸಂಬಂಧವಿಲ್ಲ.",
    "ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಿರಾ? 💡 ಸುಳಿವಿಗೆ 1 ಪ್ರಶ್ನೆ ಖರ್ಚಾಗುತ್ತದೆ.", "3 ಊಹೆಗಳಲ್ಲಿ ಹೆಸರು ಹೇಳಿ. ಎಷ್ಟು ಬೇಕಾದರೂ ಕೇಸ್ ಆಡಿ, ಟೈಮರ್ ಇಲ್ಲ.", "ನೀವು ಎಲ್ಲಾ {m} ಕೇಸ್‌ಗಳನ್ನು ಬಿಡಿಸಿದ್ದೀರಿ! ಭೇಷ್, ಡಿಟೆಕ್ಟಿವ್.", "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ", "{m} ರಲ್ಲಿ {n} ಬಗೆಹರಿಸಿದ್ದು"],
  ta: ["வழக்கைத் தீருங்கள்.", "ஒவ்வொரு வழக்கிலும் ஒரு அன்றாடப் பொருள் மறைந்திருக்கும். ஆம்/இல்லை கேள்விகள் கேட்டு குறைவான கேள்விகளில் கண்டுபிடியுங்கள். முதலில் கொஞ்சம் பயிற்சி செய்வோம், 30 வினாடிகள் போதும்.",
    "கண்டுபிடித்துவிட்டீர்கள்! உண்மையான விளையாட்டில் ஒவ்வொரு வழக்குக்கும் 20 கேள்விகளும் 3 யூகங்களும் உண்டு. மொத்தம் 30 வழக்குகள், டைமர் இல்லை, எத்தனை வேண்டுமானாலும் விளையாடலாம்.",
    "இப்போதைக்கு கேள்வி வரம்பை எட்டிவிட்டீர்கள். சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.", "வழக்கு {n} விளையாடு", "எப்படி விளையாடுவது",
    "ஒவ்வொரு வழக்கிலும் ஒரு அன்றாடப் பொருள் மறைந்துள்ளது. அதைக் கண்டுபிடியுங்கள்.", "ஆம்/இல்லை கேள்விகள் கேளுங்கள். ஒவ்வொரு வழக்குக்கும் 20 கிடைக்கும்.", "துப்பறிவாளர் பதிலளிப்பார்: ✅ ஆம் · ❌ இல்லை · 🤔 சில சமயம் · 💨 தொடர்பில்லை.",
    "சிக்கிக்கொண்டீர்களா? 💡 குறிப்புக்கு 1 கேள்வி செலவாகும்.", "3 யூகங்களில் பெயரைச் சொல்லுங்கள். எத்தனை வழக்குகள் வேண்டுமானாலும் விளையாடுங்கள், டைமர் இல்லை.", "நீங்கள் எல்லா {m} வழக்குகளையும் தீர்த்துவிட்டீர்கள்! பாராட்டுகள், துப்பறிவாளரே.", "மீண்டும் முயற்சி", "{m}-ல் {n} தீர்த்தவை"],
  mr: ["केस सोडवा.", "प्रत्येक केसमध्ये एक रोजची वस्तू लपलेली असते. होय/नाही प्रश्न विचारा आणि कमीत कमी प्रश्नांत ओळखा. आधी थोडा सराव करूया, फक्त 30 सेकंद लागतील.",
    "तुम्ही ओळखलं! खऱ्या खेळात प्रत्येक केससाठी २० प्रश्न आणि ३ अंदाज मिळतात. एकूण ३० केस, टायमर नाही, हवे तितके खेळा.",
    "सध्या प्रश्नांची मर्यादा संपली आहे. थोड्या वेळाने पुन्हा प्रयत्न करा.", "केस {n} खेळा", "कसं खेळायचं",
    "प्रत्येक केसमध्ये एक रोजची वस्तू लपलेली आहे. ती शोधा.", "होय/नाही प्रश्न विचारा. प्रत्येक केसला २० मिळतात.", "डिटेक्टिव्ह उत्तर देतो: ✅ होय · ❌ नाही · 🤔 कधीकधी · 💨 संबंध नाही.",
    "अडकलात? 💡 सूचनेसाठी १ प्रश्न खर्च होतो.", "३ अंदाजांत नाव सांगा. हवे तितके केस खेळा, टायमर नाही.", "तुम्ही सगळे {m} केस सोडवले! शाब्बास, डिटेक्टिव्ह.", "पुन्हा प्रयत्न करा", "{m} पैकी {n} सोडवले"],
};
for (const k of Object.keys(T)) {
  const [tag, tutIntro, tutWin, errLimit, play, rulesT, r1, r2, r3, r4, r5, allDone, retry, solvedOf] = V4[k];
  Object.assign(T[k], { tag, tutIntro, tutWin, errLimit, play, rulesT, rules: [r1, r2, r3, r4, r5], allDone, retry, solvedOf });
}
