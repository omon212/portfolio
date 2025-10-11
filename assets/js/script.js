"use strict";

// element toggle function
const elementToggleFunc = function (elem) {
  elem.classList.toggle("active");
};
let clients = document.getElementsByClassName("clients-list has-scrollbar");
// sidebar variables


const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");
const contentCard = document.querySelector(".content-card");

// Sidebar toggle
sidebarBtn.addEventListener("click", function () {
  elementToggleFunc(sidebar);
});

// Form submit
let formsBtn = document.querySelector(".form-btn");
formsBtn.addEventListener("click", (e) => {
  e.preventDefault(); // sahifa qayta yuklanmasin

  // 🔹 Elementlarni olish
  let inp1 = document.querySelector(".inp-1");
  let inp2 = document.querySelector(".inp-2");
  let inp3 = document.querySelector(".inp-3");

  let url = "https://api.omonullo.uz/contact/create/";
  let text = `+998${inp2.value}`; // minus belgini olib tashladim

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullname: inp1.value,
      phone_number: text,
      message: inp3.value,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("✅ Success:", data);

      // 🔹 Inputlarni tozalash
      inp1.value = "";
      inp2.value = "";
      inp3.value = "";

      // 🔹 Foydalanuvchiga bildirish
      alert("✅ Xabar muvaffaqiyatli yuborildi!");
    })
    .catch((err) => {
      console.error("❌ Error:", err);
      alert("❌ Xabar yuborishda xatolik yuz berdi!");
    });
});

let blogPostList = document.querySelector(".blog-posts-list");

// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");
let selectList = document.querySelector(".select-list");
let timelineList = document.querySelectorAll(".timeline-list");
// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");
// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
};

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {
  testimonialsItem[i].addEventListener("click", function () {
    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector(
      "[data-testimonials-title]"
    ).innerHTML;
    modalText.innerHTML = this.querySelector(
      "[data-testimonials-text]"
    ).innerHTML;

    testimonialsModalFunc();
  });
}

// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");



// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    console.log(selectValue, "select");

    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  for (let i = 0; i < filterItems.length; i++) {
    if (selectedValue === "all") {
      console.log(selectedValue);

      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }
  }
};

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    // console.log(selectValue);
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);
    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
}

// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
let projectList = document.querySelector(".project-list");
// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }
  });
}

// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }
  });
}

fetch("https://api.omonullo.uz/project/")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((val) => {
      projectList.innerHTML += `
        <li class="project-item  active" data-filter-item data-category="${
          val.project_type
        }">
              <a href="${val.link}" target="">

                <figure class="project-img">
                  <div class="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src="https://api.omonullo.uz/${
                    val.project_img ??
                    "https://upload.wikimedia.org/wikipedia/commons/d/d1/Image_not_available.png"
                  }" alt="finance" loading="lazy">
                </figure>

                <h3 class="project-title">${val.project_name}</h3>

                <p class="project-category"> ${
                  val.project_type === "applications"
                    ? "Application"
                    : "Web development"
                } </p>

              </a>
            </li>
      `;
    });
  })
  .catch((error) => console.log(error.message));
fetch("https://api.omonullo.uz/resume/educations/all/")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((val) => {
      timelineList[0].innerHTML += `
      <li class="timeline-item">
              <h4 class="h4 timeline-item-title">${val.title}</h4>
              <span>${val.from_year} — ${val.until_year}</span>
              <p class="timeline-text">
                ${val.description}
              </p>
            </li>
    `;
    });
  })
  .catch((error) => console.log(error.message));
fetch("https://api.omonullo.uz/resume/experiences/all/")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((val) => {
      timelineList[1].innerHTML += `
    <li class="timeline-item">
        <h4 class="h4 timeline-item-title"> ${val.title} </h4>
        <span>${val.from_year} — ${val.until_year}</span>
        <p class="timeline-text">
          ${val.description}
        </p>
      </li>
  `;
    });
  })
  .catch((error) => console.log(error.message));

fetch("https://api.omonullo.uz/aboutme/client/all/")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((val) => {
      clients[0].innerHTML += `
        <li class="clients-item">
              <a href="#">
                <img src="https://api.omonullo.uz/${val.img}">
              </a>
            </li>
      `;
    });
  });
fetch("https://api.omonullo.uz/resume/skills/all/")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((val) => {
      contentCard.innerHTML += `
        <li class="skills-item">

              <div class="title-wrapper">
                <h5 class="h5">${val.title}</h5>
                <data value="${val.percent}">${val.percent}%</data>
              </div>

              <div class="skill-progress-bg">
                <div class="skill-progress-fill" style="width: ${val.percent}%;"></div>
              </div>

            </li>
      `;
    });
  });
fetch("https://api.omonullo.uz/blog/all/")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((val) => {
      blogPostList.innerHTML += `
      <li class="blog-post-item">
              <a href="#">
                <figure class="blog-banner-box">
                  <img
                    src="https://api.omonullo.uz${val.post_img}"
                    alt="Design conferences in 2022"
                    loading="lazy"
                  />
                </figure>
                <div class="blog-content">
                  <div class="blog-meta">
                    
                    
                    <time datetime="2022-02-23">${val.content}</time>
                  </div>
                  <h3 class="h3 blog-item-title">
                    ${val.post_title}
                  </h3>
                  <p class="blog-text">
                    ${val.post_description}
                  </p>
                </div>
              </a>
            </li>
    `;
    });
  });
