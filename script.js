// UNTUK NAVBAR PUTIH DI SLIDE KE 2
// DEKSTOP
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Hapus kelas active dari semua tab
            tabs.forEach(t => t.classList.remove('active'));
            // Tambahkan kelas active ke tab yang diklik
            this.classList.add('active');
            
        });
    });
});
// HP
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab');
  const panes = document.querySelectorAll('.tab-pane');
  const mobileTitle = document.getElementById('mobileTabTitle');
  const mobileIcon = document.getElementById('mobileTabIcon');
  const prevBtn = document.getElementById('prevTab');
  const nextBtn = document.getElementById('nextTab');
  
  let activeIndex = 0;

  function activateTab(index) {
    // Loop bounds
    if (index < 0) index = tabs.length - 1;
    if (index >= tabs.length) index = 0;
    activeIndex = index;

    // Update desktop tabs
    tabs.forEach((tab, i) => {
      const isActive = i === index;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive);
    });

    // Update content panes
    panes.forEach((pane, i) => {
      pane.classList.toggle('active-pane', i === index);
    });

    // Update mobile navigator
    if (mobileTitle && mobileIcon) {
      const activeTab = tabs[index];
      mobileTitle.textContent = activeTab.dataset.title;
      mobileIcon.innerHTML = activeTab.querySelector('svg').innerHTML;
    }
  }

  // Desktop tab clicks
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(index));
  });

  // Mobile arrow clicks
  prevBtn?.addEventListener('click', () => activateTab(activeIndex - 1));
  nextBtn?.addEventListener('click', () => activateTab(activeIndex + 1));

  // Initialize first tab
  activateTab(0);
});

// MAPPING UNTUK SLIDE KE 2
const panes = {
    'Manage Bookings': 'content-manage',
    'Organise Services': 'content-organise',
    'Business Analytics': 'content-analytics',
    'Receive Payments': 'content-payment'
};