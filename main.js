const btn = document.querySelector('.config-btn');
btn.addEventListener('click', () => {
    const targetPath = 'ALQUIMIA × MONARCA/index.html';
    const safeUrl = encodeURI(targetPath);
    window.location.href = safeUrl;
});

const btnInternal = document.querySelectorAll('.config-btn')[1];
btnInternal.addEventListener('click', () => {
    const targetPath = './Internal Scars/index.html';
    const safeUrl = encodeURI(targetPath);
    window.location.href = safeUrl;
});

const btnFarewell = document.querySelectorAll('.config-btn')[2];
btnFarewell.addEventListener('click', () => {
    const targetPath = './Farewell/index.html';
    const safeUrl = encodeURI(targetPath);
    window.location.href = safeUrl;
});
