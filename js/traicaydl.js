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
      title: 'Dâu tây đông lạnh',
      image: '../images/donglanh/dautaydl.jpg',
      price: '70.000đ',
      rating: 4.5,
      reviews: 15,
      description: 'Ngon hơn khi ăn kèm sữa chua hoặc mix sinh tố.',
      code: 'PC004',
      category: 'Trái Cây Đông Lạnh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Dâu tây đông lạnh giữ màu đẹp và hương vị đặc trưng, tiện dùng quanh năm cho smoothie và topping.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Vitamin C cao, mangan, folate; anthocyanin chống oxy hoá.</li>
          <li>Ít calo, giàu chất xơ hoà tan.</li>
        </ul>
        <h6>Cách dùng</h6>
        <ul>
          <li>Dùng trực tiếp xay sinh tố (không cần rã đông) hoặc rã đông nhẹ ăn với sữa chua.</li>
          <li>Không tái cấp đông sau khi đã rã đông hoàn toàn.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Ngăn đá -18°C; mở túi lấy phần cần dùng rồi bấm kín miệng túi.</li>
        </ul>
        <h6>Gợi ý món</h6>
        <ul>
          <li>Smoothie dâu – chuối – sữa chua.</li>
          <li>Parfait/overnight oats topping dâu.</li>
          <li>Compote dâu rưới pancake/waffle.</li>
        </ul>
      `
    },
    2: {
      title: 'Việt quất đông lạnh',
      image: '../images/donglanh/vietquocdl.jpg',
      price: '10.000đ',
      rating: 5,
      reviews: 8,
      description: 'Việt quất đông lạnh chua ngọt hài hoà, rất hợp làm smoothie.',
      code: 'PC002',
      category: 'Trái Cây Đông Lạnh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Việt quất (blueberry) đông lạnh tiện lợi, giữ lại phần lớn dinh dưỡng và màu tím xanh đẹp mắt.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Vitamin C, K; mangan; chất xơ.</li>
          <li>Polyphenol (anthocyanin) hỗ trợ chống oxy hoá.</li>
        </ul>
        <h6>Cách dùng</h6>
        <ul>
          <li>Xay cùng sữa chua/sữa hạt; làm sốt việt quất cho bánh cheesecake.</li>
          <li>Topping sữa chua, granola; không tái cấp đông khi đã rã.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Luôn để ngăn đá -18°C; đóng kín sau mỗi lần lấy.</li>
        </ul>
        <h6>Gợi ý món</h6>
        <ul>
          <li>Smoothie việt quất – chuối – yến mạch.</li>
          <li>Yogurt bowl việt quất – hạnh nhân – mật ong.</li>
          <li>Compote việt quất cho pancake.</li>
        </ul>
      `
    },
    3: {
      title: 'Mâm xôi đông lạnh',
      image: '../images/donglanh/mamxoidl.png',
      price: '33.000đ',
      rating: 5,
      reviews: 23,
      description: 'Mâm xôi (raspberry) chua dịu, thơm đặc trưng; hợp tráng miệng.',
      code: 'PC003',
      category: 'Trái Cây Đông Lạnh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Mâm xôi đông lạnh có vị chua dịu và mùi thơm nồng nàn, phù hợp làm sốt, mousse, và smoothie.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Vitamin C, K; mangan; chất xơ cao.</li>
          <li>Chất chống oxy hoá (ellagitannin, anthocyanin).</li>
        </ul>
        <h6>Cách dùng</h6>
        <ul>
          <li>Xay trực tiếp hoặc rã đông nhẹ, lọc hạt để làm coulis/sốt mâm xôi.</li>
          <li>Không cấp đông lại sau khi rã hoàn toàn.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Ngăn đá -18°C; túi/hộp kín để tránh hút mùi.</li>
        </ul>
        <h6>Gợi ý món</h6>
        <ul>
          <li>Smoothie mâm xôi – xoài – sữa chua.</li>
          <li>Mousse mâm xôi; coulis mâm xôi rưới panna cotta.</li>
          <li>Trộn granola – sữa chua – mâm xôi.</li>
        </ul>
      `
    },
    4 : {
      title: 'Khoai tây đông lạnh',
      image: '../images/donglanh/khoaitaydl.jpg',
      price: '55.000',
      rating: 5,
      reviews: 36,
      description: 'Khoai tây cắt sẵn, chiên giòn nhanh; tiện lợi, thơm ngon, giữ nguyên vị khoai tươi.',
      code: 'PC017',
      category: 'Củ quả',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Khoai tây đông lạnh được chế biến từ khoai tươi tuyển chọn, cắt sẵn theo dạng que hoặc lát, cấp đông nhanh để giữ nguyên hương vị và dinh dưỡng. Thích hợp dùng cho món chiên, nướng hoặc làm nguyên liệu món ăn nhanh.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu tinh bột, vitamin C, B6 và kali. Cung cấp năng lượng, hỗ trợ hệ thần kinh và tăng sức bền cho cơ thể.</p>

        <h6>Ưu điểm sản phẩm</h6>
        <ul>
          <li>Tiện lợi – không cần gọt, cắt, chỉ cần chiên hoặc nướng là dùng được ngay.</li>
          <li>Cấp đông hiện đại giúp giữ nguyên vị ngọt và độ giòn khi chế biến.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Khoai tây chiên vàng giòn chấm tương ớt hoặc mayonnaise.</li>
          <li>Khoai tây đút lò phô mai.</li>
          <li>Dùng kèm burger, gà rán hoặc bò bít tết.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Bảo quản ngăn đá ở -18°C hoặc thấp hơn. Không rã đông trước khi chiên; nên sử dụng trong 6 tháng kể từ ngày sản xuất.</p>
      `
    },
    5: {
      title: 'Bông cải xanh đông lạnh',
      image: '../images/donglanh/bongcaidl.jpg',
      price: '52.000',
      rating: 5,
      reviews: 28,
      description: 'Bông cải xanh tươi cấp đông nhanh, giữ nguyên màu sắc và dưỡng chất; tiện lợi cho món xào, luộc, nấu súp.',
      code: 'PC018',
      category: 'Rau củ đông lạnh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Bông cải xanh đông lạnh được chế biến từ bông cải tươi chọn lọc, rửa sạch, cắt khúc vừa ăn và cấp đông nhanh ở nhiệt độ thấp để giữ nguyên độ giòn, màu xanh tự nhiên và giá trị dinh dưỡng.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu vitamin C, K, folate, chất xơ và các chất chống oxy hóa. Giúp tăng cường miễn dịch, hỗ trợ tiêu hóa và tốt cho tim mạch.</p>

        <h6>Ưu điểm sản phẩm</h6>
        <ul>
          <li>Tiện lợi – chỉ cần luộc hoặc xào nhanh là có thể dùng ngay.</li>
          <li>Giữ nguyên độ tươi và hương vị như rau mới hái.</li>
          <li>Phù hợp cho các món ăn healthy, ăn kiêng.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Bông cải xào tỏi, xào thịt bò, xào hải sản.</li>
          <li>Nấu súp bông cải thịt bằm.</li>
          <li>Luộc hoặc hấp chấm sốt mè rang.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Bảo quản ngăn đá ở -18°C; không rã đông trước khi chế biến; nên dùng trong 6 tháng để đảm bảo chất lượng tốt nhất.</p>
      `
    },
    6: {
      title: 'Rau bina đông lạnh',
      image: '../images/donglanh/raubinadl.jpg',
      price: '58.000',
      rating: 5,
      reviews: 24,
      description: 'Rau bina (cải bó xôi) cấp đông nhanh, giữ nguyên độ xanh và vị ngọt tự nhiên; tiện lợi, bổ dưỡng.',
      code: 'PC019',
      category: 'Rau củ đông lạnh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Rau bina đông lạnh (cải bó xôi) được sơ chế sạch và cấp đông nhanh để giữ nguyên màu xanh, hương vị và dưỡng chất. Là loại rau cao cấp, thường dùng trong món Âu hoặc các thực đơn ăn lành mạnh.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu sắt, canxi, vitamin A, C, K và chất xơ. Hỗ trợ tạo máu, tốt cho xương, mắt và làn da, đồng thời giúp thanh lọc cơ thể.</p>

        <h6>Ưu điểm sản phẩm</h6>
        <ul>
          <li>Tiện lợi – rửa sạch, cắt sẵn, chỉ cần rã đông nhẹ và chế biến.</li>
          <li>Cấp đông hiện đại, giữ nguyên hương vị rau tươi.</li>
          <li>Phù hợp cho món ăn healthy, chay hoặc giảm cân.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Rau bina xào tỏi, nấu canh thịt bằm hoặc trứng.</li>
          <li>Làm bánh mì trứng – rau bina hoặc mì Ý sốt kem.</li>
          <li>Xay sinh tố xanh detox.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Bảo quản ở -18°C hoặc thấp hơn. Không cần rã đông hoàn toàn trước khi nấu; nên dùng trong 6 tháng kể từ ngày sản xuất.</p>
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