function randomImage() {
    let num = Math.floor(Math.random() * 15)
    document.body.style.backgroundImage = `url(imgs/${num}.jpg)`
    let picname = document.getElementById(`${num}`)
    for (let i = 0; i < 15; i++) {
        let btnWhite = document.getElementById(`${i}`)
        btnWhite.style.background = 'white'
        btnWhite.style.color = '#222222'
    }
    picname.style.background = '#222222'
    picname.style.color = 'white'
}
function picSelector(nme) {
    document.body.style.backgroundImage = `url(imgs/${nme}.jpg)`
    for (let i = 0; i < 15; i++) {
        let btnWhite = document.getElementById(`${i}`)
        btnWhite.style.background = 'white'
        btnWhite.style.color = '#222222'
    }
    picname = document.getElementById(`${nme}`)
    picname.style.background = '#222222'
    picname.style.color = 'white'
}
function picbtn0() {
    picSelector(0)
}
function picbtn1() {
    picSelector(1)
}
function picbtn2() {
    picSelector(2)
}
function picbtn3() {
    picSelector(3)
}
function picbtn4() {
    picSelector(4)
}
function picbtn5() {
    picSelector(5)
}
function picbtn6() {
    picSelector(6)
}
function picbtn7() {
    picSelector(7)
}
function picbtn8() {
    picSelector(8)
}
function picbtn9() {
    picSelector(9)
}
function picbtn10() {
    picSelector(10)
}
function picbtn11() {
    picSelector(11)
}
function picbtn12() {
    picSelector(12)
}
function picbtn13() {
    picSelector(13)
}
function picbtn14() {
    picSelector(14)
}
randomImage()