
let homeS=document.getElementById("homeS")
let awayS=document.getElementById("awayS")

let homeCount = 0
let awayCount = 0
function home1(){
    
    homeCount+=1
    homeS.textContent=homeCount
    
}


function home2(){
        homeCount+=2
    homeS.textContent=homeCount
    
}
    



function home3(){
            homeCount+=3
    homeS.textContent=homeCount
    
    
}


function away1(){
    
            awayCount+=1
    awayS.textContent=awayCount
    
}

function away2(){
            awayCount+=2
    awayS.textContent=awayCount
    
    
}

function away3(){
            awayCount+=3
    awayS.textContent=awayCount
    
    
}


function newGame(){
    awayS.textContent=0
    homeS.textContent=0
    homeCount = 0
    awayCount = 0
    
}