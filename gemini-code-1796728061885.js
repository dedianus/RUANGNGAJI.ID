// ================= DATA MATERI PEMBELAJARAN =================
const materiData = [
  {
    id: 1,
    kategori: "akidah",
    labelKategori: "Akidah",
    judul: "Rukun Iman & Penerapannya",
    ringkasan: "Enam pilar keyakinan utama seorang Muslim sebagai landasan keimanan dalam kehidupan.",
    konten: `
      <p>Rukun Iman terdiri dari 6 perkara pokok yang wajib diyakini setiap Muslim:</p>
      <ol>
        <li><strong>Iman kepada Allah SWT:</strong> Meyakini keesaan Allah dalam Rububiyah, Uluhiyah, dan Asma wa Sifat.</li>
        <li><strong>Iman kepada Malaikat Allah:</strong> Meyakini malaikat diciptakan dari cahaya dan selalu taat melaksanakan perintah-Nya.</li>
        <li><strong>Iman kepada Kitab-kitab Allah:</strong> Taurat, Zabur, Injil, dan Al-Qur'an sebagai penyempurna seluruh kitab sebelumnya.</li>
        <li><strong>Iman kepada Rasul Allah:</strong> Meneladani para utusan Allah mulai dari Nabi Adam AS hingga Nabi Muhammad SAW.</li>
        <li><strong>Iman kepada Hari Akhir:</strong> Meyakini adanya kehidupan setelah kematian dan hari pembalasan amal.</li>
        <li><strong>Iman kepada Qada dan Qadar:</strong> Meyakini ketetapan Allah disertai ikhtiar dan doa.</li>
      </ol>
    `
  },
  {
    id: 2,
    kategori: "ibadah",
    labelKategori: "Ibadah",
    judul: "Thaharah: Tata Cara Wudhu & Tayamum",
    ringkasan: "Panduan bersuci dari hadas kecil sebelum melaksanakan sholat fardhu maupun sunnah.",
    konten: `
      <p><strong>Rukun Wudhu (6 Perkara):</strong></p>
      <ol>
        <li>Niat di dalam hati saat membasuh wajah.</li>
        <li>Membasuh seluruh wajah.</li>
        <li>Membasuh kedua tangan sampai siku.</li>
        <li>Mengusap sebagian kepala.</li>
        <li>Membasuh kedua kaki sampai mata kaki.</li>
        <li>Tertib (berurutan).</li>
      </ol>
      <p><strong>Tayamum:</strong> Pengganti wudhu menggunakan debu suci apabila tidak ditemukan air atau berhalangan memakai air karena sakit.</p>
    `
  },
  {
    id: 3,
    kategori: "ibadah",
    labelKategori: "Ibadah",
    judul: "Rukun Sholat & Bacaan Pokok",
    ringkasan: "Urutan gerakan dan bacaan wajib dalam sholat agar ibadah sah dan khusyuk.",
    konten: `
      <p>Beberapa rukun utama dalam sholat meliputi niat, berdiri bagi yang mampu, takbiratul ihram, membaca Surah Al-Fatihah, rukuk dengan tuma'ninah, i'tidal, sujud dua kali, duduk di antara dua sujud, tasyahud akhir, shalawat Nabi, dan salam.</p>
      <div class="arabic-box">
        <p class="arabic-text">سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ</p>
        <p><em>"Subhaana rabbiyal 'azhiimi wa bihamdih"</em> (Bacaan Rukuk)</p>
      </div>
    `
  },
  {
    id: 4,
    kategori: "akhlak",
    labelKategori: "Akhlak",
    judul: "Adab Terhadap Orang Tua & Guru",
    ringkasan: "Birrul Walidain dan memuliakan guru sebagai kunci keberkahan ilmu dan kehidupan.",
    konten: `
      <p>Dalam Islam, berbakti kepada kedua orang tua (<em>Birrul Walidain</em>) menempati kedudukan sangat tinggi setelah tauhid.</p>
      <ul>
        <li>Bertutur kata lembut dan tidak membentak.</li>
        <li>Mendoakan kedua orang tua setiap selesai sholat.</li>
        <li>Menghormati guru, menyimak pelajaran dengan sungguh-sungguh, serta mengamalkan ilmu yang diajarkan.</li>
      </ul>
    `
  },
  {
    id: 5,
    kategori: "sejarah",
    labelKategori: "Sejarah Islam",
    judul: "Dakwah Rasulullah SAW di Makkah & Madinah",
    ringkasan: "Perjalanan perjuangan Nabi Muhammad SAW membangun peradaban Islam yang rahmatan lil 'alamin.",
    konten: `
      <p>Dakwah Rasulullah SAW terbagi dalam dua periode besar:</p>
      <ul>
        <li><strong>Periode Makkah (13 Tahun):</strong> Fokus pada penanaman tauhid, akidah, dan perbaikan akhlak masyarakat jahiliyah.</li>
        <li><strong>Periode Madinah (10 Tahun):</strong> Membangun masyarakat madani, mempersaudarakan kaum Muhajirin dan Anshar, serta menyusun Piagam Madinah.</li>
      </ul>
    `
  }
];

