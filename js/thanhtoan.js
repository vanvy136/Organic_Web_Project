document.addEventListener("DOMContentLoaded", function () {
  // Định dạng tiền tệ VND
  const fmtVND = (n) => n.toLocaleString("vi-VN") + "đ";

  // Các phần tử giao diện chính
  const checkoutProducts = document.getElementById("checkout-products");
  const orderSummaryList = document.getElementById("order-summary-list");
  const subtotalEl = document.getElementById("summary-subtotal");
  const discountEl = document.getElementById("summary-discount");
  const shippingEl = document.getElementById("summary-shipping");
  const totalEl = document.getElementById("checkout-total");
  const couponInput = document.getElementById("coupon-input-2");
  const applyBtn = document.getElementById("coupon-apply-2");

  // Dữ liệu giỏ hàng
  const cartData = JSON.parse(localStorage.getItem("cart")) || [];
  let shippingFee = 15000;
  let discount = 0;
  let discountType = "";

  // Hàm render giỏ hàng
  function renderCart() {
    let subtotal = 0;
    checkoutProducts.innerHTML = "";
    orderSummaryList.innerHTML = "";

    // Duyệt từng sản phẩm
    cartData.forEach((item) => {
      const lineTotal = item.price * item.qty;
      subtotal += lineTotal;

      // Chi tiết sản phẩm
      checkoutProducts.innerHTML += `
        <div class="d-flex align-items-center border-bottom py-3">
          <img src="${item.img}" alt="${item.name}" class="me-3 rounded" style="width:80px;height:80px;object-fit:cover;">
          <div class="flex-grow-1">
            <h6 class="mb-1">${item.name}</h6>
            <p class="mb-0 text-muted">Giá: ${fmtVND(item.price)} × ${item.qty}</p>
          </div>
          <strong class="text-success">${fmtVND(lineTotal)}</strong>
        </div>
      `;

      // Tóm tắt đơn hàng
      orderSummaryList.innerHTML += `
        <div class="d-flex justify-content-between">
          <span>${item.name} × ${item.qty}</span>
          <span>${fmtVND(lineTotal)}</span>
        </div>
      `;
    });

    // Tính giảm giá
    let totalDiscount = 0;
    if (discountType === "percent") totalDiscount = (subtotal * discount) / 100;
    else if (discountType === "flat") totalDiscount = discount;

    // Tổng cộng
    const total = subtotal - totalDiscount + (discountType === "ship" ? 0 : shippingFee);

    subtotalEl.textContent = fmtVND(subtotal);
    discountEl.textContent = "-" + fmtVND(totalDiscount);
    shippingEl.textContent = fmtVND(discountType === "ship" ? 0 : shippingFee);
    totalEl.textContent = fmtVND(total);
  }

  // Gọi render lần đầu
  renderCart();

  // Áp dụng mã giảm giá
  applyBtn.addEventListener("click", () => {
    const code = (couponInput.value || "").trim().toUpperCase();

    discountType = "";
    discount = 0;
    shippingFee = 15000;

    if (code === "GREEN10") {
      discountType = "percent";
      discount = 10;
      alert("Áp dụng mã giảm 10% thành công!");
    } else if (code === "SAVE20K") {
      discountType = "flat";
      discount = 20000;
      alert("Giảm ngay 20.000đ!");
    } else if (code === "FREESHIP") {
      discountType = "ship";
      alert("Miễn phí vận chuyển!");
    } else {
      alert("Mã giảm giá không hợp lệ!");
    }

    renderCart();
  });

  // Kiểm tra thông tin người nhận

  function ktrafullname() {
    const regex = /^[A-ZÀ-Ỹ][a-zà-ỹ]*(\s[A-ZÀ-Ỹ][a-zà-ỹ]*)+$/;
    const input = document.getElementById("fullname").value.trim();
    const err = document.getElementById("error_fullname");

    if (!input) {
      err.innerText = "Vui lòng nhập họ và tên.";
      return false;
    } else if (!regex.test(input)) {
      err.innerText = "Họ tên không hợp lệ.";
      return false;
    } else {
      err.innerText = "";
      return true;
    }
  }

  function ktraPhone() {
    const regex = /^[0-9]{10}$/;
    const input = document.getElementById("Phone").value.trim();
    const err = document.getElementById("error_Phone");

    if (!input) {
      err.innerText = "Vui lòng nhập số điện thoại.";
      return false;
    } else if (!regex.test(input)) {
      err.innerText = "Số điện thoại phải có đúng 10 chữ số.";
      return false;
    } else {
      err.innerText = "";
      return true;
    }
  }

  function ktraAddress() {
    const input = document.getElementById("Address").value.trim();
    const err = document.getElementById("error_Address");

    if (!input) {
      err.innerText = "Vui lòng nhập địa chỉ giao hàng.";
      return false;
    } else {
      err.innerText = "";
      return true;
    }
  }

  function kiemtraCheckoutForm(e) {
    e.preventDefault();

    const validName = ktrafullname();
    const validPhone = ktraPhone();
    const validAddress = ktraAddress();

    if (validName && validPhone && validAddress) {
      alert("Thông tin hợp lệ! Có thể gửi form.");
    } else {
      alert("Vui lòng kiểm tra lại thông tin.");
    }
  }

  const form = document.getElementById("checkout-form");
  if (form) form.addEventListener("submit", kiemtraCheckoutForm);

  // Cho phép gọi các hàm trong HTML (onkeyup)
  window.ktrafullname = ktrafullname;
  window.ktraPhone = ktraPhone;
  window.ktraAddress = ktraAddress;

  // Hiển thị đăng nhập / đăng xuất
  const navAuth = document.getElementById("nav-auth");
  const userData = JSON.parse(localStorage.getItem("userInfo"));

  if (navAuth) {
    if (userData) {
      const name = `${userData.firstname || ""} ${userData.lastname || ""}`.trim();
      navAuth.innerHTML = `
        <div class="dropdown d-flex align-items-center">
          <a class="nav-link dropdown-toggle text-success" href="#" data-bs-toggle="dropdown">
            <i class="fa-solid fa-user-circle me-1"></i> ${name}
          </a>
          <ul class="dropdown-menu dropdown-menu-end">
            <li><a class="dropdown-item" href="#">Thông tin cá nhân</a></li>
            <li><a class="dropdown-item text-danger" id="logout-btn" href="#">Đăng xuất</a></li>
          </ul>
        </div>
      `;

      const logoutBtn = document.getElementById("logout-btn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
          e.preventDefault();
          localStorage.removeItem("userInfo");
          window.location.reload();
        });
      }
    } else {
      navAuth.innerHTML = `
        <div class="d-flex align-items-center">
          <a class="nav-link" href="dangnhap.html"><i class="fas fa-sign-in-alt me-1"></i> Đăng nhập</a>
          <span class="mx-2 text-muted">|</span>
          <a class="nav-link" href="dangky.html"><i class="fas fa-user-plus me-1"></i> Đăng ký</a>
        </div>
      `;
    }
  }
});
