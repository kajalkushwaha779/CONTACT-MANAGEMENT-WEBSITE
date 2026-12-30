let editForm = $("edit-form-handle");
let fullName = $("edit-contact-name");
let phone = $("edit-contact-phone");
let email = $("edit-contact-email");
let category = $("edit-contact-category");
let company = $("edit-contact-company");
let favCheck = $("edit-contact-favorite");

let updateEditPreview = () => {
  let nameVal = fullName.value.trim();
  let catVal = category.value;

  if (nameVal != "") {
    let parts = nameVal.split(" ");
    $("edit-pv-monogram").textContent = (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
  } else {
    $("edit-pv-monogram").textContent = "MS";
  }

  $("edit-pv-name").textContent = nameVal || "Full Name";
  $("edit-pv-company").textContent = company.value.trim() || "Company / Personal";
  $("edit-pv-phone").textContent = phone.value.trim() || "+1 (555) 000-0000";
  $("edit-pv-email").textContent = email.value.trim() || "name@example.com";
  $("edit-pv-tag").textContent = catVal;
  $("edit-pv-tag").className = "tag tag-" + catVal.toLowerCase();

  if (favCheck.checked) {
    $("edit-pv-star").classList.add("star-active");
    $("edit-pv-star").classList.remove("star-inactive");
  } else {
    $("edit-pv-star").classList.remove("star-active");
    $("edit-pv-star").classList.add("star-inactive");
  }
};

let openEdit = (id) => {
  let findIndex = contactsDetail.findIndex((ele) => {
    return ele.id == id;
  });

  if (findIndex == -1) {
    showView("all");
    return;
  }

  currentContactId = id;

  fullName.classList.remove("alert-style", "success-style");
  phone.classList.remove("alert-style", "success-style");
  email.classList.remove("alert-style", "success-style");
  company.classList.remove("alert-style", "success-style");

  $("edit-name-alert").classList.add("d-none");
  $("edit-contact-alert").classList.add("d-none");
  $("edit-email-alert").classList.add("d-none");
  $("edit-company-alert").classList.add("d-none");

  fullName.value = contactsDetail[findIndex].name;
  phone.value = contactsDetail[findIndex].contact;
  email.value = contactsDetail[findIndex].email;
  category.value = contactsDetail[findIndex].category;
  company.value = contactsDetail[findIndex].company;
  favCheck.checked = contactsDetail[findIndex].favorite;
  $("edit-subtitle").textContent = `Update the calling card details for ${fullName.value}.`;

  updateEditPreview();
  showView("edit");
};

const editValidation = (name, contact, emailVal, companyVal) => {
  // full name validation
  if (name.trim() == "") {
    fullName.classList.add("alert-style");
    $("edit-name-alert").classList.add("alert-text");
    $("edit-name-alert").classList.remove("d-none");
    $("edit-name-alert").textContent = `Please enter your name`;
    return 0;
  }

  if (name.length < 4) {
    fullName.classList.add("alert-style");
    fullName.classList.remove("success-style");
    $("edit-name-alert").classList.add("alert-text");
    $("edit-name-alert").classList.remove("d-none");
    $("edit-name-alert").textContent = `Please enter proper name`;
    return 0;
  }

  fullName.classList.add("success-style");
  fullName.classList.remove("alert-style");
  $("edit-name-alert").classList.add("d-none");

  // check if contact field is empty or not
  if (contact.trim() == "") {
    phone.classList.add("alert-style");
    $("edit-contact-alert").classList.add("alert-text");
    $("edit-contact-alert").classList.remove("d-none");
    $("edit-contact-alert").textContent = `Please enter contact number`;
    return 0;
  }

  // checks if contact length is not equal to 10
  if (contact.length != 10) {
    phone.classList.add("alert-style");
    phone.classList.remove("success-style");
    $("edit-contact-alert").classList.add("alert-text");
    $("edit-contact-alert").classList.remove("d-none");
    $("edit-contact-alert").textContent = `Please enter 10 digits`;
    return 0;
  }

  phone.classList.add("success-style");
  phone.classList.remove("alert-style");
  $("edit-contact-alert").classList.add("d-none");

  // email validation function
  let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(emailVal)) {
    email.classList.add("alert-style");
    $("edit-email-alert").classList.add("alert-text");
    $("edit-email-alert").classList.remove("d-none");
    $("edit-email-alert").textContent = `Please enter proper email`;
    return 0;
  }

  email.classList.remove("alert-style");
  email.classList.add("success-style");
  $("edit-email-alert").classList.add("d-none");

  // company validation
  if (companyVal.length < 2 && companyVal.trim() != "") {
    company.classList.add("alert-style");
    $("edit-company-alert").classList.add("alert-text");
    $("edit-company-alert").classList.remove("d-none");
    $("edit-company-alert").textContent = `Please enter proper company name`;
    return 0;
  }

  company.classList.remove("alert-style");
  company.classList.add("success-style");
  $("edit-company-alert").classList.add("d-none");
};

const editFormSubmit = (e) => {
  e.preventDefault();

  let findIndex = contactsDetail.findIndex((ele) => {
    return ele.id == currentContactId;
  });

  if (findIndex == -1) {
    showView("all");
    return;
  }

  let errMessage = editValidation(fullName.value, phone.value, email.value, company.value);

  if (errMessage == 0) {
    return;
  }

  const contactObj = {
    id: currentContactId,
    name: fullName.value,
    contact: phone.value,
    email: email.value,
    category: category.value,
    company: company.value,
    favorite: favCheck.checked
  };

  contactsDetail[findIndex] = contactObj;

  let favIndex = favoriteContact.findIndex((fav) => {
    return fav.id == currentContactId;
  });

  if (contactObj.favorite) {
    if (favIndex != -1) {
      favoriteContact[favIndex] = contactObj;
    } else {
      favoriteContact.push(contactObj);
    }
  } else {
    favoriteContact = favoriteContact.filter((fav) => {
      return fav.id != currentContactId;
    });
  }

  localStorage.setItem("Contacts", JSON.stringify(contactsDetail));
  localStorage.setItem("FavoriteContacts", JSON.stringify(favoriteContact));
  updateCounts();
  openSuccess("edit", currentContactId);
};

// Events
editForm.addEventListener("input", updateEditPreview);
editForm.addEventListener("change", updateEditPreview);
editForm.addEventListener("submit", editFormSubmit);

$("cancel-edit-btn").addEventListener("click", () => {
  openDetails(currentContactId);
});
