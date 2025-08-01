// const text = document.getElementById('movingText');
//     let position = 0;

//     function moveText() {
//       position += 2;
//       if (position > window.innerWidth) {
//         position = -text.offsetWidth;
//       }
//       text.style.left = position + 'px';
//       requestAnimationFrame(moveText);
//     }

//     moveText();

// shopping cart btn
const shoppingCart = document.querySelector(".shopping-cart");
const sbtn = document.querySelector("#shopping-cart-btn");

sbtn.onclick = (e) => {
  shoppingCart.classList.toggle("active");
  e.preventDefault();
};

// menu
const navbarNav = document.querySelector(".navbar-nav");

document.querySelector("#menu-btn").onclick = () => {
  navbarNav.classList.toggle("active");
};

// // modal
// const itemDetailModal = document.querySelector("#item-detail-modal");

// itemDetailModal.style.display = "none";
// console.log(itemDetailModal);

// function mata() {
//   itemDetailModal.style.display = "flex";
// }
// buyBtn.forEach((btn) => {
//   btn.onclick = (e) => {
//     itemDetailModal.style.display = "flex";
//     e.preventDefault();
//   }
// });

const mb = document.querySelector("#mneu-btn");

document.addEventListener("click", function (e) {
  if (!sbtn.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove("active");
  }
});
