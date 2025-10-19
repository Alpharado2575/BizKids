// Fungsi untuk kuis (contoh simple multiple choice)
function handleQuiz() {
  const answers = ['B', 'A', 'C']; // Jawaban benar untuk 3 pertanyaan
  const form = document.getElementById('quizForm');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let score = 0;
    const selected = document.querySelectorAll('input[name="answer"]:checked');
    
    selected.forEach((input, index) => {
      if (input.value === answers[index]) {
        score++;
        // Animasi feedback untuk jawaban benar
        input.parentElement.classList.add('correct-answer');
      } else {
        // Animasi feedback untuk jawaban salah
        input.parentElement.classList.add('wrong-answer');
      }
    });
    
    // Animasi hasil kuis
    const resultElement = document.getElementById('quizResult');
    if (resultElement) {
      resultElement.innerHTML = `
        <div class="result-popup p-4 rounded-lg shadow-lg text-center animate-bounce">
          <h3 class="text-2xl font-bold mb-2">Hasil Kuis!</h3>
          <p class="text-xl">Skor: ${score}/3</p>
          <p class="mt-2">${score >= 2 ? 'Luar biasa! Kamu lulus!' : 'Coba lagi ya!'}</p>
          ${score >= 2 ? '<button onclick="window.location.href=\'certificate.html\'" class="mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all">Lanjut ke Sertifikat</button>' : ''}
        </div>
      `;
      resultElement.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Simulasi penghitung laba dengan animasi
function calculateProfit() {
  const revenue = parseFloat(document.getElementById('revenue').value) || 0;
  const cost = parseFloat(document.getElementById('cost').value) || 0;
  const profit = revenue - cost;
  
  const resultElement = document.getElementById('result');
  resultElement.innerHTML = `
    <div class="profit-animation p-4 rounded-lg shadow-md text-center">
      <h3 class="text-xl font-bold mb-2">Hasil Perhitungan</h3>
      <p class="text-2xl ${profit >= 0 ? 'text-green-600' : 'text-red-600'}">Laba: Rp ${profit.toLocaleString('id-ID')}</p>
      <p class="mt-2 text-sm">${profit >= 0 ? '🎉 Yeay! Bisnis kamu untung!' : '😔 Ups, bisnis kamu rugi. Coba kurangi biaya!'}</p>
    </div>
  `;
  
  // Animasi
  resultElement.classList.add('animate-pulse');
  setTimeout(() => {
    resultElement.classList.remove('animate-pulse');
  }, 1000);
}

// Generate sertifikat PDF
function generateCertificate() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const name = prompt('Nama lengkapmu?') || 'Anak Pintar';
  
  // Background berwarna
  doc.setFillColor(255, 241, 118);
  doc.rect(0, 0, 210, 297, 'F');
  
  // Border dekoratif
  doc.setDrawColor(147, 51, 234);
  doc.setLineWidth(5);
  doc.rect(10, 10, 190, 277);
  
  // Judul
  doc.setFontSize(24);
  doc.setTextColor(147, 51, 234);
  doc.text('Sertifikat Kelulusan', 105, 50, { align: 'center' });
  
  // Subjudul
  doc.setFontSize(18);
  doc.text('BizKids - Edukasi Kewirausahaan', 105, 70, { align: 'center' });
  
  // Nama penerima
  doc.setFontSize(22);
  doc.setTextColor(0, 0, 0);
  doc.text(`Diberikan kepada:`, 105, 110, { align: 'center' });
  doc.setFontSize(26);
  doc.setTextColor(79, 70, 229);
  doc.text(name, 105, 135, { align: 'center' });
  
  // Pesan
  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.text('Atas kelulusan modul Kewirausahaan Dasar', 105, 160, { align: 'center' });
  
  // Tanggal
  doc.text('Tanggal: ' + new Date().toLocaleDateString('id-ID'), 105, 180, { align: 'center' });
  
  // Stempel
  doc.setFillColor(220, 38, 38);
  doc.circle(105, 230, 25, 'F');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text('BIZKIDS', 105, 228, { align: 'center' });
  doc.text('OFFICIAL', 105, 235, { align: 'center' });
  
  doc.save('sertifikat-bizkids.pdf');
  
  // Animasi konfirmasi
  const button = document.querySelector('button[onclick="generateCertificate()"]');
  const originalText = button.textContent;
  button.textContent = '✅ Sertifikat Didownload!';
  button.classList.add('bg-green-500');
  
  setTimeout(() => {
    button.textContent = originalText;
    button.classList.remove('bg-green-500');
  }, 3000);
}

// Fungsi untuk efek hover pada kartu
function initCardHoverEffects() {
  const cards = document.querySelectorAll('.interactive-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('shadow-xl', 'scale-105');
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('shadow-xl', 'scale-105');
    });
  });
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
  initCardHoverEffects();
});

// Fungsi untuk reset kuis
function resetQuiz() {
  localStorage.removeItem('quizAnswers');
  localStorage.removeItem('quizProgress');
  alert('Kuis telah direset!');
  window.location.href = 'quiz.html';
}

// Fungsi untuk navigasi kuis
function navigateToQuiz(quizNumber) {
  window.location.href = `quiz${quizNumber}.html`;
}

// Fungsi untuk memuat navbar dan footer
function loadNavbarAndFooter() {
  // Load navbar
  fetch('navbar.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('navbar-container').innerHTML = data;
      // Set active link berdasarkan halaman saat ini
      setActiveNavLink();
    })
    .catch(error => console.error('Error loading navbar:', error));

  // Load footer
  fetch('footer.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('footer-container').innerHTML = data;
    })
    .catch(error => console.error('Error loading footer:', error));
}

// Fungsi untuk set active link di navbar
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPage) {
      link.classList.add('active-nav-link');
    } else {
      link.classList.remove('active-nav-link');
    }
  });
}

// Panggil fungsi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
  // Load navbar dan footer jika elemennya ada
  if (document.getElementById('navbar-container')) {
    loadNavbarAndFooter();
  }
  
  // Inisialisasi fungsi lainnya
  initCardHoverEffects();
});