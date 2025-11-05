const fullImgBox = document.getElementById("fullImageBox") as HTMLElement;
const fullImg = document.getElementById("fullImg") as HTMLImageElement;

function openImg(pic: string): void {
    fullImgBox.style.display = "flex";
    fullImg.src = pic;
}

function closeBtn(): void {
    fullImgBox.style.display = "none";
}


