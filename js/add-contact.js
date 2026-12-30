let formControl = $("form-handle");

let resetAddForm = () => {
  $("contact-name").classList.remove("alert-style", "success-style");
  $("contact-phone").classList.remove("alert-style", "success-style");
  $("contact-email").classList.remove("alert-style", "success-style");
  $("contact-company").classList.remove("alert-style", "success-style");

  $("name-alert").classList.add("d-none");
  $("contact-alert").classList.add("d-none");
  $("email-alert").classList.add("d-none");
  $("company-alert").classList.add("d-none");

  updateAddPreview();
};

let updateAddPreview = () => {
  let nameVal = $("contact-name").value.trim();
  let catVal = $("contact-category").value;

  if (nameVal != "") {
    let parts = nameVal.split(" ");
    $("pv-monogram").textContent = (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
  } else {
    $("pv-monogram").textContent = "MS";
  }

  $("pv-name").textContent = nameVal || "Full Name";
  $("pv-company").textContent = $("contact-company").value.trim() || "Company / Personal";
  $("pv-phone").textContent = $("contact-phone").value.trim() || "+1 (555) 000-0000";
  $("pv-email").textContent = $("contact-email").value.trim() || "name@example.com";
  $("pv-tag").textContent = catVal;
  $("pv-tag").className = "tag tag-" + catVal.toLowerCase();

  if ($("contact-favorite").checked) {
    $("pv-star").classList.add("star-active");
    $("pv-star").classList.remove("star-inactive");
  } else {
    $("pv-star").classList.remove("star-active");
    $("pv-star").classList.add("star-inactive");
  }
};

const validation = (name, contact, email, company) => {
  // full name validation
  if (name.trim() == "") {
    $("contact-name").classList.add("alert-style");
    $("name-alert").classList.add("alert-text");
    $("name-alert").classList.remove("d-none");
    $("name-alert").textContent = `Please enter your name`;
    return 0;
  }

  if (name.length < 4) {
    $("contact-name").classList.add("alert-style");
    $("contact-name").classList.remove("success-style");
    $("name-alert").classList.add("alert-text");
    $("name-alert").classList.remove("d-none");
    $("name-alert").textContent = `Please enter proper name`;
    return 0;
  }

  $("contact-name").classList.add("success-style");
  $("contact-name").classList.remove("alert-style");
  $("name-alert").classList.add("d-none");

  // check if contact field is empty or not
  if (contact.trim() == "") {
    $("contact-phone").classList.add("alert-style");
    $("contact-alert").classList.add("alert-text");
    $("contact-alert").classList.remove("d-none");
    $("contact-alert").textContent = `Please enter contact number`;
    return 0;
  }

  // checks if contact length is not equal to 10
  if (contact.length != 10) {
    $("contact-phone").classList.add("alert-style");
    $("contact-phone").classList.remove("success-style");
    $("contact-alert").classList.add("alert-text");
    $("contact-alert").classList.remove("d-none");
    $("contact-alert").textContent = `Please enter 10 digits`;
    return 0;
  }

  $("contact-phone").classList.add("success-style");
  $("contact-phone").classList.remove("alert-style");
  $("contact-alert").classList.add("d-none");

  // email validation function
  let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email)) {
    $("contact-email").classList.add("alert-style");
    $("email-alert").classList.add("alert-text");
    $("email-alert").classList.remove("d-none");
    $("email-alert").textContent = `Please enter proper email`;
    return 0;
  }

  $("contact-email").classList.remove("alert-style");
  $("contact-email").classList.add("success-style");
  $("email-alert").classList.add("d-none");

  // company validation
  if (company.length < 2 && company.trim() != "") {
    $("contact-company").classList.add("alert-style");
    $("company-alert").classList.add("alert-text");
    $("company-alert").classList.remove("d-none");
    $("company-alert").textContent = `Please enter proper company name`;
    return 0;
  }

  $("contact-company").classList.remove("alert-style");
  $("contact-company").classList.add("success-style");
  $("company-alert").classList.add("d-none");
};

const formSubmit = (e) => {
  e.preventDefault();

  let name = $("contact-name").value;
  let contact = $("contact-phone").value;
  let email = $("contact-email").value;
  let category = $("contact-category").value;
  let company = $("contact-company").value;
  let favorite = $("contact-favorite").checked;

  let errMessage = validation(name, contact, email, company);

  if (errMessage == 0) {
    return;
  }

  const contactObj = {
    id: Date.now(),
    name,
    contact,
    email,
    category,
    company,
    favorite
  };

  contactsDetail.push(contactObj);
  localStorage.setItem("Contacts", JSON.stringify(contactsDetail));

  if (favorite) {
    favoriteContact.push(contactObj);
    localStorage.setItem("FavoriteContacts", JSON.stringify(favoriteContact));
  }

  updateCounts();
  openSuccess("add", contactObj.id);
};

// Events
formControl.addEventListener("input", updateAddPreview);
formControl.addEventListener("change", updateAddPreview);
formControl.addEventListener("submit", formSubmit);
