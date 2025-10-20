const form = document.getElementById('signup-form');
const thankyou = document.getElementById('thankyou');

// ---------------------------
// Magical replacement phrases
// ---------------------------
const MAGIC_PHRASES = [
  "Magicians don’t reveal their secrets.",
  "The stars keep your secret ✨",
  "Shh… the cosmos has recorded it.",
  "Your details have slipped into stardust.",
  "Vanishing act complete. 🪄",
  "Hidden between the constellations.",
  "Safely sealed in the astral vault.",
  "Whispered to the night sky."
];

// Utility: find the <label for="fieldId">
function getLabelFor(field) {
  return document.querySelector(`label[for="${field.id}"]`);
}

// Create a hidden input to keep the value for submission
function stashValueInHidden(field) {
  const hidden = document.createElement('input');
  hidden.type = 'hidden';
  hidden.name = field.name;          // keep the same name so it submits
  hidden.value = field.value;        // preserve the user's entry
  form.appendChild(hidden);

  // Prevent double-submission from the visible field
  field.dataset.originalName = field.name;
  field.name = '';                   // remove name from visible field
  field.disabled = true;             // make sure it won't submit
}

// Replace input+label with a mystical phrase
function replaceWithMagic(field) {
  if (field.dataset.replaced === '1') return; // already replaced

  const label = getLabelFor(field);

  // Create the phrase element
  const phrase = document.createElement('div');
  phrase.className = 'magic-replace';
  phrase.textContent = MAGIC_PHRASES[Math.floor(Math.random() * MAGIC_PHRASES.length)];

  // Animate the input out, then hide it
  field.classList.add('vanish');
  field.addEventListener('animationend', () => {
    field.style.display = 'none';
  }, { once: true });

  // Hide label immediately with a soft fade class
  if (label) label.classList.add('label-vanish');

  // Insert the phrase right after the field
  field.insertAdjacentElement('afterend', phrase);

  // Mark as replaced
  field.dataset.replaced = '1';
}

// Handle blur on inputs/selects → stash value, then replace with magic
document.querySelectorAll("input, select").forEach(field => {
  field.addEventListener("blur", () => {
    const val = (field.value || '').toString().trim();
    if (!val) return; // don't replace empty fields

    // If it's already replaced, skip
    if (field.dataset.replaced === '1') return;

    // Save the value for form submission, then do the magic replacement
    stashValueInHidden(field);
    replaceWithMagic(field);
  });
});

// Submit handler (unchanged)
form.addEventListener('submit', function(event) {
  event.preventDefault(); // stop normal form submit

  fetch(form.action, {
    method: form.method,
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    if (response.ok) {
      form.classList.add('hidden');
      thankyou.classList.remove('hidden');
    } else {
      alert("Oops! Something went wrong.");
    }
  }).catch(error => {
    alert("There was an error: " + error.message);
  });
});
