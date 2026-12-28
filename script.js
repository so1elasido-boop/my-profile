const envelope = document.querySelector('#envelope');
const letter = document.querySelector('#letter');

envelope.addEventListener('click', function () {
  if (letter.style.display === 'block') {
    letter.style.display = 'none';
  } else {
    letter.style.display = 'block';
  }
});