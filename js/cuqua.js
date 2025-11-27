document.addEventListener('DOMContentLoaded', function() {
  const gridViewBtn = document.querySelector('[data-view="grid"]');
  const listViewBtn = document.querySelector('[data-view="list"]');
  const gridView = document.querySelector('.product-grid-view');
  const listView = document.querySelector('.product-list-view');

  if (typeof bootstrap === 'undefined' || !bootstrap.Modal) {
    console.error('[ERROR] Bootstrap JS chưa load hoặc sai phiên bản.');
  }
  const quickViewModal = new bootstrap.Modal(document.getElementById('quickViewModal'));
  const quickViewImage = document.querySelector('.quick-view-image');
  const quickViewTitle = document.querySelector('.quick-view-title');
  const quickViewPrice = document.querySelector('.quick-view-price');
  const quickViewRating = document.querySelector('.quick-view-rating');
  const quickViewDescription = document.querySelector('.quick-view-description');
  const productCode = document.querySelector('.product-code');
  const productCategory = document.querySelector('.product-category');
  const productStock = document.querySelector('.product-stock');

  const cartCount = document.querySelector('.cart-count');
  let cartItems = 0;

  const products = {
    1: {
      title: 'Khoai lang Nhật',
      image: '../images/cuqua/khoailangnhat.jpg',
      price: '89.000đ',
      rating: 4.5,
      reviews: 15,
      description: 'Khoai lang Nhật ruột vàng, vị ngọt bùi, dẻo thơm.',
      code: 'PC004',
      category: 'Củ quả',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Khoai lang Nhật (ruột vàng/cam) nổi bật với độ dẻo và vị ngọt bùi tự nhiên, vỏ mỏng dễ chế biến.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Giàu beta-carotene (tiền vitamin A), vitamin C, B6, kali, mangan.</li>
          <li>Chất xơ hoà tan tốt cho tiêu hoá, giúp no lâu.</li>
          <li>Chỉ số đường huyết trung bình–thấp khi luộc/hấp.</li>
        </ul>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Củ thon dài, cứng tay, vỏ láng, không thâm nhũn, không nảy mầm.</li>
          <li>Tránh củ sượng nước hoặc có mùi lạ.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Để nơi khô thoáng, mát (12–16°C), tránh nắng; không để tủ lạnh.</li>
          <li>Dùng tốt nhất trong 1–2 tuần kể từ ngày mua.</li>
        </ul>
        <h6>Gợi ý món ngon</h6>
        <ul>
          <li>Luộc/hấp nguyên củ (giữ vị ngọt), nướng than/airfryer vỏ giòn.</li>
          <li>Khoai nghiền sữa, súp khoai lang bí đỏ, chè khoai lang.</li>
          <li>Cắt lát chiên giòn/áp chảo bơ tỏi.</li>
        </ul>
      `
    },
    2: {
      title: 'Bí đỏ',
      image: '../images/cuqua/bido.jpg',
      price: '10.000đ',
      rating: 4,
      reviews: 8,
      description: 'Bí đỏ ngọt thanh, thơm béo, dùng nấu canh/súp/bánh.',
      code: 'PC002',
      category: 'Củ quả',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Bí đỏ (bí ngô) thịt dày, giàu vị ngọt béo tự nhiên, hợp cả món mặn lẫn tráng miệng.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Beta-carotene cao (tốt cho mắt & da), vitamin C, E, folate.</li>
          <li>Khoáng chất: kali, magie; chất xơ tốt cho hệ tiêu hoá.</li>
        </ul>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Quả nặng tay, vỏ cứng, màu đồng đều; cuống còn tươi; gõ nghe chắc tiếng.</li>
          <li>Bí cắt miếng: phần thịt vàng cam, hạt chắc, không thâm nhũn.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Quả nguyên: nơi khô mát, thoáng khí 2–4 tuần.</li>
          <li>Miếng cắt: bọc kín, ngăn mát 2–4 ngày; có thể hấp chín rồi cấp đông.</li>
        </ul>
        <h6>Gợi ý món ngon</h6>
        <ul>
          <li>Súp bí đỏ kem tươi, bí đỏ hầm xương/đậu xanh.</li>
          <li>Bí đỏ xào tỏi/đậu hũ, nướng mật ong–bơ.</li>
          <li>Bánh flan/bánh bông lan bí đỏ.</li>
        </ul>
      `
    },
    3: {
      title: 'Khoai tây',
      image: '../images/cuqua/khoaitay.jpg',
      price: '33.000đ',
      rating: 5,
      reviews: 23,
      description: 'Khoai tây chắc, ít nảy mầm, hợp chiên–nghiền–đút lò.',
      code: 'PC003',
      category: 'Củ quả',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Khoai tây là nguyên liệu “đa năng”: chiên, nghiền, đút lò, xào, nấu súp đều hợp.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Giàu tinh bột “chống tiêu hoá” (resistant starch) nếu để nguội sau khi nấu.</li>
          <li>Vitamin C, B6; khoáng kali, magie; chất xơ (đặc biệt khi ăn cả vỏ).</li>
        </ul>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Củ cứng, vỏ mịn, không xanh vỏ, không mọc mầm; vỏ vàng cho chiên giòn, vỏ nâu/đỏ cho nghiền dẻo.</li>
          <li>Tránh củ mềm nhũn, mùi lạ.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Để nơi tối, khô mát (8–12°C), thoáng khí; tránh tủ lạnh (dễ ngọt hoá).</li>
          <li>Tránh để cùng hành tây (dễ mọc mầm), dùng 1–2 tuần.</li>
        </ul>
        <h6>Gợi ý món ngon</h6>
        <ul>
          <li>French fries/ wedges, khoai tây nghiền bơ sữa.</li>
          <li>Khoai tây đút lò rosemary–tỏi; salad khoai tây sốt mayo.</li>
          <li>Súp khoai tây–tỏi tây (vichyssoise), xào thịt bò/ gà.</li>
        </ul>
      `
    },
    4: {
      title: 'Bông cải xanh',
      image: '../images/cuqua/bongcaixanh.jpg',
      price: '45.000',
      rating: 5,
      reviews: 56,
      description: 'Bông cải xanh tươi, giòn, giàu dinh dưỡng; thích hợp xào, luộc hoặc nấu canh.',
      code: 'PC008',
      category: 'Rau xanh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Bông cải xanh (Broccoli) là loại rau họ cải giàu dinh dưỡng, vị ngọt tự nhiên, giòn ngon, dễ chế biến và rất được ưa chuộng trong các món ăn gia đình.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu vitamin C, K, canxi, sắt, chất xơ và chất chống oxy hóa. Giúp tăng cường miễn dịch, hỗ trợ tiêu hóa và tốt cho tim mạch.</p>

        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Đóng gói gọn gàng, sạch sẽ, tiện sử dụng ngay.</li>
          <li>Giữ được độ giòn và màu xanh tự nhiên của bông cải.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Bông cải xanh xào tỏi.</li>
          <li>Bông cải hấp trứng / hấp tôm.</li>
          <li>Canh bông cải thịt bằm.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Bảo quản ngăn mát 0–4°C, tránh để ẩm; nên dùng trong 3–4 ngày.</p>
      `
    },
    5: {
      title: 'Khổ qua',
      image: '../images/cuqua/khoqua.jpg',
      price: '30.000',
      rating: 5,
      reviews: 34,
      description: 'Khổ qua tươi xanh, vị đắng nhẹ; dùng nấu canh, xào trứng hoặc làm gỏi.',
      code: 'PC010',
      category: 'Rau xanh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Khổ qua (mướp đắng) là loại rau – quả dân dã, có vị đắng thanh đặc trưng, giúp thanh nhiệt, mát gan và giải độc cơ thể.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu vitamin C, chất xơ, canxi và các hợp chất tự nhiên có tác dụng hỗ trợ giảm đường huyết, làm mát cơ thể.</p>

        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Sạch – tiện – đóng gói cẩn thận, tiết kiệm thời gian sơ chế.</li>
          <li>Thích hợp cho gia đình hoặc nhà hàng chế biến nhanh.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Canh khổ qua nhồi thịt.</li>
          <li>Khổ qua xào trứng.</li>
          <li>Gỏi khổ qua tôm thịt.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Để nơi thoáng mát hoặc ngăn mát 0–5°C, nên dùng trong 3–4 ngày.</p>
      `
    },
  6: {
    title: 'Cà rốt',
    image: '../images/cuqua/carot.jpg',
    price: '25.000',
    rating: 5,
    reviews: 48,
    description: 'Cà rốt tươi giòn, màu cam đẹp; dùng nấu canh, hầm, làm gỏi hoặc nước ép.',
    code: 'PC009',
    category: 'Rau củ',
    stock: 'Còn hàng',
    longHtml: `
      <h6>Giới thiệu</h6>
      <p>Cà rốt tươi, được chọn từ nông trại sạch, giòn ngọt tự nhiên. Là loại củ quen thuộc, đa dụng trong nhiều món ăn Việt.</p>

      <h6>Giá trị dinh dưỡng</h6>
      <p>Giàu beta-carotene, vitamin A, chất xơ và khoáng chất giúp sáng mắt, đẹp da và tăng sức đề kháng.</p>

      <h6>Ưu điểm dạng túi</h6>
      <ul>
        <li>Sạch – tiện – gọt sẵn (tùy loại), dễ chế biến.</li>
        <li>Bảo đảm an toàn thực phẩm, dễ bảo quản.</li>
      </ul>

      <h6>Món gợi ý</h6>
      <ul>
        <li>Canh cà rốt thịt bằm / sườn non.</li>
        <li>Xào thập cẩm hoặc hầm với khoai tây.</li>
        <li>Nước ép cà rốt, salad cà rốt trộn chua ngọt.</li>
      </ul>

      <h6>Bảo quản</h6>
      <p>Bảo quản ngăn mát 0–4°C; tránh để khô, nên dùng trong 5–7 ngày.</p>
    `
  }


  };

  gridViewBtn.addEventListener('click', function() {
    this.classList.add('active');
    listViewBtn.classList.remove('active');
    gridView.classList.remove('d-none');
    listView.classList.add('d-none');
  });
  listViewBtn.addEventListener('click', function() {
    this.classList.add('active');
    gridViewBtn.classList.remove('active');
    listView.classList.remove('d-none');
    gridView.classList.add('d-none');
  });

  const colorOptions = document.querySelectorAll('.color-option');
  colorOptions.forEach(option => {
    option.addEventListener('click', function() {
      colorOptions.forEach(opt => opt.classList.remove('selected'));
      this.classList.add('selected');
    });
  });
  const sizeOptions = document.querySelectorAll('.size-option');
  sizeOptions.forEach(option => {
    option.addEventListener('click', function() {
      sizeOptions.forEach(opt => opt.classList.remove('active'));
      this.classList.add('active');
    });
  });

  const resetBtn = document.querySelector('.btn-outline-danger');
  resetBtn.addEventListener('click', function() {
    colorOptions.forEach(opt => opt.classList.remove('selected'));
    sizeOptions.forEach(opt => opt.classList.remove('active'));
    const minEl = document.querySelector('#min-price');
    const maxEl = document.querySelector('#max-price');
    if (minEl) minEl.value = '50.000';
    if (maxEl) maxEl.value = '300.000';
    const activeA = document.querySelector('.filter-list a.active');
    if (activeA) activeA.classList.remove('active');
    const firstA = document.querySelector('.filter-list a:first-child');
    if (firstA) firstA.classList.add('active');
  });

  if ($('#price-slider').length) {
    if ($ && $.fn && typeof $.fn.slider === 'function') {
      $('#price-slider').slider({
        range: true,
        min: 0,
        max: 500000,
        values: [50000, 300000],
        slide: function(event, ui) {
          $('#min-price').val(ui.values[0].toLocaleString() + 'đ');
          $('#max-price').val(ui.values[1].toLocaleString() + 'đ');
        }
      });
    } else {
      console.warn('[WARN] jQuery UI chưa load hoặc thiếu .slider() — bỏ qua khởi tạo để không chặn JS.');
    }
  }

  const sortSelect = document.querySelector('.form-select');
  sortSelect.addEventListener('change', function() {
    console.log('Sort by:', this.value);
  });

  function getRatingStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars += '<i class="fas fa-star"></i>';
      } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
        stars += '<i class="fas fa-star-half-stroke"></i>'; 
      } else {
        stars += '<i class="far fa-star"></i>';
      }
    }
    return stars;
  }

  function loadProducts() {
    const productsGrid = document.querySelector('.product-grid-view');
    const productsList = document.querySelector('.product-list-view');
    let gridHTML = '';
    let listHTML = '';

    Object.keys(products).forEach(id => {
      const product = products[id];

      gridHTML += `
        <div class="col-lg-4 col-md-6 mb-4">
          <div class="product-card">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-thumb">
              <img src="${product.image}" class="img-fluid" alt="${product.title}">
              <div class="product-overlay">
                <button class="btn btn-outline-light quick-view" data-id="${id}">
                  <i class="fas fa-eye me-2"></i> Xem nhanh
                </button>
                <button class="btn btn-primary add-to-cart" data-id="${id}">
                  <i class="fas fa-shopping-cart me-2"></i> Thêm giỏ
                </button>
                <button class="btn btn-primary view-detail">
                  <a href="giohang.html" style="color: white;"><i class="fas fa-info-circle me-2"></i> Mua</a>
                </button>
              </div>
            </div>
            <div class="product-details">
              <h4 class="product-title">${product.title}</h4>
              <div class="product-price">
                <!-- Giá đã có 'đ' sẵn trong data, KHÔNG cộng thêm -->
                <span class="current-price">${product.price}</span>
                ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
              </div>
              <div class="product-rating">
                ${getRatingStars(product.rating)}
                <span>(${product.reviews})</span>
              </div>
            </div>
          </div>
        </div>
      `;

      listHTML += `
        <div class="product-item">
          <div class="product-thumb">
            <img src="${product.image}" alt="${product.title}">
          </div>
          <div class="product-details">
            <h3 class="product-title">${product.title}</h3>
            <div class="product-price mb-2">
              <span class="current-price">${product.price}</span>
              ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
            </div>
            <div class="product-rating mb-3">
              ${getRatingStars(product.rating)}
              <span>(${product.reviews} đánh giá)</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="d-flex">
              <button class="btn btn-outline-primary me-2 quick-view" data-id="${id}">
                <i class="fas fa-eye me-2"></i> Xem nhanh
              </button>
              <button class="btn btn-primary add-to-cart me-2" data-id="${id}">
                <i class="fas fa-shopping-cart me-2"></i> Thêm giỏ
              </button>
            </div>
          </div>
        </div>
      `;
    });

    productsGrid.innerHTML = gridHTML;
    productsList.innerHTML = listHTML;

const quickViewButtons = document.querySelectorAll('.quick-view');

quickViewButtons.forEach(button => {
  button.addEventListener('click', function() {
    const productId = this.getAttribute('data-id');
    const product = products[productId];

    if (!product) {
      console.error(`Product with ID ${productId} not found`);
      return;
    }

    quickViewImage.src = product.image;
    quickViewImage.alt = product.title;
    quickViewTitle.textContent = product.title;

    if (product.originalPrice) {
      quickViewPrice.innerHTML = `
        <span class="current-price">${product.price}</span> 
        <span class="original-price">${product.originalPrice}</span>`;
    } else {
      quickViewPrice.innerHTML = `<span class="current-price">${product.price}</span>`;
    }

    quickViewRating.innerHTML = `${getRatingStars(product.rating)} <span>(${product.reviews} đánh giá)</span>`;
    quickViewDescription.textContent = product.description;
    productCode.textContent = product.code;
    productCategory.textContent = product.category;
    productStock.textContent = product.stock;

    let detailWrap = document.querySelector('.quick-view-detail');
    if (!detailWrap) {
      const modalBody = document.querySelector('#quickViewModal .modal-body');
      const hr = document.createElement('hr');
      hr.className = 'my-4';
      detailWrap = document.createElement('div');
      detailWrap.className = 'quick-view-detail';
      detailWrap.style.maxHeight = '280px';
      detailWrap.style.overflow = 'auto';
      modalBody.appendChild(hr);
      modalBody.appendChild(detailWrap);
    }
    detailWrap.innerHTML = product.longHtml || '<p class="text-muted mb-0">Chưa có bài viết chi tiết cho sản phẩm này.</p>';

    quickViewModal.show();

    setTimeout(() => {
      const modalEl = document.querySelector('#quickViewModal');
      const dialog = modalEl.querySelector('.modal-dialog');
      if (!dialog) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const viewportHeight = window.innerHeight;
      const modalHeight = dialog.offsetHeight;

      const topPosition = scrollTop + (viewportHeight / 2) - (modalHeight / 2);
      dialog.style.top = `${Math.max(topPosition, 40)}px`;
      dialog.style.position = 'absolute';
      dialog.style.left = '50%';
      dialog.style.transform = 'translateX(-50%)';
    }, 200);
  });
});


const addToCartButtons = document.querySelectorAll('.add-to-cart, .add-to-cart-modal');
addToCartButtons.forEach(button => {
  button.addEventListener('click', function() {
    cartItems++;
    cartCount.textContent = cartItems;

    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert" 
           style="position:fixed;right:16px;bottom:16px;z-index:1056;">
        <strong>Thêm vào giỏ thành công!</strong> Sản phẩm đã được thêm vào giỏ hàng của bạn.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);

    if (this.classList.contains('add-to-cart-modal')) {
      quickViewModal.hide();
    }
  });
});


    const decreaseQty = document.querySelector('.decrease-qty');
    const increaseQty = document.querySelector('.increase-qty');
    const qtyInput = document.querySelector('.qty-input');
    if (decreaseQty && increaseQty && qtyInput) {
      decreaseQty.addEventListener('click', function() {
        let value = parseInt(qtyInput.value);
        if (value > 1) qtyInput.value = value - 1;
      });
      increaseQty.addEventListener('click', function() {
        let value = parseInt(qtyInput.value);
        qtyInput.value = value + 1;
      });
    }
  }

  loadProducts();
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