const sendButton = document.getElementById('send');
const counts = document.querySelectorAll('.count');
const search = document.getElementById('search');

let next = 0;

function showHide(card) {
  const term = search.value.toLowerCase();
  const text = card.textContent.toLowerCase();


  if (text.includes(term)) {
    card.parentElement.classList.remove('d-none'); //what if the term isnt there?
  } else {
    card.parentElement.classList.add('d-none');
  }
}

function filterCards() {
  const cards = document.querySelectorAll('.card-button');
  cards.forEach(showHide);
}

search.addEventListener('input', filterCards);


// round robin demo
sendButton?.addEventListener('click', () => {

  counts[next].textContent = Number(counts[next].textContent) + 1;

  next = (next + 1) % counts.length;

});
// this is the guts of my c++ implementation here i think its quite fun