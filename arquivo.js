const button = document.querySelector('.btn-show');

button.addEventListener('click', () => {
    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ff4081', '#81d4fa', '#ffffff']
    });

    console.log("Protocolo Iniciado!");
});