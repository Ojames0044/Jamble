const ul = document.querySelector('.items');
ul.firstElementChild.textContent = 'Mango';
ul.lastElementChild.textContent = 'Love';
ul.children[1].textContent = 'Kiss';
ul.children[2].innerHTML = '<input type="submit"></input>';

const bod = document.querySelector('body');


bod.style.background = 'grey';