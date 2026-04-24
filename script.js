function updateOutfit() {
  const sleeve = document.getElementById("sleeve").value;
  const neckline = document.getElementById("neckline").value;
  const length = document.getElementById("length").value;
  const color = document.getElementById("color").value;

  const outfit = document.getElementById("outfit");

  // Apply changes
  outfit.style.height = length + "px";
  outfit.style.backgroundColor = color;

  document.getElementById("sleeveText").innerText = sleeve;
  document.getElementById("neckText").innerText = neckline;
}
