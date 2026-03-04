
const ratingContainer = document.querySelector('.rating');
const thankYouContainer = document.querySelector('.Submit');
const submitBtn = document.querySelector('.subbut');
const ratingButtons = document.querySelectorAll('.rating button');
const selectedRatingSpan = thankYouContainer.querySelector('span');


let selectedRating = 0;

ratingButtons.forEach(button => {
    button.addEventListener('click', () => {
        selectedRating = parseInt(button.id);

        ratingButtons.forEach(btn => {
            btn.classList.remove('selected');
        });
        button.classList.add('selected');
    });
});

submitBtn.addEventListener('click', () => {
    if (selectedRating === 0) {
        submitBtn.style.cursor = 'not-allowed';

        setTimeout(() => {
            submitBtn.style.cursor = 'pointer';
        }, 500);
        
        return;
    }

    ratingContainer.setAttribute('hidden', '');
    
    thankYouContainer.removeAttribute('hidden');
   
    selectedRatingSpan.textContent = selectedRating;
});