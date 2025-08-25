const buttons = document.querySelectorAll(".cartBtn")
const cartTableBody = document.querySelector("#cartTable tbody")
const cartTotalCell = document.querySelector("#cartTotal")
const noItemDiv = document.querySelector(".noItem")
const infoIcon = document.querySelector(".infoIcon")

const bookNowBox = document.querySelector(".book-now")
const nameInput = document.getElementById("name")
const emailInput = document.getElementById("email")
const phoneInput = document.getElementById("phone")
const bookBtn = document.querySelector(".bookBtn")
const bookMessage = document.getElementById("bookMessage")

let cartItems = []

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const serviceDiv = button.closest(".service")

        const serviceName = serviceDiv.querySelector(".service-name").textContent
        const servicePrice = serviceDiv.querySelector(".price").textContent

        const existingIndex = cartItems.findIndex(item => item.name === serviceName)

        if (existingIndex === -1) {
            cartItems.push({name: serviceName, price: servicePrice})
            button.textContent = "Remove Item"
            button.style.backgroundColor = "rgb(249, 200, 200)"
            button.style.color = "red"
            
        } else {
            cartItems.splice(existingIndex, 1);
            button.textContent = "Add Item"
            button.style.backgroundColor = "rgb(178, 249, 178)"
            button.style.color = "green"
        }
        renderCart()
    }) 
})

function renderCart() {
    cartTableBody.innerHTML = ""

    let total = 0;

    cartItems.forEach((item,index) => {
        const numericPrice = parseFloat(item.price.replace(/[^0-9.]/g, "")) || 0;
        total += numericPrice;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>${item.price}</td>
            `;
        row.style.lineHeight = "0.5rem"
        row.style.fontSize = "0.9rem"
        row.style.borderTop = "solid 1px #999"
        cartTableBody.appendChild(row);
    })

    cartTotalCell.innerHTML = `<strong>&#8377;${total.toFixed(2)}</strong>`

    if (cartItems.length === 0) {
        noItemDiv.style.display = "flex"
        noItemDiv.style.flexDirection = "column"
        noItemDiv.style.justifyContent = "center"
        infoIcon.style.marginLeft =  "45%"
    } else {
        noItemDiv.style.display = "none"
    }

    updateBookNowState()
}


function updateBookNowState() {
    if (cartItems.length === 0) {
        bookBtn.disabled = true
        bookBtn.style.opacity = "0.5"
        nameInput.setAttribute("readonly", true)
        emailInput.setAttribute("readonly", true)
        phoneInput.setAttribute("readonly", true)
    } else {
        bookBtn.disabled = false
        bookBtn.style.opacity = "1"
        bookMessage.style.display = "none"
        nameInput.removeAttribute("readonly")
        emailInput.removeAttribute("readonly")
        phoneInput.removeAttribute("readonly")
    }
}


// bookNowBox.addEventListener("focusin", (e) => {
    
//     if (cartItems.length === 0) {
//         if (
//             e.target.tagName === "INPUT" ||
//             e.target.tagName === "BUTTON"
//         ){
//             bookMessage.style.display = "block"
//             bookMessage.textContent = "Add item to cart to book"
//             bookMessage.style.color = "red"; 

//         }
//     }
// })


const formInputs = [nameInput, emailInput, phoneInput, bookBtn];

formInputs.forEach(el => {
    el.addEventListener("focus", () => {
        if (cartItems.length === 0) {
            bookMessage.style.display = "block"
            bookMessage.innerHTML = "&#x24D8; Add item to cart to book"
            bookMessage.style.color = "red"
        } else {
            bookMessage.style.display = "none"
        }
    })
});

updateBookNowState()