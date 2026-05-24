const express = require('express');
const router = express.Router();

// Local knowledge base for Sri Lankan expats in Gulf countries
const localKnowledge = {
  salary: {
    en: "If you are experiencing salary delays: \n1. Keep records of all worked hours and bank statements showing unpaid months.\n2. Try to communicate in writing with your employer.\n3. If unresolved for over 2 months, visit the Sri Lankan Embassy labor section in your country or file a case on the local Labor Ministry portal (e.g., Qiwa in Saudi Arabia, MOHRE in UAE).\n4. Contact SLBFE (Sri Lanka Bureau of Foreign Employment) at +94 11 2879900.",
    si: "ඔබගේ වැටුප් ප්‍රමාද වී ඇත්නම්:\n1. ඔබ වැඩ කල පැය ගණන සහ වැටුප් නොලැබුණු මාස පෙන්වන බැංකු ප්‍රකාශන ළඟ තබාගන්න.\n2. සේවායෝජකයා සමඟ ලිඛිතව සන්නිවේදනය කිරීමට උත්සාහ කරන්න.\n3. මාස 2කට වඩා වැටුප් ප්‍රමාද නම්, ශ්‍රී ලංකා තානාපති කාර්යාලයේ කම්කරු අංශයට යන්න හෝ දේශීය කම්කරු අමාත්‍යාංශ ද්වාරයෙහි (උදා: සෞදි අරාබියේ Qiwa, එක්සත් අරාබි එමීර් රාජ්‍යයේ MOHRE) පැමිණිල්ලක් දමන්න.\n4. ශ්‍රී ලංකා විදේශ සේවා නියුක්ති කාර්යාංශය (SLBFE) අමතන්න: +94 11 2879900.",
    ta: "உங்களுக்கு சம்பளம் தாமதமாக வழங்கப்பட்டால்:\n1. நீங்கள் வேலை செய்த நேரங்கள் மற்றும் சம்பளம் வழங்கப்படாத மாதங்களைக் காட்டும் வங்கி அறிக்கைகளைப் பாதுகாக்கவும்.\n2. உங்கள் முதலாளி உடன் எழுத்துப்பூர்வமாக தொடர்பு கொள்ள முயற்சிக்கவும்.\n3. 2 மாதங்களுக்கும் மேலாக தீர்க்கப்படாவிட்டால், உங்கள் நாட்டில் உள்ள இலங்கை தூதரகத்தின் தொழிலாளர் பிரிவை அணுகவும் அல்லது உள்ளூர் தொழிலாளர் அமைச்சக இணையதளத்தில் (எ.கா: சவுதி அரேபியாவில் Qiwa, ஐக்கிய அரபு அமீரகத்தில் MOHRE) புகார் அளிக்கவும்.\n4. இலங்கை வெளிநாட்டு வேலைவாய்ப்பு பணியகத்தை (SLBFE) தொடர்பு கொள்ளவும்: +94 11 2879900."
  },
  visa: {
    en: "For Visa & Passport Issues:\n1. Passport Renewal: Apply at least 6 months before expiry at the Sri Lankan Embassy. Required: current passport, Sri Lankan National Identity Card (NIC), birth certificate, and job visa copy.\n2. Overstaying: Fines accumulate daily. You must apply for an exit permit to leave if your visa has expired and your sponsor (Kafeel) does not renew it.\n3. Huroob/Absconding: If your employer files a Huroob (runaway) status, you cannot work or travel easily. Visit the Embassy immediately for legal shelter and assistance.",
    si: "වීසා සහ විදේශ ගමන් බලපත්‍ර ගැටළු සඳහා:\n1. විදේශ ගමන් බලපත්‍රය අලුත් කිරීම: කල් ඉකුත් වීමට අවම වශයෙන් මාස 6කට පෙර ශ්‍රී ලංකා තානාපති කාර්යාලයට අයදුම් කරන්න. අවශ්‍ය දෑ: වත්මන් බලපත්‍රය, ජාතික හැඳුනුම්පත (NIC), උප්පැන්න සහතිකය සහ රැකියා වීසා කොපිය.\n2. නීති විරෝධී ලෙස රැඳී සිටීම: වීසා කාලය ඉක්මවා ගියහොත් දිනපතා දඩ මුදල් එකතු වේ. ඔබගේ අනුග්‍රාහකයා (කෆීල්) වීසා අලුත් නොකරන්නේ නම්, රටින් පිටවීමට පිටවීමේ බලපත්‍රයක් (Exit Permit) ලබා ගත යුතුය.\n3. හුරූබ් (Huroob) තත්ත්වය: සේවායෝජකයා ඔබ පලාගිය අයෙකු ලෙස වාර්තා කළහොත් (Huroob), ඔබට වැඩ කිරීමට හෝ පහසුවෙන් ගමන් කිරීමට නොහැක. නීතිමය සහය සඳහා වහාම තානාපති කාර්යාලය අමතන්න.",
    ta: "விசா மற்றும் பாஸ்போர்ட் சிக்கல்களுக்கு:\n1. பாஸ்போர்ட் புதுப்பித்தல்: காலாவதியாவதற்கு குறைந்தபட்சம் 6 மாதங்களுக்கு முன்பு இலங்கை தூதரகத்தில் விண்ணப்பம் செய்க. தேவையானவை: தற்போதைய பாஸ்போர்ட், இலங்கை தேசிய அடையாள அட்டை (NIC), விசா நகல்.\n2. விசா காலம் முடிந்து தங்குதல்: அபராதம் தினசரி அதிகரிக்கும். உங்கள் விசா காலாவதியாகி, உங்கள் முதலாளி (கஃபீல்) அதைப் புதுப்பிகவில்லை என்றால், நீங்கள் வெளியேற 'எக்சிட் பெர்மிட்' (Exit Permit) விண்ணப்பிக்க வேண்டும்.\n3. ஹுரூப் (ஓடிவிட்டதாக அறிவித்தல்): உங்கள் முதலாளி உங்களை 'ஹுரூப்' என்று பதிவு செய்தால், உங்களால் வேலை செய்யவோ அல்லது எளிதாக பயணம் செய்யவோ முடியாது. சட்ட உதவிக்கு உடனடியாக தூதரகத்தை அணுகவும்."
  },
  contract: {
    en: "For Work Agreement / Contract Issues:\n1. In the Gulf, the employment contract registered in the official Arabic portal (e.g., Qiwa or MOHRE) is the only legally binding document.\n2. If your employer forces you to work longer hours, pays less than agreed, or changes your job role, keep a copy of your original contract signed before departure.\n3. Submit a complaint to the SLBFE Conciliation Division or the Sri Lankan Embassy labor welfare officer.",
    si: "වැඩ ගිවිසුම්/කොන්ත්‍රාත් ගැටළු සඳහා:\n1. ගල්ෆ් කලාපයේදී, නිල අරාබි ද්වාරයෙහි (උදා: Qiwa හෝ MOHRE) ලියාපදිංචි කර ඇති සේවා ගිවිසුම පමණක් නීත්‍යානුකූලව වලංගු වේ.\n2. ගිවිසුම්ගත මුදලට වඩා අඩු වැටුපක් ගෙවීම හෝ රැකියා ස්වභාවය වෙනස් කිරීම සේවායෝජකයා විසින් සිදුකරන්නේ නම්, ඔබ ලංකාවෙන් පිටවීමට පෙර අත්සන් කල මුල් ගිවිසුමේ පිටපතක් ළඟ තබාගන්න.\n3. තානාපති කාර්යාලයේ කම්කරු සුභසාධන නිලධාරියාට හෝ විදේශ සේවා නියුක්ති කාර්යාංශයේ පැමිණිලි අංශයට දන්වන්න.",
    ta: "வேலை ஒப்பந்தம் / ஒப்பந்த சிக்கல்களுக்கு:\n1. வளைகுடாவில், அதிகாரப்பூர்வ அரபு இணையதளத்தில் (எ.கா: Qiwa அல்லது MOHRE) பதிவு செய்யப்பட்ட வேலை ஒப்பந்தம் மட்டுமே சட்டப்பூர்வமாக செல்லுபடியாகும்.\n2. உங்கள் முதலாளி ஒப்பந்தத்தை விட குறைவான சம்பளம் கொடுத்தாலோ, அசல் ஒப்பந்தத்தின் நகலை வைத்திருக்கவும்.\n3. இலங்கை தூதரக தொழிலாளர் நல அதிகாரி அல்லது SLBFE புகார்கள் பிரிவிடம் புகார் அளிக்கவும்."
  },
  emergency: {
    en: "EMERGENCY CONTACT DETAILS FOR SRI LANKAN EXPATS:\n- SLBFE Hotline (24/7): +94 11 2879900 or 1989 (within Sri Lanka)\n- Embassy Riyadh (Saudi Arabia): +966 11 460 8440\n- Consulate Jeddah (Saudi Arabia): +966 12 669 0045\n- Embassy Abu Dhabi (UAE): +971 2 631 6644\n- Consulate Dubai (UAE): +971 4 225 9555\n- Embassy Doha (Qatar): +974 4467 4847\n- Embassy Muscat (Oman): +968 24 697947\n- Embassy Kuwait City (Kuwait): +965 2531 4301\n- Embassy Manama (Bahrain): +973 1772 2611\nIf you are in immediate physical danger, contact local police (999 or 911 depending on the country) and then inform the Sri Lankan Embassy.",
    si: "ශ්‍රී ලාංකිකයන් සඳහා හදිසි ඇමතුම් විස්තර:\n- විදේශ සේවා නියුක්ති කාර්යාංශය (24/7): +94 11 2879900 හෝ 1989 (ලංකාව තුළ)\n- රියාද් තානාපති කාර්යාලය (සෞදි): +966 11 460 8440\n- ජෙද්දා කොන්සල් කාර්යාලය (සෞදි): +966 12 669 0045\n- අබුඩාබි තානාපති කාර්යාලය (UAE): +971 2 631 6644\n- ඩුබායි කොන්සල් කාර්යාලය (UAE): +971 4 225 9555\n- දෝහා තානාපති කාර්යාලය (කටාර්): +974 4467 4847\n- මස්කට් තානාපති කාර්යාලය (ඕමානය): +968 24 697947\n- කුවේට් තානාපති කාර්යාලය (කුවේට්): +965 2531 4301\n- මනමා තානාපති කාර්යාලය (බහරේන්): +973 1772 2611\nඔබ ශාරීරික අනතුරක සිටී නම්, වහාම දේශීය පොලිසිය අමතන්න (999 හෝ 911) ඉන්පසු ශ්‍රී ලංකා තානාපති කාර්යාලයට දන්වන්න.",
    ta: "இலங்கை வெளிநாட்டினருக்கான அவசர தொடர்பு விவரங்கள்:\n- SLBFE அவசர உதவி எண் (24/7): +94 11 2879900 அல்லது 1989\n- ரியாத் தூதரகம்: +966 11 460 8440\n- ஜேடா தூதரகம்: +966 12 669 0045\n- அபுதாபி தூதரகம்: +971 2 631 6644\n- துபாய் தூதரகம்: +971 4 225 9555\n- தோஹா தூதரகம்: +974 4467 4847\n- மஸ்கட் தூதரகம்: +968 24 697947\n- குவைத் தூதரகம்: +965 2531 4301\n- மனாமா தூதரகம்: +973 1772 2611\nஉடனடி ஆபத்து இருந்தால், உள்ளூர் காவல்துறையை (999 அல்லது 911) தொடர்புகொண்டு, பின்னர் இலங்கை தூதரகத்திற்கு தகவல் தெரிவிக்கவும்."
  }
};

