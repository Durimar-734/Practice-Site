const btnChangeTheme = document.querySelector('#change-theme');

btnChangeTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});