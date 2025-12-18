const cursor = document.querySelector(".cursor");
const blur = document.querySelector(".cursor-blur");

let mousex = 0;
let mousey = 0;
let blurx = 0;
let blury = 0;

document.addEventListener("mousemove", (e) =>{
  mousex = e.clientX;
  mousey = e.clientY;
});

function animate(){
  //main cursor (fast)
  cursor.style.left = mousex + "px";
  cursor.style.right = mousey + "px";

  //blur cursor (smooth lag)
  blurx += (mousex - blurx) * 0.08;
  blury += (mousey - blury) * 0.08;

  blur.style.left = blurx - 60 + "px";
  blur.style.top = blury - 60 + "px";

  requestAnimationFrame(animate);
}

animate();