// ================= DATA CARA MEMBACA AL-QUR'AN (TAJWID) =================
const tajwidData = [
  {
    judul: "1. Makharijul Huruf (Tempat Keluar Huruf)",
    contoh: "أ ب ت ث ج ح خ",
    ringkasan: "Membaca huruf hijaiyah sesuai tempat keluarnya (rongga mulut, tenggorokan, lidah, dua bibir, dan pangkal hidung) agar makna ayat tidak berubah.",
    detail: `
      <p><strong>5 Tempat Utama Makharijul Huruf:</strong></p>
      <ul>
        <li><strong>Al-Jauf (Rongga Mulut):</strong> Huruf mad (ا و ي).</li>
        <li><strong>Al-Halq (Tenggorokan):</strong> ء هـ (pangkal), ع ح (tengah), غ خ (ujung).</li>
        <li><strong>Al-Lisan (Lidah):</strong> Tempat keluarnya 18 huruf hijaiyah seperti ق ك ج ش ي ض ل ن ر ت د ط ظ ذ ث ص س ز.</li>
        <li><strong>Asy-Syafatain (Dua Bibir):</strong> ف و ب م.</li>
        <li><strong>Al-Khaisyum (Pangkal Hidung):</strong> Tempat keluarnya suara dengung (Ghunnah).</li>
      </ul>
    `
  },
  {
    judul: "2. Hukum Nun Sukun (نْ) & Tanwin",
    contoh: "مَنْ آمَنَ — مِنْ بَعْدِ — مَنْ يَقُولُ",
    ringkasan: "Aturan membaca nun sukun atau tanwin saat bertemu huruf hijaiyah: Idzhar, Idgham, Iqlab, dan Ikhfa.",
    detail: `
      <ul>
        <li><strong>Idzhar Halqi (Dibaca Jelas):</strong> Bertemu ء هـ ع ح غ خ. Contoh: <em>مَنْ آمَنَ</em>.</li>
        <li><strong>Idgham Bighunnah (Melebur + Dengung):</strong> Bertemu ي ن م و. Contoh: <em>مَنْ يَقُولُ</em>.</li>
        <li><strong>Idgham Bilaghunnah (Melebur Tanpa Dengung):</strong> Bertemu ل ر. Contoh: <em>مِنْ رَبِّهِمْ</em>.</li>
        <li><strong>Iqlab (Berubah Jadi Mim + Dengung):</strong> Bertemu ب. Contoh: <em>مِنْ بَعْدِ</em>.</li>
        <li><strong>Ikhfa Haqiqi (Samar + Dengung 2 Harakat):</strong> Bertemu 15 huruf sisa seperti ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك.</li>
      </ul>
    `
  },
  {
    judul: "3. Hukum Mim Sukun (مْ)",
    contoh: "لَهُمْ مَا يَشَاءُونَ — تَرْمِيهِمْ بِحِجَارَةٍ",
    ringkasan: "Tiga hukum bacaan ketika mim sukun bertemu huruf hijaiyah: Ikhfa Syafawi, Idgham Mimi, dan Idzhar Syafawi.",
    detail: `
      <ul>
        <li><strong>Ikhfa Syafawi:</strong> Mim sukun bertemu huruf <strong>ب</strong>, dibaca samar dengan dengung.</li>
        <li><strong>Idgham Mimi (Mutamatsilain):</strong> Mim sukun bertemu huruf <strong>م</strong>, dibaca melebur disertai dengung.</li>
        <li><strong>Idzhar Syafawi:</strong> Mim sukun bertemu huruf selain م dan ب, dibaca jelas dengan bibir tertutup rapat.</li>
      </ul>
    `
  },
  {
    judul: "4. Hukum Qalqalah (Pantulan Suara)",
    contoh: "قُلْ هُوَ اللَّهُ أَحَدٌ — لَمْ يَلِدْ وَلَمْ يُولَدْ",
    ringkasan: "Memantulkan suara pada 5 huruf (ق ط ب ج د) ketika berharakat sukun atau diwaqafkan.",
    detail: `
      <p>Huruf Qalqalah disingkat <strong>قُطْبُ جَدٍّ (Quthbu Jadin)</strong>:</p>
      <ul>
        <li><strong>Qalqalah Sughra (Kecil):</strong> Huruf qalqalah mati di tengah kata. Pantulannya ringan.</li>
        <li><strong>Qalqalah Kubra (Besar):</strong> Huruf qalqalah mati di akhir ayat karena waqaf (berhenti). Pantulannya lebih kuat dan jelas.</li>
      </ul>
    `
  },
  {
    judul: "5. Hukum Mad (Panjang Pendek Bacaan)",
    contoh: "قَالَ — قِيلَ — يَقُولُ — السَّمَاءِ",
    ringkasan: "Mengatur panjang bacaan mulai dari 2 harakat (Mad Thabi'i) hingga 4–6 harakat (Mad Far'i).",
    detail: `
      <ul>
        <li><strong>Mad Thabi'i (2 Harakat):</strong> Fathah diikuti Alif, Kasrah diikuti Ya sukun, Dhammah diikuti Wawu sukun.</li>
        <li><strong>Mad Wajib Muttashil (4–5 Harakat):</strong> Mad Thabi'i bertemu Hamzah dalam satu kata (Contoh: <em>السَّمَاءِ</em>).</li>
        <li><strong>Mad Jaiz Munfashil (2, 4, atau 5 Harakat):</strong> Mad Thabi'i bertemu Hamzah di lain kata (Contoh: <em>إِنَّا أَعْطَيْنَاكَ</em>).</li>
        <li><strong>Mad Aridh Lissukun (2, 4, atau 6 Harakat):</strong> Mad Thabi'i berada sebelum huruf yang diwaqafkan di akhir ayat.</li>
      </ul>
    `
  }
];

