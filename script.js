window.addEventListener("mousemove", function (details){
  console.log(details.clientX);
  let rect = document.querySelector(".center");
  let xval = gsap.utils.mapRange(0, window.innerWidth, 100+rect.getBoundingClientRect().width/2, window.innerWidth-(100+rect.getBoundingClientRect().width/2), details.clientX);
  gsap.to(".center", {
  left:xval+"px",
  ease: "power3"
})
});


