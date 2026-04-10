// Get all the elements from the HTML
const balloonSection = document.getElementById('balloon-section');
const cardSection = document.getElementById('card-section');
const messageSection = document.getElementById('message-section');
const envelopeContainer = document.getElementById('envelope-container');
const treatMessage = document.getElementById('treat-message');

// When the balloon is clicked
document.getElementById('balloon').addEventListener('click', function() {
    // 1. Hide the balloon
    balloonSection.classList.add('hidden');
    
    // 2. Show the card
    cardSection.classList.remove('hidden');

    // 3. Wait 2 seconds, then show the long message and envelope
    setTimeout(function() {
        messageSection.classList.remove('hidden');
        envelopeContainer.classList.remove('hidden');
    }, 2000); // 2000 milliseconds = 2 seconds
});

// When the envelope is clicked
document.getElementById('envelope').addEventListener('click', function() {
    // 1. Hide the envelope
    envelopeContainer.classList.add('hidden');
    
    // 2. Show the ice cream treat message
    treatMessage.classList.remove('hidden');
});