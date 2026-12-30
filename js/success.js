let openSuccess = (action, id) => {
  currentContactId = id;

  if (action == "add") {
    $("success-title").textContent = "Card Added!";
    $("success-message").textContent = "Your new contact card has been saved.";
    $("view-updated-btn").classList.remove("d-none");
  } else if (action == "edit") {
    $("success-title").textContent = "Changes Saved!";
    $("success-message").textContent = "The contact card has been updated.";
    $("view-updated-btn").classList.remove("d-none");
  } else {
    $("success-title").textContent = "Card Removed";
    $("success-message").textContent = "The contact card has been deleted from your directory.";
    $("view-updated-btn").classList.add("d-none");
  }

  showView("success");
};

$("back-to-contact-btn").addEventListener("click", () => {
  showView("all");
});

$("view-updated-btn").addEventListener("click", () => {
  openDetails(currentContactId);
});
