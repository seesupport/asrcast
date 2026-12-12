/* ============================================================
 محتوى لقاء: 2026-12-12-ليه-الكورة-في-مصر-شكاها-مختلف-عن-أوروبا 
   p_RAW(s) ثم parts — كل جزء منفصل ليسهل تعديله
   ============================================================ */

/* ================== النصوص الخام ================== */
const RAW_P1 = `

`;

/* ================== محلل النص ================== */
function parseTranscript(raw){
  return raw.trim().split('\n').map(line => {
    const p = line.indexOf('|');
    if(p === -1) return null;
    const parts = line.slice(0, p).trim().split(':').map(Number);
    if(parts.length < 2 || isNaN(parts[0]) || isNaN(parts[1])) return null;
    return { t: parts[0]*60 + parts[1], text: line.slice(p+1).trim() };
  }).filter(Boolean);
}

function parseTranscriptDur(raw){
  return raw.trim().split('\n').map(line => {
    line = line.trim();
    if(!line) return null;
    const m = line.match(/^(\d+):(\d{2})/);
    if(!m) return null;
    const t = parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
    let rest = line.slice(m[0].length);
    rest = rest.replace(
      /^[\d\s]*(?:(?:دقيقتان|دقيقة|دقائق|ثانيتان|ثانية|ثواني|ثوان)(?:\s*و[\d\s]*(?:دقيقتان|دقيقة|دقائق|ثانيتان|ثانية|ثواني|ثوان))?)?\s*/,
      ''
    );
    return { t, text: rest.trim() };
  }).filter(item => item && item.text);
}

window.SITE_SETTINGS = {

  /* ---------- اسم الموقع ---------- */
  siteName: 'عصر بودكاست',                 // ← بديل "الطود العظيم"
  siteTagline: 'دروس ومحاضرات علمية',

  /* ---------- قائمة اللقاءات ---------- */
  /* id يجب أن يطابق المفتاح في ملف المحتوى */
  lectures: [
    {
      id: '2026-12-12-ليه-الكورة-في-مصر-شكاها-مختلف-عن-أوروبا',
      title: 'الكورة في مصر',
      icon: 'bi-person-badge-fill'
    }
  ],

  /* ---------- القناة ---------- */
  /* اترك url فارغًا لإخفاء شريط الدعم كاملًا */
  channel: {
    url: 'https://www.youtube.com/@%D8%A7%D9%84%D8%A3%D8%A6%D9%85%D8%A9_%D8%A7%D9%84%D8%A3%D8%B9%D9%84%D8%A7%D9%85',
    vodafoneTitle: 'رقم فودافون كاش موجود في وصف قناة اليوتيوب',
    subscribeUrl: '',   // إذا تُرك فارغًا يُشتق من url
    joinUrl: ''         // إذا تُرك فارغًا يُشتق من url
  },

  /* ---------- تلجرام ---------- */
  /* اترك groupId و token فارغين لتعطيل رسائل التواجد */
  telegram: {
    groupId: '-1001265618980',
    token: '5013223096:AAH2QsWB8_aDtwtiKJK44SD-p4AgyUBXCPs'
  }
};

/* ================== البيانات النهائية ================== */
window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT['2026-12-12-ليه-الكورة-في-مصر-شكاها-مختلف-عن-أوروبا'] = {
  parts: [
    {
      id: 'part-1',
      title: '  2026-12-12-ليه-الكورة-في-مصر-شكاها-مختلف-عن-أوروبا ',
      video: 'https://www.youtube.com/watch?v=lxqI-ogBAtk',
      summary: [    ],
      transcript: parseTranscriptDur(RAW_P1)
      }
  ]
};

