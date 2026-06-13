
let homeS = document.getElementById("homeS")
let awayS = document.getElementById("awayS")

let homeCount = 0
let awayCount = 0

window.home1 = function() {
    homeCount += 1
    homeS.textContent = homeCount
}

window.home2 = function() {
    homeCount += 2
    homeS.textContent = homeCount
}

window.home3 = function() {
    homeCount += 3
    homeS.textContent = homeCount
}

window.away1 = function() {
    awayCount += 1
    awayS.textContent = awayCount
}

window.away2 = function() {
    awayCount += 2
    awayS.textContent = awayCount
}

window.away3 = function() {
    awayCount += 3
    awayS.textContent = awayCount
}

window.newGame = function() {
    awayS.textContent = 0
    homeS.textContent = 0
    homeCount = 0
    awayCount = 0
}
