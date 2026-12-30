const SCREENS = [
  {
    src: './assets/screenshots/01-billing-pos.png',
    alt: 'GintiPOS Billing POS screen showing packaged and loose items with a live cart bar',
    title: 'Fast Counter Billing Grid',
    desc: 'Tap favorite items, scan barcodes with the camera or a USB/Bluetooth scanner gun, or search by name and short code. The live cart total stays anchored right above the bottom bar.',
    bullets: [
      'Packaged items & loose goods side by side',
      'Full-screen Counter Mode for staff',
      'Clean layout on small phones & wide tablets',
    ],
  },
  {
    src: './assets/screenshots/02-cart-bill.png',
    alt: 'GintiPOS Current Bill screen showing quantity steppers, discount, and GST inclusive total',
    title: 'Live Cart, Discounts & GST',
    desc: 'Adjust quantities with big tap targets, add a flat ₹ or % cart discount, and review inclusive or exclusive GST before heading to checkout.',
    bullets: [
      'Clear itemized subtotal and tax breakdown',
      'Switch GST off, inclusive, or exclusive anytime',
      'Instant one-tap Clear or Checkout actions',
    ],
  },
  {
    src: './assets/screenshots/03-upi-qr-checkout.png',
    alt: 'GintiPOS Checkout modal showing an exact-amount UPI QR code and verification reminder',
    title: 'Exact-Amount UPI QR Checkout',
    desc: 'Show every customer a scannable UPI QR code filled with the exact bill total using your own UPI ID, right beside Cash change and Udhar tabs.',
    bullets: [
      'Uses standard upi://pay?... QR codes',
      'Clear reminder to confirm money on your UPI app or soundbox',
      'No payment gateway fees or hidden deductions',
    ],
  },
  {
    src: './assets/screenshots/04-items-catalog.png',
    alt: 'GintiPOS Items catalog showing barcodes, loose items, GST rates, stock, and CSV buttons',
    title: 'Items Catalog & CSV Import',
    desc: 'Manage packaged and loose items with barcode scanning, short codes, MRP, selling price, GST slabs, stock counts, and favorites — plus CSV import/export.',
    bullets: [
      'Load sample demo items in one tap to test',
      'Export CSV directly to Downloads/GintiPOS/',
      'Pin top-selling items to the billing grid',
    ],
  },
  {
    src: './assets/screenshots/05-udhar-khata.png',
    alt: 'GintiPOS Udhar Khata ledger listing customers with pending and settled balances',
    title: 'Simple Udhar Khata Ledger',
    desc: 'See every pending balance at a glance, record partial Cash or UPI payments, and send polite WhatsApp payment reminders in English, Hinglish, Hindi, or Marathi.',
    bullets: [
      'Instant total pending receivable summary',
      'Fast search by customer name or phone',
      'Stored privately inside your own phone',
    ],
  },
  {
    src: './assets/screenshots/06-daily-hisaab.png',
    alt: 'GintiPOS Daily Hisaab screen showing Cash, UPI, Udhar, and GST totals for the day',
    title: 'Clear Daily Hisaab Summary',
    desc: 'Pick any date to see total sales, Cash vs UPI vs Udhar split, GST collected, and every bill — then share a clean summary on WhatsApp.',
    bullets: [
      'Search bills by number or customer name',
      'Void incorrect bills with automatic ledger update',
      'Print 58 mm thermal receipts or share via WhatsApp',
    ],
  },
  {
    src: './assets/screenshots/07-settings-languages.png',
    alt: 'GintiPOS Settings screen showing the 4-language switcher and shop subscription card',
    title: '4 Languages, App Lock & Backups',
    desc: 'Switch the entire app between English, Hinglish, हिंदी, and मराठी instantly. Protect Khata, Hisaab, and Settings with a PIN and save encrypted backups locally.',
    bullets: [
      'English default with instant one-tap switching',
      'Direct local download to Downloads/GintiPOS/',
      'AES-256-GCM password-locked .gintipos.enc backups',
    ],
  },
];

const imgEl = document.getElementById('activeScreenImg');
const counterEl = document.getElementById('screenCounter');
const titleEl = document.getElementById('screenTitle');
const descEl = document.getElementById('screenDesc');
const bulletsEl = document.getElementById('screenBullets');
const tabs = Array.from(document.querySelectorAll('.screen-tab'));
const thumbs = Array.from(document.querySelectorAll('.thumb'));

let current = 0;

function showScreen(index) {
  current = (index + SCREENS.length) % SCREENS.length;
  const s = SCREENS[current];

  imgEl.src = s.src;
  imgEl.alt = s.alt;
  counterEl.textContent = `Screen ${current + 1} of ${SCREENS.length}`;
  titleEl.textContent = s.title;
  descEl.textContent = s.desc;
  bulletsEl.innerHTML = '';
  for (const text of s.bullets) {
    const li = document.createElement('li');
    li.textContent = text;
    bulletsEl.appendChild(li);
  }

  tabs.forEach((t, i) => {
    const active = i === current;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  thumbs.forEach((t, i) => {
    t.classList.toggle('is-active', i === current);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => showScreen(Number(tab.dataset.index)));
});
thumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => showScreen(Number(thumb.dataset.index)));
});

document.getElementById('prevScreen')?.addEventListener('click', () => showScreen(current - 1));
document.getElementById('nextScreen')?.addEventListener('click', () => showScreen(current + 1));

// Tutorial video chapter jump buttons
const tutorialVideo = document.getElementById('tutorialVideo');
const chapterBtns = Array.from(document.querySelectorAll('.chapter-item'));
if (tutorialVideo && chapterBtns.length > 0) {
  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSec = Number(btn.dataset.time) || 0;
      tutorialVideo.currentTime = targetSec;
      tutorialVideo.play().catch(() => {});
      chapterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  tutorialVideo.addEventListener('timeupdate', () => {
    const t = tutorialVideo.currentTime;
    let activeBtn = chapterBtns[0];
    for (const btn of chapterBtns) {
      if (t >= (Number(btn.dataset.time) || 0)) {
        activeBtn = btn;
      }
    }
    chapterBtns.forEach((b) => b.classList.toggle('is-active', b === activeBtn));
  });
}

// Copy email button feedback
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = 'gintipos@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied gintipos@gmail.com!';
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      copyBtn.textContent = 'Copied gintipos@gmail.com!';
    }
    window.setTimeout(() => {
      copyBtn.textContent = 'Copy Email Address';
    }, 2200);
  });
}
