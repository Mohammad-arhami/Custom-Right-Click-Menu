const contextMenu = document.querySelector(".container");
const shareList = document.querySelector(".share-list");


document.addEventListener("contextmenu" , (e) => {
    e.preventDefault();
    let x = e.offsetX;
    let y = e.offsetY;

    let winWidth = window.innerWidth;
    let cmWidth = contextMenu.offsetWidth;

    let winHeight = window.innerHeight;
    let cmHeight = contextMenu.offsetHeight;

    x = x > winWidth - cmWidth ? winWidth - cmWidth : x ;
    y = y > winHeight - cmHeight ? winHeight - cmHeight : y ;
    
    if (x > winWidth - cmWidth - shareList.offsetWidth ) {
        shareList.style.left = '-166px';
    } else{
        shareList.style.left = '285px';
    }

    contextMenu.style.top = `${y}px`;
    contextMenu.style.left = `${x}px`;
    contextMenu.style.visibility = "visible";
})

document.addEventListener("click" , (e) => {
    contextMenu.style.visibility = "hidden";
})



