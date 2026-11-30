$(document).ready(function () {
  // 1. Sahifa pastga aylantirilganda Navbar soyasini yoqish
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 50) {
      $(".main-navbar").addClass("scrolled");
    } else {
      $(".main-navbar").removeClass("scrolled");
    }

    // Scroll animatsiyalarini ishga tushirish
    revealOnScroll();
  });

  // 2. Scroll bo'lganda elementlarni silliq chiqarish animatsiyasi
  function revealOnScroll() {
    var windowHeight = $(window).height();
    var scrollTop = $(window).scrollTop();

    $(".reveal-item").each(function () {
      var elementTop = $(this).offset().top;
      if (elementTop < scrollTop + windowHeight - 60) {
        $(this).addClass("visible");
      }
    });
  }
  revealOnScroll();

  // 3. Statistika raqamlarini sanab chiqish animatsiyasi
  var statsStarted = false;
  $(window).on("scroll", function () {
    var aboutOffset = $("#about").offset().top - $(window).height() + 100;
    if (!statsStarted && $(window).scrollTop() > aboutOffset) {
      statsStarted = true;
      $(".stat-number").each(function () {
        var $this = $(this);
        var target = parseInt($this.attr("data-target"));
        $({ countNum: 0 }).animate(
          { countNum: target },
          {
            duration: 1600,
            easing: "swing",
            step: function () {
              $this.text(Math.floor(this.countNum) + "+");
            },
            complete: function () {
              $this.text(target + "+");
            }
          }
        );
      });
    }
  });

  // 4. Bo'limlar bo'yicha cardlarni filtrlash (jQuery)
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    var category = $(this).attr("data-filter");

    if (category === "all") {
      $(".dept-item").fadeIn(300);
    } else {
      $(".dept-item").hide();
      $('.dept-item[data-category="' + category + '"]').fadeIn(300);
    }
  });

  // 5. Shifokor cardidagi "Qabulga yozilish" bosilganda modalga ismini yozish
  $(".book-doctor-btn").on("click", function () {
    var doctorName = $(this).attr("data-doctor");
    $("#selectedDoctorInput").val(doctorName);
    $("#modalSuccessMsg").addClass("d-none");

    var appointmentModal = new bootstrap.Modal(document.getElementById("appointmentModal"));
    appointmentModal.show();
  });

  // 6. Modal ichidagi qabul formasini yuborish
  $("#modalAppointmentForm").on("submit", function (e) {
    e.preventDefault();
    $("#modalSuccessMsg").removeClass("d-none");
    this.reset();
  });

  // 7. Pastki aloqa formasini yuborish
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    $("#contactAlert").removeClass("d-none");
    this.reset();
  });

  // 8. Til tugmalarini almashtirish ko'rinishi
  $(".lang-btn").on("click", function () {
    $(".lang-btn").removeClass("active");
    $(this).addClass("active");
  });

  // 9. Yuqoriga qaytish tugmasi
  $("#scrollTopBtn").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});