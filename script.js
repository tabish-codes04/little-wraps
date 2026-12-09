const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const enquiryForm = document.querySelector('#enquiry-form');
const feedback = document.querySelector('#form-feedback');

enquiryForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const values = new FormData(enquiryForm);
  const message = [
    'Hello Little Wraps! I would like to make an enquiry.',
    '',
    `Name: ${values.get('name')}`,
    `Contact: ${values.get('contact')}`,
    `Looking for: ${values.get('service')}`,
    `Date: ${values.get('date') || 'Flexible'}`,
    `City: ${values.get('city') || 'Not specified'}`,
    `Details: ${values.get('details') || 'I would like to discuss the options.'}`
  ].join('\n');

  try {
    await navigator.clipboard.writeText(message);
    feedback.textContent = 'Enquiry copied. Open Instagram and send your message to @little.wraps_.';
  } catch {
    feedback.textContent = 'Copy was unavailable in this browser. Please contact @little.wraps_ on Instagram and share your enquiry details.';
  }
});
