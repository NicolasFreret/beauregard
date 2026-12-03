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



const slider = document.querySelector('.slider')
const sliderTrack = slider?.querySelector('.slider-track')
const arrowsContainer = slider?.querySelector('.arrows-container')
const cards = slider?.querySelectorAll('article')
const arrows = arrowsContainer?.querySelectorAll('.arrow')
const dotsContainer = slider?.querySelector('.dots-container')


   
let index = 0
let layout = getDevice()
let cardOffset = computeDisplayCard()
let cardWidth = computeCardWidth()


let dots = []

    /**
     * Type d'appareil d'après la variable CSS --layout (1 = mobile, 0 = desktop)
     * @return {String} 'mobile' | 'desktop'
     */
    function getDevice() {
        const value = window.getComputedStyle(slider).getPropertyValue('--layout')
        return value === '1' ? 'mobile' : 'desktop'
    }

    /**
     * Nombre de cartes visibles en même temps
     * @return {Number} 1 | 3
     */
    function computeDisplayCard() {
        return getDevice() === 'mobile' ? 1 : 3
    }

    /**
     * Largeur d'une carte + l'espace entre les cartes (35)
     * @return {Number}
     */
    function computeCardWidth() {
        return cards[0].getBoundingClientRect().width + 35
    }

    /**
     * Nombre de pages (puces)
     * @return {Number}
     */
    function cardsLimit() {
        return cards.length / cardOffset
    }

    /**
     * Met la classe 'active' sur la puce correspondant à l'index
     * @return {void}
     */
    function setActiveDot() {
        dots.find(d => d.classList.contains('active'))?.classList.remove('active')
        dots[index]?.classList.add('active')
    }

    /**
     * Décale le slider selon l'index courant (avec retour en boucle)
     * @return {void}
     */
    function shiftSlide() {

        if (index < 0) index = cardsLimit() - 1
        if (index > cardsLimit() - 1) index = 0

        setActiveDot()

        sliderTrack.style.transform = `translateX(-${index * (cardWidth * cardOffset)}px)`
    }

    /**
     * Crée les puces
     * @return {void}
     */
    function setPuces() {
        dotsContainer.innerHTML = ''
        const fragment = document.createDocumentFragment()

        for (let i = 0; i < cardsLimit(); i++) {
            const btn = document.createElement('button')
            btn.dataset.index = i
            btn.addEventListener('click', () => {
                index = i
                shiftSlide()
            })
            fragment.append(btn)
        }

        dotsContainer.append(fragment)
        dots = Array.from(dotsContainer.querySelectorAll('button'))
    }

 
    /**
     * Place les evenements sur les puces
     * @return {void}
     */
    function setArrows(){
        if (arrows) {
            arrows.forEach(arrow => {
                arrow.addEventListener('click', e => {
                    e.preventDefault()
                    e.currentTarget.classList.contains('right') ? index++ : index--
                    shiftSlide()
                })
            })
        }
    }

    /**
     * Ajuste le slider en fonction du nombre de slide et de la taille de l'ecran
     * @return {void}
     */
    function adjusOnResize(){
        window.addEventListener('resize', () => {
            if (getDevice() !== layout) {
                
                const firstVisibleCard = index * cardOffset
                cardOffset = computeDisplayCard()
                index = Math.floor(firstVisibleCard / cardOffset)
                layout = getDevice()
                setPuces()
        
            }

            cardWidth = computeCardWidth()
            shiftSlide()
        })
    }


    adjusOnResize()
    setArrows()
    setPuces()
    shiftSlide()
