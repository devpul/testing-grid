// nodelist 
const cards = document.querySelectorAll('.card');

console.log(cards);

cards.forEach(card => {
    const originalText = card.innerHTML;

    card.addEventListener('click', () => {
        card.classList.toggle('active');

        if(card.innerHTML === originalText){
            card.innerHTML = 'clicked!';
        } else {
            card.innerHTML = originalText;
        }
    });
}); 