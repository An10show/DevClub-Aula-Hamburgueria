const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.desconto')
const buttonReduceAll = document.querySelector('.reduce-all')
const buttonFilterAll =document.querySelector('.filter-all')



function showAll() {
let myLi = ''

    menuOptions.forEach((product, index) => {
        
        myLi +=  ` 
    <li class="zoom" style="--i: ${index}">
        
       <img src="${product.src}">
       <P>${product.name}</P>       
       <p class="item-price">R$ ${product.price}</p>   
    
    </li>
    
    `

    })

    list.innerHTML = myLi

}





// Eventos do Map //

function mapAllItems() {
    myLi = ''
    const newPrices = menuOptions.map((product) =>({
        ...product, //essa função implifica pra que o codigo não fique grande s echama  Spread Operator.//

        price: (product.price *0.9).toFixed (2) // da deconto de 10%//

    }))

    newPrices.forEach((product, index) => {
        myLi += `
            <li class="spin" style="--i: ${index}">

                <img src="${product.src}">
                <p>${product.name}</p>
                <p class="item-price">R$ ${product.price}</p>
            </li>
        `
    })

    list.innerHTML = myLi

}


//Eventos de preço total Reduce//


function reduceItems() {
    // soma normal
    const total = menuOptions.reduce((acc, product) => acc + product.price, 0).toFixed(2)

    // soma com 10% de desconto
    const totalDiscount = menuOptions.reduce((acc, product) => acc + product.price * 0.9, 0).toFixed(2)

    // montar HTML mostrando os totais
   
    let myLi = `

        <li class="slideInLeft" style="--i: 0">

            <p style="color: #dfbf0f; font-weight: bold; text-align:center;">
                💰 Total sem desconto: R$ ${total} <br>
                💵 Total com 10% de desconto: R$ ${totalDiscount}
            </p>
        </li>

    `

    // mostrar na tela
    list.innerHTML = myLi
}


// fltrar comida vegan o Filter


function filterVegan() {

    let myLi = ''
    
    const veganProducts = menuOptions.filter(product => product.vegan)

    veganProducts.forEach((product, index) => {
        myLi += `
            <li class="bounce"  style="--i: ${index}">

                <img src="${product.src}">
                <p>${product.name}</p>
                <p class="item-price">R$ ${product.price}</p>
            </li>
        `
    })

    list.innerHTML = myLi
}




buttonShowAll.addEventListener('click', showAll)
buttonMapAll.addEventListener('click', mapAllItems)
buttonReduceAll.addEventListener('click', reduceItems)
buttonFilterAll.addEventListener('click', filterVegan)
