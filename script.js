function googleTranslateElementInit() {
  new google.translate.TranslateElement({
    pageLanguage: 'en',
    includedLanguages: 'en,ur',
    layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
    autoDisplay: false
  }, 'google_translate_element');
}

// helper cookie functions
function setCookie(name, value, days) {
  let expires = "";
  if (days) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24*60*60*1000));
    expires = ";expires=" + d.toUTCString();
  }
  document.cookie = name + "=" + (value || "")  + expires + ";path=/";
}
function getCookie(name) {
  const v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
  return v ? v[2] : null;
}

// set page direction for Urdu (rtl) or English (ltr)
function setDirection(lang) {
  if (lang === 'ur') {
    document.documentElement.lang = 'ur';
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }
}

// main function that tries in-order:
// 1) use the injected select (.goog-te-combo) if available (no reload)
// 2) fallback: set the googtrans cookie and reload the page
function doGTranslate(lang) {
  // update active UI state
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('lang-' + lang);
  if (btn) btn.classList.add('active');

  const select = document.querySelector('.goog-te-combo');
  if (select) {
    select.value = lang;
    // trigger change event
    select.dispatchEvent(new Event('change'));
    setDirection(lang);
  } else {
    // fallback: set cookie and reload (persist language)
    setCookie('googtrans', '/en/' + lang, 365);
    // also set same value without leading domain (some envs)
    setCookie('googtrans', '/en/' + lang, 365);
    location.reload();
  }
}

// attach events and check cookie on load
document.addEventListener('DOMContentLoaded', function() {
  const enBtn = document.getElementById('lang-en');
  const urBtn = document.getElementById('lang-ur');
  if (enBtn) enBtn.addEventListener('click', () => doGTranslate('en'));
  if (urBtn) urBtn.addEventListener('click', () => doGTranslate('ur'));

  // if cookie already set, reflect UI state and RTL
  const gt = getCookie('googtrans');
  if (gt) {
    const parts = gt.split('/');
    const target = parts[parts.length - 1];
    if (target) {
      // update button active state
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      const btn = document.getElementById('lang-' + target);
      if (btn) btn.classList.add('active');
      setDirection(target);
    }
  }
});



let currentReview = 0;
const reviews = document.querySelectorAll('.review-slide');
const prevBtn = document.querySelector('.review-btn.prev');
const nextBtn = document.querySelector('.review-btn.next');

function showReview(index) {
  reviews.forEach((review, i) => {
    review.classList.toggle('active', i === index);
  });
}

prevBtn.addEventListener('click', () => {
  currentReview = (currentReview - 1 + reviews.length) % reviews.length;
  showReview(currentReview);
});

nextBtn.addEventListener('click', () => {
  currentReview = (currentReview + 1) % reviews.length;
  showReview(currentReview);
});

// Optional: Auto-slide every 6s
setInterval(() => {
  currentReview = (currentReview + 1) % reviews.length;
  showReview(currentReview);
}, 6000);


document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const faqItem = button.parentElement;
      const isActive = faqItem.classList.contains("active");
  
      // Close all FAQs
      document.querySelectorAll(".faq-item").forEach((item) => {
        item.classList.remove("active");
      });
  
      // Open the clicked FAQ if not active
      if (!isActive) {
        faqItem.classList.add("active");
      }
    });
  });
  // Auto-update year in footer
document.getElementById("year").textContent = new Date().getFullYear();
