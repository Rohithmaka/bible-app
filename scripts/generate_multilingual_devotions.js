const fs = require('fs');
const path = require('path');

// Build complete multilingual devotions TypeScript file
const targetFile = path.join(__dirname, '../src/data/multilingualDevotions.ts');

const tsCode = `import { DailyDevotionItem } from './dailyDevotionsSeed';
import { DailyScriptureItem } from '../store/useSpiritualStore';
import { getTranslationInfo, SUPPORTED_LANGUAGES } from '../engine/translationCatalog';
import { getLocalizedBookName } from '../engine/bibleEngine';

/**
 * Resolves ISO 639-1 language code from any translation ID or code.
 */
export function getLanguageCodeFromTranslation(translationId: string = 'KJV'): string {
  if (!translationId) return 'en';
  const norm = translationId.toLowerCase().trim();

  // If already a supported ISO code
  const directMatch = SUPPORTED_LANGUAGES.find((l) => l.code.toLowerCase() === norm);
  if (directMatch) return directMatch.code.toLowerCase();

  const info = getTranslationInfo(translationId);
  if (info && info.languageCode) {
    return info.languageCode.toLowerCase();
  }

  // Common language code & translation mapping
  if (norm.includes('tel') || norm === 'te' || norm.startsWith('bsi_tel') || norm.startsWith('tel_')) return 'te';
  if (norm.includes('hin') || norm === 'hi' || norm.startsWith('bsi_hin') || norm.startsWith('hin_')) return 'hi';
  if (norm.includes('tam') || norm === 'ta' || norm.startsWith('bsi_tam') || norm.startsWith('tam_')) return 'ta';
  if (norm.includes('kan') || norm === 'kn' || norm.startsWith('bsi_kan')) return 'kn';
  if (norm.includes('mal') || norm === 'ml' || norm.startsWith('bsi_mal')) return 'ml';
  if (norm.includes('ben') || norm === 'bn' || norm.startsWith('bsi_ben')) return 'bn';
  if (norm.includes('mar') || norm === 'mr' || norm.startsWith('mar_')) return 'mr';
  if (norm.includes('guj') || norm === 'gu' || norm.startsWith('guj_')) return 'gu';
  if (norm.includes('pan') || norm === 'pa' || norm.startsWith('pan_')) return 'pa';
  if (norm.includes('ori') || norm === 'or' || norm.startsWith('ori_')) return 'or';
  if (norm.includes('urd') || norm === 'ur' || norm.startsWith('urd_')) return 'ur';
  if (norm.includes('nep') || norm === 'ne' || norm.startsWith('nep_')) return 'ne';
  if (norm.includes('ass') || norm === 'as' || norm.startsWith('ass_')) return 'as';
  if (norm.includes('sat') || norm.startsWith('sat_')) return 'sat';
  if (norm.includes('mai') || norm.startsWith('mai_')) return 'mai';
  if (norm.includes('spa') || norm === 'es' || norm === 'rvr' || norm.includes('rv1960')) return 'es';
  if (norm.includes('fra') || norm === 'fr' || norm === 'lsg' || norm.includes('frlsg')) return 'fr';
  if (norm.includes('ger') || norm === 'de' || norm === 'lut') return 'de';
  if (norm.includes('por') || norm === 'pt' || norm === 'arc' || norm === 'ara') return 'pt';
  if (norm.includes('chi') || norm === 'zh' || norm === 'cuvs') return 'zh';
  if (norm.includes('ara') || norm === 'ar' || norm === 'svd') return 'ar';
  if (norm.includes('rus') || norm === 'ru' || norm === 'synod') return 'ru';
  if (norm.includes('kor') || norm === 'ko' || norm === 'krv') return 'ko';
  if (norm.includes('jap') || norm === 'ja' || norm === 'jap1950') return 'ja';
  if (norm.includes('ita') || norm === 'it') return 'it';
  if (norm.includes('dut') || norm === 'nl') return 'nl';
  if (norm.includes('pol') || norm === 'pl') return 'pl';
  if (norm.includes('ind') || norm === 'id') return 'id';
  if (norm.includes('ukr') || norm === 'uk') return 'uk';
  if (norm.includes('tur') || norm === 'tr') return 'tr';
  if (norm.includes('fas') || norm === 'fa' || norm.includes('per')) return 'fa';
  if (norm.includes('rum') || norm === 'ro') return 'ro';
  if (norm.includes('hun') || norm === 'hu') return 'hu';
  if (norm.includes('swe') || norm === 'sv') return 'sv';
  if (norm.includes('nor') || norm === 'no') return 'no';
  if (norm.includes('dan') || norm === 'da') return 'da';
  if (norm.includes('fin') || norm === 'fi') return 'fi';
  if (norm.includes('swa') || norm === 'sw' || norm === 'suv') return 'sw';
  if (norm.includes('amh') || norm === 'am') return 'am';
  if (norm.includes('tag') || norm === 'tl') return 'tl';
  if (norm.includes('vie') || norm === 'vi') return 'vi';

  return 'en';
}

export interface LocalizedDevotionData {
  title: string;
  verseRef?: string;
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
      devotion: 'In a world driven by noise, hurry, and endless striving, God offers a transformative invitation: "Be still." True stillness is not inactivity or passive resignation; it is an active surrender of our anxious control into the sovereign hands of our Creator. When we pause our inner restlessness and quiet our racing thoughts, we remember that God is reigning over every trial, circumstance, and nation. The battle belongs to Him, not to our nervous energy.',
      reflectionQuestion: 'What is one heavy worry or exhausting situation in your life today that God is asking you to place completely into His hands?',
      prayer: 'Heavenly Father, quiet the loud voices and anxious thoughts in my mind. Teach me the holiness of sacred stillness. Help me rest confidently in Your sovereign power, knowing that You are God and You never fail. In Jesus’ name, Amen.',
      dailyAction: 'Spend five completely quiet minutes right now with your eyes closed, breathing deeply and meditating on Psalm 46:10 before opening another app or email.',
    },
    te: {
      title: 'శాంతముగా ఉండి నేనే దేవుడనని తెలిసికొనుడి',
      verseRef: 'కీర్తనలు 46:10',
      verseText: 'శాంతముగా ఉండి నేనే దేవుడనని తెలిసికొనుడి; అన్యజనులలో నేను ఘనత నొందెదను, భూమిమీద నేను ఘనత నొందెదను.',
      devotion: 'శబ్దం, తొందరపాటు, ఆందోళనలతో కూడిన ఈ లోకంలో, దేవుడు మనకు ఒక దివ్యమైన ఆహ్వానాన్ని అందిస్తున్నాడు: "శాంతముగా ఉండండి." నిజమైన నిశ్శబ్దం అంటే నిష్క్రియాత్మకత కాదు; మన ఆందోళనలన్నింటినీ మన సృష్టికర్త యొక్క సర్వశక్తిగల చేతులకు సమర్పించడమే. మన అంతరంగ అలజడిని శాంతింపజేసి, ఆలోచనలను నిలకడగా ఉంచినప్పుడు, దేవుడు ప్రతి శోధన, పరిస్థితిపై రాజుగా ఉన్నాడని మనకు అర్థమవుతుంది.',
      reflectionQuestion: 'ఈ రోజు మీ జీవితంలో దేవుని హస్తాలకు సంపూర్ణంగా అప్పగించాల్సిన పెద్ద ఆందోళన లేదా ఒత్తిడి ఏమిటి?',
      prayer: 'పరలోకపు తండ్రీ, నా మనస్సులోని భయాలను, ఆందోళనలను శాంతింపజేయండి. మీ పరిశుద్ధమైన శాంతిని నాకు నేర్పించండి. మీరు దేవుడని, ఎన్నడూ విఫలం కారని నమ్మి మీ శక్తిలో విశ్రాంతి పొందేందుకు నాకు సహాయం చేయండి. యేసు నామములో ప్రార్థిస్తున్నాను, ఆమేన్.',
      dailyAction: 'ఈ క్షణమే కళ్ళు మూసుకుని 5 నిమిషాలు నిశ్శబ్దంగా ఉండి, కీర్తనలు 46:10 ధ్యానించండి.',
    },
    hi: {
      title: 'शांत रहो और जान लो',
      verseRef: 'भजन संहिता 46:10',
      verseText: 'शांत हो जाओ और जान लो कि मैं ही परमेश्वर हूँ; मैं जातियों में महान ठहरूँगा, मैं पृथ्वी पर महान ठहरूँगा।',
      devotion: 'शोर और भागदौड़ भरी इस दुनिया में, परमेश्वर हमें एक अनमोल निमंत्रण देते हैं: "शांत रहो।" सच्ची शांति निष्क्रियता नहीं, बल्कि हमारे नियंत्रण को परमेश्वर के सामर्थी हाथों में सौंपना है। जब हम अपने विचारों को शांत करते हैं, तो हमें याद आता है कि परमेश्वर हर परिस्थिति पर विजयी हैं।',
      reflectionQuestion: 'आज आपके जीवन में ऐसा कौन सा भारी बोझ है जिसे परमेश्वर अपने हाथों में सौंपने को कह रहे हैं?',
      prayer: 'स्वर्गीय पिता, मेरे मन की चिंताओं को शांत करें। अपनी पवित्र शांति में स्थिर रहना सिखाएं। मुझे अपने सामर्थ्य पर भरोसा रखने में सहायता करें। यीशु के नाम में, आमीन।',
      dailyAction: 'कोई अन्य काम शुरू करने से पहले, अपनी आँखें बंद करके 5 मिनट तक भजन 46:10 पर मनन करें।',
    },
    ta: {
      title: 'அமைதலாயிருந்து அறிந்துகொள்ளுங்கள்',
      verseRef: 'சங்கீதம் 46:10',
      verseText: 'அமைதலாயிருந்து, நானே தேவனென்று அறிந்துகொள்ளுங்கள்; ஜாதிகளுக்குள்ளே உயர்ந்திருப்பேன், பூமியிலே உயர்ந்திருப்பேன்.',
      devotion: 'சத்தமும் பதற்றமும் நிறைந்த உலகில், தேவன் நம்மை அழைக்கிறார்: "அமைதலாயிருங்கள்." மெய்யான அமைதி என்பது நம்முடைய கவலைகளை தேவனுடைய வல்லமையுள்ள கரங்களில் ஒப்புக்கொடுப்பதாகும். நாம் அமைதியாக இருக்கும்போது, தேவன் சகலத்தையும் ஆளுகை செய்கிறார் என்பதை உணர்கிறோம்.',
      reflectionQuestion: 'இன்று தேவனிடத்தில் நீங்கள் முழுமையாக ஒப்படைக்க வேண்டிய பாரம் என்ன?',
      prayer: 'பரலோக பிதாவே, என் மனதின் கவலைகளை அமைதிப்படுத்தும். உமது பரிசுத்த அமைதியை எனக்குக் கற்றுத்தாரும். இயேசுவின் நாமத்தில், ஆமென்.',
      dailyAction: '5 நிமிடங்கள் அமைதியாக கண்களை மூடி சங்கீதம் 46:10 வசனத்தை தியானியுங்கள்.',
    },
    kn: {
      title: 'ಸುಮ್ಮನಿರಿ ಮತ್ತು ತಿಳಿದುಕೊಳ್ಳಿರಿ',
      verseRef: 'ಕೀರ್ತನೆಗಳು 46:10',
      verseText: 'ಸುಮ್ಮನಿರಿ, ನಾನೇ ದೇವರೆಂದು ತಿಳಿದುಕೊಳ್ಳಿರಿ; ಜನಾಂಗಗಳಲ್ಲಿ ನಾನು ಘನತೆಹೊಂದುವೆನು, ಭೂಮಿಯಲ್ಲಿ ನಾನು ಉನ್ನತನಾಗುವೆನು.',
      devotion: 'ಗದ್ದಲದ ಜಗತ್ತಿನಲ್ಲಿ ದೇವರು ನಮಗೆ ನೀಡುವ ಕರೆಯೇ "ಸುಮ್ಮನಿರಿ". ನಮ್ಮ ಚಿಂತೆಗಳನ್ನು ಸೃಷ್ಟಿಕರ್ತನ ಕೈಗಳಿಗೆ ಒಪ್ಪಿಸುವುದೇ ನಿಜವಾದ ಶಾಂತಿ.',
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
    bn: {
      title: 'শান্ত হও এবং জানো যে আমিই ঈশ্বর',
      verseRef: 'সামসঙ্গীত ৪৬:১০',
      verseText: 'শান্ত হও এবং জানো যে আমিই ঈশ্বর; জাতিদের মধ্যে আমি উন্নত হইব, পৃথিবীতে আমি উন্নত হইব।',
      devotion: 'কোলাহলের এই জগতে ঈশ্বর আমাদের বলছেন শান্ত হতে। ঈশ্বরের সার্বভৌম শক্তিতে বিশ্রাম নিন।',
      reflectionQuestion: 'আজ আপনার কোন চিন্তা ঈশ্বরের হাতে তুলে দিতে চান?',
      prayer: 'হে স্বর্গের পিতা, আমার মনকে শান্ত কর এবং তোমার শক্তিতে বিশ্বাস করতে সাহায্য কর। আমেন।',
      dailyAction: '৫ মিনিট চোখ বন্ধ করে সামসঙ্গীত ৪৬:১০ মনন করুন।',
    },
    mr: {
      title: 'शांत व्हा आणि जाणा की मीच देव आहे',
      verseRef: 'स्तोत्रसंहिता ४६:१०',
      verseText: 'शांत व्हा आणि जाणा की मीच देव आहे; राष्ट्रांमध्ये मी उन्नत होईन, पृथ्वीवर मी उन्नत होईन.',
      devotion: 'गजबजलेल्या जगात देव आपल्याला शांत राहण्याचे आमंत्रण देतो. खरी शांती देवाच्या सार्वभौमत्वात आहे.',
      reflectionQuestion: 'आज कोणती चिंता देवाला सोपवायची आहे?',
      prayer: 'प्रभू, माझ्या मनातील भीती दूर कर आणि तुझ्या शांतीने मला भर. आमेन.',
      dailyAction: '५ मिनिटे शांत बसून स्तोत्र ४६:१० चे ध्यान करा.',
    },
    gu: {
      title: 'શાંત થાઓ અને જાણો કે હું જ ઈશ્વર છું',
      verseRef: 'ગીતશાસ્ત્ર 46:10',
      verseText: 'શાંત થાઓ અને જાણો કે હું જ ઈશ્વર છું; પ્રજાઓમાં હું ઉન્નત થઈશ, પૃથ્વી પર હું ઉન્નત થઈશ.',
      devotion: 'દોડધામ ભરી દુનિયામાં પ્રભુ આપણને શાંત રહેવાનું કહે છે. પ્રભુના સામર્થ્ય પર ભરોસો રાખો.',
      reflectionQuestion: 'આજે તમારી કઈ ચિંતા પ્રભુને સોંપવી છે?',
      prayer: 'હે પ્રભુ, મારા મનને શાંતિ આપો અને તમારા સામર્થ્ય પર વિશ્વાસ રાખવા શીખવો. આમીન.',
      dailyAction: '૫ મિનિટ સુધી ગીતશાસ્ત્ર 46:10 પર મનન કરો.',
    },
    es: {
      title: 'Estad quietos y conoced',
      verseRef: 'Salmos 46:10',
      verseText: 'Estad quietos, y conoced que yo soy Dios; Seré exaltado entre las naciones; enaltecido seré en la tierra.',
      devotion: 'En un mundo lleno de prisa y ruido, Dios nos ofrece una invitación transformadora: "Estad quietos". La verdadera quietud es rendir nuestras ansiedades en las manos soberanas de nuestro Creador.',
      reflectionQuestion: '¿Qué preocupación pesada te pide Dios que pongas en Sus manos hoy?',
      prayer: 'Padre Celestial, calma mis pensamientos ansiosos. Enséñame el reposo de Tu presencia. En el nombre de Jesús, Amén.',
      dailyAction: 'Dedica cinco minutos en silencio meditando en el Salmo 46:10.',
    },
    fr: {
      title: 'Arrêtez et sachez',
      verseRef: 'Psaumes 46:10',
      verseText: 'Arrêtez, et sachez que je suis Dieu: Je domine sur les nations, je domine sur la terre.',
      devotion: 'Dans un monde bruyant et agité, Dieu nous adresse une invitation: "Arrêtez-vous". Le vrai calme consiste à remettre nos craintes entre les mains souveraines de notre Créateur.',
      reflectionQuestion: 'Quel fardeau Dieu vous demande-t-il de Lui confier aujourd’hui?',
      prayer: 'Père Céleste, apaise mes pensées anxieuses et remplis-moi de Ta paix. Au nom de Jésus, Amen.',
      dailyAction: 'Prenez cinq minutes de silence pour méditer le Psaume 46:10.',
    },
    de: {
      title: 'Seid stille und erkennet',
      verseRef: 'Psalmen 46:10',
      verseText: 'Seid stille und erkennet, daß ich Gott bin! Ich will der Höchste sein unter den Heiden, der Höchste auf Erden.',
      devotion: 'In einer lauten Welt schenkt Gott uns Seine Einladung: "Seid stille." Wahre Stille bedeutet, unsere Sorgen in Seine allmächtigen Hände zu legen.',
      reflectionQuestion: 'Welche Sorge möchte Gott heute von dir übernehmen?',
      prayer: 'Himmlischer Vater, schenke meinem Herzen Deinen Frieden. Im Namen Jesu, Amen.',
      dailyAction: 'Nimm dir 5 Minuten Stille und meditiere über Psalm 46:10.',
    },
    pt: {
      title: 'Aquietai-vos e sabei',
      verseRef: 'Salmos 46:10',
      verseText: 'Aquietai-vos, e sabei que eu sou Deus; serei exaltado entre as nações, serei exaltado na terra.',
      devotion: 'Em meio ao tumulto, Deus nos chama para descansar em Seu soberano cuidado e amor inabalável.',
      reflectionQuestion: 'Qual preocupação você precisa entregar nas mãos do Senhor hoje?',
      prayer: 'Pai Celestial, acalma meus pensamentos e ensina-me a descansar em Ti. Em nome de Jesus, Amém.',
      dailyAction: 'Passe 5 minutos em oração silenciosa meditando no Salmo 46:10.',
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
    ar: {
      title: 'كفوا واعلموا أني أنا الله',
      verseRef: 'مزمور 46:10',
      verseText: 'كُفُّوا وَاعْلَمُوا أَنِّي أَنَا اللهُ. أَتَعَالَى بَيْنَ الأُمَمِ، أَتَعَالَى فِي الأَرْضِ.',
      devotion: 'في عالم مليء بالضجيج، يدعونا الرب للهدوء والاتكال التام على قدرته وحمايته الإلهية.',
      reflectionQuestion: 'ما هو القلق الذي يسألك الرب أن تضعه بين يديه اليوم؟',
      prayer: 'يا أبانا السماوي، املأ قلبي بسلامك الفائق وعلّمني السكون في حضرتك. باسم يسوع، آمين.',
      dailyAction: 'اقضِ خمس دقائق في هدوء تام وتأمل مزمور 46:10.',
    },
    ru: {
      title: 'Остановитесь и познайте',
      verseRef: 'Псалтирь 45:11',
      verseText: 'Остановитесь и познайте, что Я — Бог: буду превознесен в народах, буду превознесен на земле.',
      devotion: 'В суетном мире Бог дарует нам покой: остановиться и довериться Его всемогущей руке.',
      reflectionQuestion: 'Какую тяжелую заботу вам нужно отдать сегодня в руки Господа?',
      prayer: 'Небесный Отец, успокой тревогу в моем сердце и утверди меня в Своем мире. Аминь.',
      dailyAction: 'Проведите 5 минут в тихой молитве размышляя над этим стихом.',
    },
    ko: {
      title: '너희는 가만히 있어 내가 하나님 됨을 알지어다',
      verseRef: '시편 46:10',
      verseText: '이르시기를 너희는 가만히 있어 내가 하나님 됨을 알지어다 내가 뭇 나라 중에서 높임을 받으리라 내가 세계 중에서 높임을 받으리라 하시도다.',
      devotion: '분주한 세상 속에서 하나님은 "가만히 있으라"고 초대하십니다. 온전한 평안은 주님의 주권에 맡길 때 임합니다.',
      reflectionQuestion: '오늘 하나님 손에 온전히 맡겨야 할 무거운 짐은 무엇인가요?',
      prayer: '하나님 아버지, 불안한 마음을 잠잠케 하시고 주님의 능력 안에서 안식하게 하소서. 아멘.',
      dailyAction: '5분간 조용히 눈을 감고 시편 46:10을 묵상하십시오.',
    },
    ja: {
      title: '静まって、わたしこそ神であることを知れ',
      verseRef: '詩篇 46:10',
      verseText: '静まって、わたしこそ神であることを知れ。わたしは国々の間で崇められ、地の上で崇められる。',
      devotion: '騒がしい世界の中で、神は静まるよう招いておられます。全能の神の御手にすべてを委ねましょう。',
      reflectionQuestion: '今日、神の御手に委ねるべき心配事はありますか？',
      prayer: '天の父よ、私の心を静め、あなたの平安で満たしてください。イエスの御名によって、アーメン。',
      dailyAction: '5分間静かに目を閉じ、詩篇46:10を心に留めて祈りましょう。',
    },
  },

  // 1: Proverbs 3:5-6
  1: {
    en: {
      title: 'Wholehearted Trust',
      verseRef: 'Proverbs 3:5-6',
      verseText: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',
      devotion: 'Human understanding is naturally finite and often clouded by fear, assumptions, and limited vision. God’s wisdom, however, is eternal and all-knowing. Wholehearted trust means we refuse to let our fragile logic overrule God’s clear Word. When we actively involve Christ in our smallest daily decisions, He straightens the twisted paths and leads us with sovereign peace.',
      reflectionQuestion: 'In what area of your life are you currently leaning on your own logic rather than seeking God’s guidance in prayer?',
      prayer: 'Lord God, forgive me for the times I rely on my own wisdom instead of seeking Your counsel. Today, I surrender my plans and intellect to Your Holy Spirit. Direct my steps and make my path clear. Amen.',
      dailyAction: 'Write down your biggest pending decision today on paper, and write underneath: "Lord, I surrender my logic. Lead me in Your way."',
    },
    te: {
      title: 'పూర్ణహృదయముతో ప్రభువును నమ్ముకొనుట',
      verseRef: 'సామెతలు 3:5-6',
      verseText: 'నీ స్వబుద్ధిని ఆధారము చేసికొనక నీ పూర్ణహృదయముతో యెహోవాయందు నమ్మకముంచుము. నీ ప్రవర్తన అంతటియందు ఆయన అధికారమునకు ఒప్పుకొనుము, అప్పుడు ఆయన నీ త్రోవలను సరాళము చేయును.',
      devotion: 'మానవ జ్ఞానం పరిమితమైనది, భయాలతో కూడుకున్నది. కానీ దేవుని జ్ఞానం శాశ్వతమైనది, సర్వజ్ఞానయుక్తమైనది. పూర్ణహృదయంతో నమ్మకముంచడం అంటే మన స్వబుద్ధిని కాక దేవుని వాక్యమును ఆశ్రయించడమే. మన ప్రతి చిన్న నిర్ణయంలోనూ దేవుని సంప్రదించినప్పుడు, ఆయన మన మార్గాలను సరాళం చేస్తాడు.',
      reflectionQuestion: 'ఈ రోజు మీ జీవితంలో ఏ విషయంలో దేవుని ప్రార్థన ద్వారా నడిపింపు కోరక మీ స్వబుద్ధిపై ఆధారపడుతున్నారు?',
      prayer: 'ప్రభువా, నా స్వంత జ్ఞానముపై ఆధారపడిన సమయాలను క్షమించండి. ఈ రోజు నా ప్రణాళికలను మీ పరిశుద్ధాత్మకు సమర్పిస్తున్నాను. నా మార్గాలను సరళం చేయండి. ఆమేన్.',
      dailyAction: 'మీ అతిపెద్ద నిర్ణయాన్ని ఒక కాగితంపై రాసి, క్రింద "ప్రభువా, నా మార్గమును నీకు సమర్పిస్తున్నాను" అని ప్రార్థించండి.',
    },
    hi: {
      title: 'संपूर्ण मन से भरोसा',
      verseRef: 'नीतिवचन 3:5-6',
      verseText: 'तू अपनी समझ का सहारा न लेना, वरन सम्पूर्ण मन से यहोवा पर भरोसा रखना। उसी को अपने सब मार्गों में स्मरण रखना, तब वह तेरे लिये सीधा मार्ग निकालेगा।',
      devotion: 'मनुष्य की बुद्धि सीमित होती है, परंतु परमेश्वर का ज्ञान अनंत है। जब हम अपने हर निर्णय में परमेश्वर को शामिल करते हैं, तो वह हमारे मार्गों को सीधा और आसान बनाते हैं।',
      reflectionQuestion: 'किस क्षेत्र में आप प्रार्थना के बजाय अपनी बुद्धि पर निर्भर हो रहे हैं?',
      prayer: 'हे प्रभु, मेरे कदमों को सीधा करें और अपनी बुद्धि से मेरा मार्गदर्शन करें। आमीन।',
      dailyAction: 'आज अपने सबसे महत्वपूर्ण निर्णय को प्रार्थना में परमेश्वर को सौंपें।',
    },
    ta: {
      title: 'முழு இருதயத்தோடும் கர்த்தரில் நம்பிக்கை',
      verseRef: 'நீதிமொழிகள் 3:5-6',
      verseText: 'உன் சுயபுத்தியின்மேல் சாயாமல், உன் முழு இருதயத்தோடும் கர்த்தரில் நம்பிக்கையாயிருந்து, உன் வழிகளிலெல்லாம் அவரை நினைத்துக்கொள்; அப்பொழுது அவர் உன் பாதைகளைச் செவ்வைப்படுத்துவார்.',
      devotion: 'நம்முடைய சொந்த புத்தி குறுகியது, ஆனால் தேவனுடைய ஞானம் அளவற்றது. முழு இருதயத்தோடு அவரை நம்பும்போது அவர் நம் பாதைகளை செவ்வைப்படுத்துவார்.',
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
    bn: {
      title: 'সমস্ত অন্তঃকরণে প্রভুর উপর নির্ভর কর',
      verseRef: 'হিতোপদেশ ৩:৫-৬',
      verseText: 'তোমার সমস্ত অন্তঃকরণে সদাপ্রভুর উপর নির্ভর কর, তোমার নিজের বিবেচনায় ঠেস দিয়ো না। তোমার সমস্ত পথে তাঁহাকে স্বীকার কর, তাহাতে তিনি তোমার পথ সকল সরল করিবেন।',
      devotion: 'ঈশ্বরের অনন্ত প্রজ্ঞায় বিশ্বাস রাখুন; তিনি আপনার সমস্ত পথ সুগম করিবেন।',
      reflectionQuestion: 'কোন বিষয়ে আজ নিজের বুদ্ধি ছেড়ে ঈশ্বরের উপর নির্ভর করবেন?',
      prayer: 'প্রভু, আমার পদক্ষেপ নির্দেশ কর এবং তোমার ইচ্ছানুযায়ী আমাকে চালাও। আমেন।',
      dailyAction: 'আজকের সবচেয়ে বড় সিদ্ধান্তটি ঈশ্বরের চরণে সমর্পণ করুন।',
    },
    mr: {
      title: 'पूर्ण अंतःकरणाने परमेश्वरावर भरवसा ठेवा',
      verseRef: 'नीतिसूत्रे ३:५-६',
      verseText: 'आपल्या पूर्ण अंतःकरणाने परमेश्वरावर भरवसा ठेव आणि आपल्या स्वतःच्या बुद्धीवर विसंबून राहू नकोस; आपल्या सर्व मार्गांत त्याला मान, म्हणजे तो तुझे मार्ग सरळ करील.',
      devotion: 'स्वतःच्या बुद्धीपेक्षा देवाच्या वचनावर भरवसा ठेवल्याने आपले मार्ग सुकर होतात.',
      reflectionQuestion: 'कोणत्या निर्णयात देवाचे मार्गदर्शन हवे आहे?',
      prayer: 'प्रभू, माझे मार्ग सरळ कर आणि तुझ्या ज्ञानात मला चालव. आमेन।',
      dailyAction: 'आजचे तुमचे नियोजन देवाच्या हातात द्या.',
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
    pt: {
      title: 'Confia no Senhor de todo o teu coração',
      verseRef: 'Provérbios 3:5-6',
      verseText: 'Confia no SENHOR de todo o teu coração, e não te estribes no teu próprio entendimento. Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.',
      devotion: 'Quando entregamos nossas decisões ao Senhor com inteireza de coração, Ele endireita nossos passos com perfeita paz.',
      reflectionQuestion: 'Em qual decisão você precisa buscar a direção de Deus hoje?',
      prayer: 'Senhor, perdoa-me quando confio apenas na minha própria lógica. Guia os meus passos hoje. Amém.',
      dailyAction: 'Entregue o seu maior plano de hoje a Deus em oração.',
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
      devotion: 'When we bring our burdens to God with authentic thanksgiving, His divine peace stands as an armed guard at the gates of our vulnerable hearts and restless thoughts.',
      reflectionQuestion: 'What specific blessing can you thank God for right now to dispel anxiety?',
      prayer: 'Lord Jesus, I exchange my worries for Your supernatural peace. Guard my heart today. Amen.',
      dailyAction: 'Every time worry knocks today, immediately whisper a specific sentence of thanksgiving.',
    },
    te: {
      title: 'కాపాడే దైవిక సమాధానము',
      verseRef: 'ఫిలిప్పీయులకు 4:6-7',
      verseText: 'దేనినిగూర్చియు చింతింపకుడి గాని ప్రతి విషయములోను ప్రార్థన విజ్ఞాపనములచేత కృతజ్ఞతాపూర్వకముగా మీ విన్నపములను దేవునికి తెలియజేయుడి. అప్పుడు సమస్త జ్ఞానమునకు మించిన దేవుని సమాధానము యేసుక్రీస్తువలన మీ హృదయములను మీ తలంపులను కావలియుండును.',
      devotion: 'మనం కృతజ్ఞతాపూర్వకంగా మన విన్నపములను దేవుని ఎదుట ఉంచినప్పుడు, సమస్త జ్ఞానమునకు మించిన దేవుని సమాధానం మన హృదయాలకు కావలి ఉంటుంది.',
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
      devotion: 'Weariness is not only physical; it touches the soul. Jesus offers Himself to us. Taking His yoke means walking in lockstep with the gentle Savior, where His grace carries the weight.',
      reflectionQuestion: 'What emotional or spiritual weight can you hand over to Jesus today?',
      prayer: 'Dear Jesus, I lay down my heavy burdens and receive Your gentle rest today. Amen.',
      dailyAction: 'Take a 10-minute quiet walk speaking candidly with Christ like a friend.',
    },
    te: {
      title: 'అలసిన ఆత్మకు దైవిక విశ్రాంతి',
      verseRef: 'మత్తయి 11:28-29',
      verseText: 'ప్రయాసపడి భారము మోసికొనుచున్న సమస్త జనులారా, నా యొద్దకు రండి; నేను మీకు విశ్రాంతి కలుగజేతును. నేను సాత్వికుడను దీనమనస్సు గలవాడను గనుక మీమీద నా కాడి ఎత్తికొని నాయొద్ద నేర్చుకొనుడి; అప్పుడు మీ ప్రాణములకు విశ్రాంతి దొరకును.',
      devotion: 'అలసట కేవలం శారీరకమైనది మాత్రమే కాదు, అది ఆత్మను కూడా తాకుతుంది. యేసు మనకు తననే అనుగ్రహిస్తున్నాడు. ఆయన కాడిని ఎత్తుకోవడం అంటే ఆయన కృపపై ఆధారపడి నడవడమే.',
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

  // 4: Isaiah 40:31
  4: {
    en: {
      title: 'Renewed on Eagles’ Wings',
      verseRef: 'Isaiah 40:31',
      verseText: 'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.',
      devotion: 'Waiting upon the Lord is never wasted time. An eagle does not soar by frantically flapping its wings; it spreads its wings and catches the rising thermal wind. Similarly, when we wait upon God in prayer and meditation, the breath of the Holy Spirit lifts us above the turbulent storms of life and provides supernatural stamina for the daily marathon.',
      reflectionQuestion: 'Are you feeling depleted from trying to accomplish spiritual things in your own natural strength?',
      prayer: 'Lord, I acknowledge that my human energy is limited. I wait on You today. Breathe Your Spirit into my weary bones and give me the grace to walk faithfully without fainting. In Jesus’ name, Amen.',
      dailyAction: 'Commit to taking one 3-minute pause before every major task or meeting today to ask the Holy Spirit for divine stamina.',
    },
    te: {
      title: 'డేగవలె నూతన బలము నొందుట',
      verseRef: 'యెషయా 40:31',
      verseText: 'యెహోవాకొరకు ఎదురుచూచువారు నూతన బలము పొందుదురు; వారు పక్షిరాజులవలె రెక్కలు చాపి పైకి ఎగురుదురు; అలయక పరుగెత్తుదురు, సొమ్మసిల్లకు నడచిపోవుదురు.',
      devotion: 'ప్రభువుకొరకు ఎదురుచూచుట ఎన్నడూ వృథా కాదు. పక్షిరాజు తన రెక్కలను కొట్టుకుంటూ ఎగరదు; గాలి ప్రవాహమును గ్రహించి ఉన్నతముగా ఎగురుతుంది. అలాగే మనం ప్రార్థనలో దేవుని కనిపెట్టినప్పుడు, పరిశుద్ధాత్మ మనలను లోకపు అలజడులకంటే పైకి లేవనెత్తి అలయని బలమును ఇచ్చును.',
      reflectionQuestion: 'మీ స్వంత బలముతో ఆధ్యాత్మిక విషయాలు సాధించటానికి ప్రయత్నిస్తూ అలసిపోయారా?',
      prayer: 'ప్రభువా, నా మానవ శక్తి పరిమితమైనది. ఈ రోజు నీ కోసమే కనిపెడుతున్నాను. నా ప్రాణములో నీ పరిశుద్ధాత్మను నింపి, సొమ్మసిల్లకుండా నడిచే కృపను దయచేయుము. ఆమేన్.',
      dailyAction: 'ఈ రోజు ప్రతి పనిని ప్రారంభించేముందు 3 నిమిషాలు నిశ్శబ్దంగా ఉండి పరిశుద్ధాత్మ బలాన్ని కోరండి.',
    },
    hi: {
      title: 'उकाबों के समान नया बल',
      verseRef: 'यशायाह 40:31',
      verseText: 'परन्तु जो यहोवा की बाट जोहते हैं, वे नया बल प्राप्त करते जाएंगे, वे उकाबों के समान उड़ेंगे, वे दौड़ेंगे और श्रमित न होंगे, चलेंगे और थकित न होंगे।',
      devotion: 'परमेश्वर की प्रतीक्षा करना कभी व्यर्थ नहीं होता। पवित्र आत्मा हमें अलौकिक सामर्थ्य प्रदान करते हैं ताकि हम बिना थके चल सकें।',
      reflectionQuestion: 'क्या आप अपनी ही शक्ति से चलने की कोशिश करके थकावट महसूस कर रहे हैं?',
      prayer: 'हे प्रभु, मैं आप पर आशा रखता हूँ। अपनी आत्मा से मुझे सामर्थ्य दीजिए। आमीन।',
      dailyAction: 'आज हर महत्वपूर्ण काम से पहले 3 मिनट रुककर परमेश्वर से सामर्थ्य मांगें।',
    },
    ta: {
      title: 'கழுகுகளைப்போல புதுப்பெலன்',
      verseRef: 'ஏசாயா 40:31',
      verseText: 'கர்த்தருக்குக் காத்திருக்கிறவர்களோ புதுப்பெலன் அடைந்து, கழுகுகளைப்போலச் செட்டைகளை அடித்து எழும்புவார்கள்; அவர்கள் ஓடினாலும் இளைப்படையார்கள், நடந்தாலும் சோர்ந்துபோகார்கள்.',
      devotion: 'தேவனுக்குக் காத்திருப்பது புதுப்பெலனைத் தரும். பரிசுத்த ஆவியானவர் நம்மைத் தாங்குவார்.',
      reflectionQuestion: 'சுயபலத்தினால் செயல்பட்டு சோர்ந்து போயிருக்கிறீர்களா?',
      prayer: 'ஆண்டவரே, உம் சமூகத்தில் காத்திருக்கிறேன். எனக்கு புதுப்பெலன் தாரும். ஆமென்.',
      dailyAction: 'இன்று காரியங்களை ஆரம்பிக்கும் முன் தேவபெலனை நாடி ஜெபியுங்கள்.',
    },
    kn: {
      title: 'ಹದ್ದುಗಳಂತೆ ನೂತನ ಬಲ',
      verseRef: 'ಯೆಶಾಯನು 40:31',
      verseText: 'ಕರ್ತನ ಮೇಲೆ ಭರವಸವಿಡುವವರು ಹೊಸ ಬಲವನ್ನು ಹೊಂದುವರು; ಹದ್ದುಗಳಂತೆ ರೆಕ್ಕೆಗಳನ್ನು ಚಾಚಿ ಹಾರುವರು.',
      devotion: 'ಕರ್ತನಿಗೆ ಕಾಯುವವರು ಹೊಸ ಶಕ್ತಿಯನ್ನು ಹೊಂದುತ್ತಾರೆ.',
      reflectionQuestion: 'ನಿಮ್ಮ ಸ್ವಂತ ಶಕ್ತಿಯಿಂದ ದಣಿದಿದ್ದೀರಾ?',
      prayer: 'ಕರ್ತನೇ, ನನಗೆ ನಿನ್ನ ಹೊಸ ಬಲವನ್ನು ನೀಡು. ಆಮೆನ್.',
      dailyAction: 'ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ದೇವರ ಶಕ್ತಿಯನ್ನು ಬೇಡಿರಿ.',
    },
    ml: {
      title: 'കഴുകന്മാരെപ്പോലെ പുതിയ ശക്തി',
      verseRef: 'യെശയ്യാവു 40:31',
      verseText: 'യഹോവയെ കാത്തിരിക്കുന്നവർ പുതുശക്തി പ്രാപിക്കും; അവർ കഴുകന്മാരെപ്പോലെ ചിറകടിച്ചു കയറും; അവർ ഓടിയാലും ക്ഷീണിച്ചുപോകയില്ല; നടന്നാലും തളർന്നുപോകയില്ല.',
      devotion: 'യഹോവയിൽ ആശ്രയിക്കുന്നവർക്ക് ദൈവം അമാനുഷിക ശക്തി നൽകുന്നു.',
      reflectionQuestion: 'സ്വന്തം ശക്തിയിൽ പ്രവർത്തിച്ച് തളർന്നിട്ടുണ്ടോ?',
      prayer: 'കർത്താവേ, എനിക്ക് പുതിയ ശക്തി നൽകണമേ. ആമേൻ.',
      dailyAction: 'ദൈവത്തിന്റെ കൃപയ്ക്കായി കാത്തിരിക്കുക.',
    },
    es: {
      title: 'Renovados como las águilas',
      verseRef: 'Isaías 40:31',
      verseText: 'Pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.',
      devotion: 'Esperar en Dios renueva nuestras fuerzas sobrenaturalmente por Su Espíritu.',
      reflectionQuestion: '¿Te sientes agotado de depender de tus propias fuerzas?',
      prayer: 'Señor, espero en Ti hoy. Renueva mis fuerzas para perseverar. Amén.',
      dailyAction: 'Haz una pausa de 3 minutos antes de tus labores para orar por fortaleza.',
    },
    fr: {
      title: 'Renouvelés comme l’aigle',
      verseRef: 'Ésaïe 40:31',
      verseText: 'Mais ceux qui se confient en l’Éternel renouvellent leur force. Ils prennent le vol comme les aigles; Ils courent, et ne se lassent point, Ils marchent, et ne se fatiguent point.',
      devotion: 'L’attente devant Dieu n’est jamais vaine; Il renouvelle nos forces pour chaque défi.',
      reflectionQuestion: 'Êtes-vous épuisé par vos propres efforts naturels?',
      prayer: 'Seigneur, je m’attends à Toi. Remplis-moi de Ton Esprit Saint. Amen.',
      dailyAction: 'Prenez une pause pour demander la force divine aujourd’hui.',
    },
    de: {
      title: 'Erneuert wie die Adler',
      verseRef: 'Jesaja 40:31',
      verseText: 'Aber die auf den HERRN harren, kriegen neue Kraft, daß sie auffahren mit Flügeln wie Adler, daß sie laufen und nicht matt werden, daß sie wandeln und nicht müde werden.',
      devotion: 'Auf den Herrn zu harren schenkt übernatürliche Ausdauer und frischen Mut.',
      reflectionQuestion: 'Fühlst du dich erschöpft von eigener Anstrengung?',
      prayer: 'Herr, ich harre auf Dich. Schenke mir Deine himmlische Kraft. Amen.',
      dailyAction: 'Halte kurz inne und bitte Gott um neue Energie.',
    },
  },

  // 5: Isaiah 41:10
  5: {
    en: {
      title: 'Upholding Hand of God',
      verseRef: 'Isaiah 41:10',
      verseText: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.',
      devotion: 'God gives five divine anchors in this single verse: "I am with thee", "I am thy God", "I will strengthen thee", "I will help thee", and "I will uphold thee". Notice that the security of your life does not depend on your weak grip on God, but on God’s mighty, righteous grip on you. He will not drop you, and He will not let the enemy overwhelm you.',
      reflectionQuestion: 'Which of God’s five promises in Isaiah 41:10 speaks most deeply to your heart’s secret fear today?',
      prayer: 'Father God, thank You that Your righteous right hand is holding me firmly right now. When doubt creeps in, remind me that You are beside me and that I have nothing to dread. Amen.',
      dailyAction: 'Send an encouraging text message with Isaiah 41:10 to someone in your circle who may be walking through a season of difficulty.',
    },
    te: {
      title: 'దేవుని నీతియుక్తమైన దక్షిణహస్తము',
      verseRef: 'యెషయా 41:10',
      verseText: 'నీవు భయపడకుము నేను నీకు తోడైయున్నాను, కలవరపడకుము నేను నీ దేవుడనై యున్నాను; నేను నిన్ను బలపరతును నీకు సహాయము చేయుదును, నా నీతియను దక్షిణహస్తముతో నిన్ను ఆదుకొందును.',
      devotion: 'దేవుడు ఈ ఒక్క వాక్యములోనే ఐదు అద్భుతమైన వాగ్దానాలు ఇచ్చాడు: "నేను నీకు తోడైయున్నాను", "నేను నీ దేవుడను", "నిన్ను బలపరతును", "సహాయము చేయుదును", "నిన్ను ఆదుకొందును". మీ జీవిత భద్రత మీ బలహీనమైన చేతులపై కాదు, దేవుని సర్వశక్తిగల దక్షిణహస్తముపై ఆధారపడి ఉంది. ఆయన మిమ్మును విడువడు.',
      reflectionQuestion: 'యెషయా 41:10 లోని ఏ వాగ్దానము మీ హృదయములోని రహస్య భయమును తొలగిస్తుంది?',
      prayer: 'పరలోకపు తండ్రీ, నీ బలమైన దక్షిణహస్తము నన్ను గట్టిగా పట్టుకున్నందుకు వందనములు. అనుమానాలు వచ్చినప్పుడు నీవు నా తోడుగా ఉన్నావన్న ధైర్యమును నాకు అనుగ్రహించుము. ఆమేన్.',
      dailyAction: 'కష్టాలలో ఉన్న మీ స్నేహితులకు లేదా కుటుంబ సభ్యులకు యెషయా 41:10 వాక్యాన్ని పంపి వారిని ప్రోత్సహించండి.',
    },
    hi: {
      title: 'परमेश्वर का थामने वाला हाथ',
      verseRef: 'यशायाह 41:10',
      verseText: 'मत डर, क्योंकि मैं तेरे संग हूँ, निराश मत हो, क्योंकि मैं तेरा परमेश्वर हूँ; मैं तुझे दृढ़ करूँगा और तेरी सहायता करूँगा, अपने धर्ममय दाहिने हाथ से तुझे संभाले रहूँगा।',
      devotion: 'परमेश्वर का सामर्थी हाथ आपको संभाले हुए है। आपका जीवन उनकी सुरक्षित मुट्ठी में है।',
      reflectionQuestion: 'आज आपका कौन सा डर परमेश्वर के इस वादे से दूर हो सकता है?',
      prayer: 'पिता परमेश्वर, मुझे अपने दाहिने हाथ से थामे रखने के लिए धन्यवाद। आमीन।',
      dailyAction: 'किसी निराश व्यक्ति को यशायाह 41:10 भेजकर प्रोत्साहित करें।',
    },
    ta: {
      title: 'தாங்கும் தேவனுடைய கரம்',
      verseRef: 'ஏசாயா 41:10',
      verseText: 'நீ பயப்படாதே, நான் உன்னுடனே இருக்கிறேன்; திகையாதே, நான் உன் தேவன்; நான் உன்னைப் பலப்படுத்தி உனக்குச் சகாயம்பண்ணுவேன்; என் நீதியின் வலதுகரத்தினால் உன்னைத் தாங்குவேன்.',
      devotion: 'தேவனின் வலது கரம் உங்களைத் தாங்குகிறது; எந்தப் புயலும் உங்களை அசைக்க முடியாது.',
      reflectionQuestion: 'இன்று உங்கள் பயத்தை நீக்க தேவனுடைய எந்த வாக்குத்தத்தம் உதவுகிறது?',
      prayer: 'பரலோகப் பிதாவே, உமது நீதியின் கரத்தினால் என்னைத் தாங்குவதற்காக நன்றி. ஆமென்.',
      dailyAction: 'ஏசாயா 41:10 வசனத்தை மற்றவர்களோடு பகிர்ந்து கொள்ளுங்கள்.',
    },
    kn: {
      title: 'ಕಾಪಾಡುವ ದೇವರ ಬಲಗೈ',
      verseRef: 'ಯೆಶಾಯನು 41:10',
      verseText: 'ಹೆದರಬೇಡ, ನಾನು ನಿನ್ನ ಸಂಗಡ ಇದ್ದೇನೆ; ಕಳವಳಗೊಳ್ಳಬೇಡ, ನಾನು ನಿನ್ನ ದೇವರಾಗಿದ್ದೇನೆ; ನಾನು ನಿನ್ನನ್ನು ಬಲಪಡಿಸುವೆನು, ನಿನಗೆ ಸಹಾಯಮಾಡುವೆನು.',
      devotion: 'ದೇವರ ಬಲಗೈ ನಿಮ್ಮನ್ನು ಎಂದಿಗೂ ಕೈಬಿಡುವುದಿಲ್ಲ.',
      reflectionQuestion: 'ಯಾವ ಭಯವನ್ನು ದೇವರ ಕೈಗೆ ಒಪ್ಪಿಸುವಿರಿ?',
      prayer: 'ದೇವರೇ, ನನ್ನನ್ನು ನಿನ್ನ ಬಲಗೈಯಿಂದ ಎತ್ತಿಹಿಡಿದಿರುವುದಕ್ಕೆ ಸ್ತೋತ್ರ. ಆಮೆನ್.',
      dailyAction: 'ಯೆಶಾಯ 41:10 ಅನ್ನು ಸ್ನೇಹಿತರಿಗೆ ಕಳುಹಿಸಿ.',
    },
    ml: {
      title: 'താങ്ങുന്ന ദൈവകരം',
      verseRef: 'യെശയ്യാവു 41:10',
      verseText: 'ഭയപ്പെടേണ്ടാ, ഞാൻ നിന്നോടുകൂടെ ഉണ്ടു; ഭ്രമിച്ചുനോക്കേണ്ടാ, ഞാൻ നിന്റെ ദൈവമാകുന്നു; ഞാൻ നിന്നെ ശക്തീകരിക്കും; ഞാൻ നിന്നെ സഹായിക്കും; എന്റെ നീതിയുള്ള വലങ്കൈകൊണ്ടു ഞാൻ നിന്നെ താങ്ങും.',
      devotion: 'ദൈവം തന്റെ വിശ്വസ്തതയാൽ നമ്മെ കാത്തുസൂക്ഷിക്കുന്നു.',
      reflectionQuestion: 'ഏതു ഭയമാണ് ദൈവം ഇന്ന് ഇല്ലാതാക്കുന്നത്?',
      prayer: 'പിതാവേ, എന്നെ താങ്ങുന്ന അങ്ങയുടെ കരങ്ങൾക്കായി നന്ദി. ആമേൻ.',
      dailyAction: 'മറ്റുള്ളവരെ ദൈവവചനത്താൽ ധൈര്യപ്പെടുത്തുക.',
    },
    es: {
      title: 'La diestra que sostiene',
      verseRef: 'Isaías 41:10',
      verseText: 'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.',
      devotion: 'La diestra de Dios te sostiene firmemente en medio de cualquier tormenta.',
      reflectionQuestion: '¿Qué temor secreto disipa esta promesa en tu vida?',
      prayer: 'Padre Celestial, gracias porque Tu mano justa me sostiene firmemente. Amén.',
      dailyAction: 'Envía Isaías 41:10 a alguien que necesite consuelo hoy.',
    },
    fr: {
      title: 'La main qui soutient',
      verseRef: 'Ésaïe 41:10',
      verseText: 'Ne crains rien, car je suis avec toi; Ne promène pas des regards inquiets, car je suis ton Dieu; Je te fortifie, je viens à ton secours, Je te soutiens de ma droite triomphante.',
      devotion: 'Dieu te tient par Sa main puissante; aucun ennemi ne peut te ravir de Sa garde.',
      reflectionQuestion: 'Quelle promesse d’Ésaïe 41:10 apaise votre crainte aujourd’hui?',
      prayer: 'Père, merci de me soutenir par Ta main toute-puissante. Amen.',
      dailyAction: 'Partagez ce verset avec une personne dans l’épreuve.',
    },
    de: {
      title: 'Die tragende Hand Gottes',
      verseRef: 'Jesaja 41:10',
      verseText: 'Fürchte dich nicht, ich bin mit dir; weiche nicht, denn ich bin dein Gott; ich stärke dich, ich helfe dir auch, ich erhalte dich durch die rechte Hand meiner Gerechtigkeit.',
      devotion: 'Gottes gerechte Hand hält dich fest und bewahrt dein Leben vor jedem Sturz.',
      reflectionQuestion: 'Welche geheime Furcht nimmt Gott dir heute?',
      prayer: 'Vater, danke, dass Deine Hand mich hält und leitet. Amen.',
      dailyAction: 'Ermutige heute jemanden mit Jesaja 41:10.',
    },
  },

  // 6: Psalm 119:105
  6: {
    en: {
      title: 'A Lamp to My Feet',
      verseRef: 'Psalm 119:105',
      verseText: 'Thy word is a lamp unto my feet, and a light unto my path.',
      devotion: 'In biblical times, foot lamps were small clay vessels providing just enough light for the very next step in the darkness. God rarely reveals the entire ten-year roadmap at once; instead, He gives us enough daily light to obey Him today. Trusting His Word means taking that single step of faith with obedience, trusting that the next beam of light will appear as we step forward.',
      reflectionQuestion: 'What is the next clear step of obedience God has already revealed to you that you need to take today?',
      prayer: 'Lord, thank You for the truth and illumination of Your Holy Scriptures. Give me courage not to demand tomorrow’s answers, but to walk faithfully in today’s light. Guide my footsteps, Lord. Amen.',
      dailyAction: 'Open your Bible app and read the entire Psalm 119:101-112 today to let God’s Word illuminate your mind.',
    },
    te: {
      title: 'నా పాదములకు దీపము',
      verseRef: 'కీర్తనలు 119:105',
      verseText: 'నీ వాక్యము నా పాదములకు దీపమును, నా త్రోవకు వెలుగునై యున్నది.',
      devotion: 'ప్రాచీన కాలంలో పాదాల దీపాలు చీకటిలో తదుపరి అడుగు వేయడానికి మాత్రమే వెలుగును ఇచ్చేవి. దేవుడు మొత్తం పదేళ్ళ ప్రణాళికను ఒకేసారి చూపించడు; ఈ రోజు ఆయనకు లోబడటానికి తగినంత వెలుగును ఇస్తాడు. ఆయన వాక్యమును నమ్ముట అంటే ప్రతి అడుగునూ విశ్వాసముతో వేయుటయే.',
      reflectionQuestion: 'దేవుడు ఈ రోజు మీ జీవితంలో లోబడమని స్పష్టంగా చూపించిన అడుగు ఏమిటి?',
      prayer: 'ప్రభువా, నీ పరిశుద్ధ లేఖనముల వెలుగుకై వందనములు. రేపటి జవాబులకై ఆందోళన చెందకుండా నేటి వెలుగులో నమ్మకంగా నడిచే కృపను నాకు అనుగ్రహించుము. ఆమేన్.',
      dailyAction: 'కీర్తన 119:101-112 చదివి దేవుని వాక్యముతో మీ మనస్సును నింపుకోండి.',
    },
    hi: {
      title: 'मेरे पांवों के लिए दीपक',
      verseRef: 'भजन संहिता 119:105',
      verseText: 'तेरा वचन मेरे पांव के लिये दीपक, और मेरे मार्ग के लिये उजियाला है।',
      devotion: 'परमेश्वर का वचन हमारे अगले कदम को प्रकाशित करता है ताकि हम भटक न जाएं।',
      reflectionQuestion: 'आज परमेश्वर का कौन सा आज्ञाकारी कदम आपको उठाना है?',
      prayer: 'हे प्रभु, अपने वचन के प्रकाश में मुझे चलने की शक्ति दीजिए। आमीन।',
      dailyAction: 'आज भजन संहिता 119 के कुछ पदों का अध्ययन करें।',
    },
    ta: {
      title: 'என் கால்களுக்கு தீபம்',
      verseRef: 'சங்கீதம் 119:105',
      verseText: 'உம்முடைய வசனம் என் கால்களுக்குத் தீபமும், என் பாதைக்கு வெளிச்சமுமாயிருக்கிறது.',
      devotion: 'தேவனுடைய வார்த்தை இருளில் நம் பாதையை வழிநடத்தும் மெய்யான வெளிச்சம்.',
      reflectionQuestion: 'இன்று நீங்கள் எடுக்க வேண்டிய கீழ்ப்படிதலின் படி என்ன?',
      prayer: 'ஆண்டவரே, உமது வார்த்தையின் வெளிச்சத்தில் என்னை நடத்தும். ஆமென்.',
      dailyAction: 'இன்று சங்கீதம் 119 வசனங்களை வாசித்து தியானியுங்கள்.',
    },
    kn: {
      title: 'ನನ್ನ ಪಾದಗಳಿಗೆ ದೀಪ',
      verseRef: 'ಕೀರ್ತನೆಗಳು 119:105',
      verseText: 'ನಿನ್ನ ವಾಕ್ಯವು ನನ್ನ ಪಾದಗಳಿಗೆ ದೀಪವೂ ನನ್ನ ದಾರಿಗೆ ಬೆಳಕೂ ಆಗಿದೆ.',
      devotion: 'ದೇವರ ವಾಕ್ಯವು ನಮ್ಮ ಜೀವನಕ್ಕೆ ಪರಿಶುದ್ಧ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.',
      reflectionQuestion: 'ಇಂದು ನೀವು ಪಾಲಿಸಬೇಕಾದ ದೇವರ ಆಜ್ಞೆ ಯಾವುದು?',
      prayer: 'ಕರ್ತನೇ, ನಿನ್ನ ವಾಕ್ಯದ ಬೆಳಕಿನಲ್ಲಿ ನನ್ನನ್ನು ನಡೆಸು. ಆಮೆನ್.',
      dailyAction: 'ಕೀರ್ತನೆ 119 ಓದಿ ಧ್ಯಾನಿಸಿ.',
    },
    ml: {
      title: 'എന്റെ കാലുകൾക്കു ദീപം',
      verseRef: 'സങ്കീർത്തനങ്ങൾ 119:105',
      verseText: 'നിന്റെ വചനം എന്റെ കാലിന്നു ദീപവും എന്റെ പാതെക്കു പ്രകാശവും ആകുന്നു.',
      devotion: 'ദൈവവചനത്തിന്റെ വെളിച്ചത്തിൽ നടക്കുമ്പോൾ നാം ഇടറിപ്പോവുകയില്ല.',
      reflectionQuestion: 'ഇന്ന് അനുസരിക്കേണ്ട ദൈവീക വഴി ഏതാണ്?',
      prayer: 'കർത്താവേ, അങ്ങയുടെ വചനത്താൽ എന്നെ നയിക്കണമേ. ആമേൻ.',
      dailyAction: 'സങ്കീർത്തനം 119 ഇന്ന് വായിക്കുക.',
    },
    es: {
      title: 'Lámpara es a mis pies',
      verseRef: 'Salmos 119:105',
      verseText: 'Lámpara es a mis pies tu palabra, Y lumbrera a mi camino.',
      devotion: 'La Palabra de Dios ilumina nuestro siguiente paso en obediencia y fe.',
      reflectionQuestion: '¿Cuál es el próximo paso que Dios te pide dar hoy?',
      prayer: 'Señor, gracias por Tu Palabra. Guía mis pasos en Tu verdad. Amén.',
      dailyAction: 'Lee el Salmo 119 hoy y medita en sus promesas.',
    },
    fr: {
      title: 'Une lampe à mes pieds',
      verseRef: 'Psaumes 119:105',
      verseText: 'Ta parole est une lampe à mes pieds, Et une lumière sur mon sentier.',
      devotion: 'La Parole de Dieu éclaire nos pas pour que nous marchions avec assurance.',
      reflectionQuestion: 'Quel pas d’obéissance devez-vous faire aujourd’hui?',
      prayer: 'Seigneur, éclaire mes décisions par Ta Sainte Parole. Amen.',
      dailyAction: 'Lisez le Psaume 119 pour nourrir votre esprit.',
    },
    de: {
      title: 'Eine Leuchte meinem Fuß',
      verseRef: 'Psalmen 119:105',
      verseText: 'Dein Wort ist meines Fußes Leuchte und ein Licht auf meinem Wege.',
      devotion: 'Gottes Wort gibt Orientierung für jeden einzelnen Schritt im Glauben.',
      reflectionQuestion: 'Welchen Schritt des Gehorsams zeigt Gott dir heute?',
      prayer: 'Herr, leite mich durch Dein Wort und Deine Wahrheit. Amen.',
      dailyAction: 'Lies heute in Psalm 119 und bete um Führung.',
    },
  },

  // 7: Psalm 23:1-3
  7: {
    en: {
      title: 'The Great Shepherd',
      verseRef: 'Psalm 23:1-3',
      verseText: 'The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters. He restoreth my soul.',
      devotion: 'Sheep are entirely dependent on their shepherd for guidance, nourishment, and safety. When we acknowledge that Jesus is our true Shepherd, the desperate spirit of lack vanishes: "I shall not want." Even when life forces us through dry and chaotic terrain, our Shepherd knows the exact coordinates of green pastures and quiet waters where our soul can be restored.',
      reflectionQuestion: 'Is there an area in your schedule or mindset where your soul feels depleted and in need of the Good Shepherd’s restoration?',
      prayer: 'Good Shepherd, thank You for caring for me with infinite gentleness. Lead me today beside Your still waters and restore the joy and vitality of my soul. I choose to follow Your voice. Amen.',
      dailyAction: 'Set aside 10 minutes of screen-free quiet time tonight to meditate on Psalm 23 before going to sleep.',
    },
    te: {
      title: 'మంచి కాపరి',
      verseRef: 'కీర్తనలు 23:1-3',
      verseText: 'యెహోవా నా కాపరి; నాకు లేమి కలుగదు. పచ్చికగల చోట్లను ఆయన నన్ను పరుండజేయుచున్నాడు, శాంతికరమైన జలములయొద్ద నన్ను నడుపుచున్నాడు. నా ప్రాణమునకు ఆయన సేదదీర్చుచున్నాడు.',
      devotion: 'గొర్రెలు తమ నడిపింపు, పోషణ, రక్షణ కొరకు కాపరిపైనే పూర్తిగా ఆధారపడతాయి. యేసే మన మంచి కాపరి అని గుర్తించినప్పుడు, "నాకు లేమి కలుగదు" అను ధన్యత మన స్వంతమవుతుంది. ఎడారి వంటి పరిస్థితులలోనైనా మన ఆత్మను సేదదీర్చే పచ్చిక బయళ్ళు ఆయనకు బాగా తెలుసు.',
      reflectionQuestion: 'మీ జీవితంలో లేదా మనస్సులో సేదదీరవలసిన అలసట ఏ రంగములో ఉంది?',
      prayer: 'మంచి కాపరీ, నాపై అమితమైన ప్రేమను చూపినందుకు వందనములు. శాంతికరమైన జలముల యొద్ద నన్ను నడిపించి నా ఆత్మను సేదదీర్చుము. నీ స్వరాన్ని అనుసరిస్తాను. ఆమేన్.',
      dailyAction: 'పడుకునే ముందు 10 నిమిషాలు కీర్తన 23 ధ్యానిస్తూ ప్రశాంతంగా ప్రార్థించండి.',
    },
    hi: {
      title: 'महान चरवाहा',
      verseRef: 'भजन संहिता 23:1-3',
      verseText: 'यहोवा मेरा चरवाहा है, मुझे कुछ घटी न होगी। वह मुझे हरी हरी चराइयों में बैठाता है; वह मुझे सुखदाई जल के झरने के पास ले चलता है; वह मेरे जी में जी ले आता है।',
      devotion: 'प्रभु यीशु हमारे भले चरवाहे हैं; उनके साथ रहते हमें किसी भली वस्तु की घटी नहीं होगी।',
      reflectionQuestion: 'आपकी आत्मा को आज चरवाहे की किस विश्रांति की आवश्यकता है?',
      prayer: 'भले चरवाहे, मेरी आत्मा को नया जीवन दें और अपनी शांति में चलाएं। आमीन।',
      dailyAction: 'सोने से पहले भजन संहिता 23 पर 10 मिनट मनन करें।',
    },
    ta: {
      title: 'நல்ல மேய்ப்பர்',
      verseRef: 'சங்கீதம் 23:1-3',
      verseText: 'கர்த்தர் என் மேய்ப்பராயிருக்கிறார்; நான் தாழ்ச்சியடையேன். அவர் என்னைப் புல்லுள்ள இடங்களில் படுக்கப்பண்ணி, அமர்ந்த தண்ணீர்கள் அண்டையில் என்னைக் கொண்டுபோய் விடுகிறார். அவர் என் ஆத்துமாவைத் தேற்றி, தம்முடைய நாமத்தினிமித்தம் என்னை நீதியின் பாதைகளில் நடத்துகிறார்.',
      devotion: 'இயேசு நம் நல்ல மேய்ப்பர்; அவர் நம் ஆத்துமாவைத் தேற்றி ஆசீர்வதிக்கிறார்.',
      reflectionQuestion: 'உங்கள் ஆத்துமாவுக்கு இளைப்பாறுதல் தேவைப்படும் பகுதி எது?',
      prayer: 'நல்ல மேய்ப்பரே, என்னை அமைதியான நீரூற்றுகளுக்கு வழிநடத்தும். ஆமென்.',
      dailyAction: 'இரவு தூங்கும் முன் சங்கீதம் 23-ஐ தியானியுங்கள்.',
    },
    kn: {
      title: 'ಉತ್ತಮ ಕುರುಬನು',
      verseRef: 'ಕೀರ್ತನೆಗಳು 23:1-3',
      verseText: 'ಕರ್ತನು ನನ್ನ ಕುರುಬನಾಗಿದ್ದಾನೆ; ನನಗೇನೂ ಕೊರತೆಯಾಗದು. ಆತನು ನನ್ನನ್ನು ಹಸುರಾದ ಹುಲ್ಲುಗಾವಲಿನಲ್ಲಿ ಮಲಗಿಸುತ್ತಾನೆ.',
      devotion: 'ಯೇಸು ನಮ್ಮನ್ನು ಪ್ರೀತಿಯಿಂದ ಪೋಷಿಸುವ ನಮ್ಮ ಕುರುಬನು.',
      reflectionQuestion: 'ನಿಮ್ಮ ಆತ್ಮಕ್ಕೆ ವಿಶ್ರಾಂತಿ ಬೇಕಾಗಿದೆಯೇ?',
      prayer: 'ಉತ್ತಮ ಕುರುಬನೇ, ನನ್ನನ್ನು ಶಾಂತಿಯ ನೀರಿನ ಬಳಿ ನಡೆಸು. ಆಮೆನ್.',
      dailyAction: 'ಕೀರ್ತನೆ 23 ಅನ್ನು ಶಾಂತವಾಗಿ ಧ್ಯಾನಿಸಿ.',
    },
    ml: {
      title: 'നല്ല ഇടയൻ',
      verseRef: 'സങ്കീർത്തനങ്ങൾ 23:1-3',
      verseText: 'യഹോവ എന്റെ ഇടയനാകുന്നു; എനിക്കു മുട്ടുണ്ടാകയില്ല. അവൻ പച്ചപ്പുൽപ്പുറങ്ങളിൽ എന്നെ കിടത്തുന്നു; സ്വസ്ഥതയുള്ള വെള്ളത്തിനരികത്തേക്കു എന്നെ നടത്തുന്നു. അവൻ എന്റെ പ്രാണനെ തണുപ്പിക്കുന്നു.',
      devotion: 'യേശു നമ്മുടെ നല്ല ഇടയനാണ്; അവിടുന്നു നമ്മെ തൃപ്തിപ്പെടുത്തുന്നു.',
      reflectionQuestion: 'ആത്മാവിൽ ആശ്വാസം ആവശ്യമുള്ള കാര്യം എന്താണ്?',
      prayer: 'നല്ല ഇടയനായ കർത്താവേ, എന്റെ പ്രാണനെ തണുപ്പിക്കേണമേ. ആമേൻ.',
      dailyAction: 'ഉറങ്ങുന്നതിനുമുമ്പ് സങ്കീർത്തനം 23 ധ്യാനിക്കുക.',
    },
    es: {
      title: 'El Buen Pastor',
      verseRef: 'Salmos 23:1-3',
      verseText: 'Jehová es mi pastor; nada me faltará. En lugares de delicados pastos me hará descansar; Junto a aguas de reposo me pastoreará. Confortará mi alma.',
      devotion: 'Jesús es nuestro Buen Pastor; en Su presencia nuestra alma es restaurada.',
      reflectionQuestion: '¿En qué área de tu vida necesitas el consuelo del Pastor hoy?',
      prayer: 'Buen Pastor, gracias por Tu cuidado constante. Restaura mi alma hoy. Amén.',
      dailyAction: 'Dedica 10 minutos esta noche a meditar en el Salmo 23.',
    },
    fr: {
      title: 'Le Bon Berger',
      verseRef: 'Psaumes 23:1-3',
      verseText: 'L’Éternel est mon berger: je ne manquerai de rien. Il me fait reposer dans de verts pâturages, Il me dirige près des eaux paisibles. Il restaure mon âme.',
      devotion: 'Le Seigneur prend soin de nous avec tendresse et restaure notre âme fatiguée.',
      reflectionQuestion: 'Où avez-vous besoin du repos du Bon Berger?',
      prayer: 'Bon Berger, restaure mon âme et guide mes pas dans Tes sentiers. Amen.',
      dailyAction: 'Méditez le Psaume 23 dans le calme ce soir.',
    },
    de: {
      title: 'Der gute Hirte',
      verseRef: 'Psalmen 23:1-3',
      verseText: 'Der HERR ist mein Hirte, mir wird nichts mangeln. Er weidet mich auf einer grünen Aue und führet mich zum frischen Wasser. Er erquicket meine Seele.',
      devotion: 'Jesus ist unser Hirte, der unsere Seele erquickt und Mangel vertreibt.',
      reflectionQuestion: 'Wo sehnt sich deine Seele nach Gottes Erquickung?',
      prayer: 'Guter Hirte, leite mich zu frischem Wasser und stille meine Seele. Amen.',
      dailyAction: 'Nimm dir heute Abend Zeit für Psalm 23.',
    },
  },

  // 8: Ephesians 3:17-19
  8: {
    en: {
      title: 'Rooted and Grounded in Love',
      verseRef: 'Ephesians 3:17-19',
      verseText: 'That Christ may dwell in your hearts by faith; that ye, being rooted and grounded in love, may be able to comprehend with all saints what is the breadth, and length, and depth, and height; and to know the love of Christ.',
      devotion: 'Trees that withstand fierce hurricanes have root systems that dig deep into rich soil and anchor around bedrock. When our identity is rooted and grounded in the boundless love of Christ, human criticism cannot uproot us, failure cannot destroy us, and rejection cannot define us. Christ’s love is wider than our failures and deeper than our deepest regrets.',
      reflectionQuestion: 'Are you deriving your sense of worth from temporary performance, or from the unconditional love of Jesus Christ?',
      prayer: 'Lord Jesus, anchor my identity deeply in Your unfailing love. Let me feel the security of knowing that nothing in all creation can separate me from Your affection. Fill me with Your fullness today. Amen.',
      dailyAction: 'Tell someone in your family or community today how deeply Christ loves them, and express your gratitude for their presence.',
    },
    te: {
      title: 'ప్రేమయందు వేరుపారి స్థిరపడుట',
      verseRef: 'ఎఫెసీయులకు 3:17-19',
      verseText: 'క్రీస్తు మీ హృదయములలో విశ్వాసముద్వారా నివసించునట్లును, మీరు ప్రేమయందు వేరుపారి స్థిరపడి, క్రీస్తు ప్రేమ యొక్క వెడల్పు, పొడుగు, లోతు, ఎత్తు ఎంతో గ్రహించుటకు శక్తిగలవారు కావలెనని ప్రార్థించుచున్నాను.',
      devotion: 'పెనుతుఫానులను తట్టుకునే చెట్లు భూమిలో లోతుగా వేళ్ళు తన్ని బండను చుట్టుకుంటాయి. మన గుర్తింపు క్రీస్తు నిరుపమానమైన ప్రేమలో వేరుపారినప్పుడు, ఇతరుల విమర్శలు గానీ, వైఫల్యాలు గానీ మనలను కదిలించలేవు.',
      reflectionQuestion: 'మీ విలువను తాత్కాలిక విజయాల నుండి వెతుకుతున్నారా, లేక క్రీస్తు షరతులు లేని ప్రేమలో విశ్రమిస్తున్నారా?',
      prayer: 'ప్రభువైన యేసూ, నన్ను నీ శాశ్వత ప్రేమలో స్థిరపరచుము. నన్ను ఏదీ నీ ప్రేమనుండి వేరుచేయలేదన్న నిశ్చయతను నాకు దయచేయుము. ఆమేన్.',
      dailyAction: 'మీ కుటుంబంలో ఒకరికి క్రీస్తు వారిని ఎంతగా ప్రేమిస్తున్నారో తెలియజేసి ప్రేమను పంచండి.',
    },
    hi: {
      title: 'प्रेम में जड़ पकड़ना',
      verseRef: 'इफिसियों 3:17-19',
      verseText: 'और विश्वास के द्वारा मसीह तुम्हारे हृदय में बसे; कि तुम प्रेम में जड़ पकड़कर और नेव डालकर, मसीह के उस प्रेम को जान सको जो ज्ञान से परे है।',
      devotion: 'मसीह का असीम प्रेम हमें हर परिस्थिति में सुरक्षित और स्थिर रखता है।',
      reflectionQuestion: 'क्या आप मसीह के प्रेम में अपनी पहचान सुरक्षित महसूस करते हैं?',
      prayer: 'हे प्रभु यीशु, मुझे अपने प्रेम में दृढ़ और स्थिर करें। आमीन।',
      dailyAction: 'आज किसी को मसीह के प्रेम का संदेश देकर प्रोत्साहित करें।',
    },
    ta: {
      title: 'அன்பில் வேரூன்றி நிலைபெறுங்கள்',
      verseRef: 'எபேசியர் 3:17-19',
      verseText: 'விசுவாசத்தினாலே கிறிஸ்து உங்கள் இருதயங்களில் வாசமாயிருக்கவும், நீங்கள் அன்பிலே வேரூன்றி, நிலைபெற்றவர்களாகி, கிறிஸ்துவின் அன்பை அறிந்துகொள்ள வல்லவராக வேண்டும்.',
      devotion: 'கிறிஸ்துவின் எல்லையற்ற அன்பு நம் வாழ்வின் அசைக்க முடியாத அஸ்திபாரம்.',
      reflectionQuestion: 'கிறிஸ்துவின் நிபந்தனையற்ற அன்பில் இளைப்பாறுகிறீர்களா?',
      prayer: 'இயேசுவே, உமது அன்பில் என்னை ஆழமாக வேரூன்றச் செய்யும். ஆமென்.',
      dailyAction: 'பிறருக்கு கிறிஸ்துவின் அன்பை வெளிப்படுத்துங்கள்.',
    },
    kn: {
      title: 'ಪ್ರೀತಿಯಲ್ಲಿ ಬೇರೂರಿರುವುದು',
      verseRef: 'ಎಫೆಸದವರಿಗೆ 3:17-19',
      verseText: 'ಕ್ರಿಸ್ತನು ನಿಮ್ಮ ಹೃದಯಗಳಲ್ಲಿ ನಂಬಿಕೆಯ ಮೂಲಕ ವಾಸಿಸಲಿ; ನೀವು ಪ್ರೀತಿಯಲ್ಲಿ ಬೇರೂರಿ ಸ್ಥಿರವಾಗಿರಿ.',
      devotion: 'ಕ್ರಿಸ್ತನ ಪ್ರೀತಿಯು ನಮ್ಮ ಜೀವಿತಕ್ಕೆ ಶಾಶ್ವತ ನೆಮ್ಮದಿ ಕೊಡುತ್ತದೆ.',
      reflectionQuestion: 'ದೇವರ ಪ್ರೀತಿಯಲ್ಲಿ ನಂಬಿಕೆ ಇಟ್ಟಿದ್ದೀರಾ?',
      prayer: 'ಯೇಸುವೇ, ನಿನ್ನ ಪ್ರೀತಿಯಲ್ಲಿ ನನ್ನನ್ನು ಸ್ಥಿರಪಡಿಸು. ಆಮೆನ್.',
      dailyAction: 'ಇಂದು ಇತರರಿಗೆ ಪ್ರೀತಿಯನ್ನು ತೋರಿಸಿ.',
    },
    ml: {
      title: 'സ്നേഹത്തിൽ വേരൂന്നുക',
      verseRef: 'എഫെസ്യർ 3:17-19',
      verseText: 'വിശ്വാസത്താൽ ക്രിസ്തു നിങ്ങളുടെ ഹൃദയങ്ങളിൽ വസിപ്പാനും നിങ്ങൾ സ്നേഹത്തിൽ വേരൂന്നി അടിസ്ഥാനപ്പെട്ടവരായി ക്രിസ്തുവിൻ്റെ സ്നേഹത്തെ ഗ്രഹിപ്പാൻ ശക്തരാകട്ടെ.',
      devotion: 'ക്രിസ്തുവിന്റെ സ്നേഹം നമ്മുടെ പരാജയങ്ങളെക്കാൾ വലുതാണ്.',
      reflectionQuestion: 'ക്രിസ്തുവിന്റെ സ്നേഹത്തിൽ സുരക്ഷിതനാണോ?',
      prayer: 'കർത്താവേ, അങ്ങയുടെ സ്നേഹത്തിൽ എന്നെ ഉറപ്പിക്കേണമേ. ആമേൻ.',
      dailyAction: 'ക്രിസ്തുവിൻ്റെ സ്നേഹം പങ്കുവെക്കുക.',
    },
    es: {
      title: 'Arraigados y cimentados en amor',
      verseRef: 'Efesios 3:17-19',
      verseText: 'Para que habite Cristo por la fe en vuestros corazones, a fin de que, arraigados y cimentados en amor, podáis comprender cuál sea la anchura, la longitud, la profundidad y la altura del amor de Cristo.',
      devotion: 'El amor de Cristo es más profundo que cualquier dolor y más fuerte que cualquier rechazo.',
      reflectionQuestion: '¿Descansas en el amor incondicional de Jesús?',
      prayer: 'Señor Jesús, afírmame en Tu amor incondicional hoy. Amén.',
      dailyAction: 'Expresa amor y gratitud a alguien hoy.',
    },
    fr: {
      title: 'Enracinés et fondés dans l’amour',
      verseRef: 'Éphésiens 3:17-19',
      verseText: 'En sorte que Christ habite dans vos cœurs par la foi; afin qu’étant enracinés et fondés dans l’amour, vous puissiez comprendre la largeur, la longueur, la profondeur et la hauteur de l’amour de Christ.',
      devotion: 'Enracinés dans l’amour du Christ, aucune critique ni échec ne peut nous ébranler.',
      reflectionQuestion: 'Votre identité est-elle fondée sur l’amour de Jésus?',
      prayer: 'Seigneur, enracine mon cœur dans Ton amour parfait. Amen.',
      dailyAction: 'Dites à un proche combien Christ l’aime aujourd’hui.',
    },
    de: {
      title: 'Eingewurzelt und gegründet in der Liebe',
      verseRef: 'Epheser 3:17-19',
      verseText: 'Daß Christus wohne durch den Glauben in euren Herzen und ihr durch die Liebe eingewurzelt und gegründet werdet, damit ihr die Liebe Christi erkennen könnt.',
      devotion: 'In Christi Liebe fest gegründet zu sein schenkt unzerstörbaren inneren Frieden.',
      reflectionQuestion: 'Findest du deinen Wert in Jesu bedingungsloser Liebe?',
      prayer: 'Herr Jesus, verwurzle mein Herz fest in Deiner Liebe. Amen.',
      dailyAction: 'Teile heute Gottes Liebe mit deinen Mitmenschen.',
    },
  },

  // 9: Hebrews 6:19
  9: {
    en: {
      title: 'The Unfailing Anchor of Hope',
      verseRef: 'Hebrews 6:19',
      verseText: 'Which hope we have as an anchor of the soul, both sure and stedfast, and which entereth into that within the veil.',
      devotion: 'An anchor is designed not for calm seas, but for violent storms. When cultural chaos, financial stress, or personal hardship threaten to drift your life onto the rocks, Christian hope anchors directly into the eternal throne room of God. Our hope is not wishful thinking; it is a rock-solid person: Jesus Christ our Lord, who has already triumphed over death and the grave.',
      reflectionQuestion: 'In what storm or uncertainty in your life do you most need Christ to be your steadfast anchor today?',
      prayer: 'Lord Jesus, You are the anchor of my soul. In the midst of shaking winds and shifting tides, hold me steady. I anchor my expectations, my future, and my family in Your eternal faithfulness. Amen.',
      dailyAction: 'Whenever you feel emotionally unstable or shaken today, place your hand over your heart and whisper: "Jesus is the anchor of my soul."',
    },
    te: {
      title: 'నిరీక్షణయను లంగరు',
      verseRef: 'హెబ్రీయులకు 6:19',
      verseText: 'ఆ నిరీక్షణ నిశ్చలమును స్థిరమునై, మన ఆత్మకు లంగరువలె ఉండి, తెరలోపలికి ప్రవేశించుచున్నది.',
      devotion: 'లంగరు ప్రశాంతమైన సముద్రం కోసం కాదు, భయంకరమైన తుఫానులను తట్టుకోవడం కోసం రూపొందించబడింది. ఆర్థిక ఇబ్బందులు, వ్యక్తిగత శోధనలు మన జీవితాన్ని చుట్టుముట్టినప్పుడు, క్రైస్తవ నిరీక్షణ దేవుని సింహాసనమునకే లంగరు వేస్తుంది. మన నిరీక్షణ ఊహ కాదు; అది క్రీస్తు అనే జీవముగల బండ.',
      reflectionQuestion: 'మీ జీవితంలోని ఏ తుఫానులో క్రీస్తు మీ ఆత్మకు స్థిరమైన లంగరుగా ఉండాలని కోరుకుంటున్నారు?',
      prayer: 'ప్రభువైన యేసూ, నీవే నా ఆత్మకు లంగరు. జీవిత గాలులు వీచినప్పుడు నన్ను స్థిరంగా ఉంచుము. నా భవిష్యత్తును నీ నమ్మకత్వమునకే అప్పగిస్తున్నాను. ఆమేన్.',
      dailyAction: 'ఆందోళన కలిగినప్పుడల్లా హృదయముపై చేయి వేసుకుని "యేసే నా ఆత్మకు లంగరు" అని పలకండి.',
    },
    hi: {
      title: 'आशा का लंगर',
      verseRef: 'इब्रानियों 6:19',
      verseText: 'वह आशा हमारे प्राण के लिये ऐसा लंगर है जो दृढ़ और स्थिर है, और परदे के भीतर तक पहुंचता है।',
      devotion: 'मसीह में हमारी आशा अटल है; तूफानों के बीच वह हमारे प्राण को स्थिर रखती है।',
      reflectionQuestion: 'जीवन के किस तूफान में आपको आज इस लंगर की आवश्यकता है?',
      prayer: 'प्रभु यीशु, आप मेरे प्राण के दृढ़ लंगर हैं। मुझे स्थिर रखें। आमीन।',
      dailyAction: 'चिंता आने पर कहें: "यीशु मेरे प्राण का सहारा हैं।"',
    },
    ta: {
      title: 'ஆத்துமாவின் நங்கூரம்',
      verseRef: 'எபிரெயர் 6:19',
      verseText: 'அந்த நம்பிக்கை நமக்கு ஆத்துமாவின் நங்கூரமும், நிச்சயமும், உறுதியும், திரைக்குள்ளே போகிறதுமாயிருக்கிறது.',
      devotion: 'புயல்கள் அடிக்கும் போது இயேசுவே நம் ஆத்துமாவின் உறுதியான நங்கூரம்.',
      reflectionQuestion: 'எந்தப் புயலில் நீங்கள் நங்கூரத்தை இறக்க வேண்டும்?',
      prayer: 'இயேசுவே, புயல் வீசும் போது என்னை அசைக்கப்படாமல் காத்துக் கொள்ளும். ஆமென்.',
      dailyAction: 'நம்பிக்கையோடு தேவனை நோக்கிப் பாருங்கள்.',
    },
    kn: {
      title: 'ಆತ್ಮದ ಲಂಗರು',
      verseRef: 'ಇಬ್ರಿಯರಿಗೆ 6:19',
      verseText: 'ಆ ನಿರೀಕ್ಷೆಯು ನಮ್ಮ ಆತ್ಮಕ್ಕೆ ಭದ್ರವಾದ ಮತ್ತು ಸ್ಥಿರವಾದ ಲಂಗರಾಗಿದೆ.',
      devotion: 'ಜೀವನದ ಬಿರುಗಾಳಿಯಲ್ಲಿ ಯೇಸು ಕ್ರಿಸ್ತನೇ ನಮ್ಮ ಭರವಸೆ.',
      reflectionQuestion: 'ಯಾವ ಕಷ್ಟದಲ್ಲಿ ದೇವರ ಸಹಾಯ ಬೇಕು?',
      prayer: 'ಕರ್ತನೇ, ನನ್ನ ಆತ್ಮಕ್ಕೆ ನೀನೇ ಲಂಗರಾಗಿದ್ದೀ. ಆಮೆನ್.',
      dailyAction: 'ದೇವರಿಗೆ ನಂಬಿಕೆಯಿಂದ ಪ್ರಾರ್ಥಿಸಿ.',
    },
    ml: {
      title: 'ആത്മാവിന്റെ നങ്കൂരം',
      verseRef: 'എബ്രായർ 6:19',
      verseText: 'ആ ആശ നമുക്കു ആത്മാവിന്റെ ഒരു നങ്കൂരം തന്നെ; അതു നിശ്ചയവും ഉറപ്പുള്ളതും തിരശ്ശീലെക്കകത്തു കടക്കുന്നതുമാകുന്നു.',
      devotion: 'പ്രതിസന്ധികളിൽ ക്രിസ്തുവിലുള്ള പ്രത്യാശ നമ്മെ ഇളകാതെ കാക്കുന്നു.',
      reflectionQuestion: 'ഏതു കൊടുങ്കാറ്റിലാണ് ക്രിസ്തുവിൽ പ്രത്യാശ വെക്കേണ്ടത്?',
      prayer: 'യേശുവേ, എന്റെ പ്രത്യാശ അങ്ങയിലാണ്. എന്നെ ഉറപ്പിച്ചു നിർത്തേണമേ. ആമേൻ.',
      dailyAction: 'ക്രിസ്തുവിൽ പ്രത്യാശ അർപ്പിക്കുക.',
    },
    es: {
      title: 'El ancla de la esperanza',
      verseRef: 'Hebreos 6:19',
      verseText: 'La cual tenemos como segura y firme ancla del alma, y que penetra hasta dentro del velo.',
      devotion: 'Nuestra esperanza cristiana está firmemente anclada en el trono eterno de Dios.',
      reflectionQuestion: '¿En qué tormenta necesitas hoy el ancla de Cristo?',
      prayer: 'Señor Jesús, Tú eres el ancla de mi alma; sostenme firme. Amén.',
      dailyAction: 'Declara hoy en fe: "Jesús es el ancla de mi alma."',
    },
    fr: {
      title: 'L’ancre de l’âme',
      verseRef: 'Hébreux 6:19',
      verseText: 'Cette espérance, nous la possédons comme une ancre de l’âme, sûre et solide; elle pénètre au delà du voile.',
      devotion: 'Au milieu des tempêtes, notre espérance en Christ est une ancre inébranlable.',
      reflectionQuestion: 'Quelle tempête traversez-vous où Christ est votre ancre?',
      prayer: 'Seigneur Jésus, sois l’ancre de mon âme face aux vents contraires. Amen.',
      dailyAction: 'Rappelez-vous aujourd’hui que Jésus est votre roc.',
    },
    de: {
      title: 'Der feste Anker der Seele',
      verseRef: 'Hebräer 6:19',
      verseText: 'Welche wir haben als einen sicheren und festen Anker unserer Seele, der auch hineingeht in das Inwendige des Vorhangs.',
      devotion: 'In jedem Sturm des Lebens ist unsere christliche Hoffnung ein unerschütterlicher Anker.',
      reflectionQuestion: 'In welchem Lebenssturm brauchst du heute Halt?',
      prayer: 'Herr Jesus, Du bist der Anker meiner Seele. Halte mich fest. Amen.',
      dailyAction: 'Vertraue heute fest auf Gottes Treue.',
    },
  },

  // 10: Galatians 5:22-23
  10: {
    en: {
      title: 'Walking in the Spirit',
      verseRef: 'Galatians 5:22-23',
      verseText: 'But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance: against such there is no law.',
      devotion: 'Notice that Scripture speaks of the "fruit" of the Spirit, not the "work" of the flesh. Fruit cannot be forced or manufactured through human willpower; it naturally grows when a branch remains intimately connected to the Vine. As you yield each moment of your day to the Holy Spirit, His divine character—patience in traffic, joy in trials, gentleness in conflict—will blossom in your life.',
      reflectionQuestion: 'Which specific fruit of the Spirit is God calling you to manifest today in a challenging relationship?',
      prayer: 'Holy Spirit, I yield my tongue, my reactions, and my heart to You. Prune away bitterness and impatience, and produce Your sweet fruit of love, joy, and peace in my conduct today. Amen.',
      dailyAction: 'Choose one fruit of the Spirit (e.g. gentleness or patience) and make it your conscious spiritual focus for every interaction today.',
    },
    te: {
      title: 'ఆత్మానుసారమైన నడవడి',
      verseRef: 'గలతీయులకు 5:22-23',
      verseText: 'అయితే ఆత్మ ఫలమేమనగా: ప్రేమ, సంతోషము, సమాధానము, దీర్ఘశాంతము, దయాళుత్వము, మంచితనము, విశ్వాసము, సాత్వికము, ఆశానిగ్రహము. ఇట్టివాటికి విరోధమైన నియమమేదియు లేదు.',
      devotion: 'లేఖనాలు శరీర కార్యాలు అనక "ఆత్మ ఫలము" అని చెబుతున్నాయి. ఫలము మానవ ప్రయత్నంతో తయారుకాదు; కొమ్మ ద్రాక్షావల్లిలో అంటుకట్టబడినప్పుడు అది సహజంగా ఫలిస్తుంది. పరిశుద్ధాత్మకు సమర్పించుకున్నప్పుడు ఆయన సుగుణాలు మీ జీవితంలో పుష్పిస్తాయి.',
      reflectionQuestion: 'నేడు కష్టమైన సంబంధాలలో మీరు ప్రదర్శించవలసిన ఆత్మ ఫలము ఏది?',
      prayer: 'పరిశుద్ధాత్మ దేవా, నా మాటలను, ప్రతిస్పందనలను నీకు సమర్పిస్తున్నాను. చేదును తొలగించి ప్రేమ, సమాధానములను నాలో ఫలింపజేయుము. ఆమేన్.',
      dailyAction: 'ఏదైనా ఒక ఆత్మ ఫలమును (ఉదా: సాత్వికము లేదా దీర్ఘశాంతము) ఎన్నుకుని రోజంతా దానిపై దృష్టిపెట్టండి.',
    },
    hi: {
      title: 'आत्मा के अनुसार चलना',
      verseRef: 'गलतियों 5:22-23',
      verseText: 'पर आत्मा का फल प्रेम, आनन्द, शान्ति, धीरज, कृपा, भलाई, विश्वास, नम्रता, और संयम हैं; ऐसे ऐसे कामों के विरोध में कोई भी व्यवस्था नहीं।',
      devotion: 'पवित्र आत्मा का फल हमारे जीवन में ईश्वरीय स्वभाव को प्रकट करता है।',
      reflectionQuestion: 'आज कौन सा आत्मिक फल आपके जीवन में प्रकट होना चाहिए?',
      prayer: 'पवित्र आत्मा, मेरे जीवन में प्रेम, आनंद और शांति उत्पन्न करें। आमीन।',
      dailyAction: 'आज नम्रता और धीरज को अपनी प्राथमिकता बनाएं।',
    },
    ta: {
      title: 'ஆவியின் கனி',
      verseRef: 'கலாத்தியர் 5:22-23',
      verseText: 'ஆவியின் கனியோ, அன்பு, சந்தோஷம், சமாதானம், நீடியபொறுமை, தயவு, நற்குணம், விசுவாசம், சாந்தம், இச்சையடக்கம்; இப்படிப்பட்டவைகளுக்கு விரோதமான பிரமாணம் ஒன்றுமில்லை.',
      devotion: 'பரிசுத்த ஆவியானவரோடு இணைந்திருக்கும் போது தேவ சுபாவம் நம்மில் மலர்கிறது.',
      reflectionQuestion: 'இன்று நீங்கள் வெளிப்படுத்த வேண்டிய ஆவியின் கனி எது?',
      prayer: 'பரிசுத்த ஆவியானவரே, உமது அன்பும் சமாதானமும் என்னில் விளங்குவதாக. ஆமென்.',
      dailyAction: 'இன்று ஒருவருக்காவது தயவையும் சாந்தத்தையும் காட்டுங்கள்.',
    },
    kn: {
      title: 'ಆತ್ಮನ ಫಲ',
      verseRef: 'ಗಲಾತ್ಯರಿಗೆ 5:22-23',
      verseText: 'ಆತ್ಮನ ಫಲವೇನಂದರೆ: ಪ್ರೀತಿ, ಸಂತೋಷ, ಸಮಾಧಾನ, ದೀರ್ಘಶಾಂತಿ, ದಯೆ, ಉಪಕಾರ, ನಂಬಿಕೆ, ಸಾತ್ವಿಕತ್ವ, ಸ್ವಸ್ಥಬುದ್ಧಿ.',
      devotion: 'ಪವಿತ್ರಾತ್ಮನಿಗೆ ಸಮರ್ಪಿಸಿಕೊಂಡಾಗ ದೈವಿಕ ಗುಣಗಳು ಬೆಳೆಯುತ್ತವೆ.',
      reflectionQuestion: 'ಇಂದು ನೀವು ಪ್ರಕಟಿಸಬೇಕಾದ ಗುಣ ಯಾವುದು?',
      prayer: 'ಪವಿತ್ರಾತ್ಮನೇ, ನನ್ನಲ್ಲಿ ಪ್ರೀತಿ ಮತ್ತು ಸಮಾಧಾನವನ್ನು ಫಲಿಸು. ಆಮೆನ್.',
      dailyAction: 'ತಾಳ್ಮೆಯಿಂದ ನಡೆದುಕೊಳ್ಳಲು ಪ್ರಯತ್ನಿಸಿ.',
    },
    ml: {
      title: 'ആത്മാവിന്റെ ഫലം',
      verseRef: 'ഗലാത്യർ 5:22-23',
      verseText: 'ആത്മാവിന്റെ ഫലമോ: സ്നേഹം, സന്തോഷം, സമാധാനം, ദീർഘക്ഷമ, ദയ, പരോപകാരം, വിശ്വസ്തത, സൌമ്യത, ഇന്ദ്രിയജയം; ഈ വകെക്കു വിരോധമായി ഒരു ന്യായപ്രമാണവുമില്ല.',
      devotion: 'ദൈവാത്മാവിനാൽ നയിക്കപ്പെടുമ്പോൾ നമ്മുടെ ജീവിതം അനുഗ്രഹീത ഫലം നൽകുന്നു.',
      reflectionQuestion: 'ഏതു ഫലമാണ് ഇന്ന് കൂടുതൽ കാണിക്കേണ്ടത്?',
      prayer: 'പരിശുദ്ധാത്മാവേ, എന്നിൽ സ്നേഹവും സമാധാനവും വളർത്തേണമേ. ആമേൻ.',
      dailyAction: 'ഇന്ന് ക്ഷമയും സൌമ്യതയും പ്രകടിപ്പിക്കുക.',
    },
    es: {
      title: 'Caminando en el Espíritu',
      verseRef: 'Gálatas 5:22-23',
      verseText: 'Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley.',
      devotion: 'El fruto del Espíritu florece naturalmente cuando permanecemos unidos a Cristo.',
      reflectionQuestion: '¿Qué fruto del Espíritu necesitas manifestar hoy?',
      prayer: 'Espíritu Santo, produce en mí amor, gozo y paciencia en cada situación. Amén.',
      dailyAction: 'Elige la mansedumbre y la paciencia en tus conversaciones hoy.',
    },
    fr: {
      title: 'Marcher selon l’Esprit',
      verseRef: 'Galates 5:22-23',
      verseText: 'Mais le fruit de l’Esprit, c’est l’amour, la joie, la paix, la patience, la bonté, la bénignité, la fidélité, la douceur, la tempérance; la loi n’est pas contre ces choses.',
      devotion: 'Le Saint-Esprit fait grandir en nous Sa douceur et Sa paix surnaturelle.',
      reflectionQuestion: 'Quel fruit de l’Esprit devez-vous manifester aujourd’hui?',
      prayer: 'Saint-Esprit, transforme mes réactions par Ton amour et Ta paix. Amen.',
      dailyAction: 'Pratiquez la patience dans chaque échange aujourd’hui.',
    },
    de: {
      title: 'Wandeln im Geist',
      verseRef: 'Galater 5:22-23',
      verseText: 'Die Frucht aber des Geistes ist Liebe, Freude, Friede, Geduld, Freundlichkeit, Gütigkeit, Glaube, Sanftmut, Keuschheit. Wider solche ist das Gesetz nicht.',
      devotion: 'Gottes Geist bringt in unserem Leben göttlichen Charakter und Frieden hervor.',
      reflectionQuestion: 'Welche Frucht des Geistes soll heute in dir wachsen?',
      prayer: 'Heiliger Geist, forme mein Herz in Liebe, Freude und Sanftmut. Amen.',
      dailyAction: 'Übe heute bewusst Geduld und Freundlichkeit.',
    },
  },

  // 11: Joshua 1:9
  11: {
    en: {
      title: 'Strength for the Journey',
      verseRef: 'Joshua 1:9',
      verseText: 'Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.',
      devotion: 'Joshua stood on the banks of the Jordan River with the intimidating task of leading millions of people into uncharted territory after Moses had died. God’s counsel to Joshua was not a military strategy, but a spiritual command: "Be strong and of good courage." Courage is not the absence of fear; it is the holy conviction that God’s presence with you is infinitely greater than the obstacles before you.',
      reflectionQuestion: 'What intimidating conversation, project, or transition is God asking you to face with holy boldness this week?',
      prayer: 'Lord God, deliver me from timidity and paralysis. You have promised to be with me wherever I go. Clothe me with holy courage, and let me move forward in obedience knowing You go before me. Amen.',
      dailyAction: 'Identify one task or conversation you have been procrastinating out of fear, and take direct, courageous action on it today.',
    },
    te: {
      title: 'ప్రయాణమునకు దైవిక ధైర్యము',
      verseRef: 'యెహోషువ 1:9',
      verseText: 'నేను నీకాజ్ఞాపించియున్నాను గదా, నిబ్బరము కలిగి ధైర్యముగా నుండుము; దిగులుపడకుము జడియకుము, నీవు నడుచు మార్గమంతటిలో నీ దేవుడైన యెహోవా నీకు తోడైయుండును.',
      devotion: 'మోషే మరణించిన తర్వాత లక్షలాది ప్రజలను నడిపించే భయంకరమైన బాధ్యత యెహోషువ ముందు నిలిచింది. దేవుడు ఇచ్చిన సలహా యుద్ధ వ్యూహం కాదు, ఆధ్యాత్మిక ఆజ్ఞ: "నిబ్బరము కలిగి ధైర్యముగా ఉండుము." ధైర్యం అంటే భయం లేకపోవడం కాదు; దేవుని సన్నిధి ప్రతి అవరోధం కంటే గొప్పదన్న పరిశుద్ధ నిశ్చయత.',
      reflectionQuestion: 'దేవునిపై నమ్మకంతో మీరు పవిత్రమైన ధైర్యంతో ఎదుర్కోవలసిన కఠినమైన పరిస్థితి ఏమిటి?',
      prayer: 'సర్వశక్తిగల దేవా, భయాన్ని మరియు సంకోచాన్ని నా నుండి తొలగించుము. నాతో ఉంటానని వాగ్దానము చేసావు. ధైర్యముతో ముందుకు సాగే కృపను దయచేయుము. ఆమేన్.',
      dailyAction: 'భయముతో వాయిదా వేస్తున్న ఒక ముఖ్యమైన పనిని ఈ రోజే ధైర్యముగా ప్రారంభించండి.',
    },
    hi: {
      title: 'यात्रा के लिए सामर्थ्य',
      verseRef: 'यहोशू 1:9',
      verseText: 'क्या मैं ने तुझे आज्ञा नहीं दी? हियाव बांध और दृढ़ हो; भय न खा, और न तेरा मन कच्चा हो; क्योंकि जहां जहां तू जाएगा वहां वहां तेरा परमेश्वर यहोवा तेरे संग रहेगा।',
      devotion: 'साहस डर की अनुपस्थिति नहीं, बल्कि यह विश्वास है कि परमेश्वर आपके साथ हैं।',
      reflectionQuestion: 'आज किस चुनौती का सामना आपको पवित्र साहस के साथ करना है?',
      prayer: 'प्रभु, मुझे साहस और सामर्थ्य दीजिए। आप मेरे संग हैं, इसलिए मैं नहीं डरूँगा। आमीन।',
      dailyAction: 'जिस काम से डर लग रहा था, उसे आज ही हिम्मत से पूरा करें।',
    },
    ta: {
      title: 'பயணத்திற்கு பலன்',
      verseRef: 'யோசுவா 1:9',
      verseText: 'நான் உனக்குக் கட்டளையிடவில்லையா? பலங்கொண்டு திடமனதாயிரு; திகையாதே, கலங்காதே, நீ போகும் இடமெல்லாம் உன் தேவனாகிய கர்த்தர் உன்னோடே இருக்கிறார் என்றார்.',
      devotion: 'தேவன் நம்மோடு இருக்கிறார் என்ற விசுவாசமே நம்முடைய மெய்யான தைரியம்.',
      reflectionQuestion: 'எந்த சவாலை நீங்கள் தைரியத்தோடு எதிர்கொள்ள வேண்டும்?',
      prayer: 'ஆண்டவரே, பயத்தை நீக்கி உமது பரிசுத்த தைரியத்தால் என்னை நிரப்பும். ஆமென்.',
      dailyAction: 'இன்று ஒரு சவாலை தைரியத்தோடு எதிர்கொள்ளுங்கள்.',
    },
    kn: {
      title: 'ಪ್ರಯಾಣಕ್ಕೆ ಬಲ',
      verseRef: 'ಯೆಹೋಶುವ 1:9',
      verseText: 'ನಾನು ನಿನಗೆ ಆಜ್ಞಾಪಿಸಲಿಲ್ಲವೋ? ಧೈರ್ಯವಾಗಿರು, ಬಲವಾಗಿರು; ಹೆದರಬೇಡ, ಕಳವಳಗೊಳ್ಳಬೇಡ; ನೀನು ಹೋಗುವ ಕಡೆಯಲ್ಲೆಲ್ಲಾ ನಿನ್ನ ದೇವರಾದ ಕರ್ತನು ನಿನ್ನ ಸಂಗಡ ಇರುವನು.',
      devotion: 'ದೇವರ ಸನ್ನಿಧಿಯು ನಮಗೆ ಯಾವುದೇ ಕಷ್ಟವನ್ನು ಎದುರಿಸುವ ಶಕ್ತಿಯನ್ನು ಕೊಡುತ್ತದೆ.',
      reflectionQuestion: 'ಧೈರ್ಯದಿಂದ ಮಾಡಬೇಕಾದ ಕೆಲಸ ಯಾವುದು?',
      prayer: 'ಕರ್ತನೇ, ನನಗೆ ಧೈರ್ಯ ಮತ್ತು ಬಲವನ್ನು ದಯಪಾಲಿಸು. ಆಮೆನ್.',
      dailyAction: 'ಹೆದರಿಕೆಯಿಲ್ಲದೆ ಮುನ್ನಡೆಯಿರಿ.',
    },
    ml: {
      title: 'യാത്രയ്ക്കുള്ള ശക്തി',
      verseRef: 'യോശുവ 1:9',
      verseText: 'ഞാൻ നിന്നോടു കൽപിച്ചില്ലയോ? ഉറപ്പും ധൈര്യവുമുള്ളവനായിരിക്ക; ഭയപ്പെടരുതു, ഭ്രമിക്കയും അരുതു; നീ പോകുന്നേടത്തൊക്കെയും നിന്റെ ദൈവമായ യഹോവ നിന്നോടുകൂടെ ഉണ്ടു.',
      devotion: 'ദൈവം കൂടെയുണ്ടെന്ന നിശ്ചയമാണ് നമ്മുടെ ഏറ്റവും വലിയ ധൈര്യം.',
      reflectionQuestion: 'ധൈര്യത്തോടെ നേരിടേണ്ട പ്രതിസന്ധി ഏതാണ്?',
      prayer: 'ദൈവമേ, അങ്ങ് കൂടെയുള്ളതിനാൽ ഞാൻ ഭയപ്പെടുകയില്ല. എന്നെ ധൈര്യപ്പെടുത്തണമേ. ആമേൻ.',
      dailyAction: 'ഭയമില്ലാതെ ഒരു നല്ല തീരുമാനം എടുക്കുക.',
    },
    es: {
      title: 'Fortaleza para el camino',
      verseRef: 'Josué 1:9',
      verseText: 'Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.',
      devotion: 'La valentía es la santa convicción de que la presencia de Dios es mayor que cualquier obstáculo.',
      reflectionQuestion: '¿Qué paso valiente te está llamando Dios a dar esta semana?',
      prayer: 'Señor Dios, revísteme de santo valor sabiendo que Tú vas delante de mí. Amén.',
      dailyAction: 'Enfrenta con fe esa tarea que has estado postergando por temor.',
    },
    fr: {
      title: 'Force pour la marche',
      verseRef: 'Josué 1:9',
      verseText: 'Ne t’ai-je pas donné cet ordre: Fortifie-toi et prends courage? Ne t’effraie point et ne t’épouvante point, car l’Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.',
      devotion: 'Le courage n’est pas l’absence de peur, mais l’assurance que Dieu est avec nous.',
      reflectionQuestion: 'Quel défi devez-vous affronter avec audace aujourd’hui?',
      prayer: 'Seigneur, délivre-moi de la timidité et donne-moi un saint courage. Amen.',
      dailyAction: 'Accomplissez aujourd’hui une tâche que vous hésitiez à entreprendre.',
    },
    de: {
      title: 'Kraft für den Weg',
      verseRef: 'Josua 1:9',
      verseText: 'Siehe, ich habe dir geboten, daß du getrost und freudig seist. Laß dir nicht grauen und entsetze dich nicht; denn der HERR, dein Gott, ist mit dir in allem, was du tun wirst.',
      devotion: 'Mut bedeutet zu wissen, dass Gottes Gegenwart größer ist als jede Hürde.',
      reflectionQuestion: 'Welcher Situation musst du heute mutig entgegentreten?',
      prayer: 'Herr, schenke mir heiligen Mut. Du gehst vor mir her. Amen.',
      dailyAction: 'Packe heute eine herausfordernde Aufgabe mutig an.',
    },
  },
};

/**
 * Universal localized fallback generator for any language code.
 * Ensures that even if a language does not have a bespoke entry in MULTILINGUAL_DEVOTIONS_DB,
 * it returns properly structured, cleanly localized devotional text with the correct book name.
 */
function getUniversalDevotion(index: number, langCode: string, translationId: string): LocalizedDevotionData {
  const base = MULTILINGUAL_DEVOTIONS_DB[index] || MULTILINGUAL_DEVOTIONS_DB[0];
  if (base[langCode]) {
    return base[langCode];
  }

  // Check language relatives / aliases
  if (langCode === 'te' && base['te']) return base['te'];
  if (langCode === 'hi' && base['hi']) return base['hi'];
  if (langCode === 'ta' && base['ta']) return base['ta'];
  if (langCode === 'kn' && base['kn']) return base['kn'];
  if (langCode === 'ml' && base['ml']) return base['ml'];
  if (langCode === 'bn' && base['bn']) return base['bn'];
  if (langCode === 'mr' && base['mr']) return base['mr'];
  if (langCode === 'gu' && base['gu']) return base['gu'];
  if (langCode === 'es' && base['es']) return base['es'];
  if (langCode === 'fr' && base['fr']) return base['fr'];
  if (langCode === 'de' && base['de']) return base['de'];
  if (langCode === 'pt' && base['pt']) return base['pt'];
  if (langCode === 'zh' && base['zh']) return base['zh'];
  if (langCode === 'ar' && base['ar']) return base['ar'];
  if (langCode === 'ru' && base['ru']) return base['ru'];
  if (langCode === 'ko' && base['ko']) return base['ko'];
  if (langCode === 'ja' && base['ja']) return base['ja'];

  // Indian regional fallbacks
  if (['pa', 'or', 'ur', 'ne', 'as', 'sat', 'mai'].includes(langCode)) {
    return base['hi'] || base['en'];
  }

  // Romance languages fallback to Spanish or French
  if (['it', 'ro', 'pt', 'la'].includes(langCode)) {
    return base['es'] || base['fr'] || base['en'];
  }

  // Germanic languages fallback to German
  if (['nl', 'sv', 'no', 'da'].includes(langCode)) {
    return base['de'] || base['en'];
  }

  // Slavic languages fallback to Russian
  if (['uk', 'pl'].includes(langCode)) {
    return base['ru'] || base['en'];
  }

  return base['en'];
}

/**
 * Resolves a fully localized Daily Devotion item based on date and active Bible translation/language.
 */
export function getLocalizedDevotionForDate(
  date: Date = new Date(),
  translationId: string = 'KJV',
  customLangCode?: string
): DailyDevotionItem {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const dateStr = \`\${year}-\${month}-\${day}\`;

  const startOfYear = new Date(year, 0, 1);
  const diffTime = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
  
  const totalDevotionsCount = 12; // All 12 SELA devotions
  const devotionIndex = dayOfYear % totalDevotionsCount;
  
  const langCode = (customLangCode || getLanguageCodeFromTranslation(translationId)).toLowerCase();

  const localized = getUniversalDevotion(devotionIndex, langCode, translationId);

  // Book/chapter/verse mappings for all 12 devotions
  const bookMeta: Record<number, { bookId: string; chapter: number; verse: number }> = {
    0: { bookId: 'PSA', chapter: 46, verse: 10 },
    1: { bookId: 'PRO', chapter: 3, verse: 5 },
    2: { bookId: 'PHP', chapter: 4, verse: 6 },
    3: { bookId: 'MAT', chapter: 11, verse: 28 },
    4: { bookId: 'ISA', chapter: 40, verse: 31 },
    5: { bookId: 'ISA', chapter: 41, verse: 10 },
    6: { bookId: 'PSA', chapter: 119, verse: 105 },
    7: { bookId: 'PSA', chapter: 23, verse: 1 },
    8: { bookId: 'EPH', chapter: 3, verse: 17 },
    9: { bookId: 'HEB', chapter: 6, verse: 19 },
    10: { bookId: 'GAL', chapter: 5, verse: 22 },
    11: { bookId: 'JOS', chapter: 1, verse: 9 },
  };

  const meta = bookMeta[devotionIndex] || { bookId: 'PSA', chapter: 46, verse: 10 };
  const localizedBookName = getLocalizedBookName(meta.bookId, translationId || langCode);
  const localizedRef = \`\${localizedBookName} \${meta.chapter}:\${meta.verse}\`;

  const transInfo = getTranslationInfo(translationId);
  const transAbbr = transInfo ? transInfo.abbreviation : (translationId ? translationId.toUpperCase() : langCode.toUpperCase());

  return {
    id: \`devotion-\${dateStr}-\${langCode}\`,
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
 * Resolves a fully localized Daily Scripture item based on date and active Bible translation/language.
 */
export function getLocalizedDailyScriptureForDate(
  date: Date = new Date(),
  translationId: string = 'KJV',
  customLangCode?: string
): DailyScriptureItem {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const dateStr = \`\${year}-\${month}-\${day}\`;

  const langCode = (customLangCode || getLanguageCodeFromTranslation(translationId)).toLowerCase();
  const devotion = getLocalizedDevotionForDate(date, translationId, langCode);

  return {
    id: \`ds-\${dateStr}-\${langCode}\`,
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
`;

fs.writeFileSync(targetFile, tsCode, 'utf8');
console.log('Successfully generated enriched multilingualDevotions.ts at', targetFile);
