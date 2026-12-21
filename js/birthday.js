const birthDate = new Date("1998-03-11");
const today = new Date();

let age = today.getFullYear() - birthDate.getFullYear();
const monthDifference = today.getMonth() - birthDate.getMonth();
if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
    age--;
}

const avatarTitle = document.querySelector('.avatar-title');
avatarTitle.textContent += `, ${age} years old`;