// ================= DATA KUIS EVALUASI =================
const quizData = [
  {
    pertanyaan: "Berapakah jumlah huruf Qalqalah dalam ilmu tajwid?",
    opsi: ["4 huruf", "5 huruf (ق ط ب ج د)", "6 huruf", "7 huruf"],
    jawaban: 1
  },
  {
    pertanyaan: "Hukum bacaan pada lafaz (مِنْ بَعْدِ) di mana nun sukun bertemu huruf Ba adalah...",
    opsi: ["Idzhar Halqi", "Iqlab", "Idgham Bilaghunnah", "Ikhfa Syafawi"],
    jawaban: 1
  },
  {
    pertanyaan: "Mengusap sebagian kepala merupakan bagian dari...",
    opsi: ["Sunnah wudhu", "Rukun wudhu", "Syarat wajib sholat", "Rukun tayamum"],
    jawaban: 1
  },
  {
    pertanyaan: "Berapa harakat panjang bacaan Mad Thabi'i yang benar?",
    opsi: ["1 harakat", "2 harakat", "4 harakat", "6 harakat"],
    jawaban: 1
  },
  {
    pertanyaan: "Periode dakwah Rasulullah SAW di Makkah berlangsung selama...",
    opsi: ["10 tahun", "13 tahun", "15 tahun", "23 tahun"],
    jawaban: 1
  }
];

