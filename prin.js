const btn = document.getElementById('toggle-btn');
const more = document.getElementById('bio-more');
let expanded = false;

btn.addEventListener('click', () => {
  expanded = !expanded;
  more.classList.toggle('hidden', !expanded);
  btn.textContent = expanded ? 'Show less' : 'Read more';
});
