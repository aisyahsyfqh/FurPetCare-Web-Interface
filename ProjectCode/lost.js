// Senarai gambar untuk Missing Pets
const missingImages = [
  "https://www.rspcaqld.org.au/~/media/rspca/blog/article%20images/pet%20care/settling-in-shy-cats-at-home-rspca-queensland-cat-facts-blog-636.ashx?la=en&hash=38F9335A468FBF1F332A08BAAE48C2C084309494",
  "https://images.saymedia-content.com/.image/t_share/MjA2Mzk3NDkwMjM1MTg4NTY0/15-best-small-dog-breeds-in-india-for-apartments.jpg",
  "https://static.wixstatic.com/media/11062b_af5ef6279ce449098cc8a594d2d58058~mv2.jpg/v1/fill/w_568,h_378,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_af5ef6279ce449098cc8a594d2d58058~mv2.jpg"
];

// Senarai gambar untuk Found Pets
const foundImages = [
  "https://kb.rspca.org.au/assets/Images/tabby-lying-on-paw.jpg",
  "https://d2zp5xs5cp8zlg.cloudfront.net/image-78352-800.jpg",
  "https://live.staticflickr.com/8116/8606654389_e56c706e2c_b.jpg"
];

// Index permulaan
let missingIndex = 0;
let foundIndex = 0;

// Fungsi tukar gambar setiap 3 saat
setInterval(() => {
  const missingImg = document.getElementById("missingPet");
  const foundImg = document.getElementById("foundPet");

  // fade out
  missingImg.style.opacity = 0;
  foundImg.style.opacity = 0;

  setTimeout(() => {
    // update index
    missingIndex = (missingIndex + 1) % missingImages.length;
    foundIndex = (foundIndex + 1) % foundImages.length;

    // tukar src gambar
    missingImg.src = missingImages[missingIndex];
    foundImg.src = foundImages[foundIndex];

    // fade in
    missingImg.style.opacity = 1;
    foundImg.style.opacity = 1;
  }, 500); // tunggu 0.5s sebelum tukar gambar

}, 3000); // tukar setiap 3s