// ================= DATA GAME TEBAK TAJWID =================
const gameQuestions = [
  { arab: "مِنْ بَعْدِ", hint: "Nun sukun bertemu Ba (ب)", benar: "Iqlab", opsi: ["Idzhar Halqi", "Iqlab", "Qalqalah"] },
  { arab: "مَنْ آمَنَ", hint: "Nun sukun bertemu Hamzah (أ)", benar: "Idzhar Halqi", opsi: ["Idzhar Halqi", "Ikhfa Haqiqi", "Idgham Mimi"] },
  { arab: "لَمْ يَلِدْ", hint: "Huruf Dal (د) sukun di akhir ayat", benar: "Qalqalah Kubra", opsi: ["Mad Thabi'i", "Qalqalah Kubra", "Iqlab"] },
  { arab: "مَنْ يَقُولُ", hint: "Nun sukun bertemu Ya (ي)", benar: "Idgham Bighunnah", opsi: ["Idgham Bighunnah", "Idzhar Syafawi", "Qalqalah"] },
  { arab: "لَهُمْ مَا", hint: "Mim sukun bertemu Mim (م)", benar: "Idgham Mimi", opsi: ["Ikhfa Syafawi", "Idgham Mimi", "Idzhar Halqi"] },
  { arab: "قَالَ", hint: "Fathah diikuti Alif (2 harakat)", benar: "Mad Thabi'i", opsi: ["Mad Thabi'i", "Qalqalah", "Iqlab"] },
  { arab: "مِنْ رَبِّهِمْ", hint: "Nun sukun bertemu Ra (ر)", benar: "Idgham Bilaghunnah", opsi: ["Idgham Bilaghunnah", "Iqlab", "Ikhfa Haqiqi"] }
];

// ================= SISTEM LOGIN NAMA & NIS SISWA =================
const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

let currentStudent = JSON.parse(localStorage.getItem("ngaji_student")) || null;

function updateStudentUI() {
  if (!currentStudent) {
    loginScreen.classList.remove("hidden");
    appScreen.classList.add("hidden");
    return;
  }

  loginScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");

  document.getElementById("displayNama").textContent = currentStudent.nama;
  document.getElementById("displayNis").textContent = `NIS: ${currentStudent.nis}`;
  document.getElementById("heroStudentName").textContent = currentStudent.nama;
  document.getElementById("heroStudentNis").textContent = currentStudent.nis;
  document.getElementById("totalQuizScore").textContent = currentStudent.quizScore || 0;
  document.getElementById("totalGameScore").textContent = currentStudent.gameScore || 0;
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("siswaNama").value.trim();
  const nis = document.getElementById("siswaNis").value.trim();

  if (nama.length < 3) {
    loginError.textContent = "Nama lengkap minimal 3 karakter.";
    return;
  }
  if (!/^\d{4,}$/.test(nis)) {
    loginError.textContent = "NIS harus berupa angka minimal 4 digit.";
    return;
  }

  loginError.textContent = "";
  currentStudent = {
    nama,
    nis,
    quizScore: 0,
    gameScore: 0
  };
  localStorage.setItem("ngaji_student", JSON.stringify(currentStudent));
  updateStudentUI();
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("ngaji_student");
  currentStudent = null;
  loginForm.reset();
  updateStudentUI();
});

// ================= NAVIGASI TAB =================
const navTabs = document.querySelectorAll(".nav-tab");
const tabPanels = document.querySelectorAll(".tab-panel");
const navLinks = document.getElementById("navLinks");

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    navTabs.forEach((t) => t.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.target).classList.add("active");
    navLinks.classList.remove("show");
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// ================= RENDER MATERI & TAJWID =================
const materiContainer = document.getElementById("materiContainer");
const tajwidContainer = document.getElementById("tajwidContainer");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".cat-btn");
let activeCategory = "semua";

