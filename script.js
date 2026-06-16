const btn = document.getElementById('revealBtn');
const content = document.getElementById('hiddenContent');

btn.addEventListener('click', () => {
    content.classList.remove('hidden');
    content.style.opacity = '1';
    btn.style.display = 'none';
});