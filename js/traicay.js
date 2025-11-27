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
      title: 'Bưởi 5 roi',
      image: '../images/traicay/traibuoi.jpg',
      price: '70.000đ',
      rating: 4.5,
      reviews: 15,
      description: 'Bưởi 5 Roi múi hồng, mọng nước, vị ngọt thanh, ít hạt.',
      code: 'PC004',
      category: 'Trái Cây',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Bưởi 5 Roi đặc sản Vĩnh Long, múi hồng sáng, tép giòn, vị ngọt thanh hơi thoảng chua nhẹ, rất dễ ăn.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Giàu vitamin C, A; kali, chất xơ hoà tan.</li>
          <li>Chứa flavonoid, naringin – chất chống oxy hoá tự nhiên.</li>
        </ul>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Quả tròn đều, vỏ xanh vàng tự nhiên, cầm nặng tay.</li>
          <li>Cuống còn tươi; vỏ mỏng vừa, không dập nát.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Để nơi thoáng mát 5–7 ngày; đã tách múi nên bọc kín, để ngăn mát 2–3 ngày.</li>
        </ul>
        <h6>Gợi ý dùng</h6>
        <ul>
          <li>Ăn tươi, làm gỏi bưởi tôm thịt, ép nước, tráng miệng sau bữa chính.</li>
        </ul>
      `
    },
    2: {
      title: 'Trái Cam',
      image: '../images/traicay/traicam.jpg',
      price: '10.000đ',
      rating: 5,
      reviews: 8,
      description: 'Cam vỏ mỏng, nhiều nước, vị chua ngọt cân bằng.',
      code: 'PC002',
      category: 'Trái Cây',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Cam tươi nhiều nước, mùi thơm đặc trưng, phù hợp cho cả ăn trực tiếp và pha chế.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Vitamin C cao, folate, kali; chất xơ pectin tốt cho tiêu hoá.</li>
          <li>Chất chống oxy hoá (hesperidin) hỗ trợ sức khoẻ tim mạch.</li>
        </ul>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Quả chắc tay, vỏ láng, màu đồng đều; nặng hơn kích thước → nhiều nước.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Để nơi thoáng 3–5 ngày; ngăn mát 7–10 ngày. Cam cắt dở bọc kín, dùng trong 24–48h.</li>
        </ul>
        <h6>Gợi ý dùng</h6>
        <ul>
          <li>Uống cam vắt, làm detox cùng chanh/ bạc hà; salad cam – rau rocket – hạt óc chó.</li>
        </ul>
      `
    },
 3: {
  title: 'Trái chanh',
  image: '../images/traicay/traichanh.jpg', 
  price: '18.000đ',
  rating: 4.6,
  reviews: 21,
  description: 'Chanh tươi nhiều nước, chua thơm; dùng pha chế, ướp món, làm sốt/trộn gỏi.',
  code: 'PC003',
  category: 'Trái Cây',
  stock: 'Còn hàng',
  longHtml: `
    <h6>Giới thiệu</h6>
    <p>Chanh tươi là nguyên liệu “đa năng”: pha nước chanh, làm sốt trộn salad, khử mùi tanh và ướp thịt cá.</p>

    <h6>Giá trị dinh dưỡng</h6>
    <ul>
      <li>Rất giàu vitamin C, axit citric giúp tăng hấp thu sắt.</li>
      <li>Chứa flavonoid (hesperidin) có hoạt tính chống oxy hoá.</li>
      <li>Ít calo, giúp làm dậy hương vị món ăn mà không tăng nhiều năng lượng.</li>
    </ul>

    <h6>Mẹo chọn chanh ngon</h6>
    <ul>
      <li>Quả nặng tay so với kích thước → nhiều nước.</li>
      <li>Vỏ láng, màu xanh/vàng đồng đều, thơm nhẹ; tránh quả mềm nhũn hay có đốm thâm.</li>
    </ul>

    <h6>Bảo quản</h6>
    <ul>
      <li>Để nhiệt độ phòng nơi thoáng mát: 3–5 ngày; ngăn mát 7–10 ngày.</li>
      <li>Chanh cắt dở: bọc kín màng bọc thực phẩm, để ngăn mát và dùng trong 24–48 giờ.</li>
    </ul>

    <h6>Gợi ý sử dụng</h6>
    <ul>
      <li>Nước chanh mật ong/đường phèn, trà chanh.</li>
      <li>Sốt trộn: chanh + dầu ô liu + muối tiêu + tỏi băm.</li>
      <li>Ướp cá/thịt để khử mùi và làm mềm.</li>
      <li>Chanh muối, mứt vỏ chanh (zest) làm bánh/đồ uống.</li>
    </ul>

    <h6>Lưu ý</h6>
    <ul>
      <li>Tránh để nước chanh dính mắt; sau khi ăn/uống súc miệng nước lọc để bảo vệ men răng.</li>
    </ul>
  `
},
4: {
  title: 'Bơ',
  image: '../images/traicay/bo.jpg',
  price: '60.000',
  rating: 5,
  reviews: 47,
  description: 'Bơ tươi sáp dẻo, béo ngậy, thơm tự nhiên; thích hợp ăn trực tiếp, làm sinh tố hoặc salad.',
  code: 'PC014',
  category: 'Trái cây',
  stock: 'Còn hàng',
  longHtml: `
    <h6>Giới thiệu</h6>
    <p>Bơ là loại trái cây bổ dưỡng, có vị béo thơm tự nhiên, thường dùng để ăn tươi, làm sinh tố hoặc chế biến món ăn. Bơ được tuyển chọn từ vùng cao nguyên – trái chín đều, ruột vàng sánh, ít xơ.</p>

    <h6>Giá trị dinh dưỡng</h6>
    <p>Giàu chất béo không bão hòa, vitamin E, C, K, B6 và kali. Giúp làm đẹp da, tốt cho tim mạch và hỗ trợ hấp thu dinh dưỡng.</p>

    <h6>Ưu điểm dạng túi / đóng gói</h6>
    <ul>
      <li>Chọn lọc kỹ, trái đều – vỏ mịn, ruột vàng, dẻo sáp.</li>
      <li>Đóng gói gọn, bảo quản dễ, thuận tiện sử dụng.</li>
    </ul>

    <h6>Món gợi ý</h6>
    <ul>
      <li>Sinh tố bơ.</li>
      <li>Salad bơ trộn tôm / cá ngừ.</li>
      <li>Bơ dằm sữa đặc, bơ phết bánh mì.</li>
    </ul>

    <h6>Bảo quản</h6>
    <p>Để nơi thoáng mát đến khi chín mềm; sau đó có thể bảo quản ngăn mát 5–7°C, dùng trong 2–3 ngày để giữ hương vị béo tự nhiên.</p>
  `
},
5: {
  title: 'Táo',
  image: '../images/traicay/tao.jpg',
  price: '75.000',
  rating: 5,
  reviews: 58,
  description: 'Táo giòn ngọt, mọng nước, hương thơm tự nhiên; thích hợp ăn tươi hoặc ép nước.',
  code: 'PC015',
  category: 'Trái cây',
  stock: 'Còn hàng',
  longHtml: `
    <h6>Giới thiệu</h6>
    <p>Táo tươi được tuyển chọn kỹ lưỡng, vỏ căng bóng, giòn ngọt và mọng nước. Là loại trái cây được ưa chuộng vì hương vị dễ ăn và lợi ích sức khỏe đa dạng.</p>

    <h6>Giá trị dinh dưỡng</h6>
    <p>Chứa nhiều vitamin C, chất xơ, polyphenol chống oxy hóa. Hỗ trợ tiêu hoá, tăng sức đề kháng và giúp kiểm soát cân nặng.</p>

    <h6>Ưu điểm đóng gói</h6>
    <ul>
      <li>Trái đều, không dập nát, đóng túi tiện lợi và sạch sẽ.</li>
      <li>Bảo quản dễ dàng, phù hợp mang đi học hoặc làm việc.</li>
    </ul>

    <h6>Món gợi ý</h6>
    <ul>
      <li>Ăn tươi trực tiếp.</li>
      <li>Ép nước, làm detox hoặc trộn salad.</li>
      <li>Nướng mật ong, làm bánh táo.</li>
    </ul>

    <h6>Bảo quản</h6>
    <p>Giữ trong ngăn mát 5–8°C; tránh va chạm mạnh. Nên dùng trong 5–7 ngày sau khi mua để đảm bảo độ giòn ngon.</p>
  `
},
6: {
  title: 'Ổi',
  image: '../images/traicay/oi.jpg',
  price: '35.000',
  rating: 5,
  reviews: 41,
  description: 'Ổi giòn ngọt, thơm mát, nhiều vitamin C; thích hợp ăn trực tiếp hoặc làm nước ép.',
  code: 'PC016',
  category: 'Trái cây',
  stock: 'Còn hàng',
  longHtml: `
    <h6>Giới thiệu</h6>
    <p>Ổi tươi loại chọn, trái đều, giòn và thơm mát tự nhiên. Là loại trái cây quen thuộc trong bữa ăn Việt, được yêu thích nhờ vị ngọt thanh và hương thơm dịu nhẹ.</p>

    <h6>Giá trị dinh dưỡng</h6>
    <p>Giàu vitamin C gấp 4 lần cam, cùng chất xơ và chất chống oxy hóa giúp tăng cường miễn dịch, làm đẹp da và hỗ trợ tiêu hoá.</p>

    <h6>Ưu điểm đóng gói</h6>
    <ul>
      <li>Trái được tuyển chọn kỹ, ít hạt, giòn ngọt tự nhiên.</li>
      <li>Đóng túi sạch, dễ bảo quản và tiện mang theo.</li>
    </ul>

    <h6>Món gợi ý</h6>
    <ul>
      <li>Ăn tươi với muối ớt, muối tôm.</li>
      <li>Ép nước ổi nguyên chất.</li>
      <li>Làm gỏi ổi tôm khô hoặc salad trái cây.</li>
    </ul>

    <h6>Bảo quản</h6>
    <p>Giữ trong ngăn mát 5–8°C, tránh để gần rau có mùi mạnh; nên dùng trong 3–4 ngày để giữ độ giòn và hương vị tự nhiên.</p>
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
      console.warn('[WARN] jQuery UI chưa load hoặc thiếu .slider(); bỏ qua khởi tạo để không chặn JS.');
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
                  <a href="giohang.html" style="color:white;"><i class="fas fa-info-circle me-2"></i> Mua</a>
                </button>
              </div>
            </div>
            <div class="product-details">
              <h4 class="product-title">${product.title}</h4>
              <div class="product-price">
                <!-- Giá đã có 'đ' sẵn trong data -->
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
          quickViewPrice.innerHTML = `<span class="current-price">${product.price}</span> <span class="original-price">${product.originalPrice}</span>`;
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
      });
    });

    const quickViewModalEl = document.getElementById('quickViewModal');
    const quickViewModal = new bootstrap.Modal(quickViewModalEl);

    document.querySelectorAll('.quick-view').forEach(button => {
      button.addEventListener('click', function () {
        quickViewModal.show();

        setTimeout(() => {
          const dialog = quickViewModalEl.querySelector('.modal-dialog');
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const viewportHeight = window.innerHeight;
          const modalHeight = dialog.offsetHeight;
          const topPosition = scrollTop + (viewportHeight / 2) - (modalHeight / 2);

          dialog.style.top = `${topPosition}px`;
        }, 200);
      });
    });

    // Thêm giỏ
    const addToCartButtons = document.querySelectorAll('.add-to-cart, .add-to-cart-modal');
    addToCartButtons.forEach(button => {
      button.addEventListener('click', function() {
        cartItems++;
        cartCount.textContent = cartItems;
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
          <div class="alert alert-success alert-dismissible fade show" role="alert" style="position:fixed;right:16px;bottom:16px;z-index:1056;">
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