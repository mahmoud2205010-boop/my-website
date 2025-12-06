const shopBox = document.querySelector(".shop-box")
function shopBar(){
    shopBox.classList.add("active")
}

function removeShopBox(){
    shopBox.classList.remove("active")
}

cartWorking();

function cartWorking(){
    UpdatePrice()

    var trashIcon = document.getElementsByClassName('fa-trash')
    for (let i = 0; i < trashIcon.length; i++) {
        var trash = trashIcon[i];
        trash.addEventListener("click", removeItem)
    }



    var quantityIcon = document.getElementsByClassName("quantity")
    for (let i = 0; i < quantityIcon.length; i++){
        var input = quantityIcon[i];
        input.addEventListener("change", changeedQuantity)
    }



    var addToCart = document.getElementsByClassName("buy-btn")
    for (let i = 0; i < addToCart.length; i++) {
        var button = addToCart[i];
        button.addEventListener("click", itemsAddedToCart)
    }
}



function itemsAddedToCart(event){
    var button = event.target;

    var shopProducts = button.parentElement;

    var title = shopProducts.getElementsByClassName("ItemTitle")[0].innerText;
    var price = shopProducts.getElementsByClassName("primary-text")[0].innerText;
    var productImage = shopProducts.getElementsByClassName("image")[0].src;
    addproductToCart(title, price, productImage)
    UpdatePrice();

}


function addproductToCart(title, price, productImage){
    var cartShopBox = document.createElement('div')
    cartShopBox.classList.add('shopContent') 

    
    var cartItems = document.getElementsByClassName("shop-box")[0];
    

    var cartBoxContent = `<img src="${productImage}" class="item-img">
                            <div class="text">
                                <h3 class="title">${title}</h3>
                                <input type="number" class="quantity" value="1">
                                <span class="price">${price}</span>
                            </div>
                            <i class="fas fa-trash"></i>`

    cartShopBox.innerHTML = cartBoxContent
    cartItems.append(cartShopBox)
    cartShopBox.getElementsByClassName("fa-trash")[0].addEventListener("click", removeItem);
    cartShopBox.getElementsByClassName("quantity")[0].addEventListener("change", changeedQuantity);
}






// qunatity
function changeedQuantity(e){
    var theInput = e.target;
    if(theInput.value <= 0){
        theInput.value = 1
    }
    UpdatePrice()
}


// Remove
function removeItem(e){
    var button = e.target;
    button.parentElement.remove();
    UpdatePrice()
}










function UpdatePrice(){
    var cartContent = document.getElementsByClassName("shop-box")[0]
    var cartBoxes = cartContent.getElementsByClassName('shopContent')

    var total =0;
    for (let i = 0; i < cartBoxes.length; i++) {
        var cartBox = cartBoxes[i]
        var priceElement = cartBox.getElementsByClassName("price")[0]
        var quantityElement = cartBox.getElementsByClassName("quantity")[0]
        var price = parseFloat(priceElement.innerText.replace("$", ""));
        var quantity = quantityElement.value
        total = total + (price * quantity);
    }
    total = Math.round(total * 100) / 100;
    document.getElementsByClassName('total')[0].innerText = "total: " + '$' + total;
}