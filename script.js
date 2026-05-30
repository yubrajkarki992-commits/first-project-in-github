const music=new Audio('sound.mp3');
let speed=1;

document.addEventListener('click',()=>{
    if(music.paused){
        music.play();

    }else{
        music.pause();
    }});


     setInterval(()=>{
        if(!music.paused){
            if(speed <5){
                speed+=0.05;

            }
        }else{
            if(speed>0.5){
                speed-=0.05;
            }
        }
       document.querySelector('.track').style.animationDuration = `${0.16 / speed}s`;
    document.querySelector('.wheel1 img').style.animationDuration = `${0.6 / speed}s`;
    document.querySelector('.wheel2 img').style.animationDuration = `${0.6 / speed}s`;
    document.querySelector('.tree').style.animationDuration = `${0.16 / speed}s`;


     },100)








      



    