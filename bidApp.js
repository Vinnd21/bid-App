
const bidForm = document.querySelector('.bidForm');
const bidNameInput = bidForm.querySelector('.bidName');
const bidAmountInput = bidForm.querySelector('.bidAmount');
const clearButton = bidForm.querySelector('.clearButton');
function submit() {
    const bidAmount = parseFloat(bidAmountInput.value);
    const bidName = bidNameInput.value.trim();
    if (bidName === '') {
        console.log('Please enter your name.');
        return;
    }
    if (isNaN(bidAmount) || bidAmount <= 0) {
        console.log('Please enter a valid bid amount.');
        return;
    }
    console.log(`Bid of ${bidAmount} submitted.`);
    bidNameInput.value = '';
    bidAmountInput.value = '';
    const savebids = localStorage.getItem('bids');
    const bids = savebids ? JSON.parse(savebids) : [];
    bids.push({amount: bidAmount, name: bidName});
    localStorage.setItem('bids', JSON.stringify(bids));
};
function renderbids() {
    const items = localStorage.getItem('bids');
    const bids = JSON.parse(items);
    const rBids = bids.map(bid => `<li>${bid.name}: $${bid.amount.toFixed(2)}</li>`).join('');
    const messageDiv = document.getElementById('message');
    if (bids.length > 0) {
        messageDiv.innerHTML = `<h2>Current Bids:</h2><ul>${rBids}</ul>`;
    } else {
        messageDiv.innerHTML = '<h2>No bids yet.</h2>';
    }
    if (bids.length > 0) {
        const biggestBid = bids.reduce((max, bid) => bid.amount > max.amount ? bid : max, bids[0]);
        messageDiv.innerHTML += `<p><strong>Biggest Bid:</strong> ${biggestBid.name}: $${biggestBid.amount.toFixed(2)}</p>`;
    }

};
bidForm.addEventListener('submit', function (event) {
    event.preventDefault();
    submit();
    renderbids();
});

clearButton.addEventListener('click', function (event) {
    event.preventDefault();
    localStorage.removeItem('bids');
    const messageDiv = document.getElementById('message');
    messageDiv.innerHTML = '';
    console.log('All bids cleared.');
});