const categoryKeywords = {
  Salary: 'salary OR unpaid OR wages OR job OR company OR රැකියා OR පඩි OR වැටුප්',
  Visa: 'visa OR passport OR iqama OR residence OR වීසා OR පාස්පෝට්',
  Legal: 'legal OR law OR labor OR contract OR kafeel OR නීති',
  Emergency: 'emergency OR embassy OR police OR help OR sos OR හදිසි',
  General: 'sri lankan abroad OR kuwait OR dubai OR qatar OR saudi'
};

const Video = require('../models/Video');

// Simple rule-based matched responder (helps if Gemini API key isn't provided or fails)
const getLocalResponse = (message, lang) => {
  const msg = message.toLowerCase();
  let response = "";

  if (msg.includes('salary') || msg.includes('pay') || msg.includes('money') || msg.includes('පඩි') || msg.includes('වැටුප්') || msg.includes('unpaid') || msg.includes('wages') || msg.includes('job') || msg.includes('company') || msg.includes('රැකියා')) {
    response = localKnowledge.salary[lang] || localKnowledge.salary.en;
  } else if (msg.includes('visa') || msg.includes('passport') || msg.includes('overstay') || msg.includes('iqama') || msg.includes('residence') || msg.includes('වීසා') || msg.includes('පාස්පෝට්')) {
    response = localKnowledge.visa[lang] || localKnowledge.visa.en;
  } else if (msg.includes('contract') || msg.includes('agreement') || msg.includes('kafeel') || msg.includes('sponsor') || msg.includes('legal') || msg.includes('labor') || msg.includes('law') || msg.includes('නීති')) {
    response = localKnowledge.contract[lang] || localKnowledge.contract.en;
  } else if (msg.includes('emergency') || msg.includes('danger') || msg.includes('police') || msg.includes('sos') || msg.includes('embassy') || msg.includes('help') || msg.includes('හදිසි')) {
    response = localKnowledge.emergency[lang] || localKnowledge.emergency.en;
  } else {
    // Default reply
    if (lang === 'si') {
      response = "මම ගල්ෆ් රටවල වෙසෙන ශ්‍රී ලාංකිකයන් සඳහා වන ස්මාර්ට් තානාපති සහායකයා වෙමි. වැටුප් ගැටළු, වීසා/පාස්පෝට් ගැටළු, සේවා ගිවිසුම්, තානාපති සේවා හෝ හදිසි සහාය ගැන මගෙන් විමසන්න.";
    } else if (lang === 'ta') {
      response = "வளைகுடா நாடுகளில் வாழும் வளைகுடா நாடுகளில் வாழும் வளைகுடா நாடுகளில் வாழும் வளைகுடா நாடுகளில் வாழும் வளைகுடா நாடுகளில் வாழும் இலங்கை வெளிநாட்டினருக்கான ஸ்மார்ட் தூதரக உதவியாளர் நான். சம்பளப் பிரச்சினை, விசா/பாஸ்போர்ட் சிக்கல், வேலை ஒப்பந்தங்கள், தூதரக சேவைகள் அல்லது அவசர உதவி குறித்து என்னிடம் கேளுங்கள்.";
    } else {
      response = "I am the Smart Embassy Assistant for Sri Lankans living in Gulf countries. You can ask me about salary delays, visa/passport issues, employment contract details, embassy guidance, or emergency support.";
    }
  }

  return response;
};

