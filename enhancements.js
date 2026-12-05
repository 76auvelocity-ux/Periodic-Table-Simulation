/* PERIODIC LAB — one new feature: side-by-side element comparison */
(function () {
  "use strict";
  const boundaries = [2, 10, 18, 36, 54, 86, 118];
  function periodOf(number) {
    return boundaries.findIndex(limit => number <= limit) + 1;
  }
  function categoryName(element) {
    return (window.descriptions && window.descriptions[window.category(element.number)]) || "Element";
  }
  function getElement(symbol) {
    return window.elements && window.elements.find(item => item.symbol === symbol);
  }
  function cardMarkup(element) {
    if (!element) return '<div class="compare-card">Choose an element to compare.</div>';
    return '<article class="compare-card">' +
      '<div class="compare-symbol">' + element.symbol + '</div>' +
      '<h3>' + element.name + '</h3>' +
      '<div class="compare-number">Atomic number ' + element.number + '</div>' +
      '<div class="compare-stat"><span>Category</span><strong>' + categoryName(element) + '</strong></div>' +
      '<div class="compare-stat"><span>Period</span><strong>' + periodOf(element.number) + '</strong></div>' +
      '<div class="compare-stat"><span>Atomic number</span><strong>' + element.number + '</strong></div>' +
      '</article>';
  }
  function updateComparison() {
    const left = getElement(document.getElementById("compareElementA").value);
    const right = getElement(document.getElementById("compareElementB").value);
    document.getElementById("compareResults").innerHTML = cardMarkup(left) + cardMarkup(right);
    const insight = document.getElementById("compareInsight");
    if (!left || !right) { insight.textContent = "Select two elements to begin comparing."; return; }
    const sameCategory = categoryName(left) === categoryName(right);
    const samePeriod = periodOf(left.number) === periodOf(right.number);
    let note = left.name + " and " + right.name + " ";
    if (left.symbol === right.symbol) note += "are the same element. Choose a different element to explore a contrast.";
    else if (sameCategory && samePeriod) note += "share the same category and period.";
    else if (sameCategory) note += "belong to the same broad category but sit in different periods.";
    else if (samePeriod) note += "are in the same period but belong to different categories.";
    else note += "belong to different categories and different periods.";
    insight.textContent = note + " This quick comparison uses the element and classification data already in Periodic Lab.";
  }
  function init() {
    if (!window.elements || !window.category || !window.descriptions) return;
    const a = document.getElementById("compareElementA");
    const b = document.getElementById("compareElementB");
    if (!a || !b) return;
    const options = window.elements.map(e => '<option value="' + e.symbol + '">' + e.number + ' · ' + e.name + ' (' + e.symbol + ')</option>').join("");
    a.innerHTML = options;
    b.innerHTML = options;
    a.value = "H";
    b.value = "O";
    a.addEventListener("change", updateComparison);
    b.addEventListener("change", updateComparison);
    document.getElementById("compareSwap").addEventListener("click", function () {
      const old = a.value; a.value = b.value; b.value = old; updateComparison();
    });
    updateComparison();
  }
  function waitForLab() {
    if (window.labReady) init();
    else window.setTimeout(waitForLab, 80);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", waitForLab);
  else waitForLab();
})();