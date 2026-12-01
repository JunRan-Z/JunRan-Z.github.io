document.querySelectorAll(".code").forEach(function (box) {
  var tabs = [].slice.call(box.querySelectorAll("[role=tab]")), panes = [].slice.call(box.querySelectorAll(".pane"));
  function show(i, focus) {
    tabs.forEach(function (t, j) { t.setAttribute("aria-selected", i === j); t.tabIndex = i === j ? 0 : -1; panes[j].hidden = i !== j; });
    var p = panes[i];
    if (!p.dataset.aimed) { p.dataset.aimed = 1; p.scrollTop = Math.max(0, (Number(p.dataset.line) - 3) * 21); }
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { show(i); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") show((i + 1) % tabs.length, true);
      if (e.key === "ArrowLeft") show((i + tabs.length - 1) % tabs.length, true);
    });
  });
  var copy = box.querySelector(".copy");
  copy.addEventListener("click", function () {
    var src = box.querySelector(".pane:not([hidden]) .text");
    function pick() { var r = document.createRange(); r.selectNodeContents(src); var s = getSelection(); s.removeAllRanges(); s.addRange(r); copy.textContent = "Selected"; }
    try { navigator.clipboard.writeText(src.textContent).then(function () { copy.textContent = "Copied"; }, pick); } catch (e) { pick(); }
    setTimeout(function () { copy.textContent = "Copy"; }, 1800);
  });
  show(0);
});
