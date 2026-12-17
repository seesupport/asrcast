<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عصر بودكاست — </title> 

<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">

<style>
  :root{
    --brand:#1d4ed8; --brand-2:#1e40af; --brand-3:#e6efff; --brand-4:#3b82f6;
    --ink:#1e293b; --paper:#f4f7fb;
    --sup-h:0px;
  }
  body{
    font-family:'Cairo',system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;
    background:var(--paper);color:var(--ink);min-height:100vh;
    padding-bottom:calc(var(--sup-h) + 24px);
  }
  .site-nav{background:linear-gradient(135deg,#0b2e6b 0%,#1d4ed8 100%);box-shadow:0 3px 16px rgba(13,46,107,.28)}
  .site-nav .navbar-brand{color:#fff;font-weight:800;line-height:1.15}
  .site-nav .navbar-brand small{display:block;font-size:.68rem;font-weight:400;opacity:.8}
  .brand-badge{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.2);font-size:1.25rem;color:#bfdbfe}
  .site-nav .nav-link{color:rgba(255,255,255,.85);font-weight:600}
  .site-nav .nav-link:hover,.site-nav .nav-link.active{color:#fff}
  .card{border:0;border-radius:16px;box-shadow:0 4px 18px rgba(13,46,107,.08);overflow:hidden}
  .card-header{background:#fff;border-bottom:1px solid #e9eef7;font-weight:700;color:var(--brand);display:flex;align-items:center;gap:.5rem}
  .card-footer{background:#fff;border-top:1px solid #e9eef7}
  .lecture-btn{width:100%;border:0;background:#fff;padding:.8rem 1rem;display:flex;gap:.55rem;align-items:center;font-weight:700;color:var(--brand);text-align:right;border-bottom:1px solid #e9eef7;cursor:pointer;transition:.15s}
  .lecture-btn:hover{background:#f4f8ff}
  .lecture-btn.active{background:var(--brand-3)}
  .lecture-btn .chev{transition:transform .25s;font-size:.8rem;opacity:.6}
  .lecture-btn.open .chev{transform:rotate(180deg)}
  .parts{display:none;background:#fbfcff}
  .parts.open{display:block}
  .part-link{display:flex;gap:.5rem;align-items:center;padding:.6rem 1.1rem .6rem 2rem;color:#3f5066;text-decoration:none;font-size:.92rem;border-bottom:1px dashed #e9eef7;transition:.15s}
  .part-link:hover{background:#edf4ff;color:var(--brand)}
  .part-link.active{background:var(--brand);color:#fff}
  .part-link i{font-size:.95rem;opacity:.85}
  .video-wrap{background:#000;aspect-ratio:16/9;width:100%;position:relative}
  .video-wrap video{width:100%;height:100%;display:block;object-fit:contain;background:#000}
  .yt-host{width:100%;height:100%}
  .yt-host iframe{width:100%!important;height:100%!important;border:0;display:block}
  .video-wrap.yt-offscreen{position:fixed;left:-9999px;top:0;width:480px;height:270px;z-index:0}
  .audio-wrap{padding:2rem 1.25rem;text-align:center;color:#fff;background:radial-gradient(circle at 50% 0%,#2563eb 0%,#0b2e6b 70%)}
  .eq{display:flex;gap:7px;align-items:flex-end;justify-content:center;height:86px;margin-bottom:1rem}
  .eq span{width:11px;height:18%;border-radius:6px;background:linear-gradient(180deg,#bfdbfe,#60a5fa);transform-origin:bottom;transition:.2s}
  .audio-wrap.playing .eq span{animation:bounce 1.05s infinite ease-in-out}
  .eq span:nth-child(1){animation-delay:0s}.eq span:nth-child(2){animation-delay:.12s}.eq span:nth-child(3){animation-delay:.24s}.eq span:nth-child(4){animation-delay:.36s}.eq span:nth-child(5){animation-delay:.48s}.eq span:nth-child(6){animation-delay:.6s}.eq span:nth-child(7){animation-delay:.72s}.eq span:nth-child(8){animation-delay:.84s}.eq span:nth-child(9){animation-delay:.96s}
  @keyframes bounce{0%,100%{height:18%}50%{height:92%}}
  .audio-title{font-weight:700;margin-bottom:1rem;font-size:1.05rem}
  .audio-controls{display:flex;align-items:center;gap:.75rem;justify-content:center;flex-wrap:wrap;max-width:640px;margin:0 auto}
  .audio-controls input[type=range]{flex:1;min-width:180px;accent-color:#bfdbfe}
  .audio-time{font-size:.82rem;opacity:.85;font-variant-numeric:tabular-nums;min-width:96px}
  .state-wrap{padding:2.5rem 1rem;text-align:center;background:#f7faff}
  .state-wrap i{font-size:2.4rem;color:var(--brand);opacity:.75}
  .state-wrap p{margin:.75rem 0 1rem;font-weight:700;color:#3b5066}
  .btn-brand{background:var(--brand);border-color:var(--brand);color:#fff;font-weight:700}
  .btn-brand:hover{background:var(--brand-2);border-color:var(--brand-2);color:#fff}
  .form-check-input:checked{background-color:var(--brand);border-color:var(--brand)}
  .form-check-input:focus{box-shadow:0 0 0 .2rem rgba(29,78,216,.15)}
  .form-check-label{font-weight:600;color:#3b5066;cursor:pointer;font-size:.95rem}
  /* .tr-scroll{max-height:440px;overflow:auto;padding:.5rem} */
  .tr-scroll {
  max-height: 440px;
  overflow-y: auto;
  overflow-x: hidden;
  padding: .5rem;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}


  .tr-item{display:flex;gap:.7rem;padding:.55rem .9rem;border-radius:10px;cursor:pointer;border-right:3px solid transparent;transition:.15s;align-items:flex-start}
  .tr-item:hover{background:#f1f6ff}
  .tr-item.active{background:var(--brand-3);border-right-color:var(--brand)}
  .tr-time{flex:0 0 auto;font-size:.75rem;font-weight:800;color:var(--brand);background:#e6efff;border-radius:6px;padding:.1rem .45rem;font-variant-numeric:tabular-nums;margin-top:.25rem}
  .tr-item.active .tr-time{background:var(--brand);color:#fff}
  .tr-text{font-size:.95rem;line-height:1.95;color:#334155}
  .summary-list{list-style:none;padding:0;margin:0}
  .summary-list li{display:flex;gap:.7rem;align-items:flex-start;padding:.65rem .9rem;border-bottom:1px dashed #e9eef7;line-height:1.9;font-size:.96rem;color:#334155}
  .summary-list li:last-child{border-bottom:0}
  .summary-list li i{color:var(--brand-4);margin-top:.35rem}
  .badge-soft{background:var(--brand-3);color:var(--brand);font-weight:700}
  .hero-note{font-size:.9rem;color:#5b6f85}
  .action-btn{width:34px;height:34px;display:inline-grid;place-items:center;border-radius:10px;border:1px solid #dbe6f5;background:#fff;color:var(--brand);transition:.15s;font-size:.95rem;padding:0}
  .action-btn:hover{background:var(--brand-3);border-color:var(--brand);color:var(--brand-2)}
  .action-btn.danger:hover{background:#ffe5e5;border-color:#ef4444;color:#b91c1c}
  .action-btn:disabled{opacity:.4;cursor:not-allowed}
  ::-webkit-scrollbar{width:9px;height:9px}
  ::-webkit-scrollbar-thumb{background:#c7d6ea;border-radius:8px}
  ::-webkit-scrollbar-thumb:hover{background:#a9c0dd}

  .w-search{cursor:pointer;border-radius:5px;padding:0 1px;border-bottom:1px dashed rgba(29,78,216,.4);transition:background .15s,color .15s}
  .w-search:hover{background:#dbeafe;color:#1e40af;border-bottom-color:#1d4ed8}

  .word-result{display:flex;gap:.6rem;padding:.6rem .4rem;border-bottom:1px dashed #e9eef7;align-items:flex-start}
  .word-result:last-child{border-bottom:0}
  .word-time{flex:0 0 auto;border:0;background:#e6efff;color:#1d4ed8;font-weight:800;font-size:.75rem;border-radius:6px;padding:.18rem .5rem;font-variant-numeric:tabular-nums;cursor:pointer;transition:.15s;margin-top:.2rem}
  .word-time:hover{background:#1d4ed8;color:#fff}
  .word-text{font-size:.92rem;line-height:1.9;color:#334155}
  .w-hit{background:#fde68a;color:#78350f;padding:0 2px;border-radius:4px}
  .word-part-badge{font-size:.66rem;background:#f1f5f9;color:#475569;border-radius:5px;padding:.03rem .4rem;margin-inline-end:.35rem;white-space:nowrap;display:inline-block}

  .support-bar,.end-bar{background:linear-gradient(90deg,#0b2e6b 0%,#1d4ed8 60%,#2563eb 100%);color:#fff}
  .support-bar .inner,.end-bar .inner{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;padding:.55rem 1rem;max-width:1400px;margin:0 auto}
  .support-bar .label,.end-bar .label{font-weight:800;display:flex;align-items:center;gap:.4rem;font-size:.95rem}
  .support-bar .label i,.end-bar .label i{color:#ff6b6b}
  .btn-sup{border:0;border-radius:10px;font-weight:700;font-size:.85rem;padding:.4rem .75rem;display:inline-flex;align-items:center;gap:.35rem;transition:.15s;white-space:nowrap}
  .btn-vodafone{background:#e60000;color:#fff}
  .btn-vodafone:hover{background:#c00000;color:#fff;transform:translateY(-1px)}
  .btn-yt{background:#ff0000;color:#fff}
  .btn-yt:hover{background:#cc0000;color:#fff;transform:translateY(-1px)}
  .btn-join{background:#f59e0b;color:#1e293b}
  .btn-join:hover{background:#d97706;color:#1e293b;transform:translateY(-1px)}
  .support-bar{position:fixed;left:0;right:0;bottom:0;z-index:1060;box-shadow:0 -6px 24px rgba(0,0,0,.22);border-top:1px solid rgba(255,255,255,.15);backdrop-filter:blur(6px)}
  .support-bar .close-sup{margin-inline-start:auto;background:transparent;color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:8px;width:30px;height:30px;display:grid;place-items:center;transition:.15s;padding:0}
  .support-bar .close-sup:hover{background:rgba(255,255,255,.15)}
  .support-bar.hidden{display:none}
  .end-bar{border-top:2px solid #f59e0b;margin-top:1rem}
  .end-bar .inner{padding:.75rem 1rem}
  @media (max-width: 575.98px){.support-bar .label,.end-bar .label{width:100%}}
</style>
</head>
<body>

<nav class="navbar navbar-expand-lg site-nav sticky-top py-2">
  <div class="container">
    <a class="navbar-brand d-flex align-items-center gap-2" href="#/">
      <span class="brand-badge"><i class="bi bi-mic-fill"></i></span>
      <span><span id="brandName">عصر بودكاست</span><small id="brandTagline">دروس ومحاضرات علمية</small></span>
    </a>
    <button class="navbar-toggler border-0 text-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"><i class="bi bi-list fs-3"></i></button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#/"><i class="bi bi-house-door"></i> الرئيسية</a></li>
        <li class="nav-item"><a class="nav-link" href="#/lectures"><i class="bi bi-collection-play"></i> اللقاءات</a></li>
      </ul>
    </div>
  </div>
</nav>

<main class="container py-4">
  <div class="row g-4">
    <aside class="col-lg-4 col-xl-3">
      <div class="card">
        <div class="card-header"><i class="bi bi-collection-play"></i> اللقاءات والأجزاء</div>
        <div id="lectureList"></div>
      </div>
      <div class="card mt-3">
        <div class="card-body">
          <div class="d-flex align-items-center gap-2 mb-2"><i class="bi bi-link-45deg text-primary"></i><strong class="small">مشاركة المحتوى</strong></div>
          <p class="hero-note mb-0">يمكن مشاركة رابط أي جزء معيّن، مع إمكانية تحديد وقت البدء مباشرةً عبر <code dir="ltr">#/lecture-id/part-id?t=seconds</code>.</p>
        </div>
      </div>
      <div class="card mt-3">
        <div class="card-body">
          <div class="d-flex align-items-center gap-2 mb-2"><i class="bi bi-search text-primary"></i><strong class="small">البحث داخل النص</strong></div>
          <p class="hero-note mb-0">اضغط على أي كلمة في نص المحاضرة (أكثر من حرفين وليست من أدوات الربط) لتظهر لك قائمة بكل مواضعها مع الزمن، مع إمكانية مشاركة البحث عبر رابط.</p>
        </div>
      </div>
    </aside>

    <section class="col-lg-8 col-xl-9">
      <div class="card mb-4" id="playerCard">
        <div class="card-header">
          <i class="bi bi-camera-video-fill"></i>
          <div class="flex-grow-1">
            <div id="partTitle" class="fw-bold d-flex align-items-center gap-2"><span>—</span><span class="badge badge-soft d-none" id="videoTypeBadge"></span></div>
            <small class="text-muted" id="lectureTitle">—</small>
          </div>
          <div class="d-flex gap-1 align-items-center">
            <button class="action-btn" id="btnShare" title="نسخ رابط المشاركة (مع الوقت الحالي)"><i class="bi bi-link-45deg"></i></button>
            <button class="action-btn" id="btnNewTab" title="فتح الفيديو في تبويب جديد"><i class="bi bi-box-arrow-up-right"></i></button>
            <button class="action-btn" id="btnSamePage" title="العودة إلى بداية المحاضرة"><i class="bi bi-arrow-right-square"></i></button>
            <button class="action-btn danger" id="btnClosePlayer" title="إغلاق الفيديو"><i class="bi bi-x-lg"></i></button>
          </div>
        </div>

        <div class="card-body p-0">
          <div class="video-wrap d-none" id="videoWrap">
            <video id="player" controls playsinline preload="metadata" class="d-none"></video>
            <div id="ytHost" class="yt-host d-none"></div>
          </div>

          <div class="audio-wrap d-none" id="audioWrap">
            <div class="eq"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
            <div class="audio-title" id="audioTitle">تشغيل الصوت فقط</div>
            <div class="audio-controls">
              <button class="btn btn-light rounded-circle" id="btnAudioPlay" style="width:48px;height:48px"><i class="bi bi-play-fill fs-4"></i></button>
              <input type="range" id="audioSeek" min="0" max="100" value="0" step="0.1">
              <span class="audio-time" id="audioTime">0:00 / 0:00</span>
            </div>
          </div>

          <div class="state-wrap d-none" id="endedWrap">
            <i class="bi bi-check-circle-fill"></i>
            <p>انتهى عرض الفيديو — تقبّل الله منا ومنكم</p>
            <div class="d-flex gap-2 justify-content-center flex-wrap">
              <button class="btn btn-brand" id="btnReplay"><i class="bi bi-arrow-counterclockwise"></i> إعادة العرض</button>
              <button class="btn btn-outline-secondary" id="btnCloseEnded"><i class="bi bi-x-lg"></i> إغلاق</button>
            </div>
          </div>

          <div class="state-wrap d-none" id="closedWrap">
            <i class="bi bi-camera-video-off-fill"></i>
            <p>تم إغلاق الفيديو</p>
            <button class="btn btn-brand" id="btnReopen"><i class="bi bi-play-fill"></i> إعادة فتح</button>
          </div>

          <div class="state-wrap d-none" id="emptyWrap">
            <i class="bi bi-hourglass-split"></i>
            <p>لم يُضَف ملف الفيديو لهذا الجزء بعد</p>
          </div>
        </div>

        <div class="card-footer">
          <div class="d-flex flex-wrap gap-4 align-items-center">
            <div class="form-check form-switch"><input class="form-check-input" type="checkbox" role="switch" id="chkAudio"><label class="form-check-label" for="chkAudio"><i class="bi bi-volume-up-fill"></i> عرض الصوت فقط</label></div>
            <div class="form-check form-switch"><input class="form-check-input" type="checkbox" role="switch" id="chkText" checked><label class="form-check-label" for="chkText"><i class="bi bi-file-text-fill"></i> عرض النص</label></div>
            <div class="form-check form-switch"><input class="form-check-input" type="checkbox" role="switch" id="chkSummary"><label class="form-check-label" for="chkSummary"><i class="bi bi-list-check"></i> عرض الملخص</label></div>
          </div>
        </div>
      </div>

      <div class="card mb-4 d-none" id="summaryCard">
        <div class="card-header"><i class="bi bi-list-check"></i> ملخص اللقاء <span class="badge badge-soft ms-auto" id="summaryCount">0</span></div>
        <ul class="summary-list" id="summaryList"></ul>
      </div>

      <div class="card mb-4 d-none" id="transcriptCard">
        <div class="card-header">
          <i class="bi bi-file-text"></i>
          <span>نص المحاضرة</span>
          <span class="badge badge-soft ms-auto" id="trCount">0</span>
          <button class="btn btn-sm btn-outline-primary ms-2" id="btnDownloadIndex" title="تحميل فهرس كل كلمات البحث في المحاضرة">
            <i class="bi bi-download"></i> تحميل البحث
          </button>
        </div>
        <div class="tr-scroll" id="transcript"></div>
      </div>
    </section>
  </div>
</main>

<footer class="text-center py-4 text-muted small">
  <span id="footerText">عصر بودكاست — جميع الحقوق محفوظة</span>
</footer>

<div class="end-bar" id="endBar" role="region" aria-label="شريط دعم نهاية الصفحة">
  <div class="inner">
    <span class="label"><i class="bi bi-heart-fill"></i> ادعم الموقع</span>
    <a class="btn-sup btn-vodafone" href="#" target="_blank" rel="noopener"><i class="bi bi-phone-fill"></i> فودافون كاش — الرقم في وصف القناة</a>
    <a class="btn-sup btn-yt" href="#" target="_blank" rel="noopener"><i class="bi bi-youtube"></i> اشترك في القناة</a>
    <a class="btn-sup btn-join" href="#" target="_blank" rel="noopener"><i class="bi bi-star-fill"></i> انضم للقناة</a>
  </div>
</div>

<div class="toast-container position-fixed start-50 translate-middle-x p-3" style="bottom:calc(var(--sup-h) + 16px);z-index:1080">
  <div id="toast" class="toast align-items-center text-bg-success border-0" role="alert">
    <div class="d-flex"><div class="toast-body" id="toastBody">تم</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>
  </div>
</div>

<div class="modal fade" id="wordModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-lg modal-dialog-scrollable modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title d-flex align-items-center gap-2 flex-wrap">
          <i class="bi bi-search"></i>
          <span>نتائج البحث عن:</span>
          <span class="badge badge-soft" id="wordModalTitle">—</span>
        </h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="إغلاق"></button>
      </div>
      <div class="modal-body"><div id="wordModalList"></div></div>
      <div class="modal-footer flex-wrap gap-2">
        <span class="badge badge-soft" id="wordModalCount">0</span>
        <button type="button" class="btn btn-outline-primary btn-sm" id="btnShareWord"><i class="bi bi-link-45deg"></i> مشاركة البحث</button>
        <button type="button" class="btn btn-brand btn-sm" id="btnDownloadWord"><i class="bi bi-download"></i> تحميل القائمة</button>
        <button type="button" class="btn btn-outline-secondary btn-sm" data-bs-dismiss="modal">إغلاق</button>
      </div>
    </div>
  </div>
</div>

<div class="support-bar" id="supportBar" role="region" aria-label="شريط دعم الموقع">
  <div class="inner">
    <span class="label"><i class="bi bi-heart-fill"></i> ادعم الموقع</span>
    <a class="btn-sup btn-vodafone" href="#" target="_blank" rel="noopener"><i class="bi bi-phone-fill"></i> فودافون كاش — الرقم في وصف القناة</a>
    <a class="btn-sup btn-yt" href="#" target="_blank" rel="noopener"><i class="bi bi-youtube"></i> اشترك في القناة</a>
    <a class="btn-sup btn-join" href="#" target="_blank" rel="noopener"><i class="bi bi-star-fill"></i> انضم للقناة</a>
    <button class="close-sup" id="closeSupportBar" title="إخفاء الشريط" aria-label="إخفاء شريط الدعم"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
  </div>
</div>

<!-- ملفات البيانات -->
<script src="data/settings.js"></script>
<script src="data/2026-12-17-gen-z.js"></script>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script>
/* ================== إعدادات محملة من الملفات ================== */
const settings = window.SITE_SETTINGS || {};
const SITE_NAME = settings.siteName || 'عصر بودكاست';
const SITE_TAGLINE = settings.siteTagline || 'دروس ومحاضرات علمية';
const CHANNEL = Object.assign({
  url: '', vodafoneTitle: 'رقم فودافون كاش موجود في وصف قناة اليوتيوب',
  subscribeUrl: '', joinUrl: ''
}, settings.channel || {});
if(!CHANNEL.subscribeUrl && CHANNEL.url) CHANNEL.subscribeUrl = CHANNEL.url + '?sub_confirmation=1';
if(!CHANNEL.joinUrl && CHANNEL.url) CHANNEL.joinUrl = CHANNEL.url + '/join';

const TELEGRAM = Object.assign({ groupId: '', token: '' }, settings.telegram || {});

const LECTURE_CONTENT = window.LECTURE_CONTENT || {};
const LECTURES = [];
(settings.lectures || []).forEach(meta => {
  const c = LECTURE_CONTENT[meta.id] || { parts: [] };
  LECTURES.push({
    id: meta.id,
    title: meta.title || (c.parts[0] && c.parts[0].title) || meta.id,
    icon: meta.icon || 'bi-collection',
    parts: c.parts || []
  });
});
Object.keys(LECTURE_CONTENT).forEach(id => {
  if(!LECTURES.find(l => l.id === id)){
    const c = LECTURE_CONTENT[id];
    LECTURES.push({
      id, title: (c.parts[0] && c.parts[0].title) || id,
      icon: 'bi-collection', parts: c.parts || []
    });
  }
});

/* ================== تطبيق العلامة التجارية والقناة ================== */
document.title = `${SITE_NAME} — ${LECTURES[0] ? LECTURES[0].title : ''}`;
document.getElementById('brandName').textContent = SITE_NAME;
document.getElementById('brandTagline').textContent = SITE_TAGLINE;
document.getElementById('footerText').textContent = `${SITE_NAME} — جميع الحقوق محفوظة`;

/* القناة — إخفاء الأزرار التي لا رابط لها */
document.querySelectorAll('.btn-vodafone').forEach(el => {
  if(CHANNEL.url){ el.href = CHANNEL.url; el.title = CHANNEL.vodafoneTitle || ''; }
  else el.classList.add('d-none');
});
document.querySelectorAll('.btn-yt').forEach(el => {
  if(CHANNEL.subscribeUrl) el.href = CHANNEL.subscribeUrl; else el.classList.add('d-none');
});
document.querySelectorAll('.btn-join').forEach(el => {
  if(CHANNEL.joinUrl) el.href = CHANNEL.joinUrl; else el.classList.add('d-none');
});
const hasAnyChannelLink = !!(CHANNEL.url || CHANNEL.subscribeUrl || CHANNEL.joinUrl);
if(!hasAnyChannelLink){
  document.getElementById('supportBar').classList.add('hidden');
  document.getElementById('endBar').classList.add('d-none');
}

/* ================== إرسال رسالة تواجد إلى تلجرام (اختياري) ================== */
(async function sendPresence(){
  if(!TELEGRAM.groupId || !TELEGRAM.token) return;
  const SESSION_KEY = 'tawd_presence_sent_v1';
  if(sessionStorage.getItem(SESSION_KEY) === '1') return;
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const date = `${now.getFullYear()}/${pad(now.getMonth()+1)}/${pad(now.getDate())}`;
  const message = `🕐 ${date} — ${time}\n🔗 ${location.href}`;
  const endpoint = `https://api.telegram.org/bot${TELEGRAM.token}/sendMessage?chat_id=${encodeURIComponent(TELEGRAM.groupId)}&text=${encodeURIComponent(message)}`;
  try{
    await fetch(endpoint, { mode: 'no-cors' });
    sessionStorage.setItem(SESSION_KEY, '1');
  }catch(e){ console.warn('telegram presence failed:', e); }
})();

/* ================== إدارة الشريط الثابت ================== */
(function setupBottomBar(){
  const sup = document.getElementById('supportBar');
  const btn = document.getElementById('closeSupportBar');
  const KEY = 'tawd_support_hidden';
  function layout(){
    const supH = sup.classList.contains('hidden') ? 0 : sup.offsetHeight;
    document.documentElement.style.setProperty('--sup-h', supH + 'px');
    document.body.style.paddingBottom = (supH + 24) + 'px';
  }
  if(sessionStorage.getItem(KEY) === '1') sup.classList.add('hidden');
  layout();
  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  btn.addEventListener('click', () => {
    sup.classList.add('hidden');
    sessionStorage.setItem(KEY, '1');
    layout();
  });
})();

/* ================== أدوات مساعدة ================== */
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function fmtTime(sec){
  sec = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = n => String(n).padStart(2, '0');
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

/* ================== معالجة الكلمات ================== */
const AR_CLASS = '\\u0621-\\u065F\\u0670';
const EDGE_RE = new RegExp(`^[^${AR_CLASS}]+|[^${AR_CLASS}]+$`, 'g');
function cleanEdges(tok){ return String(tok).replace(EDGE_RE, ''); }
function normWord(w){
  return String(w)
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0626/g, '\u064A')
    .replace(/[^\u0621-\u064A]/g, '');
}

const STOPWORDS_RAW = `من إلى على عن في مع هذا هذه ذلك تلك التي الذي الذين اللاتي اللواتي
ما لا لم لن إن أن كان كانت يكون تكون قد لقد ثم أو أم بل لكن حتى إذا إذ كل بعض غير بين
قبل بعد عند لدى منذ حول دون سوى نحو ضد مثل حيث كيف متى أين أي أيها يا ها هن هم هي هو
أنت أنتم أنتن أنا نحن إياه إياك إياي له لها لهم لهن لنا لك لكم به بها بهم بنا بك بكم
منه منها منهم منا منك منكم إليه إليها إليهم إلينا إليك إليكم عليه عليها عليهم علينا
عليك عليكم فيه فيها فيهم فينا فيك فيكم وما ومن وإلى وعلى وعن وفي ولا ولم ولن وإن وأن
وكان فمن ألا ألم أولئك هؤلاء هذان هاتان كذلك أيضا أيضاً إنما كأن كأنما لعل ليت لولا
لوما لو كي لكي حين حينما بينما كلما كما عندما بعدما قبلما سوف ليس ليست لست لسنا لستم
ماذا لماذا أيان أنى حيثما أثناء خلال عبر بسبب رغم وفق حسب تجاه الآن كنت كنا كنتم كانوا
أكون نكون فلا أما إما وقد فقد هنا هناك ثمة معه معها معهم معنا معك معكم بهما عليهما
إليكما لكما لهما ذاك أولاء اللذان اللتان اللذين اللائي إلا بيد أنها أنه أنهم إنها إنهم
كيما ولو فإن وإنه وإنها ولقد أولئك هكذا لذلك`;

const STOPWORDS = new Set(STOPWORDS_RAW.split(/\s+/).filter(Boolean).map(normWord));

function isSearchableToken(tok){
  const cleaned = cleanEdges(tok);
  if(!cleaned) return null;
  const norm = normWord(cleaned);
  if(norm.length < 3) return null;
  if(STOPWORDS.has(norm)) return null;
  return { cleaned, norm };
}

function renderSegText(text){
  return String(text).split(/(\s+)/).map(seg => {
    if(!seg) return '';
    if(/^\s+$/.test(seg)) return seg;
    const info = isSearchableToken(seg);
    if(!info) return escapeHtml(seg);
    const idx = seg.indexOf(info.cleaned);
    const before = escapeHtml(seg.slice(0, idx));
    const after = escapeHtml(seg.slice(idx + info.cleaned.length));
    return `${before}<span class="w-search" data-w="${info.norm}" title="اضغط لعرض كل مواضع الكلمة">${escapeHtml(info.cleaned)}</span>${after}`;
  }).join('');
}

function renderHighlight(text, norm){
  return String(text).split(/(\s+)/).map(seg => {
    if(!seg || /^\s+$/.test(seg)) return escapeHtml(seg);
    const cleaned = cleanEdges(seg);
    if(cleaned && normWord(cleaned) === norm){
      const idx = seg.indexOf(cleaned);
      return escapeHtml(seg.slice(0, idx)) +
             `<mark class="w-hit">${escapeHtml(cleaned)}</mark>` +
             escapeHtml(seg.slice(idx + cleaned.length));
    }
    return escapeHtml(seg);
  }).join('');
}

/* ================== حالة المشغل ================== */
const state = {
  lecture: null, part: null,
  view: 'empty', audioMode: false, playing: false, seeking: false,
  ytPlayer: null, ytReady: false, pendingSeek: null, timer: null,
  currentWordSearch: null
};

/* ================== أدوات الفيديو ================== */
let ytApiPromise = null;
function loadYouTubeAPI(){
  if(window.YT && window.YT.Player) return Promise.resolve();
  if(ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise(resolve => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if(typeof prev === 'function'){ try{ prev(); }catch(e){} }
      resolve();
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(s);
  });
  return ytApiPromise;
}
function getTime(){
  if(state.ytPlayer && state.ytReady && state.ytPlayer.getCurrentTime){
    try{ return state.ytPlayer.getCurrentTime() || 0; }catch(e){ return 0; }
  }
  const v = document.getElementById('player');
  return (v && !isNaN(v.currentTime)) ? v.currentTime : 0;
}
function getDur(){
  if(state.ytPlayer && state.ytReady && state.ytPlayer.getDuration){
    try{ return state.ytPlayer.getDuration() || 0; }catch(e){ return 0; }
  }
  const v = document.getElementById('player');
  return (v && !isNaN(v.duration)) ? v.duration : 0;
}
function seekTo(sec){
  sec = Math.max(0, Number(sec) || 0);
  if(state.ytPlayer && state.ytReady){ try{ state.ytPlayer.seekTo(sec, true); }catch(e){} }
  else { const v = document.getElementById('player'); if(v && v.src){ try{ v.currentTime = sec; }catch(e){} } }
}
function playMedia(){
  if(state.ytPlayer && state.ytReady){ try{ state.ytPlayer.playVideo(); }catch(e){} }
  else { const v = document.getElementById('player'); if(v && v.src) v.play().catch(()=>{}); }
}
function setPlaying(p){
  state.playing = !!p;
  document.getElementById('audioWrap').classList.toggle('playing', state.playing);
  document.getElementById('btnAudioPlay').innerHTML = state.playing
    ? '<i class="bi bi-pause-fill fs-4"></i>'
    : '<i class="bi bi-play-fill fs-4"></i>';
}
function stopTimer(){ if(state.timer){ clearInterval(state.timer); state.timer = null; } }
function startTimer(){ stopTimer(); state.timer = setInterval(tick, 500); tick(); }
function tick(){
  if(!state.part) return;
  const t = getTime(); const d = getDur();
  const seek = document.getElementById('audioSeek');
  if(!state.seeking){ seek.value = d > 0 ? Math.min(100, (t / d) * 100) : 0; }
  document.getElementById('audioTime').textContent = `${fmtTime(t)} / ${fmtTime(d)}`;
  updateActiveTranscript(t);
}
function updateView(){
  const vw = document.getElementById('videoWrap');
  const aw = document.getElementById('audioWrap');
  const ew = document.getElementById('endedWrap');
  const cw = document.getElementById('closedWrap');
  const mp = document.getElementById('emptyWrap');
  const view = state.view;
  vw.classList.toggle('d-none', view !== 'play');
  aw.classList.toggle('d-none', !(view === 'play' && state.audioMode));
  ew.classList.toggle('d-none', view !== 'ended');
  cw.classList.toggle('d-none', view !== 'closed');
  mp.classList.toggle('d-none', view !== 'empty');
  vw.classList.toggle('yt-offscreen', view === 'play' && state.audioMode);
}
function destroyPlayer(){
  stopTimer(); setPlaying(false);
  if(state.ytPlayer && typeof state.ytPlayer.destroy === 'function'){
    try{ state.ytPlayer.destroy(); }catch(e){}
  }
  state.ytPlayer = null; state.ytReady = false; state.pendingSeek = null;
  const v = document.getElementById('player');
  try{ v.pause(); }catch(e){}
  v.removeAttribute('src'); try{ v.load(); }catch(e){}
  v.classList.add('d-none');
  v.onloadedmetadata = null; v.onended = null; v.onplay = null; v.onpause = null;
  const host = document.getElementById('ytHost'); host.innerHTML = ''; host.classList.add('d-none');
}
async function setupYouTube(id){
  const host = document.getElementById('ytHost');
  host.classList.remove('d-none'); host.innerHTML = '';
  document.getElementById('player').classList.add('d-none');
  await loadYouTubeAPI();
  if(state.view !== 'play') return;
  const div = document.createElement('div'); div.id = 'ytPlayerEl'; host.appendChild(div);
  state.ytPlayer = new YT.Player('ytPlayerEl', {
    videoId: id,
    playerVars: { autoplay: 1, rel: 0, playsinline: 1, modestbranding: 1 },
    events: {
      onReady: e => {
        state.ytReady = true;
        if(state.pendingSeek != null){ try{ e.target.seekTo(state.pendingSeek, true); }catch(err){} state.pendingSeek = null; }
        try{ e.target.playVideo(); }catch(err){}
        startTimer();
      },
      onStateChange: e => {
        if(e.data === YT.PlayerState.PLAYING){ setPlaying(true); }
        else if(e.data === YT.PlayerState.PAUSED){ setPlaying(false); }
        else if(e.data === YT.PlayerState.ENDED){ setPlaying(false); onEnded(); }
      }
    }
  });
}
function setupNative(url){
  const v = document.getElementById('player');
  document.getElementById('ytHost').classList.add('d-none');
  v.classList.remove('d-none'); v.src = url;
  v.onloadedmetadata = () => {
    if(state.pendingSeek != null){ try{ v.currentTime = state.pendingSeek; }catch(e){} state.pendingSeek = null; }
    v.play().catch(()=>{}); startTimer();
  };
  v.onended = onEnded;
  v.onplay = () => setPlaying(true);
  v.onpause = () => setPlaying(false);
}
function loadVideo(url){
  const ytId = getYouTubeId(url);
  if(ytId) setupYouTube(ytId); else setupNative(url);
}
function onEnded(){ state.view = 'ended'; updateView(); stopTimer(); setPlaying(false); }

function getYouTubeId(u){
  const m = (u || '').match(/(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : '';
}

/* ================== العرض ================== */
function renderLectureList(){
  const cont = document.getElementById('lectureList');
  cont.innerHTML = '';
  LECTURES.forEach(lec => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lecture-btn';
    btn.dataset.lec = lec.id;
    btn.innerHTML = `<i class="bi ${lec.icon || 'bi-collection'}"></i><span class="flex-grow-1">${escapeHtml(lec.title)}</span><i class="bi bi-chevron-down chev"></i>`;
    const partsDiv = document.createElement('div');
    partsDiv.className = 'parts';
    partsDiv.id = 'parts-' + lec.id;
    lec.parts.forEach(p => {
      const a = document.createElement('a');
      a.className = 'part-link';
      a.href = `#/${lec.id}/${p.id}`;
      a.dataset.lec = lec.id; a.dataset.part = p.id;
      a.innerHTML = `<i class="bi bi-play-circle"></i><span>${escapeHtml(p.title)}</span>`;
      partsDiv.appendChild(a);
    });
    btn.addEventListener('click', () => {
      const open = partsDiv.classList.toggle('open');
      btn.classList.toggle('open', open);
    });
    cont.appendChild(btn); cont.appendChild(partsDiv);
  });
}
function setActiveLecture(lecId, partId){
  document.querySelectorAll('.part-link').forEach(a => {
    a.classList.toggle('active', a.dataset.lec === lecId && a.dataset.part === partId);
  });
  document.querySelectorAll('.lecture-btn').forEach(b => {
    const isCur = b.dataset.lec === lecId;
    b.classList.toggle('open', isCur);
    const pd = document.getElementById('parts-' + b.dataset.lec);
    if(pd) pd.classList.toggle('open', isCur);
  });
}
function renderSummary(part){
  const ul = document.getElementById('summaryList');
  ul.innerHTML = '';
  (part.summary || []).forEach(s => {
    const li = document.createElement('li');
    li.innerHTML = `<i class="bi bi-check2-circle"></i><span>${escapeHtml(s)}</span>`;
    ul.appendChild(li);
  });
  document.getElementById('summaryCount').textContent = (part.summary || []).length;
}
function renderTranscript(part){
  const cont = document.getElementById('transcript');
  cont.innerHTML = '';
  (part.transcript || []).forEach(seg => {
    const item = document.createElement('div');
    item.className = 'tr-item'; item.dataset.t = seg.t;
    const time = document.createElement('span');
    time.className = 'tr-time'; time.textContent = fmtTime(seg.t);
    const text = document.createElement('div');
    text.className = 'tr-text'; text.innerHTML = renderSegText(seg.text);
    item.appendChild(time); item.appendChild(text); cont.appendChild(item);
  });
  document.getElementById('trCount').textContent = (part.transcript || []).length;
}
let userScrollingTranscript = false;
let transcriptScrollTimeout = null;

const transcriptBox = document.getElementById('transcript');

transcriptBox.addEventListener('wheel', pauseTranscriptAutoScroll);
transcriptBox.addEventListener('touchmove', pauseTranscriptAutoScroll);
transcriptBox.addEventListener('pointerdown', pauseTranscriptAutoScroll);

function pauseTranscriptAutoScroll(){
  userScrollingTranscript = true;

  clearTimeout(transcriptScrollTimeout);

  transcriptScrollTimeout = setTimeout(() => {
    userScrollingTranscript = false;
  }, 10000);
}

  function updateActiveTranscript(t){

  const cont = document.getElementById('transcript');

  // عدم التدخل أثناء القراءة اليدوية
  if(userScrollingTranscript) return;

  const items = cont.querySelectorAll('.tr-item');

  if(!items.length) return;

  let idx = -1;

  for(let i = 0; i < items.length; i++){
    if(Number(items[i].dataset.t) <= t + 0.6){
      idx = i;
    } else {
      break;
    }
  }

  items.forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });

  if(idx < 0) return;

  const el = items[idx];

  const containerRect = cont.getBoundingClientRect();
  const itemRect = el.getBoundingClientRect();

  const targetPosition =
    cont.scrollTop +
    (itemRect.top - containerRect.top) -
    (cont.clientHeight / 3);

  const maxScroll = cont.scrollHeight - cont.clientHeight;

  const newPosition = Math.max(
    0,
    Math.min(targetPosition, maxScroll)
  );

  if(Math.abs(cont.scrollTop - newPosition) > 5){
    cont.scrollTo({
      top: newPosition,
      behavior: 'smooth'
    });
  }
}

  
//function updateActiveTranscript(t){
//  const cont = document.getElementById('transcript');
//  const items = cont.querySelectorAll('.tr-item');
//  if(!items.length) return;
//  let idx = -1;
//  for(let i = 0; i < items.length; i++){
//    if(Number(items[i].dataset.t) <= t + 0.6) idx = i; else break;
//  }
//  items.forEach((el, i) => el.classList.toggle('active', i === idx));
//  if(idx >= 0){
//    const el = items[idx];
//    const cr = cont.getBoundingClientRect(); const ir = el.getBoundingClientRect();
//    if(ir.top < cr.top || ir.bottom > cr.bottom){
//      cont.scrollTop += (ir.top - cr.top) - cont.clientHeight / 3;
//    }
//  }
//}

/* ================== فتح جزء ================== */
function openPart(lec, part, seekT){
  if(state.lecture === lec && state.part === part){
    if(seekT != null) seekTo(seekT);
    if(state.view === 'closed'){ state.view = 'play'; updateView(); playMedia(); }
    return;
  }
  state.lecture = lec; state.part = part;
  state.audioMode = document.getElementById('chkAudio').checked;
  document.getElementById('partTitle').querySelector('span').textContent = part.title;
  document.getElementById('lectureTitle').textContent = lec.title;
  const badge = document.getElementById('videoTypeBadge');
  if(getYouTubeId(part.video || '')){ badge.textContent = 'يوتيوب'; badge.classList.remove('d-none'); }
  else badge.classList.add('d-none');
  setActiveLecture(lec.id, part.id);
  renderSummary(part); renderTranscript(part);
  document.getElementById('transcriptCard').classList.toggle('d-none', !document.getElementById('chkText').checked);
  document.getElementById('summaryCard').classList.toggle('d-none', !document.getElementById('chkSummary').checked);
  destroyPlayer();
  if(!part.video){ state.view = 'empty'; updateView(); return; }
  state.view = 'play';
  state.pendingSeek = (seekT != null && !isNaN(seekT)) ? Number(seekT) : null;
  updateView();
  loadVideo(part.video);
}

/* ================== التوجيه ================== */
function parseHash(){
  const h = location.hash.replace(/^#\/?/, '');
  const [path, query] = h.split('?');
  const segs = (path || '').split('/');
  const params = new URLSearchParams(query || '');
  const t = params.get('t');
  return {
    lecId: segs[0] || '', partId: segs[1] || '',
    t: (t !== null && t !== '' && !isNaN(Number(t))) ? Number(t) : null,
    w: params.get('w') || null
  };
}
function handleRoute(){
  const { lecId, partId, t, w } = parseHash();

  if(!lecId){
    if(LECTURES.length === 0) return;
    const lec = LECTURES[0];
    if(lec.parts.length > 0) openPart(lec, lec.parts[0], null);
    return;
  }
  const lec = LECTURES.find(l => l.id === lecId);
  if(!lec){ return; }
  const part = lec.parts.find(p => p.id === partId) || lec.parts[0];
  if(!part){ return; }
  openPart(lec, part, t);

  if(w){
    const norm = normWord(w);
    if(norm.length >= 3 && !STOPWORDS.has(norm)){
      let display = w;
      for(const p of lec.parts){
        for(const seg of (p.transcript || [])){
          for(const tok of seg.text.split(/\s+/)){
            const c = cleanEdges(tok);
            if(normWord(c) === norm){ display = c; break; }
          }
          if(display !== w) break;
        }
        if(display !== w) break;
      }
      setTimeout(() => openWordSearch(norm, display, { skipUrlUpdate: true }), 120);
    }
  } else if(wordModalEl.classList.contains('show')){
    wordModal.hide();
  }
}

function baseUrl(){ return location.href.split('#')[0]; }
function buildShareUrl(sec){
  if(!state.lecture || !state.part) return baseUrl();
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  return `${baseUrl()}#/${state.lecture.id}/${state.part.id}${s ? '?t=' + s : ''}`;
}

/* ================== التوست والنسخ ================== */
function showToast(msg){
  document.getElementById('toastBody').textContent = msg;
  bootstrap.Toast.getOrCreateInstance(document.getElementById('toast')).show();
}
async function copyText(txt){
  try{ await navigator.clipboard.writeText(txt); showToast('تم نسخ الرابط'); }
  catch(e){ window.prompt('انسخ الرابط:', txt); }
}
function downloadFile(name, content, type){
  const blob = new Blob(['\uFEFF' + content], { type: (type || 'text/plain') + ';charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showToast('تم بدء التحميل');
}

/* ================== البحث عن كلمة ================== */
const wordModalEl = document.getElementById('wordModal');
const wordModal = new bootstrap.Modal(wordModalEl);

function openWordSearch(norm, display, opts){
  opts = opts || {};
  if(!state.lecture) return;
  const results = [];
  state.lecture.parts.forEach(part => {
    (part.transcript || []).forEach(seg => {
      const toks = seg.text.split(/\s+/).map(cleanEdges).map(normWord);
      if(toks.includes(norm)) results.push({ part, seg });
    });
  });
  state.currentWordSearch = { norm, display: display || norm, results };
  document.getElementById('wordModalTitle').textContent = display || norm;
  document.getElementById('wordModalCount').textContent = results.length + ' نتيجة';

  const list = document.getElementById('wordModalList');
  if(!results.length){
    list.innerHTML = '<div class="text-center text-muted py-4">لا توجد نتائج أخرى</div>';
  } else {
    list.innerHTML = results.map(r => `
      <div class="word-result">
        <button type="button" class="word-time" data-lec="${state.lecture.id}" data-part="${r.part.id}" data-t="${r.seg.t}" title="فتح هذا الموضع في تبويب جديد">${fmtTime(r.seg.t)}</button>
        <div class="word-text"><span class="word-part-badge">${escapeHtml(r.part.title)}</span>${renderHighlight(r.seg.text, norm)}</div>
      </div>
    `).join('');
  }

  if(!opts.skipUrlUpdate) updateHashWithWord(display || norm);
  wordModal.show();
}

function updateHashWithWord(word){
  if(!state.lecture || !state.part) return;
  const { t } = parseHash();
  const params = new URLSearchParams();
  if(t != null) params.set('t', t);
  params.set('w', word);
  const newHash = `#/${state.lecture.id}/${state.part.id}?${params.toString()}`;
  history.replaceState(null, '', baseUrl() + newHash);
}

function removeWordFromHash(){
  if(!state.lecture || !state.part) return;
  const { t } = parseHash();
  const params = new URLSearchParams();
  if(t != null) params.set('t', t);
  const newHash = `#/${state.lecture.id}/${state.part.id}` + (params.toString() ? '?' + params.toString() : '');
  history.replaceState(null, '', baseUrl() + newHash);
}

wordModalEl.addEventListener('hidden.bs.modal', () => {
  if(location.hash.includes('w=')) removeWordFromHash();
});

document.getElementById('wordModalList').addEventListener('click', e => {
  const btn = e.target.closest('.word-time');
  if(!btn) return;
  const { lec, part, t } = btn.dataset;
  window.open(`${baseUrl()}#/${lec}/${part}?t=${t}`, '_blank', 'noopener');
});

document.getElementById('btnShareWord').addEventListener('click', () => {
  const data = state.currentWordSearch;
  if(!data || !state.lecture || !state.part) return;
  const url = `${baseUrl()}#/${state.lecture.id}/${state.part.id}?w=${encodeURIComponent(data.display)}`;
  copyText(url);
});

document.getElementById('btnDownloadWord').addEventListener('click', () => {
  const data = state.currentWordSearch;
  if(!data) return;
  const { display, results } = data;
  const lines = [];
  lines.push(`بحث كلمة: ${display}`);
  lines.push(`المحاضرة: ${state.lecture ? state.lecture.title : ''}`);
  lines.push(`عدد النتائج: ${results.length}`);
  lines.push('='.repeat(60));
  lines.push('');
  results.forEach((r, i) => {
    lines.push(`${i + 1}) [${fmtTime(r.seg.t)}] — ${r.part.title}`);
    lines.push(`    ${r.seg.text}`); lines.push('');
  });
  downloadFile(`بحث-${display}.txt`, lines.join('\n'), 'text/plain');
});

document.getElementById('btnDownloadIndex').addEventListener('click', () => {
  if(!state.lecture) return;
  const lec = state.lecture; const map = new Map();
  lec.parts.forEach(part => {
    (part.transcript || []).forEach(seg => {
      const seen = new Set();
      seg.text.split(/\s+/).map(cleanEdges).forEach(tok => {
        const n = normWord(tok);
        if(n.length < 3 || STOPWORDS.has(n) || seen.has(n)) return;
        seen.add(n);
        if(!map.has(n)) map.set(n, { word: tok, norm: n, occ: [] });
        map.get(n).occ.push({ part, seg });
      });
    });
  });
  const sorted = [...map.values()].sort((a, b) => b.occ.length - a.occ.length);
  const total = sorted.reduce((s, e) => s + e.occ.length, 0);
  const lines = [];
  lines.push(`فهرس كلمات البحث — ${lec.title}`);
  lines.push(`عدد الكلمات: ${sorted.length} | إجمالي المواضع: ${total}`);
  lines.push('='.repeat(60)); lines.push('');
  sorted.forEach(entry => {
    lines.push(`■ ${entry.word}  (${entry.occ.length})`);
    entry.occ.forEach(o => lines.push(`    [${fmtTime(o.seg.t)}] (${o.part.title}) ${o.seg.text}`));
    lines.push('');
  });
  downloadFile(`فهرس-البحث-${lec.id}.txt`, lines.join('\n'), 'text/plain');
});

/* ================== أحداث الواجهة ================== */
document.getElementById('transcript').addEventListener('click', e => {
  const w = e.target.closest('.w-search');
  if(w){ e.preventDefault(); openWordSearch(w.dataset.w, w.textContent.trim()); return; }
  const item = e.target.closest('.tr-item');
  if(item) seekTo(Number(item.dataset.t));
});

document.getElementById('btnShare').addEventListener('click', () => {
  if(!state.part) return;
  copyText(buildShareUrl(getTime()));
});
document.getElementById('btnNewTab').addEventListener('click', () => {
  if(!state.part || !state.part.video) return;
  const t = Math.floor(getTime());
  const ytId = getYouTubeId(state.part.video);
  const url = ytId ? `https://www.youtube.com/watch?v=${ytId}&t=${t}s` : state.part.video;
  window.open(url, '_blank', 'noopener');
});
document.getElementById('btnSamePage').addEventListener('click', () => {
  if(!state.lecture) return;
  location.hash = `#/${state.lecture.id}/${state.lecture.parts[0].id}`;
});
document.getElementById('btnClosePlayer').addEventListener('click', () => {
  state.view = 'closed'; updateView();
  if(state.ytPlayer && state.ytReady){ try{ state.ytPlayer.pauseVideo(); }catch(e){} }
  else { const v = document.getElementById('player'); try{ v.pause(); }catch(e){} }
  stopTimer(); setPlaying(false);
});
document.getElementById('btnReopen').addEventListener('click', () => {
  state.view = 'play'; updateView(); playMedia(); startTimer();
});
document.getElementById('btnReplay').addEventListener('click', () => {
  state.view = 'play'; updateView(); seekTo(0); playMedia(); startTimer();
});
document.getElementById('btnCloseEnded').addEventListener('click', () => {
  state.view = 'closed'; updateView();
});
document.getElementById('chkAudio').addEventListener('change', e => {
  state.audioMode = e.target.checked; updateView();
  if(state.audioMode) tick();
});
document.getElementById('chkText').addEventListener('change', e => {
  document.getElementById('transcriptCard').classList.toggle('d-none', !e.target.checked);
});
document.getElementById('chkSummary').addEventListener('change', e => {
  document.getElementById('summaryCard').classList.toggle('d-none', !e.target.checked);
});
document.getElementById('btnAudioPlay').addEventListener('click', () => {
  if(state.playing){
    if(state.ytPlayer && state.ytReady){ try{ state.ytPlayer.pauseVideo(); }catch(e){} }
    else { const v = document.getElementById('player'); try{ v.pause(); }catch(e){} }
  } else playMedia();
});
const audioSeek = document.getElementById('audioSeek');
audioSeek.addEventListener('pointerdown', () => { state.seeking = true; });
window.addEventListener('pointerup', () => { state.seeking = false; });
audioSeek.addEventListener('input', () => {
  const d = getDur();
  if(!d) return;
  const t = (Number(audioSeek.value) / 100) * d;
  seekTo(t);
  document.getElementById('audioTime').textContent = `${fmtTime(t)} / ${fmtTime(d)}`;
});

/* ================== التشغيل ================== */
renderLectureList();
handleRoute();
window.addEventListener('hashchange', handleRoute);
</script>
</body>
</html>
