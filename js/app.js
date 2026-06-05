const screens = Array.from(document.querySelectorAll('.screen'));
const toast = document.querySelector('#toast');
const music = document.querySelector('#birthdayMusic');
const openSound = document.querySelector('#openSound');

let toastTimer;

function showScreen(screenName) {
  const target = document.querySelector(`[data-screen="${screenName}"]`);
  if (!target) return;

  clearTimeout(toastTimer);
  toast.classList.remove('is-visible');

  screens.forEach(screen => {
    screen.classList.remove('is-active');
    screen.classList.remove('is-opening');
  });

  target.classList.add('is-active');
}

function showToast(message, duration = 1500) {
  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, duration);
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', async () => {
    const currentScreen = button.closest('.screen');

    if (currentScreen?.dataset.screen === 'intro') {
      currentScreen.classList.add('is-opening');

      try {
        if (openSound) {
          openSound.currentTime = 0;
          await openSound.play();
        }
      } catch {
        // Continue even if sound is missing or blocked.
      }

      setTimeout(() => showScreen(button.dataset.go), 1200);
      return;
    }

    showScreen(button.dataset.go);
  });
});

document.querySelectorAll('[data-toast]').forEach(button => {
  button.addEventListener('click', () => {
    showToast(button.dataset.toast);
  });
});

/* Balloons interaction */
/* Balloons interaction */
document.querySelectorAll('[data-balloon-note]').forEach(button => {
  button.addEventListener('click', () => {
    const screen = button.closest('[data-screen="balloons"]');

    // Only allow balloon messages while the Balloons page is active
    if (!screen || !screen.classList.contains('is-active')) {
      return;
    }

    const rect = button.getBoundingClientRect();
    const screenRect = screen.getBoundingClientRect();

    const centerX = rect.left - screenRect.left + rect.width / 2;
    const centerY = rect.top - screenRect.top + rect.height / 2;

    button.classList.remove('is-popping');
    void button.offsetWidth;
    button.classList.add('is-popping');

    const pieces = ['✦', '♡', '✨', '✧', '♡', '★'];
    const colors = ['#ffffff', '#ffd7e3', '#ff7da7', '#fff4a8', '#f8b9cc'];

    for (let i = 0; i < 14; i++) {
      const sparkle = document.createElement('span');
      sparkle.className = 'balloon-sparkle';
      sparkle.textContent = pieces[Math.floor(Math.random() * pieces.length)];

      const dx = Math.round((Math.random() - 0.5) * 170);
      const dy = Math.round(-20 - Math.random() * 120);
      const rotate = Math.round((Math.random() - 0.5) * 90);
      const size = Math.round(13 + Math.random() * 14);

      sparkle.style.setProperty('--balloon-spark-left', `${centerX}px`);
      sparkle.style.setProperty('--balloon-spark-top', `${centerY}px`);
      sparkle.style.setProperty('--spark-x', `${dx}px`);
      sparkle.style.setProperty('--spark-y', `${dy}px`);
      sparkle.style.setProperty('--spark-rotate', `${rotate}deg`);
      sparkle.style.setProperty('--balloon-spark-size', `${size}px`);
      sparkle.style.setProperty('--balloon-spark-color', colors[Math.floor(Math.random() * colors.length)]);

      screen.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 950);
    }

    showToast(button.dataset.balloonNote, 1400);

    setTimeout(() => {
      button.classList.remove('is-popping');
    }, 650);
  });
});


/* Memories carousel */
const memoryImages = [
  'assets/memories/memory-01-hotel-room-selfie.png',
  'assets/memories/memory-02-military-medical-selfie.png',
  'assets/memories/memory-03-first-soft-polaroid.png',
  'assets/memories/memory-04-cherry-blossom-couple.png',
  'assets/memories/memory-05-anime-riddhi-polaroid.png',
  'assets/memories/memory-06-japan-pagoda.png',
  'assets/memories/memory-07-torii-gates.png',
  'assets/memories/memory-08-cherry-blossom-riddhi.png',
  'assets/memories/memory-09-night-mirror-selfie.png',
  'assets/memories/memory-10-black-saree-mirror.png'
];

let currentMemoryIndex = 0;

const memoryPolaroid = document.querySelector('#memoryPolaroid');
const memoryDots = document.querySelector('#memoryDots');

