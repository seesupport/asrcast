/* ============================================================
   محتوى لقاء: الدحيح راسبوتين 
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

/* ================== البيانات النهائية ================== */
window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT['saad-ibn-abi-waqqas'] = {
  parts: [
    {
      id: 'part-1',
      title: 'الدحيح - راسبوتين',
      video: 'https://www.youtube.com/watch?v=MDeuD1dbh8Q',
      summary: [      ],
      transcript: parseTranscript(RAW_P1)
      }
  ]
};
