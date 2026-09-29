import { DailyDevotionItem } from './dailyDevotionsSeed';
import { DailyScriptureItem } from '../store/useSpiritualStore';
import { getTranslationInfo } from '../engine/translationCatalog';
import { getLocalizedBookName } from '../engine/bibleEngine';

export function getLanguageCodeFromTranslation(translationId: string = 'KJV'): string {
  if (!translationId) return 'en';
  const info = getTranslationInfo(translationId);
  if (info && info.languageCode) {
    return info.languageCode.toLowerCase();
  }
  const norm = translationId.toLowerCase();
  if (norm.includes('tel') || norm === 'te') return 'te';
  if (norm.includes('hin') || norm === 'hi') return 'hi';
  if (norm.includes('tam') || norm === 'ta') return 'ta';
  if (norm.includes('kan') || norm === 'kn') return 'kn';
  if (norm.includes('mal') || norm === 'ml') return 'ml';
  if (norm.includes('ben') || norm === 'bn') return 'bn';
  if (norm.includes('mar') || norm === 'mr') return 'mr';
  if (norm.includes('guj') || norm === 'gu') return 'gu';
  if (norm.includes('pan') || norm === 'pa') return 'pa';
  if (norm.includes('ori') || norm === 'or') return 'or';
  if (norm.includes('urd') || norm === 'ur') return 'ur';
  if (norm.includes('nep') || norm === 'ne') return 'ne';
  if (norm.includes('spa') || norm === 'es' || norm === 'rvr') return 'es';
  if (norm.includes('fra') || norm === 'fr' || norm === 'lsg') return 'fr';
  if (norm.includes('ger') || norm === 'de' || norm === 'lut') return 'de';
  if (norm.includes('por') || norm === 'pt' || norm === 'arc') return 'pt';
  if (norm.includes('chi') || norm === 'zh' || norm === 'cuvs') return 'zh';
  return 'en';
}

interface LocalizedDevotionData {
  title: string;
  verseRef: string;
  verseText: string;
  devotion: string;
  reflectionQuestion: string;
  prayer: string;
  dailyAction: string;
}

