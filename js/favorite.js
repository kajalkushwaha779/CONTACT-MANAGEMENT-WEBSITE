let favoriteSection = $("favorites-grid");

let renderFavorites = () => {
  let str = "";

  if (favoriteContact.length == 0) {
    $("empty-favorites").classList.remove("d-none");
  } else {
    $("empty-favorites").classList.add("d-none");
  }

  favoriteContact.forEach((contact) => {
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
          <button type="button" class="star-btn is-fav" title="Starred Favorite">
            <svg class="star-icon star-active" viewBox="0 0 24 24">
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

  favoriteSection.innerHTML = str;
  $("favorites-count").textContent = `${favoriteContact.length} Starred`;
};

favoriteSection.addEventListener("click", (e) => {
  let favIcon = e.target.closest(".star-btn");

  if (!favIcon) {
    return;
  }

  let favId = favIcon.closest(".calling-card").dataset.id;

  favoriteContact = favoriteContact.filter((favorite) => {
    return favorite.id != favId;
  });

  let contactIndex = contactsDetail.findIndex((contact) => {
    return contact.id == favId;
  });

  if (contactIndex != -1) {
    contactsDetail[contactIndex].favorite = false;
  }

  localStorage.setItem("Contacts", JSON.stringify(contactsDetail));
  localStorage.setItem("FavoriteContacts", JSON.stringify(favoriteContact));
  updateCounts();
  renderFavorites();
});