// @desc    Get AI Chat Assistance (Publicly accessible to help all expats instantly)
// @route   POST /api/ai/chat
// @access  Public
router.post('/chat', async (req, res) => {
  const { message, language = 'en' } = req.body;

  if (!message) {
    return res.status(400).json({ message: "Message is required" });
  }

  // Determine standard code ('en', 'si', 'ta')
  let lang = 'en';
  if (language.startsWith('si') || language === 'sinhala') lang = 'si';
  if (language.startsWith('ta') || language === 'tamil') lang = 'ta';

  // Strong AI Category Detection
  const msg = message.toLowerCase();
  let detectedCategory = 'General';
  
  if (msg.includes('salary') || msg.includes('delayed salary') || msg.includes('unpaid') || msg.includes('wages') || msg.includes('bonus') || msg.includes('company') || msg.includes('employer') || msg.includes('පඩි') || msg.includes('වැටුප්')) {
    detectedCategory = 'Salary';
  } else if (msg.includes('visa') || msg.includes('passport') || msg.includes('iqama') || msg.includes('residence') || msg.includes('renewal') || msg.includes('overstay') || msg.includes('වීසා') || msg.includes('පාස්පෝට්')) {
    detectedCategory = 'Visa';
  } else if (msg.includes('legal') || msg.includes('law') || msg.includes('labor') || msg.includes('contract') || msg.includes('kafeel') || msg.includes('complaint') || msg.includes('නීති')) {
    detectedCategory = 'Legal';
  } else if (msg.includes('emergency') || msg.includes('police') || msg.includes('embassy') || msg.includes('sos') || msg.includes('danger') || msg.includes('help') || msg.includes('හදිසි')) {
    detectedCategory = 'Emergency';
  }

  let formattedVideos = [];
  let isFallbackVideo = false;

  try {
    try {
      const dbVideos = await Video.find({});
      const userWords = message.split(' ').map(w => w.replace(/[^a-zA-Z0-9\u0D80-\u0DFF\u0B80-\u0BFF]/gi, '').toLowerCase()).filter(w => w.length > 2);

      let scoredVideos = [];

      for (const vid of dbVideos) {
        let score = 0;
        const title = (vid.title || '').toLowerCase();
        const desc = (vid.description || '').toLowerCase();
        const keywords = (vid.keywords || []).map(k => k.toLowerCase());

        userWords.forEach(word => {
          if (title.includes(word)) score += 5;
          if (desc.includes(word)) score += 2;
          if (keywords.includes(word)) score += 3;
          if (keywords.some(k => k.includes(word))) score += 2;
        });

        // Boost score if the detected category matches the video category
        if (vid.category === detectedCategory && detectedCategory !== 'General') {
           score += 10;
        }

        if (score > 0) {
          scoredVideos.push({ video: vid, score });
        }
      }

      scoredVideos.sort((a, b) => b.score - a.score);

      console.log(`\n--- AI Chat Recommendation Debug ---`);
      console.log(`Detected category: ${detectedCategory}`);
      console.log(`Matched videos: ${scoredVideos.length}`);
      if (scoredVideos.length > 0) {
         console.log(`Matching score (Top 1): ${scoredVideos[0].score}`);
      }

      if (scoredVideos.length > 0) {
        const top3 = scoredVideos.slice(0, 3);
        formattedVideos = top3.map(sv => ({
            videoId: sv.video.videoId || sv.video._id,
            title: sv.video.title,
            thumbnail: `https://img.youtube.com/vi/${sv.video.videoId || sv.video._id}/hqdefault.jpg`,
            url: `https://www.youtube.com/watch?v=${sv.video.videoId || sv.video._id}`,
            category: sv.video.category
        }));
      } else {
         // Fallback to latest 3 videos if no related match found
         const latestVideos = await Video.find({}).sort({ publishedAt: -1, createdAt: -1 }).limit(3);
         formattedVideos = latestVideos.map(vid => ({
            videoId: vid.videoId || vid._id,
            title: vid.title,
            thumbnail: `https://img.youtube.com/vi/${vid.videoId || vid._id}/hqdefault.jpg`,
            url: `https://www.youtube.com/watch?v=${vid.videoId || vid._id}`,
            category: vid.category
         }));
         isFallbackVideo = true;
         console.log(`Fallback: Showing latest 3 videos from channel.`);
      }
      console.log(`------------------------------------\n`);
    } catch (dbErr) {
      console.error("Local video scoring search failed:", dbErr);
    }

    // Check if Gemini API key exists in environment
    if (process.env.GEMINI_API_KEY) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500); // Strict 2.5s response timeout guarantee

        const apiResponse = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are an AI assistant built to help Sri Lankan expatriates living in Gulf countries (Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain). 
                      Provide a helpful response to the following query in the language: ${lang === 'si' ? 'Sinhala' : lang === 'ta' ? 'Tamil' : 'English'}.
                      Focus heavily on labor rights, embassy locations, exit permits, passport renewals, salary recovery, and official support mechanisms. Keep your tone supportive, legal, and highly practical.
                      Query: "${message}"`
                    }
                  ]
                }
              ],
              generationConfig: {
                maxOutputTokens: 800
              }
            }),
            signal: controller.signal
          }
        );

        clearTimeout(timeoutId);

        if (!apiResponse.ok) {
          throw new Error(`HTTP error! status: ${apiResponse.status}`);
        }

        const parsed = await apiResponse.json();
        
        if (parsed.candidates && parsed.candidates[0] && parsed.candidates[0].content && parsed.candidates[0].content.parts[0]) {
          return res.json({ 
            reply: parsed.candidates[0].content.parts[0].text,
            category: detectedCategory,
            videos: formattedVideos,
            isFallbackVideo: isFallbackVideo
          });
        } else {
          throw new Error("Invalid response candidate structure");
        }
      } catch (err) {
        console.error("Gemini API connection failed or timed out:", err.message);
        // Instant graceful local fallback return in less than 3s
        return res.json({ 
          reply: getLocalResponse(message, lang), 
          category: detectedCategory,
          videos: formattedVideos,
          isFallback: true,
          isFallbackVideo: isFallbackVideo
        });
      }
    } else {
      // Use local knowledge system directly if no key is defined
      const responseText = getLocalResponse(message, lang);
      return res.json({ 
        reply: responseText, 
        category: detectedCategory,
        videos: formattedVideos,
        isFallback: true,
        isFallbackVideo: isFallbackVideo
      });
    }
  } catch (error) {
    console.error("Critical AI Chat Route Error:", error.message);
    res.status(500).json({ message: "Internal server error. Chat response failed." });
  }
});

module.exports = router;