export const MULTILINGUAL_DEVOTIONS_DB: Record<number, Record<string, LocalizedDevotionData>> = {
  // 0: Psalm 46:10
  0: {
    en: {
      title: 'Be Still and Know',
      verseRef: 'Psalm 46:10',
      verseText: 'Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.',
      devotion:
        'In a world driven by noise, hurry, and endless striving, God offers a transformative invitation: "Be still." True stillness is not inactivity or passive resignation; it is an active surrender of our anxious control into the sovereign hands of our Creator. When we pause our inner restlessness and quiet our racing thoughts, we remember that God is reigning over every trial, circumstance, and nation. The battle belongs to Him, not to our nervous energy.',
      reflectionQuestion:
        'What is one heavy worry or exhausting situation in your life today that God is asking you to place completely into His hands?',
      prayer:
        'Heavenly Father, quiet the loud voices and anxious thoughts in my mind. Teach me the holiness of sacred stillness. Help me rest confidently in Your sovereign power, knowing that You are God and You never fail. In Jesus’ name, Amen.',
      dailyAction:
        'Spend five completely quiet minutes right now with your eyes closed, breathing deeply and meditating on Psalm 46:10 before opening another app or email.',
    },
    te: {
      title: 'శాంతముగా ఉండి నేనే దేవుడనని తెలిసికొనుడి',
      verseRef: 'కీర్తనలు 46:10',
      verseText: 'శాంతముగా ఉండి నేనే దేవుడనని తెలిసికొనుడి; అన్యజనులలో నేను ఘనత నొందెదను, భూమిమీద నేను ఘనత నొందెదను.',
      devotion:
        'శబ్దం, తొందరపాటు, ఆందోళనలతో కూడిన ఈ లోకంలో, దేవుడు మనకు ఒక దివ్యమైన ఆహ్వానాన్ని అందిస్తున్నాడు: "శాంతముగా ఉండండి." నిజమైన నిశ్శబ్దం అంటే నిష్క్రియాత్మకత కాదు; మన ఆందోళనలన్నింటినీ మన సృష్టికర్త యొక్క సర్వశక్తిగల చేతులకు సమర్పించడమే. మన అంతరంగ అలజడిని శాంతింపజేసి, ఆలోచనలను నిలకడగా ఉంచినప్పుడు, దేవుడు ప్రతి శోధన, పరిస్థితిపై రాజుగా ఉన్నాడని మనకు అర్థమవుతుంది.',
      reflectionQuestion:
        'ఈ రోజు మీ జీవితంలో దేవుని హస్తాలకు సంపూర్ణంగా అప్పగించాల్సిన పెద్ద ఆందోళన లేదా ఒత్తిడి ఏమిటి?',
      prayer:
        'పరలోకపు తండ్రీ, నా మనస్సులోని భయాలను, ఆందోళనలను శాంతింపజేయండి. మీ పరిశుద్ధమైన శాంతిని నాకు నేర్పించండి. మీరు దేవుడని, ఎన్నడూ విఫలం కారని నమ్మి మీ శక్తిలో విశ్రాంతి పొందేందుకు నాకు సహాయం చేయండి. యేసు నామములో ప్రార్థిస్తున్నాను, ఆమేన్.',
      dailyAction:
        'ఈ క్షణమే కళ్ళు మూసుకుని 5 నిమిషాలు నిశ్శబ్దంగా ఉండి, కీర్తనలు 46:10 ధ్యానించండి.',
    },
    hi: {
      title: 'शांत रहो और जान लो',
      verseRef: 'भजन संहिता 46:10',
      verseText: 'शांत हो जाओ और जान लो कि मैं ही परमेश्वर हूँ; मैं जातियों में महान ठहरूँगा, मैं पृथ्वी पर महान ठहरूँगा।',
      devotion:
        'शोर और भागदौड़ भरी इस दुनिया में, परमेश्वर हमें एक अनमोल निमंत्रण देते हैं: "शांत रहो।" सच्ची शांति निष्क्रियता नहीं, बल्कि हमारे नियंत्रण को परमेश्वर के सामर्थी हाथों में सौंपना है। जब हम अपने विचारों को शांत करते हैं, तो हमें याद आता है कि परमेश्वर हर परिस्थिति पर विजयी हैं।',
      reflectionQuestion:
        'आज आपके जीवन में ऐसा कौन सा भारी बोझ है जिसे परमेश्वर अपने हाथों में सौंपने को कह रहे हैं?',
      prayer:
        'स्वर्गीय पिता, मेरे मन की चिंताओं को शांत करें। अपनी पवित्र शांति में स्थिर रहना सिखाएं। मुझे अपने सामर्थ्य पर भरोसा रखने में सहायता करें। यीशु के नाम में, आमीन।',
      dailyAction:
        'कोई अन्य काम शुरू करने से पहले, अपनी आँखें बंद करके 5 मिनट तक भजन 46:10 पर मनन करें।',
    },
    ta: {
      title: 'அமைதலாயிருந்து அறிந்துகொள்ளுங்கள்',
      verseRef: 'சங்கீதம் 46:10',
      verseText: 'அமைதலாயிருந்து, நானே தேவனென்று அறிந்துகொள்ளுங்கள்; ஜாதிகளுக்குள்ளே உயர்ந்திருப்பேன், பூமியிலே உயர்ந்திருப்பேன்.',
      devotion:
        'சத்தமும் பதற்றமும் நிறைந்த உலகில், தேவன் நம்மை அழைக்கிறார்: "அமைதலாயிருங்கள்." மெய்யான அமைதி என்பது நம்முடைய கவலைகளை தேவனுடைய வல்லமையுள்ள கரங்களில் ஒப்புக்கொடுப்பதாகும். நாம் அமைதியாக இருக்கும்போது, தேவன் சகலத்தையும் ஆளுகை செய்கிறார் என்பதை உணர்கிறோம்.',
      reflectionQuestion:
        'இன்று தேவனிடத்தில் நீங்கள் முழுமையாக ஒப்படைக்க வேண்டிய பாரம் என்ன?',
      prayer:
        'பரலோக பிதாவே, என் மனதின் கவலைகளை அமைதிப்படுத்தும். உமது பரிசுத்த அமைதியை எனக்குக் கற்றுத்தாரும். இயேசுவின் நாமத்தில், ஆமென்.',
      dailyAction:
        '5 நிமிடங்கள் அமைதியாக கண்களை மூடி சங்கீதம் 46:10 வசனத்தை தியானியுங்கள்.',
    },
    kn: {
      title: 'ಸುಮ್ಮನಿರಿ ಮತ್ತು ತಿಳಿದುಕೊಳ್ಳಿರಿ',
      verseRef: 'ಕೀರ್ತನೆಗಳು 46:10',
      verseText: 'ಸುಮ್ಮನಿರಿ, ನಾನೇ ದೇವರೆಂದು ತಿಳಿದುಕೊಳ್ಳಿರಿ; ಜನಾಂಗಗಳಲ್ಲಿ ನಾನು ಘನತೆಹೊಂದುವೆನು, ಭೂಮಿಯಲ್ಲಿ ನಾನು ಉನ್ನತನಾಗುವೆನು.',
      devotion:
        'ಗದ್ದಲದ ಜಗತ್ತಿನಲ್ಲಿ ದೇವರು ನಮಗೆ ನೀಡುವ ಕರೆಯೇ "ಸುಮ್ಮನಿರಿ". ನಮ್ಮ ಚಿಂತೆಗಳನ್ನು ಸೃಷ್ಟಿಕರ್ತನ ಕೈಗಳಿಗೆ ಒಪ್ಪಿಸುವುದೇ ನಿಜವಾದ ಶಾಂತಿ.',
      reflectionQuestion: 'ಇಂದು ನೀವು ದೇವರ ಕೈಗೆ ಒಪ್ಪಿಸಬೇಕಾದ ಭಾರ ಯಾವುದು?',
      prayer: 'ಪರಲೋಕದ ತಂದೆಯೇ, ನನ್ನ ಮನಸ್ಸಿಗೆ ಶಾಂತಿಯನ್ನು ಕೊಡು. ಯೇಸುವಿನ ಹೆಸರಿನಲ್ಲಿ, ಆಮೆನ್.',
      dailyAction: '5 ನಿಮಿಷಗಳ ಕಾಲ ಕೀರ್ತನೆ 46:10 ಧ್ಯಾನಿಸಿರಿ.',
    },
    ml: {
      title: 'മിണ്ടാതിരുന്നു അറിയുവിൻ',
      verseRef: 'സങ്കീർത്തനങ്ങൾ 46:10',
      verseText: 'മിണ്ടാതിരുന്നു, ഞാൻ ദൈവമെന്നു അറിവിൻ; ഞാൻ ജാതികളുടെ ഇടയിൽ ഉന്നതനായിരിക്കും; ഞാൻ ഭൂമിയിൽ ഉന്നതനായിരിക്കും.',
      devotion: 'ശബ്ദായമാനമായ ഈ ലോകത്തിൽ ദൈവം നമ്മെ ക്ഷണിക്കുന്നു: "മിണ്ടാതിരിക്കുക". അവിടുത്തെ പരമാധികാരത്തിൽ ആശ്രയിക്കുക.',
      reflectionQuestion: 'ദൈവകരങ്ങളിൽ ഏൽപ്പിക്കേണ്ട ഭാരം എന്താണ്?',
      prayer: 'സ്വർഗ്ഗീയ പിതാവേ, അങ്ങയുടെ സമാധാനത്താൽ എന്നെ നിറയ്ക്കണമേ. ആമേൻ.',
      dailyAction: '5 മിനിറ്റ് സങ്കീർത്തനം 46:10 ധ്യാനിക്കുക.',
    },
    es: {
      title: 'Estad quietos y conoced',
      verseRef: 'Salmos 46:10',
      verseText: 'Estad quietos, y conoced que yo soy Dios; Seré exaltado entre las naciones; enaltecido seré en la tierra.',
      devotion:
        'En un mundo lleno de prisa y ruido, Dios nos ofrece una invitación transformadora: "Estad quietos". La verdadera quietud es rendir nuestras ansiedades en las manos soberanas de nuestro Creador.',
      reflectionQuestion: '¿Qué preocupación pesada te pide Dios que pongas en Sus manos hoy?',
      prayer: 'Padre Celestial, calma mis pensamientos ansiosos. Enséñame el reposo de Tu presencia. En el nombre de Jesús, Amén.',
      dailyAction: 'Dedica cinco minutos en silencio meditando en el Salmo 46:10.',
    },
    fr: {
      title: 'Arrêtez et sachez',
      verseRef: 'Psaumes 46:10',
      verseText: 'Arrêtez, et sachez que je suis Dieu: Je domine sur les nations, je domine sur la terre.',
      devotion:
        'Dans un monde bruyant et agité, Dieu nous adresse une invitation: "Arrêtez-vous". Le vrai calme consiste à remettre nos craintes entre les mains souveraines de notre Créateur.',
      reflectionQuestion: 'Quel fardeau Dieu vous demande-t-il de Lui confier aujourd’hui?',
      prayer: 'Père Céleste, apaise mes pensées anxieuses et remplis-moi de Ta paix. Au nom de Jésus, Amen.',
      dailyAction: 'Prenez cinq minutes de silence pour méditer le Psaume 46:10.',
    },
    de: {
      title: 'Seid stille und erkennet',
      verseRef: 'Psalmen 46:10',
      verseText: 'Seid stille und erkennet, daß ich Gott bin! Ich will der Höchste sein unter den Heiden, der Höchste auf Erden.',
      devotion:
        'In einer lauten Welt schenkt Gott uns Seine Einladung: "Seid stille." Wahre Stille bedeutet, unsere Sorgen in Seine allmächtigen Hände zu legen.',
      reflectionQuestion: 'Welche Sorge möchte Gott heute von dir übernehmen?',
      prayer: 'Himmlischer Vater, schenke meinem Herzen Deinen Frieden. Im Namen Jesu, Amen.',
      dailyAction: 'Nimm dir 5 Minuten Stille und meditiere über Psalm 46:10.',
    },
    zh: {
      title: '你们要休息，要知道我是神',
      verseRef: '诗篇 46:10',
      verseText: '你们要休息，要知道我是神！我必在外邦中被尊崇，在遍地上也被尊崇。',
      devotion: '在喧嚣的世界中，神向我们发出邀请：“你们要休息”。真正的安息是将一切忧虑交托给掌权的神。',
      reflectionQuestion: '今天有什么重担是神要你完全交托给祂的？',
      prayer: '天父，平息我心中的焦虑，让我因认识祢而得享安息。奉耶稣的名，阿们。',
      dailyAction: '花5分钟安静默想诗篇46:10。',
    },
  },

  // 1: Proverbs 3:5-6
  1: {
    en: {
      title: 'Wholehearted Trust',
      verseRef: 'Proverbs 3:5-6',
      verseText: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',
      devotion:
        'Human understanding is naturally finite and often clouded by fear, assumptions, and limited vision. God’s wisdom, however, is eternal and all-knowing. Wholehearted trust means we refuse to let our fragile logic overrule God’s clear Word. When we actively involve Christ in our smallest daily decisions, He straightens the twisted paths and leads us with sovereign peace.',
      reflectionQuestion:
        'In what area of your life are you currently leaning on your own logic rather than seeking God’s guidance in prayer?',
      prayer:
        'Lord God, forgive me for the times I rely on my own wisdom instead of seeking Your counsel. Today, I surrender my plans and intellect to Your Holy Spirit. Direct my steps and make my path clear. Amen.',
      dailyAction:
        'Write down your biggest pending decision today on paper, and write underneath: "Lord, I surrender my logic. Lead me in Your way."',
    },
    te: {
      title: 'పూర్ణహృదయముతో ప్రభువును నమ్ముకొనుట',
      verseRef: 'సామెతలు 3:5-6',
      verseText: 'నీ స్వబుద్ధిని ఆధారము చేసికొనక నీ పూర్ణహృదయముతో యెహోవాయందు నమ్మకముంచుము. నీ ప్రవర్తన అంతటియందు ఆయన అధికారమునకు ఒప్పుకొనుము, అప్పుడు ఆయన నీ త్రోవలను సరాళము చేయును.',
      devotion:
        'మానవ జ్ఞానం పరిమితమైనది, భయాలతో కూడుకున్నది. కానీ దేవుని జ్ఞానం శాశ్వతమైనది, సర్వజ్ఞానయుక్తమైనది. పూర్ణహృదయంతో నమ్మకముంచడం అంటే మన స్వబుద్ధిని కాక దేవుని వాక్యమును ఆశ్రయించడమే. మన ప్రతి చిన్న నిర్ణయంలోనూ దేవుని సంప్రదించినప్పుడు, ఆయన మన మార్గాలను సరాళం చేస్తాడు.',
      reflectionQuestion:
        'ఈ రోజు మీ జీవితంలో ఏ విషయంలో దేవుని ప్రార్థన ద్వారా నడిపింపు కోరక మీ స్వబుద్ధిపై ఆధారపడుతున్నారు?',
      prayer:
        'ప్రభువా, నా స్వంత జ్ఞానముపై ఆధారపడిన సమయాలను క్షమించండి. ఈ రోజు నా ప్రణాళికలను మీ పరిశుద్ధాత్మకు సమర్పిస్తున్నాను. నా మార్గాలను సరళం చేయండి. ఆమేన్.',
      dailyAction:
        'మీ అతిపెద్ద నిర్ణయాన్ని ఒక కాగితంపై రాసి, క్రింద "ప్రభువా, నా మార్గమును నీకు సమర్పిస్తున్నాను" అని ప్రార్థించండి.',
    },
    hi: {
      title: 'संपूर्ण मन से भरोसा',
      verseRef: 'नीतिवचन 3:5-6',
      verseText: 'तू अपनी समझ का सहारा न लेना, वरन सम्पूर्ण मन से यहोवा पर भरोसा रखना। उसी को अपने सब मार्गों में स्मरण रखना, तब वह तेरे लिये सीधा मार्ग निकालेगा।',
      devotion:
        'मनुष्य की बुद्धि सीमित होती है, परंतु परमेश्वर का ज्ञान अनंत है। जब हम अपने हर निर्णय में परमेश्वर को शामिल करते हैं, तो वह हमारे मार्गों को सीधा और आसान बनाते हैं।',
      reflectionQuestion: 'किस क्षेत्र में आप प्रार्थना के बजाय अपनी बुद्धि पर निर्भर हो रहे हैं?',
      prayer: 'हे प्रभु, मेरे कदमों को सीधा करें और अपनी बुद्धि से मेरा मार्गदर्शन करें। आमीन।',
      dailyAction: 'आज अपने सबसे महत्वपूर्ण निर्णय को प्रार्थना में परमेश्वर को सौंपें।',
    },
    ta: {
      title: 'முழு இருதயத்தோடும் கர்த்தரில் நம்பிக்கை',
      verseRef: 'நீதிமொழிகள் 3:5-6',
      verseText: 'உன் சுயபுத்தியின்மேல் சாயாமல், உன் முழு இருதயத்தோடும் கர்த்தரில் நம்பிக்கையாயிருந்து, உன் வழிகளிலெல்லாம் அவரை நினைத்துக்கொள்; அப்பொழுது அவர் உன் பாதைகளைச் செவ்வைப்படுத்துவார்.',
      devotion:
        'நம்முடைய சொந்த புத்தி குறுகியது, ஆனால் தேவனுடைய ஞானம் அளவற்றது. முழு இருதயத்தோடு அவரை நம்பும்போது அவர் நம் பாதைகளை செவ்வைப்படுத்துவார்.',
      reflectionQuestion: 'எந்த விஷயத்தில் தேவனிடம் ஜெபிக்காமல் சுயபுத்தியை நம்புகிறீர்கள்?',
      prayer: 'ஆண்டவரே, என் பாதைகளை செவ்வைப்படுத்தும். உமது சித்தத்தின்படி என்னை நடத்தும். ஆமென்.',
      dailyAction: 'இன்று உங்கள் முடிவுகளை தேவனுடைய கரங்களில் ஒப்புக்கொடுங்கள்.',
    },
    kn: {
      title: 'ಪೂರ್ಣಹೃದಯದಿಂದ ಕರ್ತನಲ್ಲಿ ನಂಬಿಕೆ',
      verseRef: 'ಜ್ಞಾನೋಕ್ತಿಗಳು 3:5-6',
      verseText: 'ನಿನ್ನ ಸ್ವಬುದ್ಧಿಯನ್ನು ಆಧಾರಮಾಡಿಕೊಳ್ಳದೆ ಪೂರ್ಣಹೃದಯದಿಂದ ಕರ್ತನಲ್ಲಿ ಭರವಸವಿಡು; ನಿನ್ನ ಎಲ್ಲಾ ನಡವಳಿಕೆಗಳಲ್ಲಿ ಆತನನ್ನು ಸಮ್ಮತಿಸು, ಆತನೇ ನಿನ್ನ ಮಾರ್ಗಗಳನ್ನು ಸರಾಗಮಾಡುವನು.',
      devotion: 'ದೇವರ ವಾಕ್ಯದಲ್ಲಿ ಪೂರ್ಣ ನಂಬಿಕೆ ಇಡುವುದರಿಂದ ಆತನು ನಮ್ಮ ಮಾರ್ಗಗಳನ್ನು ಸರಿಪಡಿಸುತ್ತಾನೆ.',
      reflectionQuestion: 'ಯಾವ ವಿಷಯದಲ್ಲಿ ಸ್ವಬುದ್ಧಿ ಬಿಟ್ಟು ದೇವರಿಗೆ ಒಪ್ಪಿಸಬೇಕು?',
      prayer: 'ಕರ್ತನೇ, ನನ್ನ ದಾರಿಯನ್ನು ತೋರಿಸು. ಆಮೆನ್.',
      dailyAction: 'ಇಂದಿನ ಮುಖ್ಯ ತೀರ್ಮಾನವನ್ನು ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ದೇವರಿಗೆ ಅರ್ಪಿಸಿ.',
    },
    ml: {
      title: 'പൂർണ്ണഹൃദയത്തോടെ യഹോവയിൽ ആശ്രയിക്കുക',
      verseRef: 'സദൃശവാക്യങ്ങൾ 3:5-6',
      verseText: 'പൂർണ്ണഹൃദയത്തോടെ യഹോവയിൽ ആശ്രയിക്ക; നിന്റെ സ്വന്ത വിവേകത്തിൽ ഊന്നരുതു. നിന്റെ എല്ലാ വഴികളിലും അവനെ നിനച്ചുകൊൾക; അവൻ നിന്റെ പാതകളെ നേരെയാക്കും.',
      devotion: 'സ്വന്ത വിവേകത്തിലല്ല, ദൈവത്തിൻ്റെ ആലോചനയിലാണ് വിജയം.',
      reflectionQuestion: 'ദൈവത്തിന് വിട്ടുകൊടുക്കേണ്ട ചിന്ത എന്താണ്?',
      prayer: 'കർത്താവേ, എന്റെ വഴികളെ നേരെയാക്കണമേ. ആമേൻ.',
      dailyAction: 'ദൈവവചനത്തിൽ ആശ്രയിക്കുക.',
    },
    es: {
      title: 'Confianza de todo corazón',
      verseRef: 'Proverbios 3:5-6',
      verseText: 'Fíate de Jehová de todo tu corazón, Y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, Y él enderezará tus veredas.',
      devotion: 'La sabiduría de Dios es infinita. Confiar plenamente en Él endereza cada uno de nuestros caminos.',
      reflectionQuestion: '¿En qué decisión necesitas buscar la guía de Dios hoy?',
      prayer: 'Señor, guíame en todos mis caminos y endereza mis pasos. Amén.',
      dailyAction: 'Rinde tus planes de hoy al Espíritu Santo.',
    },
    fr: {
      title: 'Confie-toi de tout ton cœur',
      verseRef: 'Proverbes 3:5-6',
      verseText: 'Confie-toi en l’Éternel de tout ton cœur, Et ne t’appuie pas sur ta sagesse; Reconnais-le dans toutes tes voies, Et il aplanira tes sentiers.',
      devotion: 'Dieu aplanit les sentiers de ceux qui s’appuient sur Sa sagesse plutôt que sur leur propre logique.',
      reflectionQuestion: 'Où avez-vous besoin de faire confiance à Dieu aujourd’hui?',
      prayer: 'Seigneur, dirige mes pas et aplanis mes sentiers. Amen.',
      dailyAction: 'Remets tes décisions entre les mains de Dieu.',
    },
    de: {
      title: 'Vertraue von ganzem Herzen',
      verseRef: 'Sprüche 3:5-6',
      verseText: 'Verlaß dich auf den HERRN von ganzem Herzen und verlaß dich nicht auf deinen Verstand; gedenke an ihn in allen deinen Wegen, so wird er dich recht führen.',
      devotion: 'Gottes Weisheit leitet uns sicher, wenn wir Ihm unser ganzes Vertrauen schenken.',
      reflectionQuestion: 'In welchem Bereich brauchst du heute Gottes Führung?',
      prayer: 'Herr, leite meine Schritte und führe mich auf rechtem Weg. Amen.',
      dailyAction: 'Übergib deine heutigen Pläne dem Herrn.',
    },
    zh: {
      title: '专心仰赖耶和华',
      verseRef: '箴言 3:5-6',
      verseText: '你要专心仰赖耶和华，不可倚靠自己的聪明，在你一切所行的事上都要认定他，他必指引你的路。',
      devotion: '神的智慧高过人的聪明。当我们专心仰赖祂时，祂必指引我们前面的道路。',
      reflectionQuestion: '今天在什么事情上你需要放下自己的聪明，寻求神的指引？',
      prayer: '主啊，求祢指引我的脚步，使我走在祢正直的道路上。阿们。',
      dailyAction: '在今天最重要的决定上向神祷告寻求。',
    },
  },

  // 2: Philippians 4:6-7
  2: {
    en: {
      title: 'The Peace That Protects',
      verseRef: 'Philippians 4:6-7',
      verseText: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.',
      devotion:
        'When we bring our burdens to God with authentic thanksgiving, His divine peace stands as an armed guard at the gates of our vulnerable hearts and restless thoughts.',
      reflectionQuestion: 'What specific blessing can you thank God for right now to dispel anxiety?',
      prayer: 'Lord Jesus, I exchange my worries for Your supernatural peace. Guard my heart today. Amen.',
      dailyAction: 'Every time worry knocks today, immediately whisper a specific sentence of thanksgiving.',
    },
    te: {
      title: 'కాపాడే దైవిక సమాధానము',
      verseRef: 'ఫిలిప్పీయులకు 4:6-7',
      verseText: 'దేనినిగూర్చియు చింతింపకుడి గాని ప్రతి విషయములోను ప్రార్థన విజ్ఞాపనములచేత కృతజ్ఞతాపూర్వకముగా మీ విన్నపములను దేవునికి తెలియజేయుడి. అప్పుడు సమస్త జ్ఞానమునకు మించిన దేవుని సమాధానము యేసుక్రీస్తువలన మీ హృదయములను మీ తలంపులను కావలియుండును.',
      devotion:
        'మనం కృతజ్ఞతాపూర్వకంగా మన విన్నపములను దేవుని ఎదుట ఉంచినప్పుడు, సమస్త జ్ఞానమునకు మించిన దేవుని సమాధానం మన హృదయాలకు కావలి ఉంటుంది.',
      reflectionQuestion: 'ఈ రోజు మీ ఆందోళనను పారద్రోలడానికి మీరు దేవునికి ఏ విషయమై కృతజ్ఞతలు చెప్పగలరు?',
      prayer: 'ప్రభువైన యేసూ, నా చింతలను మీ శాంతికి బదులుగా సమర్పిస్తున్నాను. నా హృదయమునకు కావలి ఉండండి. ఆమేన్.',
      dailyAction: 'ఆందోళన వచ్చినప్పుడల్లా వెంటనే దేవునికి కృతజ్ఞతా ప్రార్థన చేయండి.',
    },
    hi: {
      title: 'रक्षा करने वाली शांति',
      verseRef: 'फिलिप्पियों 4:6-7',
      verseText: 'किसी भी बात की चिन्ता मत करो; परन्तु हर एक बात में तुम्हारे निवेदन, प्रार्थना और याचना के द्वारा धन्यवाद के साथ परमेश्वर के सम्मुख उपस्थित किए जाएं। तब परमेश्वर की शान्ति तुम्हारे हृदय और तुम्हारे विचारों को सुरक्षित रखेगी।',
      devotion: 'जब हम धन्यवाद के साथ प्रार्थना करते हैं, तो परमेश्वर की अलौकिक शांति हमारे मन की रक्षा करती है।',
      reflectionQuestion: 'आज चिंता दूर करने के लिए आप किस बात के लिए धन्यवाद दे सकते हैं?',
      prayer: 'प्रभु यीशु, अपनी शांति से मेरे हृदय की रक्षा करें। आमीन।',
      dailyAction: 'चिंता आने पर तुरंत धन्यवाद की प्रार्थना करें।',
    },
    ta: {
      title: 'பாதுகாக்கும் தேவ சமாதானம்',
      verseRef: 'பிலிப்பியர் 4:6-7',
      verseText: 'நீங்கள் ஒன்றுக்குங் கவலைப்படாமல், எல்லாவற்றையுங்குறித்து உங்கள் விண்ணப்பங்களை ஸ்தோத்திரத்தோடே கூடிய ஜெபத்தினாலும் வேண்டுதலினாலும் தேவனுக்குத் தெரியப்படுத்துங்கள். அப்பொழுது தேவ சமாதானம் உங்கள் இருதயங்களையும் சிந்தைகளையும் காத்துக்கொள்ளும்.',
      devotion: 'நன்றியறிதலோடு ஜெபிக்கும்போது தேவ சமாதானம் நம் சிந்தனைகளை பாதுகாக்கிறது.',
      reflectionQuestion: 'இன்று கவலையை நீக்க எதற்காக நன்றி சொல்லலாம்?',
      prayer: 'இயேசுவே, உமது சமாதானம் என் இருதயத்தை காக்கட்டும். ஆமென்.',
      dailyAction: 'கவலை வரும்போது உடனே நன்றி ஜெபம் செய்யுங்கள்.',
    },
    kn: {
      title: 'ರಕ್ಷಿಸುವ ದೇವರ ಸಮಾಧಾನ',
      verseRef: 'ಫಿಲಿಪ್ಪಿಯರಿಗೆ 4:6-7',
      verseText: 'ಯಾವ ವಿಷಯಕ್ಕೂ ಚಿಂತೆಮಾಡಬೇಡಿರಿ; ಕೃತಜ್ಞತಾಸ್ತುತಿಯಿಂದ ಪ್ರಾರ್ಥಿಸಿರಿ; ಆಗ ದೇವರ ಸಮಾಧಾನವು ನಿಮ್ಮ ಹೃದಯಗಳನ್ನು ಕಾಯುವುದು.',
      devotion: 'ಪ್ರಾರ್ಥನೆ ಮತ್ತು ಕೃತಜ್ಞತೆಯಿಂದ ಶಾಂತಿ ಸಿಗುತ್ತದೆ.',
      reflectionQuestion: 'ಯಾವ ವಿಷಯಕ್ಕಾಗಿ ಕೃತಜ್ಞತೆ ಸಲ್ಲಿಸುವಿರಿ?',
      prayer: 'ಯೇಸುವೇ, ನಿನ್ನ ಸಮಾಧಾನವನ್ನು ಕೊಡು. ಆಮೆನ್.',
      dailyAction: 'ಚಿಂತೆಯ ಬದಲು ಕೃತಜ್ಞತೆ ಸಲ್ಲಿಸಿರಿ.',
    },
    ml: {
      title: 'കാവൽനിൽക്കുന്ന സമാധാനം',
      verseRef: 'ഫിലിപ്പിയർ 4:6-7',
      verseText: 'ഒന്നിനെക്കുറിച്ചും വിചാരപ്പെടരുതു; സ്തോത്രത്തോടുകൂടെ അപേക്ഷകളെ ദൈവത്തോടു ബോധിപ്പിപ്പിൻ. ദൈവത്തിന്റെ സമാധാനം നിങ്ങളുടെ ഹൃദയങ്ങളെ കാക്കും.',
      devotion: 'പ്രാർത്ഥനയിലൂടെ ദൈവീക സമാധാനം നമ്മെ കാക്കുന്നു.',
      reflectionQuestion: 'ദൈവത്തിന് നന്ദി പറയാൻ കഴിയുന്ന കാര്യം എന്താണ്?',
      prayer: 'കർത്താവേ, അങ്ങയുടെ സമാധാനത്താൽ കാക്കണമേ. ആമേൻ.',
      dailyAction: 'നന്ദി നിറഞ്ഞ പ്രാർത്ഥന ചെയ്യുക.',
    },
    es: {
      title: 'La paz que protege',
      verseRef: 'Filipenses 4:6-7',
      verseText: 'Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios guardará vuestros corazones.',
      devotion: 'La paz de Dios hace guardia sobre nuestro corazón cuando oramos con gratitud.',
      reflectionQuestion: '¿Por qué bendición puedes dar gracias hoy?',
      prayer: 'Señor Jesús, guarda mi mente en Tu perfecta paz. Amén.',
      dailyAction: 'Convierte cada preocupación en una oración de gratitud.',
    },
    fr: {
      title: 'La paix qui garde le cœur',
      verseRef: 'Philippiens 4:6-7',
      verseText: 'Ne vous inquiétez de rien; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces. Et la paix de Dieu gardera vos cœurs.',
      devotion: 'La paix de Dieu monte la garde autour de nos cœurs lorsque nous prions avec reconnaissance.',
      reflectionQuestion: 'Pour quel bienfait pouvez-vous remercier Dieu maintenant?',
      prayer: 'Seigneur Jésus, garde mon cœur dans Ta paix divine. Amen.',
      dailyAction: 'Chassez l’inquiétude par une prière de reconnaissance.',
    },
    de: {
      title: 'Der Friede, der bewahrt',
      verseRef: 'Philipper 4:6-7',
      verseText: 'Sorget um nichts, sondern in allen Dingen lasset eure Bitten im Gebet und Flehen mit Danksagung vor Gott kundwerden! Und der Friede Gottes bewahre eure Herzen.',
      devotion: 'Gottes Friede bewahrt unsere Gedanken, wenn wir mit Dankbarkeit beten.',
      reflectionQuestion: 'Wofür kannst du Gott heute danken?',
      prayer: 'Herr Jesus, bewahre mein Herz in Deinem Frieden. Amen.',
      dailyAction: 'Bete mit Dank bei jeder Sorge.',
    },
    zh: {
      title: '保守人心的平安',
      verseRef: '腓立比书 4:6-7',
      verseText: '应当一无挂虑，只要凡事藉着祷告、祈求，和感谢，将你们所要的告诉神。神所赐出人意外的平安必在基督耶稣里保守你们的心怀意念。',
      devotion: '当我们带着感恩祷告时，神出人意外的平安必保守我们的心怀意念。',
      reflectionQuestion: '今天你可以为哪件恩典献上感恩？',
      prayer: '主耶稣，求祢赐下属天的平安保守我的心。阿们。',
      dailyAction: '以感恩的祷告代替忧虑。',
    },
  },

  // 3: Matthew 11:28-29
  3: {
    en: {
      title: 'Rest for the Weary Soul',
      verseRef: 'Matthew 11:28-29',
      verseText: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest. Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and ye shall find rest unto your souls.',
      devotion:
        'Weariness is not only physical; it touches the soul. Jesus offers Himself to us. Taking His yoke means walking in lockstep with the gentle Savior, where His grace carries the weight.',
      reflectionQuestion: 'What emotional or spiritual weight can you hand over to Jesus today?',
      prayer: 'Dear Jesus, I lay down my heavy burdens and receive Your gentle rest today. Amen.',
      dailyAction: 'Take a 10-minute quiet walk speaking candidly with Christ like a friend.',
    },
    te: {
      title: 'అలసిన ఆత్మకు దైవిక విశ్రాంతి',
      verseRef: 'మత్తయి 11:28-29',
      verseText: 'ప్రయాసపడి భారము మోసికొనుచున్న సమస్త జనులారా, నా యొద్దకు రండి; నేను మీకు విశ్రాంతి కలుగజేతును. నేను సాత్వికుడను దీనమనస్సు గలవాడను గనుక మీమీద నా కాడి ఎత్తికొని నాయొద్ద నేర్చుకొనుడి; అప్పుడు మీ ప్రాణములకు విశ్రాంతి దొరకును.',
      devotion:
        'అలసట కేవలం శారీరకమైనది మాత్రమే కాదు, అది ఆత్మను కూడా తాకుతుంది. యేసు మనకు తననే అనుగ్రహిస్తున్నాడు. ఆయన కాడిని ఎత్తుకోవడం అంటే ఆయన కృపపై ఆధారపడి నడవడమే.',
      reflectionQuestion: 'ఈ రోజు యేసు పాదాల చెంత మీరు విడిచిపెట్టవలసిన మానసిక భారం ఏమిటి?',
      prayer: 'ప్రియమైన యేసూ, నా భారములను మీ పాదాల యొద్ద ఉంచి మీ మధురమైన విశ్రాంతిని పొందుకొనుచున్నాను. ఆమేన్.',
      dailyAction: '10 నిమిషాలు ప్రశాంతంగా కూర్చుని యేసుతో సంభాషించండి.',
    },
    hi: {
      title: 'थके हुओं को विश्राम',
      verseRef: 'मत्ती 11:28-29',
      verseText: 'हे सब परिश्रम करनेवालो और बोझ से दबे हुए लोगो, मेरे पास आओ; मैं तुम्हें विश्राम दूंगा। मेरा जूआ अपने ऊपर उठा लो; और मुझसे सीखो; क्योंकि मैं कोमल और मन में नम्र हूँ: और तुम अपने जी में विश्राम पाओगे।',
      devotion: 'यीशु हमें अपने पास बुलाते हैं और हमारी आत्मा को अलौकिक विश्राम प्रदान करते हैं।',
      reflectionQuestion: 'आप कौन सा भारी बोझ आज यीशु को सौंप सकते हैं?',
      prayer: 'हे प्रभु यीशु, मैं अपने बोझ आपके चरणों में रखता हूँ। मुझे विश्राम दें। आमीन।',
      dailyAction: 'आज कुछ समय प्रभु के साथ शांति में बिताएं।',
    },
    ta: {
      title: 'இளைப்பாறுதல் தரும் இயேசு',
      verseRef: 'மத்தேயு 11:28-29',
      verseText: 'வருத்தப்பட்டுப் பாரஞ்சுமக்கிறவர்களே! நீங்கள் எல்லாரும் என்னிடத்தில் வாருங்கள்; நான் உங்களுக்கு இளைப்பாறுதல் தருவேன். நான் சாந்தமும் மனத்தாழ்மையுமாயிருக்கிறேன்; என் நுகத்தை உங்கள்மேல் ஏற்றுக்கொண்டு, என்னிடத்தில் கற்றுக்கொள்ளுங்கள்; அப்பொழுது உங்கள் ஆத்துமாக்களுக்கு இளைப்பாறுதல் கிடைக்கும்.',
      devotion: 'இயேசுவின் கிருபை நம் பாரங்களை சுமந்து நம் ஆத்துமாவுக்கு இளைப்பாறுதல் தருகிறது.',
      reflectionQuestion: 'இன்று இயேசுவிடம் நீங்கள் இறக்கி வைக்க வேண்டிய பாரம் என்ன?',
      prayer: 'இயேசுவே, என் பாரங்களை உமது பாதத்தில் வைக்கிறேன். இளைப்பாறுதல் தாரும். ஆமென்.',
      dailyAction: 'அமைதியாக இயேசுவோடு நேரம் செலவிடுங்கள்.',
    },
    kn: {
      title: 'ದಣಿದವರಿಗೆ ವಿಶ್ರಾಂತಿ',
      verseRef: 'ಮತ್ತಾಯ 11:28-29',
      verseText: 'ಕಷ್ಟಪಡುವವರೇ, ನನ್ನ ಬಳಿಗೆ ಬನ್ನಿರಿ; ನಾನು ನಿಮಗೆ ವಿಶ್ರಾಂತಿಕೊಡುವೆನು.',
      devotion: 'ಯೇಸು ನಮ್ಮ ಆತ್ಮಕ್ಕೆ ಶಾಂತಿ ಮತ್ತು ವಿಶ್ರಾಂತಿ ನೀಡುತ್ತಾನೆ.',
      reflectionQuestion: 'ಯಾವ ಭಾರವನ್ನು ಯೇಸುವಿಗೆ ಒಪ್ಪಿಸುವಿರಿ?',
      prayer: 'ಯೇಸುವೇ, ನನ್ನ ಭಾರವನ್ನು ನೀನು ಹೊತ್ತುಕೋ. ಆಮೆನ್.',
      dailyAction: 'ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.',
    },
    ml: {
      title: 'ആശ്വാസം നൽകുന്ന യേശു',
      verseRef: 'മത്തായി 11:28-29',
      verseText: 'അദ്ധ്വാനിക്കുന്നവരും ഭാരം ചുമക്കുന്നവരുമായുള്ളോരേ, എന്റെ അടുക്കൽ വരുവിൻ; ഞാൻ നിങ്ങളെ ആശ്വസിപ്പിക്കും.',
      devotion: 'യേശു നമ്മുടെ ഭാരങ്ങൾ ചുമക്കുന്നു.',
      reflectionQuestion: 'യേശുവിന് ഏൽപ്പിക്കേണ്ട ഭാരം എന്താണ്?',
      prayer: 'കർത്താവേ, എനിക്ക് ആശ്വാസം തരേണമേ. ആമേൻ.',
      dailyAction: 'ശാന്തമായി പ്രാർത്ഥിക്കുക.',
    },
    es: {
      title: 'Descanso para el alma',
      verseRef: 'Mateo 11:28-29',
      verseText: 'Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar. Llevad mi yugo sobre vosotros, y aprended de mí, que soy manso y humilde de corazón; y hallaréis descanso para vuestras almas.',
      devotion: 'Jesús nos ofrece descanso para el alma y Su gracia para llevar nuestras cargas.',
      reflectionQuestion: '¿Qué carga emocional puedes entregar a Jesús hoy?',
      prayer: 'Señor Jesús, vengo a Ti con mis cargas y recibo Tu descanso. Amén.',
      dailyAction: 'Toma 10 minutos de comunión íntima con Cristo.',
    },
    fr: {
      title: 'Repos pour l’âme',
      verseRef: 'Matthieu 11:28-29',
      verseText: 'Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos. Prenez mon joug sur vous et recevez mes instructions, car je suis doux et humble de cœur; et vous trouverez du repos pour vos âmes.',
      devotion: 'Jésus nous invite à déposer nos fardeaux et à recevoir Son doux repos.',
      reflectionQuestion: 'Quel poids pouvez-vous déposer aux pieds de Jésus?',
      prayer: 'Jésus, je dépose mes fardeaux à Tes pieds et reçois Ton repos. Amen.',
      dailyAction: 'Passez 10 minutes en tête-à-tête avec Jésus.',
    },
    de: {
      title: 'Ruhe für die Seele',
      verseRef: 'Matthäus 11:28-29',
      verseText: 'Kommet her zu mir alle, die ihr mühselig und beladen seid; ich will euch erquicken. Nehmet auf euch mein Joch und lernet von mir; denn ich bin sanftmütig und von Herzen demütig; so werdet ihr Ruhe finden für eure Seelen.',
      devotion: 'Jesus schenkt unserer Seele wahre Erquickung und Frieden.',
      reflectionQuestion: 'Welche Last kannst du heute Jesus übergeben?',
      prayer: 'Herr Jesus, schenke meiner Seele Deine Ruhe. Amen.',
      dailyAction: 'Verbringe 10 Minuten still mit Jesus.',
    },
    zh: {
      title: '心灵的安息',
      verseRef: '马太福音 11:28-29',
      verseText: '凡劳苦担重担的人可以到我这里来，我就使你们得安息。我心里柔和谦卑，你们当负我的轭，学我的样式；这样，你们心里就必得享安息。',
      devotion: '耶稣邀请我们将一切劳苦重担带到祂面前，祂必使我们心里得享安息。',
      reflectionQuestion: '今天有什么重担你可以卸给耶稣？',
      prayer: '主耶稣，我将重担卸给祢，领受祢所赐的安息。阿们。',
      dailyAction: '花10分钟安静亲近主。',
    },
  },
};

