function changeColor()
{
    let box=document.getElementById("box");
    let color="#";
    let cc=[0,1,2,3,4,5,6,7,8,9,'a','b','c','d','e','f'];
    for(let i=0;i<6;i++)
    {
        let random=Math.floor(Math.random()*16);
        color+=cc[random];
    }
    box.style.backgroundColor=color;
    box.innerHTML=color;
}

changeColor();