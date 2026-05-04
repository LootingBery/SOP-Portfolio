// Dropdown funktion
document.querySelectorAll('.dropdown-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const content = button.nextElementSibling;
    if (!content || !content.classList.contains('nested-options')) return;

    const isOpening = !content.classList.contains('show');

    document.querySelectorAll('.nested-options.show').forEach((openMenu) => {
      openMenu.classList.remove('show');
    });

    if (isOpening) {
      content.classList.add('show');
    }
  });
});

// Fødelsesdag funktion
function calculateAge(birthDateString) {
  const today = new Date();
  const birthDate = new Date(birthDateString);

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

// Sæt alder i HTML
const myBirthday = "2005-04-06";
document.getElementById("alder").innerText = calculateAge(myBirthday);

const hfBtn = document.getElementById('hf');
const hfOptions = document.getElementById('hf-options');
if (hfBtn && hfOptions) {
  hfBtn.addEventListener('click', function() {
    hfOptions.classList.toggle('show');
  });
}

