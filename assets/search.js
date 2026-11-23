(() => {
  const input = document.querySelector("#paper-search");
  const clearButton = document.querySelector("#clear-search");
  const papers = [...document.querySelectorAll(".paper")];
  const sessions = [...document.querySelectorAll(".session")];
  const status = document.querySelector("#search-status");
  const noResults = document.querySelector("#no-results");

  const normalize = (value) => value.toLowerCase().trim().replace(/\s+/g, " ");

  const filter = () => {
    const terms = normalize(input.value).split(" ").filter(Boolean);
    let visibleCount = 0;

    papers.forEach((paper) => {
      const haystack = paper.dataset.search || "";
      const visible = terms.every((term) => haystack.includes(term));
      paper.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    sessions.forEach((session) => {
      session.hidden = !session.querySelector(".paper:not([hidden])");
    });

    status.textContent = terms.length
      ? `Showing ${visibleCount} matching ${visibleCount === 1 ? "paper" : "papers"}`
      : `Showing all ${papers.length} papers`;
    noResults.hidden = visibleCount !== 0;
  };

  input.addEventListener("input", filter);
  clearButton.addEventListener("click", () => {
    input.value = "";
    filter();
    input.focus();
  });
})();
