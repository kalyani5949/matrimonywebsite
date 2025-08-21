// faq

const faqBtn = document.getElementById('faqBtn');
const closeFaq = document.getElementById('closeFaq');
const faqContainer = document.getElementById('faqContainer');
const overlay = document.getElementById('overlay');

let scrollPosition = 0;

// OPEN FAQ
faqBtn.addEventListener('click', () => {
  // Save scroll position
  scrollPosition = window.scrollY || document.documentElement.scrollTop;

  // Freeze the body
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.left = '0';
  document.body.style.right = '0';
  document.body.style.overflow = 'hidden';
  document.body.style.width = '100%';

  // Show modal and overlay
  faqContainer.style.display = 'block';
  overlay.style.display = 'block';
});

// CLOSE FAQ
function closeFaqModal() {
  // Hide modal and overlay
  faqContainer.style.display = 'none';
  overlay.style.display = 'none';

  // Restore body scroll
  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.left = '';
  document.body.style.right = '';
  document.body.style.overflow = '';
  document.body.style.width = '';

  // Scroll back to the original position
  window.scrollTo(0, scrollPosition);
}

closeFaq.addEventListener('click', closeFaqModal);
overlay.addEventListener('click', closeFaqModal);


// contact


