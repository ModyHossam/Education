const next = document.getElementById("next");
const prev = document.getElementById("prev");
const gallary = document.getElementById("gallary");

const images = [
  "img/est.jfif",
  "img/timeMang.jfif",
  "img/main.jfif",
  "img/sel.jfif",
  "img/re.jfif",
  "img/sus.jfif",
  "img/sek.jfif",
  "img/app.jfif",
  "img/bre.jfif",
  "img/pr.jfif",
]

index = 0;

function ScrollHandler() {
 why.src = images[index]
 index++

 if (index >= images.length) {
  index = 0
 }
}



next.onclick = ScrollHandler
