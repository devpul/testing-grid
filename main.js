// nodelist
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    const originalText = card.innerHTML;

    card.addEventListener('click', () => {
        card.classList.toggle('active');

        if(card.innerHTML === originalText){
            card.innerHTML = 'halo';
        } else {
            card.innerHTML = originalText;
        }
    });
});

console.log(cards)