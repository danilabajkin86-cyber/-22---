<script>
function flickerNumber() {
  const number = document.getElementById("topLeftNumber");
  let count = 0;
  const maxCount = 4; // 2 раза мерцание
  const interval = setInterval(() => {
    number.classList.toggle("flicker");
    count++;
    if (count >= maxCount) {
      clearInterval(interval);
      number.classList.remove("flicker");
    }
  }, 300);
}

// Обработка клика по номеру
document.getElementById("topLeftNumber").addEventListener("click", () => {
  flickerNumber();
  // Можно добавить скролл или другие действия
});
</script>