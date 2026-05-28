// إضافة نجوم عشوائية
function createStars() {
  const starsContainer = document.querySelector('.stars');
  const starCount = 50;
  
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.style.position = 'absolute';
    star.style.width = '2px';
    star.style.height = '2px';
    star.style.backgroundColor = 'white';
    star.style.borderRadius = '50%';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.opacity = Math.random() * 0.7 + 0.3;
    star.style.animation = `twinkle ${Math.random() * 2 + 2}s infinite`;
    starsContainer.appendChild(star);
  }
}

// إضافة تأثير الألعاب النارية (كونفيتي)
function createConfetti() {
  const confettiContainer = document.getElementById('confettiContainer');
  confettiContainer.innerHTML = '';
  
  const colors = ['#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#fbbf24'];
  const confettiCount = 100;
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = Math.random() * 10 + 5 + 'px';
    confetti.style.height = confetti.style.width;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.opacity = '1';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '999';
    
    const duration = Math.random() * 2 + 2;
    const delay = Math.random() * 0.3;
    
    confetti.style.animation = `fall ${duration}s linear ${delay}s forwards`;
    confettiContainer.appendChild(confetti);
  }
}

// إضافة أصوات احتفالية
function playSound() {
  // استخدام Web Audio API لإنشاء صوت احتفالي
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const now = audioContext.currentTime;
  
  const notes = [330, 392, 494, 588];
  notes.forEach((freq, index) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.3, now + index * 0.15);
    gain.gain.exponentialRampToValueAtTime(0.01, now + index * 0.15 + 0.15);
    
    osc.start(now + index * 0.15);
    osc.stop(now + index * 0.15 + 0.15);
  });
}

// زر الاحتفال
const celebrateBtn = document.getElementById('celebrateBtn');
if (celebrateBtn) {
  celebrateBtn.addEventListener('click', () => {
    createConfetti();
    playSound();
    
    // تأثير اهتزاز
    celebrateBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      celebrateBtn.style.transform = 'scale(1)';
    }, 100);
  });
}

// تشغيل الرسوم المتحركة عند التحميل
window.addEventListener('load', () => {
  createStars();
  
  // تأثير دخول بطاقات التمنيات
  const wishItems = document.querySelectorAll('.wish-item');
  wishItems.forEach((item, index) => {
    item.style.animation = `slideIn 0.6s ease-out ${index * 0.15}s backwards`;
  });
});

// CSS للرسوم المتحركة الإضافية
const style = document.createElement('style');
style.textContent = `
  @keyframes fall {
    to {
      transform: translateY(100vh) rotate(360deg);
      opacity: 0;
    }
  }
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);
