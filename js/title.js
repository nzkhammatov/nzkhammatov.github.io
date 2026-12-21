function animateTitle() {
    const titles = [
        "Ainur Khammatov",
        "Welcome",
        "Enjoy Your Stay"
    ];
    let index = 0;

    document.title = titles[index];

    setInterval(() => {
        index = (index + 1) % titles.length;
        document.title = titles[index];
    }, 3000);
}

window.onload = animateTitle;