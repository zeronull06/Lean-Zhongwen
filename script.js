let card = []
let currentCardIndex = 0
let currentMode = 0

fetch('hsk1.json')
  .then(response => response.json())
  .then(data => {
    card = data.sort(() => Math.random() - 0.5)
    showcard()
  })
function showcard() {
  currentMode = Math.floor(Math.random() * 3)

  const hanzi = card[currentCardIndex].hanzi
  const pinyin = card[currentCardIndex].pinyin
  const meaning = card[currentCardIndex].meaning

  if (currentMode === 0) {
    document.getElementById("hanzi").textContent = hanzi
    document.getElementById("pinyin").textContent = ""
    document.getElementById("meaning").textContent = ""
  } else if (currentMode === 1) {
    document.getElementById("hanzi").textContent = ""
    document.getElementById("pinyin").textContent = pinyin
    document.getElementById("meaning").textContent = ""
  } else {
    document.getElementById("hanzi").textContent = ""
    document.getElementById("pinyin").textContent = ""
    document.getElementById("meaning").textContent = meaning
  }
  document.querySelector(".buttons").style.display = "none"
}
function revealCard() {
  document.getElementById("hanzi").textContent = card[currentCardIndex].hanzi
  document.getElementById("pinyin").textContent = card[currentCardIndex].pinyin
  document.getElementById("meaning").textContent = card[currentCardIndex].meaning
  document.querySelector(".buttons").style.display = "flex"
}
function nextCard() {
  currentCardIndex++
  showcard()
}