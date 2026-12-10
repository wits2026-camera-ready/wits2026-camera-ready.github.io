(() => {
  const input = document.querySelector("#paper-search");
  const clearButton = document.querySelector("#clear-search");
  const papers = [...document.querySelectorAll(".paper")];
  const sessions = [...document.querySelectorAll(".session")];
  const status = document.querySelector("#search-status");
  const noResults = document.querySelector("#no-results");

  // Match the normalization used to build data-search: strip accents,
  // lowercase, and treat any non-alphanumeric run as a word break.
  const tokenize = (value) =>
    value
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);

  // Search covers titles and authors only; each term must match the start of
  // a word. A term equal to a session code (e.g. "3d") selects that session.
  const index = papers.map((paper) => ({
    paper,
    words: tokenize(paper.dataset.search || ""),
    session: (paper.closest(".session")?.id || "").replace(/^session-/, ""),
  }));

  const filter = () => {
    const terms = tokenize(input.value);
    let visibleCount = 0;

    index.forEach(({ paper, words, session }) => {
      const visible = terms.every(
        (term) => term === session || words.some((word) => word.startsWith(term))
      );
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
