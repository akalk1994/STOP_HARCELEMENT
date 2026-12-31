
// Navigation fluide
document.querySelectorAll('nav a').forEach(lien => {
    lien.addEventListener('click', () => {
        console.log("Navigation vers : " + lien.textContent);
    });
});

// Animation des cartes à l'apparition
const observateur = new IntersectionObserver(entrees => {
    entrees.forEach(entree => {
        if (entree.isIntersecting) {
            entree.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.carte').forEach(carte => {
    observateur.observe(carte);
});

// Message dans la console
console.log("STOP HARCÈLEMENT est prêt !");
