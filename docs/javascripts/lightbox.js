// Click a screenshot to see it full size; click again, or press Escape, to close.
(function () {
  var box = null;
  function close() { if (box) { box.remove(); box = null; } }
  document.addEventListener("click", function (e) {
    if (box) { close(); return; }
    var img = e.target.closest(".shots img, img.shot, img.web");
    if (!img) return;
    e.preventDefault();
    box = document.createElement("div");
    box.className = "lightbox";
    var big = document.createElement("img");
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.appendChild(big);
    if (img.alt) {
      var cap = document.createElement("p");
      cap.textContent = img.alt;
      box.appendChild(cap);
    }
    document.body.appendChild(box);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
