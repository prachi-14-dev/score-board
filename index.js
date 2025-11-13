let homeEl = document.getElementById("home-el")

let homeCount = 0

function home1fun() {
    console.log("Hello")
    homeCount += 1
    homeEl.textContent = homeCount
}

function home2fun() {
    homeCount += 2
    homeEl.textContent = homeCount
}

function home3fun() {
    homeCount += 3
    homeEl.textContent = homeCount
}

let guestEl = document.getElementById("guest-el")

let guestCount = 0

function guest1fun() {
    guestCount += 1
    guestEl.textContent = guestCount
}

function guest2fun() {
    guestCount += 2
    guestEl.textContent = guestCount
}

function guest3fun() {
    guestCount += 3
    guestEl.textContent = guestCount
}