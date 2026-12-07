const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

function closeMenu() {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Άνοιγμα μενού");
  primaryNav.classList.remove("is-open");
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Άνοιγμα μενού" : "Κλείσιμο μενού");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const previewDialog = document.querySelector("#preview-dialog");
const previewTitle = document.querySelector("#preview-title");
const previewDevice = document.querySelector("#preview-device");
const previewPage = document.querySelector("#preview-page");
const previewData = {
  dental: {
    title: "Οδοντιατρική Κλινική",
    domain: "odontiatros.gr",
    brand: "Οδοντιατρική Κλινική",
    kicker: "ΦΡΟΝΤΙΔΑ ΜΕ ΕΜΠΙΣΤΟΣΥΝΗ",
    heading: "Το χαμόγελό σας|είναι η προτεραιότητά μας.",
    description: "Προσωπική φροντίδα και σύγχρονες υπηρεσίες, με επίκεντρο εσάς.",
    cta: "Κλείστε ραντεβού",
    services: ["Προληπτικός έλεγχος", "Αισθητική οδοντιατρική", "Επείγοντα ραντεβού"],
    icon: "✦",
    className: "mini-dental"
  },
  salon: {
    title: "Σύγχρονο Κομμωτήριο",
    domain: "kommotirio.gr",
    brand: "Κομμωτήριο Αθηνά",
    kicker: "Η ΟΜΟΡΦΙΑ ΣΤΗ ΔΙΚΗ ΣΑΣ ΕΚΔΟΧΗ",
    heading: "Η δική σας στιγμή|φροντίδας και ανανέωσης.",
    description: "Βρείτε την υπηρεσία που σας ταιριάζει και κλείστε εύκολα το ραντεβού σας.",
    cta: "Κλείστε ραντεβού",
    services: ["Κούρεμα και χτένισμα", "Βαφή και ανταύγειες", "Περιποίηση μαλλιών"],
    icon: "✿",
    className: "mini-salon"
  },
  auto: {
    title: "Συνεργείο & Συντήρηση Αυτοκινήτων",
    domain: "synergeio.gr",
    brand: "Συνεργείο Αυτοκινήτων",
    kicker: "ΑΞΙΟΠΙΣΤΗ ΦΡΟΝΤΙΔΑ ΓΙΑ ΤΟ ΟΧΗΜΑ ΣΑΣ",
    heading: "Στον δρόμο,<br>με σιγουριά.",
    description: "Ολοκληρωμένη συντήρηση και υπεύθυνος έλεγχος για κάθε διαδρομή.",
    cta: "Κλείστε έλεγχο",
    services: ["Τακτική συντήρηση", "Διαγνωστικός έλεγχος", "Ελαστικά και φρένα"],
    icon: "◉",
    className: "mini-auto"
  }
};

function setPreviewText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
}

function setPreviewHeading(value) {
  const heading = document.querySelector("#mini-heading");
  if (!heading) return;
  heading.replaceChildren();
  value.split("|").forEach((line, index) => {
    if (index) heading.append(document.createElement("br"));
    heading.append(document.createTextNode(line));
  });
}

document.querySelectorAll(".preview-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    if (!(previewDialog instanceof HTMLDialogElement) || !previewTitle || !previewDevice || !previewPage) return;
    const sample = previewData[button.dataset.industry];
    if (!sample) return;
    previewTitle.textContent = sample.title;
    setPreviewText("#preview-domain", sample.domain);
    setPreviewText("#mini-brand", sample.brand);
    setPreviewText("#mini-kicker", sample.kicker);
    setPreviewHeading(sample.heading);
    setPreviewText("#mini-description", sample.description);
    setPreviewText("#mini-nav-cta", sample.cta);
    setPreviewText("#mini-cta", `${sample.cta}　↗`);
    setPreviewText("#mini-art-icon", sample.icon);
    sample.services.forEach((service, index) => setPreviewText(`#mini-service-${["one", "two", "three"][index]}`, service));
    previewPage.className = `preview-page ${sample.className}`;
    previewDevice.className = "preview-device preview-device-desktop";
    document.querySelectorAll("[data-preview-mode]").forEach((modeButton) => {
      const active = modeButton.dataset.previewMode === "desktop";
      modeButton.classList.toggle("is-active", active);
      modeButton.setAttribute("aria-pressed", String(active));
    });
    previewDialog.showModal();
  });
});

document.querySelectorAll("[data-preview-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!previewDevice) return;
    const isMobile = button.dataset.previewMode === "mobile";
    previewDevice.classList.toggle("preview-device-mobile", isMobile);
    previewDevice.classList.toggle("preview-device-desktop", !isMobile);
    document.querySelectorAll("[data-preview-mode]").forEach((modeButton) => {
      const active = modeButton === button;
      modeButton.classList.toggle("is-active", active);
      modeButton.setAttribute("aria-pressed", String(active));
    });
  });
});

const previewContactCta = document.querySelector(".preview-contact-cta");
if (previewContactCta && previewDialog instanceof HTMLDialogElement) {
  previewContactCta.addEventListener("click", () => {
    previewDialog.close();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    document.querySelector('#lead-form input[name="name"]')?.focus({ preventScroll: true });
  });
}

document.querySelectorAll("[data-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.dialog || "");
    if (dialog instanceof HTMLDialogElement) dialog.showModal();
  });
});

document.querySelectorAll(".site-dialog").forEach((dialog) => {
  dialog.querySelectorAll(".dialog-close, .dialog-dismiss").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => dialog.close());
  });
});

const leadForm = document.querySelector("#lead-form");
const formStatus = document.querySelector("#form-status");

if (leadForm instanceof HTMLFormElement && formStatus) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";

    if (!leadForm.reportValidity()) return;

    const data = new FormData(leadForm);
    const name = String(data.get("name") || "").trim();
    const business = String(data.get("business") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const interest = String(data.get("interest") || "").trim();
    const message = String(data.get("message") || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    if (name.length < 2 || business.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phoneDigits.length < 8 || !interest || message.length < 10) {
      formStatus.textContent = "Ελέγξτε ότι συμπληρώσατε σωστά το όνομα, την επιχείρηση, την ηλεκτρονική διεύθυνση, το τηλέφωνο, την επιλογή και το μήνυμά σας.";
      return;
    }

    const accessKey = String(data.get("access_key") || "");
    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      formStatus.textContent = "Η φόρμα δεν είναι ακόμη έτοιμη για αποστολή. Επικοινωνήστε μαζί μας τηλεφωνικά ή στο Viber.";
      return;
    }

    const submitButton = leadForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    formStatus.textContent = "Το αίτημά σας αποστέλλεται…";
    fetch(leadForm.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || "Η αποστολή δεν ολοκληρώθηκε.");
        leadForm.reset();
        formStatus.textContent = "Το μήνυμά σας στάλθηκε. Ευχαριστούμε για την επικοινωνία — θα σας απαντήσουμε σύντομα.";
      })
      .catch(() => {
        formStatus.textContent = "Δεν ήταν δυνατή η αποστολή αυτή τη στιγμή. Δοκιμάστε ξανά ή επικοινωνήστε μαζί μας τηλεφωνικά.";
      })
      .finally(() => {
        if (submitButton) submitButton.disabled = false;
      });
  });
}