function renderMateri() {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = materiData.filter((item) => {
    const matchCat = activeCategory === "semua" || item.kategori === activeCategory;
    const matchText =
      item.judul.toLowerCase().includes(keyword) ||
      item.ringkasan.toLowerCase().includes(keyword);
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    materiContainer.innerHTML = `<p style="color:var(--text-muted)">Materi tidak ditemukan.</p>`;
    return;
  }

  materiContainer.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <div>
          <span class="card-tag">${item.labelKategori}</span>
          <h3>${item.judul}</h3>
          <p>${item.ringkasan}</p>
        </div>
        <button class="card-btn" onclick="openMateriModal(${item.id})">Pelajari Materi</button>
      </article>
    `
    )
    .join("");
}

function renderTajwid() {
  tajwidContainer.innerHTML = tajwidData
    .map(
      (item, index) => `
      <article class="card">
        <div>
          <span class="card-tag">Ilmu Tajwid & Tartil</span>
          <h3>${item.judul}</h3>
          <div class="arabic-sample">${item.contoh}</div>
          <p>${item.ringkasan}</p>
        </div>
        <button class="card-btn" onclick="openTajwidModal(${index})">Lihat Penjelasan Lengkap</button>
      </article>
    `
    )
    .join("");
}

// Modal Detail
const modal = document.getElementById("materiModal");
window.openMateriModal = function (id) {
  const item = materiData.find((m) => m.id === id);
  if (!item) return;
  document.getElementById("modalCategory").textContent = item.labelKategori;
  document.getElementById("modalTitle").textContent = item.judul;
  document.getElementById("modalBody").innerHTML = item.konten;
  modal.classList.add("open");
};

window.openTajwidModal = function (idx) {
  const item = tajwidData[idx];
  if (!item) return;
  document.getElementById("modalCategory").textContent = "Panduan Membaca Al-Qur'an";
  document.getElementById("modalTitle").textContent = item.judul;
  document.getElementById("modalBody").innerHTML = `
    <div class="arabic-box"><p class="arabic-text">${item.contoh}</p></div>
    ${item.detail}
  `;
  modal.classList.add("open");
};

document.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMateri();
  });
});

searchInput.addEventListener("input", renderMateri);

// ================= LOGIKA KUIS =================
let quizIdx = 0;
let sessionQuizScore = 0;

function loadQuiz() {
  const q = quizData[quizIdx];
  document.getElementById("quizCounter").textContent = `Soal ${quizIdx + 1} dari ${quizData.length}`;
  document.getElementById("quizScore").textContent = `Skor Sesi: ${sessionQuizScore}`;
  document.getElementById("quizQuestion").textContent = q.pertanyaan;
  document.getElementById("quizFeedback").textContent = "";
  const nextBtn = document.getElementById("nextQuizBtn");
  nextBtn.classList.add("hidden");

  document.getElementById("quizOptions").innerHTML = q.opsi
    .map((opsi, i) => `<button class="option-btn" onclick="answerQuiz(${i}, this)">${opsi}</button>`)
    .join("");
}

window.answerQuiz = function (selected, btnEl) {
  const q = quizData[quizIdx];
  const btns = document.querySelectorAll("#quizOptions .option-btn");
  btns.forEach((b) => (b.disabled = true));

  const feedback = document.getElementById("quizFeedback");
  if (selected === q.jawaban) {
    btnEl.classList.add("correct");
    sessionQuizScore += 20;
    document.getElementById("quizScore").textContent = `Skor Sesi: ${sessionQuizScore}`;
    feedback.textContent = "Benar! Barakallahu fiik.";
    feedback.style.color = "#16a34a";
  } else {
    btnEl.classList.add("wrong");
    btns[q.jawaban].classList.add("correct");
    feedback.textContent = "Kurang tepat, pelajari kembali materinya.";
    feedback.style.color = "#dc2626";
  }

  const nextBtn = document.getElementById("nextQuizBtn");
  nextBtn.textContent = quizIdx < quizData.length - 1 ? "Soal Berikutnya" : "Selesai & Simpan Skor";
  nextBtn.classList.remove("hidden");
};

document.getElementById("nextQuizBtn").addEventListener("click", () => {
  quizIdx++;
  if (quizIdx < quizData.length) {
    loadQuiz();
  } else {
    if (currentStudent && sessionQuizScore > (currentStudent.quizScore || 0)) {
      currentStudent.quizScore = sessionQuizScore;
      localStorage.setItem("ngaji_student", JSON.stringify(currentStudent));
      updateStudentUI();
    }
    document.getElementById("quizQuestion").textContent = `Kuis Selesai, ${currentStudent?.nama || "Siswa"}!`;
    document.getElementById("quizOptions").innerHTML = `<p>Skor akhir Anda: <strong>${sessionQuizScore} / 100</strong>.</p>`;
    document.getElementById("quizFeedback").textContent = "";
    const nextBtn = document.getElementById("nextQuizBtn");
    nextBtn.textContent = "Ulangi Kuis";
    quizIdx = -1;
    sessionQuizScore = 0;
  }
});

// ================= LOGIKA GAME TEBAK TAJWID =================
let gameTimerInterval = null;
let timeLeft = 30;
let gamePoints = 0;
let currentGameQ = null;

const startGameBtn = document.getElementById("startGameBtn");
const gameStartArea = document.getElementById("gameStartArea");
const gamePlayArea = document.getElementById("gamePlayArea");

function nextGameRound() {
  currentGameQ = gameQuestions[Math.floor(Math.random() * gameQuestions.length)];
  document.getElementById("gameArabicWord").textContent = currentGameQ.arab;
  document.getElementById("gameHint").textContent = currentGameQ.hint;
  document.getElementById("gameMessage").textContent = "";

  const shuffled = [...currentGameQ.opsi].sort(() => Math.random() - 0.5);
  document.getElementById("gameChoices").innerHTML = shuffled
    .map((opt) => `<button class="option-btn" onclick="checkGameAnswer('${opt}')">${opt}</button>`)
    .join("");
}

window.checkGameAnswer = function (choice) {
  const msg = document.getElementById("gameMessage");
  if (choice === currentGameQ.benar) {
    gamePoints += 10;
    document.getElementById("gamePoints").textContent = gamePoints;
    msg.textContent = "Tepat! +10 Poin";
    msg.style.color = "#16a34a";
  } else {
    msg.textContent = `Salah! Jawaban benar: ${currentGameQ.benar}`;
    msg.style.color = "#dc2626";
  }
  setTimeout(nextGameRound, 650);
};

startGameBtn.addEventListener("click", () => {
  timeLeft = 30;
  gamePoints = 0;
  document.getElementById("gameTimer").textContent = timeLeft;
  document.getElementById("gamePoints").textContent = gamePoints;

  gameStartArea.classList.add("hidden");
  gamePlayArea.classList.remove("hidden");
  nextGameRound();

  clearInterval(gameTimerInterval);
  gameTimerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("gameTimer").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(gameTimerInterval);
      gamePlayArea.classList.add("hidden");
      gameStartArea.classList.remove("hidden");
      document.querySelector(".game-intro").innerHTML =
        `Waktu Habis! Skor Game <strong>${currentStudent?.nama || "Siswa"}</strong>: <strong>${gamePoints} Poin</strong>.`;
      startGameBtn.textContent = "Main Lagi";

      if (currentStudent && gamePoints > (currentStudent.gameScore || 0)) {
        currentStudent.gameScore = gamePoints;
        localStorage.setItem("ngaji_student", JSON.stringify(currentStudent));
        updateStudentUI();
      }
    }
  }, 1000);
});

// ================= DARK MODE & INIT =================
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

document.getElementById("year").textContent = new Date().getFullYear();
updateStudentUI();
renderMateri();
renderTajwid();
loadQuiz();