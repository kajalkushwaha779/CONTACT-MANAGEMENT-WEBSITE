let searchInput = $("search-query");
let letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

let renderContact = (contactObj) => {
  $("search-count").textContent = `${contactObj.length} Indexed`;

  if (searchInput.value.trim() == "") {
    $("clear-inline-btn").classList.add("d-none");
  } else {
    $("clear-inline-btn").classList.remove("d-none");
  }

  if (contactObj.length == 0) {
    $("empty-search").classList.remove("d-none");
  } else {
    $("empty-search").classList.add("d-none");
  }

  let navStr = "";
  let str = "";

  letters.forEach((letter) => {
    let list = contactObj.filter((contact) => {
      return contact.name[0].toUpperCase() == letter;
    });

    if (list.length == 0) {
      navStr += `<li class="index-letter disabled"><span>${letter}</span></li>`;
      return;
    }

    navStr += `<li class="index-letter"><a href="#letter-${letter.toLowerCase()}">${letter}</a></li>`;

    let cards = "";

    list.forEach((contact) => {
      let parts = contact.name.trim().split(" ");
      let initials = parts[0][0] + (parts[1] ? parts[1][0] : "");

      cards += `<article class="calling-card" data-id="${contact.id}">
        <div class="cc-head">
          <div class="cc-identity">
            <div class="monogram tone-forest">${initials.toUpperCase()}</div>
            <div class="cc-titles">
              <h2 class="cc-name">${contact.name}</h2>
              <p class="cc-company">${contact.company || "Personal Contact"}</p>
            </div>
          </div>
          <div class="cc-right-meta">
            <button type="button" class="star-btn ${contact.favorite ? "is-fav" : ""}" title="Starred Favorite">
              <svg class="star-icon ${contact.favorite ? "star-active" : "star-inactive"}" viewBox="0 0 24 24">
                <polygon
                  points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
                </polygon>
              </svg>
            </button>
          </div>
        </div>

        <div class="cc-info-grid">
          <div class="cc-info-item">
            <svg viewBox="0 0 24 24">
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
              </path>
            </svg>
            <span class="cc-phone">${contact.contact}</span>
          </div>
          <div class="cc-info-item">
            <svg viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <span>${contact.email}</span>
          </div>
        </div>

        <div class="cc-tags-row">
          <span class="tag tag-${contact.category.toLowerCase()}">${contact.category}</span>
        </div>

        <div class="cc-footer">
          <a href="#details" class="cc-view-link" onclick="openDetails(${contact.id}); return false;">
            <span>Open Card</span>
            <svg viewBox="0 0 24 24">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
          <div class="cc-icon-actions">
            <a href="#edit" class="action-chip edit" onclick="openEdit(${contact.id}); return false;">
              <svg viewBox="0 0 24 24">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
              <span>Edit</span>
            </a>
            <a href="#delete" class="action-chip delete" onclick="openDelete(${contact.id}); return false;">
              <svg viewBox="0 0 24 24">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              <span>Delete</span>
            </a>
          </div>
        </div>
      </article>`;
    });

    str += `<section class="letter-block" id="letter-${letter.toLowerCase()}">
      <header class="letter-block-head">
        <div class="letter-block-left">
          <span class="letter-stamp">${letter}</span>
          <span class="letter-count">${list.length} cards</span>
        </div>
      </header>
      <div class="cards-grid">${cards}</div>
    </section>`;
  });

  $("letter-nav-list").innerHTML = navStr;
  $("directory-groups").innerHTML = str;
};

let searchNow = () => {
  let keyword = searchInput.value.trim().toLowerCase();

  let searchContact = contactsDetail.filter((contact) => {
    return (
      contact.name.toLowerCase().includes(keyword) ||
      contact.contact.toLowerCase().includes(keyword) ||
      contact.email.toLowerCase().includes(keyword) ||
      contact.category.toLowerCase().includes(keyword) ||
      (contact.company || "").toLowerCase().includes(keyword)
    );
  });

  if (keyword != "") {
    $("search-status-text").textContent = `Showing ${searchContact.length} result(s) for "${searchInput.value.trim()}"`;
  } else {
    $("search-status-text").textContent = "Type to filter cards in real time, or jump straight to a letter below.";
  }

  renderContact(searchContact);
};

searchInput.addEventListener("input", searchNow);

$("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  searchNow();
});

$("clear-search-btn").addEventListener("click", () => {
  searchInput.value = "";
  searchNow();
});

$("clear-inline-btn").addEventListener("click", () => {
  searchInput.value = "";
  searchNow();
});

$("directory-groups").addEventListener("click", (e) => {
  let favoriteIcon = e.target.closest(".star-btn");

  if (!favoriteIcon) {
    return;
  }

  let favoriteId = favoriteIcon.closest(".calling-card").dataset.id;
  toggleFavorite(favoriteId);
  searchNow();
});
