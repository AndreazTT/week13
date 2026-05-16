const fNameSpan = document.querySelector('#fName');
const lNameSpan = document.querySelector('#lName');
const ageSpan = document.querySelector('#age');
const emailSpan = document.querySelector('#email');
const emailAltSpan = document.querySelector('#email-alt');

window.onload = () => {
    fetch('profile.json')
    .then(response => response.json())
    .then(data => {
        fNameSpan.textContent = data.fName;
        lNameSpan.textContent = data.lName;
        ageSpan.textContent = data.age;
        emailSpan.textContent = data.email;
        
        if(emailAltSpan) {
            emailAltSpan.textContent = data.email;
        }
    })
    .catch(error => console.error('Viga andmete laadimisel:', error));
}