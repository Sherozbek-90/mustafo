$(document).ready(function () {
  // 16 ta dori va tibbiy mahsulot (HAR BIRIDA ALOHIDA, HAR XIL RASM MANZILI)
  var productsData = [
    {
      id: 1,
      name: "Nurofen Ekspress 200 mg №20",
      category: "ogriq",
      maker: "Reckitt Benckiser (Buyuk Britaniya)",
      desc: "Bosh, tish, mushak og‘rig‘i va yuqori tana haroratini tez tushiruvchi kapsulalar.",
      price: 42000,
      oldPrice: 48000,
      badge: "Xit savdo",
      badgeClass: "bg-success text-white",
      img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 2,
      name: "Vitamin D3 2000 ME №60",
      category: "vitamin",
      maker: "Solgar (AQSH)",
      desc: "Immunitetni mustahkamlash, suyak va tishlar salomatligi uchun tabiiy xolekalsiferol.",
      price: 115000,
      oldPrice: 135000,
      badge: "-15%",
      badgeClass: "bg-danger text-white",
      img: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 3,
      name: "TeraFlu Limon №10 paketcha",
      category: "shamollash",
      maker: "Haleon (Shveytsariya)",
      desc: "Gripp va shamollash belgilarini, burun bitishi hamda isitmani yengillashtiruvchi kukun.",
      price: 68000,
      oldPrice: null,
      badge: "Mavsumiy",
      badgeClass: "bg-warning text-dark",
      img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 4,
      name: "Kardiomagnil 75 mg №100",
      category: "yurak",
      maker: "Takeda (Germaniya)",
      desc: "Yurak-qon tomir kasalliklarining oldini olish va tromboz profilaktikasi uchun.",
      price: 54000,
      oldPrice: 60000,
      badge: "Tavsiya",
      badgeClass: "bg-primary text-white",
      img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 5,
      name: "Omron M2 Basic Avtomat Tonometr",
      category: "texnika",
      maker: "Omron Healthcare (Yaponiya)",
      desc: "Arterial qon bosimi va pulsni uyda yuqori aniqlikda o‘lchovchi avtomat qurilma.",
      price: 460000,
      oldPrice: 520000,
      badge: "-12%",
      badgeClass: "bg-danger text-white",
      img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 6,
      name: "Omega-3 1000 mg №90 kapsula",
      category: "vitamin",
      maker: "Doppelherz (Germaniya)",
      desc: "Yurak, miya faoliyati va ko‘rish qobiliyatini qo‘llab-quvvatlovchi baliq yog‘i.",
      price: 128000,
      oldPrice: null,
      badge: "Original",
      badgeClass: "bg-success text-white",
      img: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 7,
      name: "Paratsetamol 500 mg №20",
      category: "ogriq",
      maker: "Pharmstandard (Rossiya)",
      desc: "Isitma tushiruvchi va yengil-o‘rta darajadagi og‘riqlarni qoldiruvchi klassik vosita.",
      price: 12000,
      oldPrice: null,
      badge: "Hamyonbop",
      badgeClass: "bg-info text-dark",
      img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 8,
      name: "ACC Long 600 mg №10",
      category: "shamollash",
      maker: "Sandoz (Germaniya)",
      desc: "Yo‘talda balg‘amni suyultiruvchi va nafas yo‘llarini tozalovchi eruvchan tabletkalar.",
      price: 59000,
      oldPrice: 66000,
      badge: "-10%",
      badgeClass: "bg-danger text-white",
      img: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 9,
      name: "Magne B6 Forte №40",
      category: "vitamin",
      maker: "Sanofi (Fransiya)",
      desc: "Asab tizimini tinchlantirish, charchoq va uyqusizlikni kamaytirish uchun magniy kompleksi.",
      price: 96000,
      oldPrice: 108000,
      badge: "Xit savdo",
      badgeClass: "bg-success text-white",
      img: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 10,
      name: "Konkor 5 mg №30",
      category: "yurak",
      maker: "Merck (Germaniya)",
      desc: "Gipertoniya va yurak ritmini me’yorda saqlash uchun mo‘ljallangan dori vositasi.",
      price: 49000,
      oldPrice: null,
      badge: "Retsept bilan",
      badgeClass: "bg-secondary text-white",
      img: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 11,
      name: "Spazmalgon №20 tabletka",
      category: "ogriq",
      maker: "Actavis (Bolgariya)",
      desc: "Spazmatik og‘riqlar, bosh va oshqozon-ichak sanchiqlarini bartaraf etuvchi vosita.",
      price: 34000,
      oldPrice: null,
      badge: "Tez ta’sir",
      badgeClass: "bg-success text-white",
      img: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 12,
      name: "Elektron Termometr Microlife",
      category: "texnika",
      maker: "Microlife (Shveytsariya)",
      desc: "Tana haroratini 10 soniyada aniq o‘lchovchi xavfsiz simobsiz elektron termometr.",
      price: 65000,
      oldPrice: 75000,
      badge: "Kafolat 2 yil",
      badgeClass: "bg-primary text-white",
      img: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 13,
      name: "Supradin Multivitamin №30",
      category: "vitamin",
      maker: "Bayer (Germaniya)",
      desc: "12 ta vitamin va 8 ta muhim mineraldan iborat kunlik quvvat va immunitet kompleksi.",
      price: 112000,
      oldPrice: 125000,
      badge: "-10%",
      badgeClass: "bg-danger text-white",
      img: "https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 14,
      name: "Sinekod Tomchi 20 ml",
      category: "shamollash",
      maker: "GSK (Shveytsariya)",
      desc: "Quruq va bezovta qiluvchi yo‘talni tinchlantiruvchi kattalar va bolalar uchun tomchi.",
      price: 52000,
      oldPrice: null,
      badge: "Samarali",
      badgeClass: "bg-success text-white",
      img: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 15,
      name: "Mig 400 mg №20 tabletka",
      category: "ogriq",
      maker: "Berlin-Chemie (Germaniya)",
      desc: "Kuchli bosh og‘rig‘i, migren va isitmani qisqa vaqt ichida bartaraf etuvchi vosita.",
      price: 38000,
      oldPrice: 43000,
      badge: "Germaniya",
      badgeClass: "bg-primary text-white",
      img: "https://images.unsplash.com/photo-1563213126-a4273aed2016?auto=format&fit=crop&w=700&q=80"
    },
    {
      id: 16,
      name: "Panangin Forte №60",
      category: "yurak",
      maker: "Gedeon Richter (Vengriya)",
      desc: "Yurak mushaklarini kaliy va magniy bilan oziqlantiruvchi ishonchli preparat.",
      price: 78000,
      oldPrice: 86000,
      badge: "Xit savdo",
      badgeClass: "bg-success text-white",
      img: "https://images.unsplash.com/photo-1579165466741-7f35e4755660?auto=format&fit=crop&w=700&q=80"
    }
  ];

  var activeCategory = "all";
  var searchQuery = "";
  var cart = [];

  function formatPrice(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
  }

  // Mahsulotlarni ekranga chiqarish
  function renderProducts() {
    var $grid = $("#productsGrid");
    $grid.empty();

    var filtered = productsData.filter(function (item) {
      var matchCat = activeCategory === "all" || item.category === activeCategory;
      var matchSearch =
        item.name.toLowerCase().indexOf(searchQuery) !== -1 ||
        item.desc.toLowerCase().indexOf(searchQuery) !== -1 ||
        item.maker.toLowerCase().indexOf(searchQuery) !== -1;
      return matchCat && matchSearch;
    });

    $("#resultCountText").text("Jami " + filtered.length + " ta mahsulot ko‘rsatilmoqda");

    if (filtered.length === 0) {
      $("#emptyResult").removeClass("d-none");
      return;
    } else {
      $("#emptyResult").addClass("d-none");
    }

    $.each(filtered, function (index, product) {
      var oldPriceHtml = product.oldPrice
        ? '<span class="old-price d-block">' + formatPrice(product.oldPrice) + "</span>"
        : "";

      var cardHtml =
        '<div class="col-12 col-sm-6 col-md-4 col-lg-3">' +
          '<div class="product-card">' +
            '<span class="product-badge ' + product.badgeClass + '">' + product.badge + "</span>" +
            '<div class="product-img-box">' +
              '<img src="' + product.img + '" alt="' + product.name + '" />' +
            "</div>" +
            '<div class="product-body">' +
              '<span class="product-maker">' + product.maker + "</span>" +
              '<h5 class="product-title">' + product.name + "</h5>" +
              '<p class="product-desc">' + product.desc + "</p>" +
              '<div class="d-flex justify-content-between align-items-center pt-2 border-top mt-2">' +
                "<div>" +
                  oldPriceHtml +
                  '<span class="current-price">' + formatPrice(product.price) + "</span>" +
                "</div>" +
                '<button class="btn btn-success btn-sm px-3 py-2 add-to-cart-btn" data-id="' + product.id + '">' +
                  '<i class="bi bi-cart-plus me-1"></i> Savatga' +
                "</button>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>";

      $grid.append(cardHtml);
    });
  }

  renderProducts();

  // Tepadagi dori qidirish funksiyasi
  function applySearch(val, scrollToCatalog) {
    searchQuery = val.toLowerCase().trim();

    if (searchQuery.length > 0) {
      $("#clearSearchBtn").removeClass("d-none");
      // Qidirganda barcha kategoriyalar ichidan qidirishi uchun "all"ga o'tkazamiz
      activeCategory = "all";
      $(".category-card, .filter-pill").removeClass("active");
      $('.category-card[data-cat="all"], .filter-pill[data-cat="all"]').addClass("active");
    } else {
      $("#clearSearchBtn").addClass("d-none");
    }

    renderProducts();

    if (scrollToCatalog) {
      $("html, body").animate({ scrollTop: $("#catalog").offset().top - 110 }, 400);
    }
  }

  $("#searchInput").on("input", function () {
    applySearch($(this).val(), false);
  });

  $("#topSearchForm").on("submit", function (e) {
    e.preventDefault();
    applySearch($("#searchInput").val(), true);
  });

  $(".quick-search-tag").on("click", function () {
    var word = $(this).attr("data-word");
    $("#searchInput").val(word);
    applySearch(word, true);
  });

  $("#clearSearchBtn").on("click", function () {
    $("#searchInput").val("");
    applySearch("", false);
  });

  // Kategoriya bo'yicha filtrlash
  function setCategory(cat) {
    activeCategory = cat;
    $(".category-card, .filter-pill").removeClass("active");
    $('.category-card[data-cat="' + cat + '"]').addClass("active");
    $('.filter-pill[data-cat="' + cat + '"]').addClass("active");
    renderProducts();
  }

  $(".category-card, .filter-pill").on("click", function () {
    var cat = $(this).attr("data-cat");
    setCategory(cat);
  });

  $("#resetFiltersBtn").on("click", function () {
    $("#searchInput").val("");
    $("#clearSearchBtn").addClass("d-none");
    searchQuery = "";
    setCategory("all");
  });

  // Savat funksiyalari
  function addToCart(productId) {
    var product = productsData.find(function (p) {
      return p.id === productId;
    });
    if (!product) return;

    var existing = cart.find(function (item) {
      return item.id === productId;
    });

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        img: product.img,
        qty: 1
      });
    }

    updateCartUI();

    $("#toastText").text('"' + product.name + '" savatga qo‘shildi');
    var toastEl = document.getElementById("cartToast");
    var toast = new bootstrap.Toast(toastEl, { delay: 1800 });
    toast.show();
  }

  $(document).on("click", ".add-to-cart-btn, .quick-add-promo", function () {
    var id = parseInt($(this).attr("data-id"));
    addToCart(id);
  });

  function updateCartUI() {
    var $container = $("#cartItemsContainer");
    $container.empty();

    var totalQty = 0;
    var totalSum = 0;

    if (cart.length === 0) {
      $container.html(
        '<div class="text-center py-5 text-muted">' +
          '<i class="bi bi-bag-x fs-1"></i>' +
          '<p class="mt-2 mb-0">Savat hozircha bo‘sh</p>' +
        "</div>"
      );
      $("#cartCount").text(0);
      $("#cartTotalPrice").text("0 so‘m");
      $("#orderSubmitBtn").prop("disabled", true);
      return;
    }

    $("#orderSubmitBtn").prop("disabled", false);

    $.each(cart, function (index, item) {
      totalQty += item.qty;
      totalSum += item.price * item.qty;

      var itemHtml =
        '<div class="d-flex align-items-center gap-3 border-bottom py-3">' +
          '<img src="' + item.img + '" alt="' + item.name + '" style="width:56px;height:56px;object-fit:cover;border-radius:8px;" />' +
          '<div class="flex-grow-1">' +
            '<h6 class="mb-1 small fw-bold">' + item.name + "</h6>" +
            '<span class="text-success small fw-semibold">' + formatPrice(item.price) + "</span>" +
            '<div class="d-flex align-items-center gap-2 mt-1">' +
              '<button class="btn btn-outline-secondary btn-sm py-0 px-2 cart-minus" data-id="' + item.id + '">-</button>' +
              '<span class="small fw-bold">' + item.qty + "</span>" +
              '<button class="btn btn-outline-secondary btn-sm py-0 px-2 cart-plus" data-id="' + item.id + '">+</button>' +
            "</div>" +
          "</div>" +
          '<button class="btn btn-sm text-danger cart-remove" data-id="' + item.id + '">' +
            '<i class="bi bi-trash"></i>' +
          "</button>" +
        "</div>";

      $container.append(itemHtml);
    });

    $("#cartCount").text(totalQty);
    $("#cartTotalPrice").text(formatPrice(totalSum));
  }

  updateCartUI();

  $(document).on("click", ".cart-plus", function () {
    var id = parseInt($(this).attr("data-id"));
    var item = cart.find(function (i) { return i.id === id; });
    if (item) item.qty += 1;
    updateCartUI();
  });

  $(document).on("click", ".cart-minus", function () {
    var id = parseInt($(this).attr("data-id"));
    var item = cart.find(function (i) { return i.id === id; });
    if (item) {
      item.qty -= 1;
      if (item.qty <= 0) {
        cart = cart.filter(function (i) { return i.id !== id; });
      }
    }
    updateCartUI();
  });

  $(document).on("click", ".cart-remove", function () {
    var id = parseInt($(this).attr("data-id"));
    cart = cart.filter(function (i) { return i.id !== id; });
    updateCartUI();
  });

  // Buyurtma formasi
  $("#checkoutForm").on("submit", function (e) {
    e.preventDefault();
    cart = [];
    updateCartUI();
    this.reset();
    $("#orderSuccessAlert").removeClass("d-none");
  });

  // Scroll animatsiyasi
  function revealOnScroll() {
    var windowHeight = $(window).height();
    var scrollTop = $(window).scrollTop();

    $(".reveal-item").each(function () {
      var elementTop = $(this).offset().top;
      if (elementTop < scrollTop + windowHeight - 50) {
        $(this).addClass("visible");
      }
    });
  }

  $(window).on("scroll", revealOnScroll);
  revealOnScroll();

  // Til tugmalari va yuqoriga qaytish
  $(".lang-btn").on("click", function () {
    $(".lang-btn").removeClass("active");
    $(this).addClass("active");
  });

  $("#scrollTopBtn").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});