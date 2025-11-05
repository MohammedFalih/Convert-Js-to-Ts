"use strict";
const fullImgBox = document.getElementById("fullImageBox");
const fullImg = document.getElementById("fullImg");
function openImg(pic) {
    fullImgBox.style.display = "flex";
    fullImg.src = pic;
}
function closeBtn() {
    fullImgBox.style.display = "none";
}