/**
 * Resolves a fully localized Daily Devotion item based on date and active Bible translation.
 */
export function getLocalizedDevotionForDate(
  date: Date = new Date(),
  translationId: string = 'KJV'
): DailyDevotionItem {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const dateStr = `${year}-${month}-${day}`;

  const startOfYear = new Date(year, 0, 1);
  const diffTime = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
  
  const totalDevotionsCount = Object.keys(MULTILINGUAL_DEVOTIONS_DB).length;
  const devotionIndex = dayOfYear % totalDevotionsCount;
  const langCode = getLanguageCodeFromTranslation(translationId);

  const devotionByLang = MULTILINGUAL_DEVOTIONS_DB[devotionIndex] || MULTILINGUAL_DEVOTIONS_DB[0];
  const localized = devotionByLang[langCode] || devotionByLang['en'] || MULTILINGUAL_DEVOTIONS_DB[0]['en'];

  // Book/chapter/verse mappings
  const bookMeta: Record<number, { bookId: string; chapter: number; verse: number }> = {
    0: { bookId: 'PSA', chapter: 46, verse: 10 },
    1: { bookId: 'PRO', chapter: 3, verse: 5 },
    2: { bookId: 'PHP', chapter: 4, verse: 6 },
    3: { bookId: 'MAT', chapter: 11, verse: 28 },
  };

  const meta = bookMeta[devotionIndex] || { bookId: 'PSA', chapter: 46, verse: 10 };
  const localizedBookName = getLocalizedBookName(meta.bookId, translationId);
  const localizedRef = `${localizedBookName} ${meta.chapter}:${meta.verse}`;

  const transInfo = getTranslationInfo(translationId);
  const transAbbr = transInfo ? transInfo.abbreviation : translationId;

  return {
    id: `devotion-${dateStr}-${langCode}`,
    date: dateStr,
    title: localized.title,
    verseReference: localized.verseRef || localizedRef,
    verseText: localized.verseText,
    verseTranslation: transAbbr,
    devotion: localized.devotion,
    reflectionQuestion: localized.reflectionQuestion,
    prayer: localized.prayer,
    dailyAction: localized.dailyAction,
    bookId: meta.bookId,
    chapter: meta.chapter,
    verse: meta.verse,
  };
}

/**
 * Resolves a fully localized Daily Scripture item based on date and active Bible translation.
 */
export function getLocalizedDailyScriptureForDate(
  date: Date = new Date(),
  translationId: string = 'KJV'
): DailyScriptureItem {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const dateStr = `${year}-${month}-${day}`;

  const startOfYear = new Date(year, 0, 1);
  const devotion = getLocalizedDevotionForDate(date, translationId);

  return {
    id: `ds-${dateStr}-${getLanguageCodeFromTranslation(translationId)}`,
    dateStr,
    verseText: devotion.verseText,
    reference: devotion.verseReference,
    bookId: devotion.bookId || 'PSA',
    chapter: devotion.chapter || 46,
    verse: devotion.verse || 10,
    translation: devotion.verseTranslation,
    understand: devotion.devotion,
    reflectQuestion: devotion.reflectionQuestion,
    guidedPrayer: devotion.prayer,
    practicalApplication: devotion.dailyAction,
  };
}
