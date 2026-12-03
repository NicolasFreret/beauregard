const div = document.createElement('div')
const header = document?.querySelector('header')
const h1 = document.querySelector('h1')
const logoContainer = header?.querySelector('.logo')
const videoPlayer = document?.querySelector('.hero video'),
menuMobile = header?.querySelector('.hbg')

if(menuMobile){
    menuMobile.addEventListener('click', function(e){
        header.classList.toggle('open')
    })
}

//Ajout de lien sur la page

// const a = document.createElement('a'),
// linkContainer = header?.querySelector('.nav-cta')
// if(linkContainer){
//     a.href = 'https://www.mydigitalschool.com/'
//     a.innerText = 'Lien'
//     a.target = "_blank"
//     linkContainer.append(a)
// }






div.textContent = `test`
//div.setAttribute('id', 'test')
logoContainer.append(div)

setTimeout(() => {
    div.removeAttribute('id')
    // videoPlayer.src = 'https://papillonsdenuit.com/wp-content/uploads/2026/08/EDIT-V5-P2N-2026.mp4'
}, 2000);


////////////////SLIDER///////////////////

const slider = document?.querySelector('.slider'),
sliderTrack = slider?.querySelector('.slider-track'),
arrowsContainer = slider?.querySelector('.arrows-container'),
slides = slider?.querySelectorAll('.slide'),
cards = slider?.querySelectorAll('article'),
arrows = arrowsContainer?.querySelectorAll('.arrow'),
dotsContainer = slider?.querySelector('.dots-container')

/**
 * @var index:Number
 * Position du slider
 */
let index = 0

let cardWidth = cards[0].getBoundingClientRect().width + 35

let cardOffset = 3


/**
 * Décale le slider de droite à gauche
 * @param e:event evenement lié au listenner
 * @return void
 */
function shifSlide(){

    
    index = index < 0 ? slides.length - 1 :
                index > slides.length - 1 ? 0 : 
                    index

    // if( index < 0 ) index = slides.length - 1
    // if ( index > slides.length - 1 ) index = 0

    sliderTrack.style.transform = `translateX(-${index * (cardWidth * cardOffset)}px)`
}


if(arrows){
    arrows.forEach(arrow => {
        arrow.addEventListener('click', e =>{
            e.preventDefault()
            const el = e.currentTarget
            el.classList.contains('right') ? index++ : index--
            shifSlide()
        })
    });
}

/////////////Puces///////////////
let fragment = document.createDocumentFragment()
for (let i = 0; i < cards.length / cardOffset; i++) {
    const btn = document.createElement('button')
    if(i === 0) btn.classList.add('active')
    btn.dataset.index = i

    btn.addEventListener('click', e =>{
        index = i
        shifSlide()
    })
    fragment.append(btn)
}
 dotsContainer.append(fragment)
 fragment = null



