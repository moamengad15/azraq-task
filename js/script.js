document.addEventListener("DOMContentLoaded", function () {

  // -------------------- Sidebar & Hamburger --------------------
  const sidebar = document.getElementById('sidebar');
  const hamburger = document.getElementById('hamburgerMain');
  const closeSidebar = document.getElementById('closeSidebar');
  let subSidebar = null;

  if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.remove('translate-x-full');
      sidebar.classList.add('translate-x-0');
    });
  }

  if (closeSidebar && sidebar) {
    closeSidebar.addEventListener('click', () => {
      sidebar.classList.add('translate-x-full');
      sidebar.classList.remove('translate-x-0');
      if (subSidebar) { subSidebar.remove(); subSidebar = null; }
    });
  }

  document.addEventListener("click", (e) => {
    if (sidebar && hamburger && !sidebar.contains(e.target) && !hamburger.contains(e.target)) {
      sidebar.classList.remove("translate-x-0");
      sidebar.classList.add("translate-x-full");
      if (subSidebar) { subSidebar.remove(); subSidebar = null; }
    }
  });

  // -------------------- Sub Sidebar --------------------
  const subSidebarLinks = {
    "الرئيسية": [
      { text: "الرئيسية 1", href: "#" },
      { text: "الرئيسية 2", href: "#" },
      { text: "الرئيسية 3", href: "#" }
    ],
    "المدونة": [
      { text: "مدونة 1", href: "#" },
      { text: "مدونة 2", href: "#" },
      { text: "مدونة 3", href: "#" }
    ]
  };

  const openSubBtns = document.querySelectorAll('#sidebar span');
  openSubBtns.forEach(span => {
    span.addEventListener('click', (e) => {
      e.stopPropagation();
      if (subSidebar) subSidebar.remove();

      const parentLink = span.nextSibling ? span.nextSibling.textContent.trim() : '';
      const items = subSidebarLinks[parentLink] || [];

      let listItems = '';
      items.forEach((item, index) => {
        listItems += `
          <li class="border-b border-[#FFFFFF36] py-2">
            <a href="${item.href}" class="flex items-center">
              ${index === 0 ? '<span class="mr-2 text-lg">&gt;</span>' : ''} ${item.text}
            </a>
          </li>`;
      });

      subSidebar = document.createElement('div');
      subSidebar.className = 'fixed top-0 right-80 h-full w-64 bg-[#1E3231] shadow-xl text-white p-4 z-[99999]';
      subSidebar.innerHTML = `<button id="closeSubSidebar" class="text-white text-xl mb-4">&times;</button><ul>${listItems}</ul>`;
      document.body.appendChild(subSidebar);

      const closeSubSidebar = document.getElementById('closeSubSidebar');
      if (closeSubSidebar) {
        closeSubSidebar.addEventListener('click', () => {
          subSidebar.remove(); subSidebar = null;
        });
      }
    });
  });

  // -------------------- FAQ --------------------
  const faqs = document.querySelectorAll(".flex.justify-between.items-center.cursor-pointer");
  const answers = [
    "نعم، يمكنك تنظيف المجوهرات باستخدام قطعة قماش ناعمة ومنظف مخصص.",
    "اختيار الحجم المناسب يتم عن طريق قياس إصبعك أو استخدام دليل الأحجام المتوفر على الموقع.",
    "سياسات الشحن والإرجاع تعتمد على شروط الشركة، عادةً الشحن مجاني والإرجاع خلال 14 يوم.",
    "نعم، يمكن إعادة أو استبدال المجوهرات ضمن شروط الإرجاع المعتمدة."
  ];

  faqs.forEach((faq, index) => {
    const answerEl = document.createElement("p");
    answerEl.textContent = answers[index];
    answerEl.style.maxHeight = "0";
    answerEl.style.overflow = "hidden";
    answerEl.style.transition = "all 0.3s ease";
    answerEl.classList.add("text-gray-600", "mb-4");
    faq.insertAdjacentElement("afterend", answerEl);

    faq.addEventListener("click", () => {
      const plus = faq.querySelector("span:last-child");
      const isActive = faq.classList.contains("active");
      faqs.forEach(f => {
        f.classList.remove("active");
        const p = f.querySelector("span:last-child");
        if (p) p.textContent = "+";
        if (f.nextElementSibling) f.nextElementSibling.style.maxHeight = "0";
      });
      if (!isActive) {
        faq.classList.add("active");
        if (plus) plus.textContent = "-";
        answerEl.style.maxHeight = answerEl.scrollHeight + "px";
      }
    });
  });

  // -------------------- Offers Section --------------------
  const offersSection = document.getElementById('offers');
  if (offersSection) {
    const offerNextBtn = offersSection.querySelector('#nextBtn');
    const offerPrevBtn = offersSection.querySelector('#prevBtn');
    const largeOfferImage = offersSection.querySelector('#largeImage');
    const smallOfferImage = offersSection.querySelector('.small-img');
    const productName = offersSection.querySelector('.product-name');
    const price = offersSection.querySelector('.price');
    const viewBtn = offersSection.querySelector('.btn-view-product');

    const largeOfferImages = ['./images/img781.jpg', './images/img133.jpg', './images/img767.jpg'];
    const smallOfferImages = ['./images/img767.jpg', './images/img987.jpg', './images/img968.jpg'];
    const productNames = ['حلق ذهبي دائري', 'سوار ذهبي', 'قلادة ذهبية'];
    const productPrices = ['500 ر.س', '300 ر.س', '450 ر.س'];
    const productOldPrices = ['650 ر.س', '400 ر.س', '500 ر.س'];
    const productLinks = ['./product1.html', './product2.html', './product3.html'];

    let offerIndex = 0;

    function updateOfferImages() {
      if (largeOfferImage) largeOfferImage.src = largeOfferImages[offerIndex];
      if (smallOfferImage) smallOfferImage.src = smallOfferImages[offerIndex];
      if (productName) productName.innerText = productNames[offerIndex];
      if (price) {
        if (price.childNodes && price.childNodes.length) price.childNodes[0].textContent = productPrices[offerIndex] + ' ';
        const oldPrice = price.querySelector('.old-price');
        if (oldPrice) oldPrice.innerText = productOldPrices[offerIndex];
      }
      if (viewBtn) viewBtn.href = productLinks[offerIndex];
    }

    if (offerNextBtn) offerNextBtn.addEventListener('click', () => {
      offerIndex = (offerIndex + 1) % largeOfferImages.length;
      updateOfferImages();
    });
    if (offerPrevBtn) offerPrevBtn.addEventListener('click', () => {
      offerIndex = (offerIndex - 1 + largeOfferImages.length) % largeOfferImages.length;
      updateOfferImages();
    });

    updateOfferImages();
  }

  // -------------------- Hover Images --------------------
  const productCardImgs = document.querySelectorAll('.product-card img');
  productCardImgs.forEach(img => {
    const originalSrc = img.getAttribute('src');
    const hoverSrc = img.getAttribute('data-hover');
    if (!hoverSrc) return;
    img.addEventListener('mouseenter', () => img.src = hoverSrc);
    img.addEventListener('mouseleave', () => img.src = originalSrc);
  });

  // -------------------- Carousel --------------------
  const carouselNodes = document.querySelectorAll('#carousel');
  if (carouselNodes.length) {
    const carousel = carouselNodes[carouselNodes.length - 1];
    const carouselSection = carousel.closest('section') || document;
    const carouselPrevBtn = carouselSection.querySelector('#prevBtn');
    const carouselNextBtn = carouselSection.querySelector('#nextBtn');

    if (carousel && carouselPrevBtn && carouselNextBtn) {
      let items = Array.from(carousel.children);
      let isAnimating = false;

      function renderCarousel() { carousel.innerHTML = ""; items.forEach(item => carousel.appendChild(item)); }
      function slide(direction) {
        if (isAnimating) return;
        isAnimating = true;
        if (direction === "next") { items.push(items.shift()); }
        else { items.unshift(items.pop()); }
        carousel.style.transition = "transform 0.5s ease";
        carousel.style.transform = direction === "next" ? "translateX(-120px)" : "translateX(120px)";
        setTimeout(() => { carousel.style.transition = "none"; carousel.style.transform = "translateX(0)"; renderCarousel(); isAnimating = false; }, 500);
      }
      carouselNextBtn.addEventListener("click", () => slide("next"));
      carouselPrevBtn.addEventListener("click", () => slide("prev"));
    }
  }

  // -------------------- Countdown --------------------
  const countdownDate = new Date("2025-10-01 00:00:00").getTime();
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (document.getElementById("days")) document.getElementById("days").innerText = String(days).padStart(2,'0');
    if (document.getElementById("hours")) document.getElementById("hours").innerText = String(hours).padStart(2,'0');
    if (document.getElementById("minutes")) document.getElementById("minutes").innerText = String(minutes).padStart(2,'0');
    if (document.getElementById("seconds")) document.getElementById("seconds").innerText = String(seconds).padStart(2,'0');
    if (distance < 0) { clearInterval(interval); if (document.getElementById("countdown")) document.getElementById("countdown").innerHTML = "انتهى الوقت!"; }
  }
  const interval = setInterval(updateCountdown, 1000);
  updateCountdown();

  // -------------------- Product Gallery --------------------
  const mainImage = document.getElementById("mainImage");
  const thumbnails = document.querySelectorAll(".thumbnail");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const galleryImages = ["images/img767.jpg","images/img947.jpg","images/img140.jpg","images/img133.jpg"];
  let currentIndex = 0;

  function showImage(index) { if (mainImage) mainImage.src = galleryImages[index]; currentIndex = index; }
  thumbnails.forEach((thumb,i) => { thumb.addEventListener("click",() => showImage(i)); });
  if (prev) prev.addEventListener("click",(e)=>{ e.preventDefault(); currentIndex=(currentIndex-1+galleryImages.length)%galleryImages.length; showImage(currentIndex); });
  if (next) next.addEventListener("click",(e)=>{ e.preventDefault(); currentIndex=(currentIndex+1)%galleryImages.length; showImage(currentIndex); });

  // -------------------- Swipers --------------------
  var swiperTicker = new Swiper(".myTicker", {
    slidesPerView: 'auto',
    spaceBetween: 30,
    loop: true,
    speed: 4000,
    autoplay: { delay: 0, disableOnInteraction: false },
  });

  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 'auto',
    spaceBetween: 0,
    loop: true,
    freeMode: true,
    speed: 5000,      
    autoplay: { delay: 0, disableOnInteraction: false },
    allowTouchMove: false,
  });

});

// -------------------- Customer Reviews Progress Bar --------------------
document.addEventListener("DOMContentLoaded", function () {
  const reviewLines = document.querySelectorAll(".review-lines .line");
  const reviewImage = document.getElementById("customerReviewImage");
  const reviewNumberStart = document.getElementById("reviewNumber");

  const reviewImages = [
    "./images/اراء العملاء1.png",
    "./images/img88.png",
    "./images/img92.png",
    "./images/img96.png",
    "./images/img849.png"
  ];

  reviewLines.forEach((line, index) => {
    line.style.cursor = "pointer";

    line.addEventListener("click", () => {
      if (reviewImage) reviewImage.src = reviewImages[index];

      reviewLines.forEach(l => {
        l.classList.remove("bg-[#95663D]");
        l.classList.add("bg-gray-300");
      });
      line.classList.remove("bg-gray-300");
      line.classList.add("bg-[#95663D]");

      if (reviewNumberStart) reviewNumberStart.textContent = (index + 1).toString().padStart(2, "0");
    });
  });
});
