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
      title: 'Nấm bào ngư',
      image: '../images/nam/nambaongu.jpg',
      price: '14.800đ',
      rating: 4.5,
      reviews: 15,
      description: 'Nấm bào ngư tươi, tai giòn ngọt, thơm nhẹ.',
      code: 'PC004',
      category: 'Nấm',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Nấm bào ngư (oyster mushroom) có tai mỏng, màu trắng/ghi nhạt, thịt giòn ngọt, mùi thơm dịu; rất hợp các món xào, nấu canh, lẩu.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Ít calo, giàu chất xơ, vitamin nhóm B (B2, B3, B5), khoáng (kali, selen).</li>
          <li>Chứa beta-glucan – hợp chất sinh học hỗ trợ miễn dịch.</li>
        </ul>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Tai nấm nguyên vẹn, khô ráo; màu sáng; gốc sạch, không nhớt.</li>
          <li>Tránh nấm bị thâm đen, có mùi lạ hoặc ẩm nhão.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Bọc giấy ăn rồi cho túi zip/hộp kín, để ngăn mát 2–4°C, dùng tốt nhất trong 2–3 ngày.</li>
          <li>Không rửa trước khi cất; chỉ rửa nhanh ngay trước khi nấu.</li>
        </ul>
        <h6>Gợi ý món ngon</h6>
        <ul>
          <li>Nấm bào ngư xào tỏi/sa tế (giòn thơm).</li>
          <li>Canh nấm bào ngư nấu gà/đậu hũ non.</li>
          <li>Nấm bào ngư chiên giòn chấm sốt chanh dây.</li>
          <li>Lẩu nấm thanh mát.</li>
        </ul>
      `
    },
    2: {
      title: 'Nấm hải sản',
      image: '../images/nam/namhaisan.jpg',
      price: '10.000đ',
      rating: 4,
      reviews: 8,
      description: 'Set nấm “hải sản” đa dạng, ngọt tự nhiên, dai giòn.',
      code: 'PC002',
      category: 'Nấm',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>“Nấm hải sản” thường là <em>mix</em> các loại nấm có vị ngọt và độ giòn tự nhiên (kim châm, đùi gà mini, bào ngư nhỏ, linh chi trắng...). Hợp xào, lẩu, nướng, cháo.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Giàu chất xơ, vitamin nhóm B, khoáng (kali, phốt pho), ít chất béo.</li>
          <li>Một số loại chứa ergothioneine – chất chống oxy hoá đặc trưng của nấm.</li>
        </ul>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Hộp/túi nấm khô ráo, tươi sáng; mũ nấm không nát; không mùi chua.</li>
          <li>Ưu tiên ngày đóng gói gần nhất; luôn bảo quản lạnh.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Ngăn mát 0–4°C; gói dở thì che kín miệng túi hoặc chuyển hộp kín; dùng 2–3 ngày.</li>
          <li>Không rửa trước khi cất; rửa nhanh trước khi nấu.</li>
        </ul>
        <h6>Gợi ý món ngon</h6>
        <ul>
          <li>Xào thập cẩm với bơ tỏi/dầu hào.</li>
          <li>Lẩu nấm hoặc lẩu kim chi.</li>
          <li>Nướng giấy bạc sốt bơ tiêu/chanh bơ.</li>
          <li>Cháo nấm thanh nhẹ.</li>
        </ul>
      `
    },
    3: {
      title: 'Nấm đùi gà',
      image: '../images/nam/namduiga.jpg',
      price: '33.000đ',
      rating: 5,
      reviews: 23,
      description: 'Nấm đùi gà (king oyster) dày thịt, giòn dai như “bào ngư”.',
      code: 'PC003',
      category: 'Nấm',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Nấm đùi gà thân dày, mũ nhỏ; thớ nấm dai giòn, hương vị đậm đà, ví như “bào ngư chay”.</p>
        <h6>Giá trị dinh dưỡng</h6>
        <ul>
          <li>Chất xơ cao, ít calo; vitamin B2, B3, B5; khoáng (kali, đồng).</li>
          <li>Polysaccharide hỗ trợ miễn dịch, chống oxy hoá.</li>
        </ul>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Thân cứng chắc; bề mặt khô ráo; không dập, không nhớt.</li>
          <li>Màu trắng kem đồng đều; gốc sạch, không thâm.</li>
        </ul>
        <h6>Bảo quản</h6>
        <ul>
          <li>Gói giấy/khăn bếp rồi túi zip/hộp kín; ngăn mát 0–4°C; ngon nhất 3–4 ngày.</li>
          <li>Không ngâm nước; lau/rửa nhanh rồi thấm khô trước khi nấu.</li>
        </ul>
        <h6>Gợi ý món ngon</h6>
        <ul>
          <li>Áp chảo bơ tỏi/ sốt teriyaki.</li>
          <li>Nướng phô mai/ muối ớt.</li>
          <li>Thái lát xào sa tế, kho tiêu.</li>
          <li>Băm nhỏ làm sốt nấm rưới mì/ nui.</li>
        </ul>
      `
    },
    4: {
      title: 'Nấm rơm',
      image: '../images/nam/namrom.jpg',
      price: '42.000',
      rating: 5,
      reviews: 39,
      description: 'Nấm rơm tươi, tròn đều, vị ngọt tự nhiên; thích hợp xào, nấu canh, kho hoặc lẩu.',
      code: 'PC011',
      category: 'Nấm tươi',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Nấm rơm là loại nấm quen thuộc trong ẩm thực Việt Nam, có hương vị thơm dịu, vị ngọt tự nhiên và dễ chế biến. Nấm được trồng trên rơm sạch, thu hái khi còn búp để đảm bảo độ giòn và dinh dưỡng cao nhất.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu protein, vitamin nhóm B, sắt, kali và chất xơ. Nấm rơm giúp tăng sức đề kháng, hỗ trợ tiêu hóa và tốt cho tim mạch.</p>

        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Sạch – tiện – đóng gói sẵn, dễ chế biến ngay sau khi mở túi.</li>
          <li>Bảo đảm an toàn, không chất bảo quản, giữ trọn hương vị tự nhiên.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Nấm rơm xào tỏi hoặc xào thập cẩm.</li>
          <li>Canh nấm rơm nấu thịt bằm hoặc đậu hũ.</li>
          <li>Nấm rơm kho tiêu / nấu lẩu chay.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Để trong ngăn mát 0–4°C, không rửa trước khi bảo quản; nên dùng trong 2–3 ngày để đảm bảo độ tươi ngon.</p>
      `
    },
    5: {
      title: 'Nấm hương',
      image: '../images/nam/namhuong.jpg',
      price: '55.000',
      rating: 5,
      reviews: 44,
      description: 'Nấm hương tươi, hương thơm đậm, vị ngọt tự nhiên; thích hợp xào, hầm, nấu canh hoặc lẩu.',
      code: 'PC012',
      category: 'Nấm tươi',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Nấm hương (shiitake) là loại nấm cao cấp, có hương thơm đặc trưng và vị ngọt thanh tự nhiên. Là nguyên liệu quen thuộc trong nhiều món ăn Á Đông, mang lại hương vị đậm đà và dinh dưỡng dồi dào.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Chứa nhiều protein, vitamin D, B, chất xơ và khoáng chất như sắt, kali. Giúp tăng sức đề kháng, hỗ trợ tim mạch và cải thiện sức khỏe đường ruột.</p>

        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Đóng gói sạch, tiện lợi – có thể dùng ngay sau khi rửa sơ.</li>
          <li>Bảo quản được lâu mà vẫn giữ hương thơm tự nhiên.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Nấm hương xào rau củ hoặc xào thịt bò.</li>
          <li>Canh nấm hương thịt bằm / gà hầm nấm hương.</li>
          <li>Nấu lẩu, chay hoặc mặn đều thơm ngon.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Giữ lạnh ở 0–4°C; nếu là loại khô, bảo quản nơi thoáng mát, kín khí. Nên dùng trong 3–4 ngày (đối với nấm tươi).</p>
      `
    },
    6: {
      title: 'Nấm mồng gà',
      image: '../images/nam/nammongga.jpg',
      price: '48.000',
      rating: 5,
      reviews: 32,
      description: 'Nấm mồng gà tươi, tai lớn, thịt dày, vị ngọt thanh; thích hợp xào, kho, nấu lẩu hoặc canh chay.',
      code: 'PC013',
      category: 'Nấm tươi',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Nấm mồng gà (còn gọi là nấm sò trắng hoặc nấm bào ngư xám) là loại nấm phổ biến trong ẩm thực Việt. Thịt nấm mềm, vị ngọt tự nhiên, dễ chế biến và phù hợp với nhiều món ăn chay mặn.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu protein, chất xơ, vitamin B, D và các khoáng chất như sắt, kẽm, kali. Giúp tăng cường miễn dịch, giảm cholesterol và tốt cho hệ tiêu hoá.</p>

        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Đóng gói sạch, tiện lợi – rửa sơ là có thể chế biến ngay.</li>
          <li>Giữ được độ tươi và hương vị tự nhiên của nấm.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Nấm mồng gà xào tỏi, xào thịt bò hoặc xào rau củ.</li>
          <li>Nấm mồng gà kho tiêu, kho chay.</li>
          <li>Nấu lẩu, canh chua hoặc hấp gừng.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Giữ lạnh ở 0–4°C, tránh nơi ẩm ướt; nên sử dụng trong 2–3 ngày để đảm bảo độ giòn và ngọt tự nhiên của nấm.</p>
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
      console.warn('[WARN] jQuery UI chưa load hoặc thiếu .slider(). Bỏ qua khởi tạo slider.');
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
                <!-- LƯU Ý: price đã có 'đ' sẵn, KHÔNG cộng thêm -->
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

    // Xem nhanh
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


    //  Thêm giỏ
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
