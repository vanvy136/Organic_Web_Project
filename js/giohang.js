
document.addEventListener("DOMContentLoaded", () => {
  const fmtVND = (n) => n.toLocaleString("vi-VN") + "đ";
  const toInt = (v) => parseInt(String(v).replace(/[^\d]/g, "")) || 0;

  const items = document.querySelectorAll(".cart-item");
  const subtotalEl = document.getElementById("summary-subtotal");
  const discountEl = document.getElementById("summary-discount");
  const shipEl = document.getElementById("summary-shipping");
  const grandEl = document.getElementById("summary-grand");

  const couponInput = document.getElementById("coupon-input-2");
  const applyBtn = document.getElementById("coupon-apply-2");
  const removeAllBtn = document.getElementById("remove-all");
  const cartCount = document.querySelector(".cart-count");

  let discount = 0;
  let discountType = "";
  let shippingFee = 15000;

  function recalc() {
    let subtotal = 0;
    const cartData = [];

    items.forEach((item) => {
      const qty = parseInt(item.querySelector(".input-qty").value);
      const price = parseInt(item.dataset.unitPrice);
      const lineTotal = qty * price;
      item.querySelector(".line-total").textContent = fmtVND(lineTotal);

      subtotal += lineTotal;

      const name = item.querySelector("h3").textContent.trim();
      const img = item.querySelector("img").src;
      cartData.push({ name, price, qty, img });
    });

    let discountAmount = 0;
    if (discountType === "percent") discountAmount = Math.floor((subtotal * discount) / 100);
    else if (discountType === "flat") discountAmount = discount;
    else if (discountType === "ship") shippingFee = 0;

    const total = subtotal - discountAmount + shippingFee;

    subtotalEl.textContent = fmtVND(subtotal);
    discountEl.textContent = (discountAmount > 0 ? "-" : "") + fmtVND(discountAmount);
    shipEl.textContent = fmtVND(shippingFee);
    grandEl.textContent = fmtVND(total);

    localStorage.setItem("cart", JSON.stringify(cartData));
    localStorage.setItem("cartTotal", total);
    localStorage.setItem("cartDiscount", discountAmount);
    localStorage.setItem("cartShipping", shippingFee);

    const totalQty = cartData.reduce((s, i) => s + i.qty, 0);
    cartCount.textContent = totalQty;
  }

  items.forEach((item) => {
    const input = item.querySelector(".input-qty");
    const btnInc = item.querySelector(".btn-qty-inc");
    const btnDec = item.querySelector(".btn-qty-dec");
    const removeBtn = item.querySelector(".btn-remove");

    btnInc.addEventListener("click", () => {
      input.value = parseInt(input.value) + 1;
      recalc();
    });

    btnDec.addEventListener("click", () => {
      if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
        recalc();
      }
    });

    removeBtn.addEventListener("click", () => {
      item.remove();
      recalc();
    });

    input.addEventListener("change", recalc);
  });


document.addEventListener("DOMContentLoaded", function() {
  const cartContainer = document.querySelector("#cart-items");
  const totalEl = document.querySelector("#cart-total");

  const fmt = n => n.toLocaleString("vi-VN") + "đ";
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  let total = 0;
  cartContainer.innerHTML = "";

  cart.forEach((item) => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;
    cartContainer.innerHTML += `
      <tr>
        <td><img src="${item.img}" alt="" style="width:70px;height:70px;object-fit:cover;"></td>
        <td>${item.name}</td>
        <td>${fmt(item.price)}</td>
        <td>${item.qty}</td>
        <td>${fmt(lineTotal)}</td>
      </tr>`;
  });

  totalEl.textContent = fmt(total);
});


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
      discount = 0;
      alert("Miễn phí vận chuyển!");
    } else {
      alert("Mã giảm giá không hợp lệ!");
    }

    recalc();
  });

  // Xóa toàn bộ giỏ hàng
  removeAllBtn.addEventListener("click", () => {
    if (confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng không?")) {
      localStorage.removeItem("cart");
      document.querySelectorAll(".cart-item").forEach((el) => el.remove());
      recalc();
    }
  });

  recalc();
});



document.addEventListener('DOMContentLoaded', function () {
  const navAuth = document.getElementById('nav-auth');
  const userData = localStorage.getItem('userInfo');

  if (userData) {
    const user = JSON.parse(userData);
    const name = user.firstname ? `${user.firstname} ${user.lastname}` : user.lastname || 'Người dùng';
    
    navAuth.innerHTML = `
      <div class="dropdown d-flex align-items-center">
        <a class="nav-link dropdown-toggle text-success" href="#" id="userMenu" role="button" data-bs-toggle="dropdown">
          <i class="fa-solid fa-user-circle me-1"></i> ${name}
        </a>
        <ul class="dropdown-menu dropdown-menu-end">
          <li><a class="dropdown-item" href="#">Thông tin cá nhân</a></li>
          <li><a class="dropdown-item text-danger" id="logout-btn" href="#">Đăng xuất</a></li>
        </ul>
      </div>
    `;

    document.getElementById('logout-btn').addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('userInfo');
      window.location.reload();
    });

  } else {
    navAuth.innerHTML = `
      <div class="d-flex align-items-center">
        <a class="nav-link" href="dangnhap.html">
          <i class="fas fa-sign-in-alt me-1"></i> Đăng nhập
        </a>
        <span class="mx-2 text-muted">|</span>
        <a class="nav-link" href="dangky.html">
          <i class="fas fa-user-plus me-1"></i> Đăng ký
        </a>
      </div>
    `;
  }
});
