const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
    
menuIcon.onclick = () => {
    navLinks.classList.toggle("active");
}

const contactButton = document.querySelector('#contact-button');
const contactDialog = document.querySelector('#contact-dialog');
const contactDialogClose = document.querySelector('#contact-dialog-close');

contactButton.addEventListener('click', () => {
    contactDialog.showModal();
});

contactDialogClose.addEventListener('click', () => {
    contactDialog.close();
});

// Opens the visitor's email app with their message filled in
document.querySelector('#contact-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const message = document.querySelector('#contact-message').value;
    window.location.href = 'mailto:ggking801@gmail.com?subject=' +
        encodeURIComponent('Message from your portfolio') +
        '&body=' + encodeURIComponent(message);
});