function renderMemoryDots() {
  if (!memoryDots) return;

  memoryDots.innerHTML = '';

  memoryImages.forEach((_, index) => {
    const dot = document.createElement('span');

    if (index === currentMemoryIndex) {
      dot.classList.add('is-active');
    }

    memoryDots.appendChild(dot);
  });
}

function showMemory(index) {
  if (!memoryPolaroid) return;

  currentMemoryIndex = (index + memoryImages.length) % memoryImages.length;

  memoryPolaroid.classList.add('is-changing');

  setTimeout(() => {
    memoryPolaroid.src = memoryImages[currentMemoryIndex];
    memoryPolaroid.classList.remove('is-changing');
    renderMemoryDots();
  }, 180);
}

renderMemoryDots();

document.querySelectorAll('[data-memory-nav]').forEach(button => {
  button.addEventListener('click', () => {
    const direction = button.dataset.memoryNav;

    if (direction === 'prev') {
      showMemory(currentMemoryIndex - 1);
    } else {
      showMemory(currentMemoryIndex + 1);
    }
  });
});

/* Music button */
document.querySelectorAll('[data-music]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      if (music.ended) {
        music.currentTime = 0;
      }

      if (music.paused) {
        await music.play();
        showToast('Music on 🎵');
      } else {
        music.pause();
        showToast('Music paused');
      }
    } catch {
      showToast('Add your song here: assets/music/birthday-song.mp3 🎵', 1500);
    }
  });
});

music?.addEventListener('ended', () => {
  music.currentTime = 0;
});

/* Heartbeat message */
document.querySelectorAll('[data-heartbeat]').forEach(button => {
  button.addEventListener('click', () => {
    const screen = button.closest('.screen');
    const rect = button.getBoundingClientRect();
    const screenRect = screen.getBoundingClientRect();

    const centerX = rect.left - screenRect.left + rect.width / 2;
    const centerY = rect.top - screenRect.top + rect.height / 2;

    button.classList.remove('is-heartbeat');
    screen.classList.remove('is-heartbeat');

    void button.offsetWidth;

    button.classList.add('is-heartbeat');
    screen.classList.add('is-heartbeat');

    const pieces = ['♡', '♥', '✦', '✨', '♡', '✧'];
    const colors = ['#ffffff', '#ff6f9f', '#c63e68', '#ffd7e3', '#fff8f2'];

    for (let i = 0; i < 18; i++) {
      const sparkle = document.createElement('span');
      sparkle.className = 'heart-sparkle';
      sparkle.textContent = pieces[Math.floor(Math.random() * pieces.length)];

      const dx = Math.round((Math.random() - 0.5) * 190);
      const dy = Math.round(-35 - Math.random() * 135);
      const rotate = Math.round((Math.random() - 0.5) * 80);
      const size = Math.round(14 + Math.random() * 16);

      sparkle.style.setProperty('--spark-left', `${centerX}px`);
      sparkle.style.setProperty('--spark-top', `${centerY}px`);
      sparkle.style.setProperty('--spark-x', `${dx}px`);
      sparkle.style.setProperty('--spark-y', `${dy}px`);
      sparkle.style.setProperty('--spark-rotate', `${rotate}deg`);
      sparkle.style.setProperty('--spark-size', `${size}px`);
      sparkle.style.setProperty('--spark-color', colors[Math.floor(Math.random() * colors.length)]);

      screen.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1200);
    }

    showToast(
      'Like Gwansik, I may not say everything perfectly… but my heart always chooses you. 💗',
      1500
    );

    setTimeout(() => {
      button.classList.remove('is-heartbeat');
      screen.classList.remove('is-heartbeat');
    }, 950);
  });
});

/* Reasons cards */
document.querySelectorAll('[data-reason-card]').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('is-open');
  });
});

const cakeLetterModal = document.querySelector('#cakeLetterModal');

document.querySelectorAll('[data-letter-open]').forEach(button => {
  button.addEventListener('click', () => {
    cakeLetterModal?.classList.add('is-open');
    cakeLetterModal?.setAttribute('aria-hidden', 'false');
  });
});

document.querySelectorAll('[data-letter-close]').forEach(button => {
  button.addEventListener('click', () => {
    cakeLetterModal?.classList.remove('is-open');
    cakeLetterModal?.setAttribute('aria-hidden', 'true');
  });
});

cakeLetterModal?.addEventListener('click', event => {
  if (event.target === cakeLetterModal) {
    cakeLetterModal.classList.remove('is-open');
    cakeLetterModal.setAttribute('aria-hidden', 'true');
  }
});