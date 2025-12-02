document.addEventListener('DOMContentLoaded', () => {
  // Language and content data
  const content = {
    english: {
      welcome: "Welcome to Health PRO Bot",
      subtitle: "Evidence-Based HPV Vaccine Information",
      nav: ["Get Information", "HPV Vaccine Facts", "Locate Services", "Share Resources"],
      disclaimer: "This is for educational purposes. Consult a healthcare provider for medical advice."
    },
    pidgin: {
      welcome: "Welkom to Health PRO Bot",
      subtitle: "HPV Vaccine Informashon Wey Medical Eksperts Confam",
      nav: ["Get Informashon", "HPV Vaccine Tins Wey Yu Suppose Know", "Find Wia Yu Fit Collect di Vaccine", "Share dis Informashon"],
      disclaimer: "Dis na for to learn. If yu need personal medical advice, abeg go meet qualified doctor."
    }
  };
  
  let currentLanguage = 'english';
  
  const langEnBtn = document.getElementById('lang-en');
  const langPgBtn = document.getElementById('lang-pg');
  const welcomeTitle = document.getElementById('welcome-title');
  const welcomeSubtitle = document.getElementById('welcome-subtitle');
  const mainNav = document.getElementById('main-nav');
  const disclaimer = document.getElementById('disclaimer');
  
  function updateUI() {
    welcomeTitle.textContent = content[currentLanguage].welcome;
    welcomeSubtitle.textContent = content[currentLanguage].subtitle;
    disclaimer.textContent = content[currentLanguage].disclaimer;
    
    mainNav.innerHTML = ''; // Clear old navigation
    content[currentLanguage].nav.forEach(item => {
      const button = document.createElement('button');
      button.textContent = item;
      mainNav.appendChild(button);
    });
  }
  
  langEnBtn.addEventListener('click', () => {
    currentLanguage = 'english';
    langEnBtn.classList.add('active');
    langPgBtn.classList.remove('active');
    updateUI();
  });
  
  langPgBtn.addEventListener('click', () => {
    currentLanguage = 'pidgin';
    langPgBtn.classList.add('active');
    langEnBtn.classList.remove('active');
    updateUI();
  });
  
  // Initial load
  updateUI();
});