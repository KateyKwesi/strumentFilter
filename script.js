let productsContainer = document.querySelector(`.products-container`)
let card = document.querySelector(`.card`)
let productSelect = document.querySelector(`#productSelect`)

let productArr = [
    {category:`woodwinds`,instrument:`Flute`, price: 500},
    {category:`woodwinds`,instrument:`Clarinet`, price: 200},
    {category:`woodwinds`,instrument:`Oboe`, price: 4000},
    {category:`brass`,instrument:`Trumpet`, price: 200},
    {category:`brass`,instrument:`Trombone`, price: 300},
    {category:`brass`,instrument:`French Horn`, price: 4300},
    {category:`percussion`,instrument:`Drum set`, price: 500},
    {category:`percussion`,instrument:`Xylophone`, price: 3000},
    {category:`percussion`,instrument:`Cymbals`, price: 200},
    {category:`percussion`,instrument:`Marimba`, price: 3000},
]

function instrumentCards(category){
    if(category === `all`){
        return productArr.map(
            (item)=>`<div class="card"><h2>${item.instrument}</h2><p>\$${item.price}</p></div>`
        )
    }
    else{
        return productArr.filter((item)=> item.category === category).map((item)=> `<div class="card"><h2>${item.instrument}</h2><p>\$${item.price}</p></div>`)
    }

}

productSelect.addEventListener(`change`, ()=> {
productsContainer.innerHTML = instrumentCards(productSelect.value).join(``)
})



