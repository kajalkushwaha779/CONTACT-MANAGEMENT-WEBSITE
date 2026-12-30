const $ = (id) => {
  return document.getElementById(id);
};

let defaultContacts = [
  { id: 1, name: "Aarav Mehta", contact: "4155550142", email: "aarav.mehta@northbeam.co", category: "Work", company: "Northbeam Studio", favorite: true },
  { id: 2, name: "Clara Lindholm", contact: "4155550188", email: "clara.lindholm@gmail.com", category: "Friend", company: "Ceramic Collective", favorite: true },
  { id: 3, name: "Devon Okafor", contact: "6465550134", email: "devon.okafor@harborpress.org", category: "Work", company: "Harbor Press", favorite: false },
  { id: 4, name: "Elena Navarro", contact: "3125550176", email: "elena.navarro@homepost.net", category: "Family", company: "Navarro Bakery", favorite: true },
  { id: 5, name: "Julian Park", contact: "2065550155", email: "julian@pinewoodlabs.io", category: "Work", company: "Pinewood Labs", favorite: true },
  { id: 6, name: "Maya Verma", contact: "5105550191", email: "maya.verma@outlook.com", category: "Family", company: "Verma Botanicals", favorite: true },
  { id: 7, name: "Noah Bennett", contact: "6175550120", email: "noah.bennett@kestrel.fm", category: "Friend", company: "Kestrel Radio", favorite: false },
  { id: 8, name: "Priya Nair", contact: "4085550163", email: "priya.nair@fieldnote.co", category: "Work", company: "Fieldnote Design", favorite: false },
  { id: 9, name: "Samuel Reyes", contact: "3055550118", email: "sam.reyes@communityhub.org", category: "Other", company: "Neighborhood Library", favorite: false }
];

if (!localStorage.getItem("Contacts")) {
  localStorage.setItem("Contacts", JSON.stringify(defaultContacts));
  localStorage.setItem("FavoriteContacts", JSON.stringify(defaultContacts.filter((c) => c.favorite)));
}
let contactsDetail = JSON.parse(localStorage.getItem("Contacts")) || [];
let favoriteContact = JSON.parse(localStorage.getItem("FavoriteContacts")) || [];
let contactSection = $("contacts-grid");
let activeCategory = "All";
let currentContactId = null;

let updateCounts = () => {
  $("side-count-all").textContent = contactsDetail.length;
  $("side-count-fav").textContent = favoriteContact.length;
  $("side-count-recent").textContent = Math.min(contactsDetail.length, 5);
};

let renderCard = (contacts) => {
  let workCount = contactsDetail.filter((c) => {
    return c.category == "Work";
  }).length;
  let personalCount = contactsDetail.filter((c) => {
    return c.category == "Family" || c.category == "Friend";
  }).length;

  $("contact-len").textContent = `${contactsDetail.length} Cards`;
  $("stat-total").textContent = contactsDetail.length;
  $("stat-fav").textContent = favoriteContact.length;
  $("stat-work").textContent = workCount;
  $("stat-personal").textContent = personalCount;
  $("toolbar-note").textContent = `Showing ${contacts.length} of ${contactsDetail.length}`;
  updateCounts();

  if (contactsDetail.length == 0) {
    $("empty-state").classList.remove("d-none");
    $("empty-filtered").classList.add("d-none");
  } else if (contacts.length == 0) {
    $("empty-state").classList.add("d-none");
    $("empty-filtered").classList.remove("d-none");
  } else {
    $("empty-state").classList.add("d-none");
    $("empty-filtered").classList.add("d-none");
  }

  let str = "";

  contacts.forEach((contact) => {
    let parts = contact.name.trim().split(" ");
    let initials = parts[0][0] + (parts[1] ? parts[1][0] : "");

    str += `<article class="calling-card" data-id="${contact.id}">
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

  contactSection.innerHTML = str;
};

let renderAll = () => {
  if (activeCategory == "All") {
    renderCard(contactsDetail);
  } else {
    let filtered = contactsDetail.filter((contact) => {
      return contact.category == activeCategory;
    });
    renderCard(filtered);
  }
};

let showView = (name) => {
  $("view-all").classList.add("d-none");
  $("view-favorites").classList.add("d-none");
  $("view-recent").classList.add("d-none");
  $("view-search").classList.add("d-none");
  $("view-add").classList.add("d-none");
  $("view-edit").classList.add("d-none");
  $("view-details").classList.add("d-none");
  $("view-delete").classList.add("d-none");
  $("view-success").classList.add("d-none");

  $("view-" + name).classList.remove("d-none");

  $("nav-all").classList.remove("active");
  $("nav-favorites").classList.remove("active");
  $("nav-recent").classList.remove("active");
  $("nav-search").classList.remove("active");

  if ($("nav-" + name)) {
    $("nav-" + name).classList.add("active");
  }

  $("app-sidebar").classList.remove("is-open");

  if (name == "all") renderAll();
  if (name == "favorites") renderFavorites();
  if (name == "recent") renderRecent();
  if (name == "search") searchNow();
  if (name == "add") {
    $("form-handle").reset();
    resetAddForm();
  }
};

let toggleFavorite = (favoriteId) => {
  let favoriteCard = contactsDetail.find((contact) => {
    return favoriteId == contact.id;
  });

  let favoriteIndex = favoriteContact.findIndex((favorite) => {
    return favorite.id == favoriteId;
  });

  let contactIndex = contactsDetail.findIndex((contact) => {
    return favoriteId == contact.id;
  });

  if (contactIndex == -1) {
    return;
  }

  if (favoriteIndex != -1) {
    contactsDetail[contactIndex].favorite = false;
    favoriteContact = favoriteContact.filter((favorite) => {
      return favorite.id != favoriteId;
    });
  } else {
    contactsDetail[contactIndex].favorite = true;
    favoriteContact.push(favoriteCard);
  }

  localStorage.setItem("Contacts", JSON.stringify(contactsDetail));
  localStorage.setItem("FavoriteContacts", JSON.stringify(favoriteContact));
  updateCounts();
};

contactSection.addEventListener("click", (e) => {
  let favoriteIcon = e.target.closest(".star-btn");

  if (!favoriteIcon) {
    return;
  }

  let favoriteId = favoriteIcon.closest(".calling-card").dataset.id;
  toggleFavorite(favoriteId);
  renderAll();
});

let filterButtons = document.querySelectorAll(".filter-pill");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    activeCategory = btn.dataset.filter;
    renderAll();
  });
});

$("reset-contacts-btn").addEventListener("click", () => {
  contactsDetail = [...defaultContacts];
  favoriteContact = defaultContacts.filter((c) => {
    return c.favorite;
  });
  activeCategory = "All";
  localStorage.setItem("Contacts", JSON.stringify(contactsDetail));
  localStorage.setItem("FavoriteContacts", JSON.stringify(favoriteContact));

  filterButtons.forEach((b) => {
    if (b.dataset.filter == "All") {
      b.classList.add("active");
    } else {
      b.classList.remove("active");
    }
  });

  renderAll();
});

document.addEventListener("click", (e) => {
  let link = e.target.closest("a");
  if (!link) return;
  let page = link.getAttribute("href");
  if (page == "#all") showView("all");
  if (page == "#favorites") showView("favorites");
  if (page == "#recent") showView("recent");
  if (page == "#search") showView("search");
  if (page == "#add") showView("add");
});

$("mobile-menu-btn").addEventListener("click", () => {
  $("app-sidebar").classList.toggle("is-open");
});
renderAll();
