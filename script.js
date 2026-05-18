// ============================================
// COVER / OPENING
// ============================================
const cover = document.getElementById('cover');
const btnOpen = document.getElementById('btnOpen');
const mainContent = document.getElementById('mainContent');
const musicControl = document.getElementById('musicControl');
const bgMusic = document.getElementById('bgMusic');
const btnMusic = document.getElementById('btnMusic');

btnOpen.addEventListener('click', () => {
    cover.classList.add('open');
    document.body.classList.remove('no-scroll');
    mainContent.classList.add('show');
    musicControl.style.display = 'block';
    
    // Play music
    bgMusic.volume = 0.3;
    bgMusic.play().catch(() => {});
    btnMusic.classList.add('playing');
    
    // Create particles
    createParticles();
});

// Prevent scroll when cover is showing
document.body.classList.add('no-scroll');

// ============================================
// MUSIC CONTROL
// ============================================
btnMusic.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        btnMusic.classList.add('playing');
    } else {
        bgMusic.pause();
        btnMusic.classList.remove('playing');
    }
});

// ============================================
// PARTICLES
// ============================================
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        particle.style.width = (Math.random() * 6 + 3) + 'px';
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}

// ============================================
// COUNTDOWN TIMER
// ============================================
// GANTI TANGGAL DI SINI
const weddingDate = new Date('2026-02-14T08:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;
    
    if (distance < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.section-animate').forEach(section => {
    observer.observe(section);
});

// ============================================
// GALLERY LIGHTBOX
// ============================================
const galleryItems = document.querySelectorAll('.gallery-item img');

galleryItems.forEach(img => {
    img.addEventListener('click', () => {
        const lightbox = document.createElement('div');
        lightbox.classList.add('lightbox');
        lightbox.innerHTML = `
            <button class="lightbox-close">&times;</button>
            <img src="${img.src}" alt="Gallery">
        `;
        document.body.appendChild(lightbox);
        
        setTimeout(() => lightbox.classList.add('active'), 10);
        
        lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
            lightbox.classList.remove('active');
            setTimeout(() => lightbox.remove(), 300);
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                setTimeout(() => lightbox.remove(), 300);
            }
        });
    });
});

// ============================================
// RSVP FORM
// ============================================
const rsvpForm = document.getElementById('rsvpForm');
const wishesList = document.getElementById('wishesList');

rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const attendance = document.getElementById('attendance').value;
    const guests = document.getElementById('guests').value || '1';
    const message = document.getElementById('message').value;
    
    if (!name || !attendance) {
        showToast('Mohon lengkapi nama dan konfirmasi kehadiran');
        return;
    }
    
    // Add wish to list
    const wishItem = document.createElement('div');
    wishItem.classList.add('wish-item');
    
    const attendanceText = attendance === 'hadir' ? '✅ Hadir' : 
                           attendance === 'tidak' ? '❌ Tidak Hadir' : '🤔 Ragu-ragu';
    const attendanceClass = attendance === 'hadir' ? 'hadir' : 'tidak';
    
    wishItem.innerHTML = `
        <div class="wish-header">
            <div class="wish-avatar">${name.charAt(0).toUpperCase()}</div>
            <div>
                <strong>${name}</strong>
                <span class="wish-attendance ${attendanceClass}">${attendanceText}</span>
            </div>
        </div>
        <p>${message || 'Turut berbahagia! 🎉'}</p>
        <small>Baru saja</small>
    `;
    
    wishesList.insertBefore(wishItem, wishesList.firstChild);
    
    // Reset form
    rsvpForm.reset();
    showToast('Terima kasih! Konfirmasi Anda telah terkirim 💕');
    
    // Save to localStorage
    saveWish({ name, attendance, guests, message, time: new Date().toISOString() });
});

function saveWish(wish) {
    let wishes = JSON.parse(localStorage.getItem('wedding-wishes') || '[]');
    wishes.unshift(wish);
    localStorage.setItem('wedding-wishes', JSON.stringify(wishes));
}

// ============================================
// COPY REKENING
// ============================================
function copyRekening(id) {
    const text = document.getElementById(id).textContent;
    navigator.clipboard.writeText(text).then(() => {
        showToast('No. rekening berhasil disalin! 📋');
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('No. rekening berhasil disalin! 📋');
    });
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// LOAD SAVED WISHES
// ============================================
function loadWishes() {
    const wishes = JSON.parse(localStorage.getItem('wedding-wishes') || '[]');
    wishes.forEach(wish => {
        const wishItem = document.createElement('div');
        wishItem.classList.add('wish-item');
        
        const attendanceText = wish.attendance === 'hadir' ? '✅ Hadir' : 
                               wish.attendance === 'tidak' ? '❌ Tidak Hadir' : '🤔 Ragu-ragu';
        const attendanceClass = wish.attendance === 'hadir' ? 'hadir' : 'tidak';
        
        wishItem.innerHTML = `
            <div class="wish-header">
                <div class="wish-avatar">${wish.name.charAt(0).toUpperCase()}</div>
                <div>
                    <strong>${wish.name}</strong>
                    <span class="wish-attendance ${attendanceClass}">${attendanceText}</span>
                </div>
            </div>
            <p>${wish.message || 'Turut berbahagia! 🎉'}</p>
            <small>${timeAgo(new Date(wish.time))}</small>
        `;
        
        wishesList.appendChild(wishItem);
    });
}

function timeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return 'Baru saja';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' menit yang lalu';
    if (seconds < 86400) return Math.floor(seconds / 3600) + ' jam yang lalu';
    return Math.floor(seconds / 86400) + ' hari yang lalu';
}

// Load wishes on page load
loadWishes();

// ============================================
// PARALLAX EFFECT ON HERO
// ============================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

console.log('💍 Undangan Pernikahan - Ahmad & Siti');
console.log('Made with ❤️');
