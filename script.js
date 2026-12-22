// Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Filter Project Categories
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const workspaceTitle = document.getElementById('workspaceTitle');
const workspaceDesc = document.getElementById('workspaceDesc');

const categoryMeta = {
  all: {
    title: 'ALL PROJECTS',
    desc: 'Dokumentasi website, coding, sertifikat, tugas Bahasa Inggris, dan dokumentasi Diniyyah.'
  },
  it: {
    title: 'WEB DEVELOPMENT PROJECTS',
    desc: 'Dokumentasi website, coding, sertifikat, dan hasil project.'
  },
  inggris: {
    title: 'ENGLISH PROJECTS',
    desc: 'Kumpulan tugas speaking, presentasi, dan writing Bahasa Inggris.'
  },
  diniyyah: {
    title: 'DINIYYAH DOCUMENTATION',
    desc: 'Dokumentasi pembelajaran, rangkuman materi, dan karya kreatif Diniyyah.'
  }
};

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    // Update heading text
    workspaceTitle.textContent = categoryMeta[filter].title;
    workspaceDesc.textContent = categoryMeta[filter].desc;

    // Show/hide cards
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Back to Top Button
const backTopBtn = document.getElementById('backTopBtn');
backTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
