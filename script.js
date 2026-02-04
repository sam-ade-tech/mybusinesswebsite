
const menuBtn = document.getElementById("menu-Btn");
const nav = document.getElementById("nav");
 menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
});
    

const contactBtn = document.getElementById("Contact-Btn");
contactBtn.addEventListener('click', () => { 
    document.getElementById("contact").scrollIntoView({ behavior: 'smooth' });
});

const form = document.getElementById("contact-form");    
form.addEventListener('submit', (e) => { e.preventDefault();
    alert("Thank You! Your message has been sent.");
    form.reset();
});
    