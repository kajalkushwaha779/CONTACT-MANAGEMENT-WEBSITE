let openDetails = (id) => {
  let contactObj = contactsDetail.find((contact) => {
    return contact.id == id;
  });

  if (!contactObj) {
    showView("all");
    return;
  }

  currentContactId = id;
  let parts = contactObj.name.split(" ");
  let first = parts[0][0];
  let last = parts[1] ? parts[1][0] : "";

  $("name-avatar").textContent = (first + last).toUpperCase();
  $("full-name").textContent = contactObj.name;
  $("cover-company").textContent = contactObj.company;
  $("category").textContent = contactObj.category;
  $("contact").textContent = contactObj.contact;
  $("email").textContent = contactObj.email;
  $("category-group").textContent = contactObj.category;
  $("company").textContent = contactObj.company;

  if (contactObj.favorite) {
    $("details-star-icon").classList.add("star-active");
    $("details-star-icon").classList.remove("star-inactive");
  } else {
    $("details-star-icon").classList.remove("star-active");
    $("details-star-icon").classList.add("star-inactive");
  }

  showView("details");
};

$("toggle-favorite-btn").addEventListener("click", () => {
  if (!currentContactId) {
    return;
  }

  toggleFavorite(currentContactId);

  let contactObj = contactsDetail.find((contact) => {
    return contact.id == currentContactId;
  });

  if (contactObj.favorite) {
    $("details-star-icon").classList.add("star-active");
    $("details-star-icon").classList.remove("star-inactive");
  } else {
    $("details-star-icon").classList.remove("star-active");
    $("details-star-icon").classList.add("star-inactive");
  }
});

$("details-edit-btn").addEventListener("click", () => {
  openEdit(currentContactId);
});

$("details-delete-btn").addEventListener("click", () => {
  openDelete(currentContactId);
});
