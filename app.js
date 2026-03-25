
  let selectedSlot = '';
  let selectedTreatments = [];
  let currentStep = 1;

  // ── Page routing ──
  function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const map = { home: 'home-page', gallery: 'gallery-page', reviews: 'reviews-page', about: 'about-page', booking: 'booking-page' };
    const el = document.getElementById(map[page]);
    if (el) { el.classList.add('active'); window.scrollTo(0, 0); }
  }

  // ── Navbar scroll effect ──
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });

  // ── Toggle reviews ──
  function toggleReviews() {
    const more = document.getElementById('more-reviews');
    const btn = document.getElementById('toggle-reviews-btn');
    more.classList.toggle('visible');
    btn.textContent = more.classList.contains('visible') ? 'Show Less' : 'Show All Reviews';
  }

  // ── Gallery tabs ──
  document.querySelectorAll('.gallery-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // ── Booking form ──
  function nextStep(from) {
    // Basic validation
    if (from === 1) {
      const fname = document.getElementById('fname').value.trim();
      const phone = document.getElementById('phone').value.trim();
      if (!fname || !phone) { alert('Please fill in your name and mobile number.'); return; }
    }
    if (from === 3 && !selectedSlot) { alert('Please select a time slot.'); return; }

    // Build summary on step 4
    if (from === 3) {
      document.getElementById('sum-name').textContent =
        (document.getElementById('fname').value + ' ' + document.getElementById('lname').value).trim() || '—';
      document.getElementById('sum-phone').textContent = document.getElementById('phone').value || '—';
      document.getElementById('sum-treatment').textContent = selectedTreatments.join(', ') || '—';
      document.getElementById('sum-date').textContent = document.getElementById('apptDate').value || '—';
      document.getElementById('sum-slot').textContent = selectedSlot || '—';
      document.getElementById('sum-mode').textContent = document.getElementById('visitMode').value || '—';
    }

    goToStep(from + 1);
  }

  function prevStep(from) { goToStep(from - 1); }

  function goToStep(n) {
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    const s = document.getElementById('step-' + n);
    if (s) s.classList.add('active');
    // Update progress indicators
    for (let i = 1; i <= 4; i++) {
      const ind = document.getElementById('step-indicator-' + i);
      if (!ind) continue;
      ind.classList.remove('active', 'done');
      if (i < n) ind.classList.add('done');
      else if (i === n) ind.classList.add('active');
    }
    currentStep = n;
  }

  function selectSlot(el) {
    if (el.classList.contains('unavailable')) return;
    document.querySelectorAll('.slot-btn').forEach(s => s.classList.remove('selected'));
    el.classList.add('selected');
    selectedSlot = el.textContent;
  }

  function toggleTreatment(el) {
    const name = el.querySelector('.treatment-opt-name').textContent;
    el.classList.toggle('selected');
    if (el.classList.contains('selected')) { selectedTreatments.push(name); }
    else { selectedTreatments = selectedTreatments.filter(t => t !== name); }
  }

  function updateSlots() {
    // Randomise some unavailable slots on date change for demo
    const slots = document.querySelectorAll('.slot-btn');
    slots.forEach(s => {
      s.classList.remove('selected', 'unavailable');
      if (Math.random() < 0.25) s.classList.add('unavailable');
      else s.onclick = function(){ selectSlot(this); };
    });
    selectedSlot = '';
  }

  function submitBooking() {
    const consent = document.getElementById('consent').checked;
    const terms = document.getElementById('terms').checked;
    if (!consent || !terms) { alert('Please accept the consent and terms to proceed.'); return; }
    // Generate ID
    const id = 'PS-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    document.getElementById('appt-id').textContent = id;
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById('step-success').classList.add('active');
    document.querySelectorAll('.progress-step').forEach(s => s.classList.add('done'));
  }

  // Set min date for appointment to today
  const today = new Date().toISOString().split('T')[0];
  const apptDateInput = document.getElementById('apptDate');
  if (apptDateInput) apptDateInput.min = today;
