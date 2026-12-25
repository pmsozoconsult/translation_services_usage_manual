(function () {
  const sidebar = document.querySelector(".sidebar");
  const menuBtn = document.querySelector(".menu-btn");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", function () {
      sidebar.classList.toggle("open");
    });
  }

  const input = document.querySelector("#doc-search");
  const box = document.querySelector("#search-results");
  if (!input || !box || !window.DOC_INDEX) return;

  const nested = /\/(start|workflows|roles|help)\//.test(location.pathname);
  const prefix = nested ? "../" : "";
  window.DOC_INDEX = window.DOC_INDEX.map(function (item) {
    return Object.assign({}, item, { url: prefix + item.url.replace(/^\.\.\//, "") });
  });

  function render(items) {
    if (!items.length) {
      box.innerHTML = '<a href="#">No matching pages</a>';
      box.classList.add("open");
      return;
    }
    box.innerHTML = items
      .slice(0, 8)
      .map(function (item) {
        return (
          '<a href="' +
          item.url +
          '"><strong>' +
          item.title +
          "</strong><small>" +
          item.section +
          " — " +
          item.excerpt +
          "</small></a>"
        );
      })
      .join("");
    box.classList.add("open");
  }

  input.addEventListener("input", function () {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) {
      box.classList.remove("open");
      return;
    }
    const hits = window.DOC_INDEX.filter(function (item) {
      return (item.title + " " + item.section + " " + item.text).toLowerCase().indexOf(q) !== -1;
    });
    render(hits);
  });

  document.addEventListener("click", function (event) {
    if (!box.contains(event.target) && event.target !== input) {
      box.classList.remove("open");
    }
  });
})();
