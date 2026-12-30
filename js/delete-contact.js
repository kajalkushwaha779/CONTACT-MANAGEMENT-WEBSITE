let openDelete = (id) => {
  let findIndex = contactsDetail.findIndex((ele) => {
    return ele.id == id;
  });

  currentContactId = id;
  let item = contactsDetail[findIndex];
  let parts = item.name.split(" ");

  $("delete-target-name").textContent = item.name;
  $("preview-avatar").textContent = parts[0][0] + (parts[1] ? parts[1][0] : "");
  $("preview-name").textContent = item.name;
  $("preview-number").textContent = item.contact;
  $("preview-email").textContent = item.email;

  showView("delete");
};

$("cancel-delete-btn").addEventListener("click", () => {
  openDetails(currentContactId);
});

$("confirm-delete").addEventListener("click", () => {
  contactsDetail = contactsDetail.filter((ele) => ele.id != currentContactId);
  favoriteContact = favoriteContact.filter((ele) => ele.id != currentContactId);
  localStorage.setItem("Contacts", JSON.stringify(contactsDetail));
  localStorage.setItem("FavoriteContacts", JSON.stringify(favoriteContact));
  updateCounts();
  showView("all");
});
