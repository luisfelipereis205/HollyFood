// mecanismo das setas //
const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');

let count = items.length // serve para contar quantos items existem na tela. No caso, o count é = 0, 1 e 2 ou seja 3.
let active = 0 // serve para saber qual item está ativo no momento. No caso, o primeiro item.

nextButton.addEventListener('click', () => {
    let activeOld = document.querySelector('.active') 
    activeOld.classList.remove('active') // classList acessa a classe do elemento (apenas leitura) ".active" . O ".add" adiciona a classe
    active = active >= count - 1 ? 0 : active + 1 // se o active for maior ou igual ao ultimo índice, quero que ele seja 0. 
    items[active].classList.add('active')
})

// count= 3. 0,1,2       ---   active <= 

prevButton.addEventListener('click', () => {
    let activeOld = document.querySelector('.active');
    activeOld.classList.remove('active');
    active = active <= 0 ? count - 1 : active - 1    
    items[active].classList.add('active')
})


