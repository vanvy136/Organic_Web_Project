document.addEventListener('DOMContentLoaded', function() { 
  const gridViewBtn = document.querySelector('[data-view="grid"]');
  const listViewBtn = document.querySelector('[data-view="list"]');
  const gridView = document.querySelector('.product-grid-view');
  const listView = document.querySelector('.product-list-view');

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
      title: 'Hành lá',
      image: '../images/rau/hanhla.jpg',
      price: '9.000',
      rating: 4.5,
      reviews: 15,
      description: 'Hành lá tươi, thơm nhẹ; dùng xào, canh, rắc topping.',
      code: 'PC004',
      category: 'Rau',
      stock: 'Còn hàng',
      longHtml: `
        <h6>CAM KẾT TỪ CHÚNG TÔI</h6>
        <ul>
          <li>Hàng đảm bảo tươi ngon, không dập: chọn lọc kỹ, lá xanh, gốc trắng, không héo úa.</li>
          <li>Đảm bảo nguồn gốc xuất xứ, số lượng, khối lượng: kiểm soát rõ ràng, an toàn và đúng chuẩn.</li>
          <li>Đặt giao hàng nhanh: Đặt online dễ dàng, giao nhanh trong ngày.</li>
          <li>Giá cạnh tranh: Phù hợp nhu cầu tiêu dùng hằng ngày.</li>
          <li>Đóng gói sẵn, tiện lợi: Đóng gói cẩn thận, tươi đến cuối ngày; bảo quản ngăn mát dùng trong 2 ngày.</li>
          <li>Không hài lòng – Bách hoá XANH bao đổi trả.</li>
        </ul>

        <h6>Thông tin về hành lá</h6>
        <p>Hành lá là rau gia vị phổ biến, thân dài, lá mảnh xanh đậm; thơm nhẹ, hơi cay; dùng làm dậy hương hoặc trang trí. Ăn sống, nấu chín, hay làm nguyên liệu cho nhiều món truyền thống.</p>

        <h6>Giá hành lá hôm nay bao nhiêu</h6>
        <p>Khoảng 4.000 – 6.000 VNĐ/bó (hoặc 50g) tùy thời điểm/khu vực. Kiểm tra giá chính xác tại cửa hàng gần nhất hoặc website/app.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>100g hành lá ~ 32 kcal, giàu:</p>
        <ul>
          <li><strong>Vitamin A</strong> (thị lực, da)</li>
          <li><strong>Vitamin C</strong> (đề kháng, chống oxy hoá)</li>
          <li><strong>Vitamin K</strong> (đông máu, xương)</li>
          <li><strong>Folate (B9)</strong> (thai kỳ, tạo tế bào)</li>
          <li><strong>Chất xơ</strong> (tiêu hoá, kiểm soát cân nặng)</li>
          <li><strong>Quercetin</strong> (chống oxy hoá)</li>
        </ul>

        <h6>Tác dụng sức khỏe</h6>
        <ul>
          <li>Tăng miễn dịch; giảm viêm, kháng khuẩn tự nhiên.</li>
          <li>Hỗ trợ tim mạch, điều hòa huyết áp, giảm LDL.</li>
          <li>Cải thiện tiêu hóa, giúp ăn ngon.</li>
          <li>Hỗ trợ làm đẹp da nhờ chống oxy hoá.</li>
        </ul>

        <h6>Cách chọn hành lá tươi</h6>
        <ul>
          <li>Lá xanh đậm, thân căng; gốc trắng, chắc, không nhớt.</li>
          <li>Tránh bó thối gốc, lá dập nát, mùi lạ.</li>
        </ul>

        <h6>Món ngon với hành lá</h6>
        <ul>
          <li>Trứng chiên hành; cháo hành.</li>
          <li>Canh rau củ/canh trứng (rắc hành sau cùng).</li>
          <li>Bánh xèo/bánh khọt (trộn hành vào bột).</li>
          <li>Nước mắm hành ăn với cơm/rau luộc.</li>
        </ul>

        <h6>Bảo quản</h6>
        <ul>
          <li>Không rửa trước khi cất.</li>
          <li>Bọc khăn giấy, cho túi zip/hộp kín, để ngăn mát.</li>
          <li>Cắt nhỏ và cấp đông nếu chưa dùng 1–2 ngày.</li>
          <li>Hạn chế ẩm cao để tránh hư nhanh.</li>
        </ul>
      `
    },
    2: {
      title: 'Cải thìa',
      image: '../images/rau/caithia.jpg',
      price: '10.000',
      rating: 4,
      reviews: 8,
      description: 'Cải thìa non, xanh mướt; hợp xào, nấu canh, ăn giòn.',
      code: 'PC002',
      category: 'Rau xanh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Cải thìa (bok choy) năng lượng thấp, giàu Vitamin A, C, K, canxi, kali.</p>
        <h6>Mẹo chọn</h6>
        <ul>
          <li>Lá xanh mướt, bẹ trắng giòn, cuống chắc tay.</li>
          <li>Tránh lá úa, dập, có đốm vàng.</li>
        </ul>
        <h6>Món gợi ý</h6>
        <ul>
          <li>Xào tỏi / xào nấm đông cô.</li>
          <li>Canh cải thìa nấu tôm / thịt bằm.</li>
          <li>Luộc chấm xì dầu tỏi ớt.</li>
        </ul>
        <h6>Bảo quản</h6>
        <p>Rửa nhanh, để ráo; bọc khăn giấy, cho túi zip/hộp kín; dùng trong 2–3 ngày.</p>
      `
    },
    3: {
      title: 'Cải ngọt',
      image: '../images/rau/caingottui.jpg',
      price: '33.000',
      rating: 5,
      reviews: 23,
      description: 'Cải ngọt rửa sạch, đóng túi tiện; vị ngọt dịu, dễ ăn.',
      code: 'PC003',
      category: 'Rau xanh',
      stock: 'Còn hàng',
       longHtml: `
        <h6>Giới thiệu</h6>
        <p>Giàu Vitamin A, C, folate, chất xơ; vị ngọt thanh, hợp khẩu vị gia đình.</p>
        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Sạch – tiện – định lượng rõ ràng, tiết kiệm thời gian sơ chế.</li>
        </ul>
        <h6>Món gợi ý</h6>
        <ul>
          <li>Canh cải ngọt tôm/ thịt bằm.</li>
          <li>Xào dầu hào, xào nấm.</li>
          <li>Luộc chấm mắm gừng.</li>
        </ul>
        <h6>Bảo quản</h6>
        <p>Để ngăn mát 0–4°C, tránh đè nén; nên dùng trong 2–3 ngày.</p>
      `
    },
    4:{
      title: 'Rau muống',
      image: '../images/rau/raumuong.jpg',
      price: '28.000',
      rating: 5,
      reviews: 42,
      description: 'Rau muống tươi, cọng giòn, lá xanh mướt; phù hợp xào, luộc, nấu canh.',
      code: 'PC004',
      category: 'Rau xanh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Rau muống (Ipomoea aquatica) tươi, được lựa chọn kỹ, cọng giòn, lá non mềm — sản phẩm tiện lợi cho bữa ăn gia đình.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu Vitamin A, Vitamin C, sắt, canxi và chất xơ — tốt cho tiêu hoá, giúp thanh nhiệt và bổ sung khoáng chất cần thiết.</p>

        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Sạch & tiện: đã rửa/đóng túi (tùy loại), tiết kiệm thời gian sơ chế.</li>
          <li>Định lượng dễ tính toán cho gia đình hoặc quán ăn nhỏ.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Rau muống xào tỏi / xào dầu hào.</li>
          <li>Rau muống luộc chấm mắm tỏi ớt.</li>
          <li>Canh chua rau muống với cá hoặc tôm.</li>
          <li>Ăn kèm lẩu, lẩu hải sản hoặc lẩu bò.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Để ngăn mát tủ lạnh ở 0–4°C, tránh đè nén. Nên dùng trong 1–3 ngày để giữ độ giòn và tươi ngon.</p>
      `
    },
    5: {
      title: 'Cải tần ô',
      image: '../images/rau/tano.jpg',
      price: '32.000',
      rating: 5,
      reviews: 37,
      description: 'Cải tần ô tươi, hương thơm đặc trưng, lá non mềm; thích hợp ăn lẩu, xào hoặc nấu canh.',
      code: 'PC005',
      category: 'Rau xanh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Cải tần ô (còn gọi là rau cúc) có hương thơm nhẹ, vị ngọt thanh mát, là loại rau quen thuộc trong nhiều món lẩu và canh.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu vitamin A, C, chất xơ, canxi và sắt; giúp thanh nhiệt, giải độc, hỗ trợ tiêu hóa tốt.</p>

        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Sạch – tiện – định lượng rõ ràng, dễ bảo quản và sử dụng.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Ăn lẩu hải sản, lẩu bò hoặc lẩu chay.</li>
          <li>Canh tần ô thịt bằm hoặc trứng.</li>
          <li>Xào tỏi hoặc xào nấm.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Để ngăn mát 0–4°C, tránh đè nén; nên dùng trong 2–3 ngày để rau giữ độ tươi và hương thơm tự nhiên.</p>
      `
    },
    6: {
      title: 'Rau má',
      image: '../images/rau/rauma.jpg',
      price: '26.000',
      rating: 5,
      reviews: 31,
      description: 'Rau má tươi xanh, vị thanh mát, dùng để ép nước, làm salad hoặc nấu canh giải nhiệt.',
      code: 'PC007',
      category: 'Rau xanh',
      stock: 'Còn hàng',
      longHtml: `
        <h6>Giới thiệu</h6>
        <p>Rau má (Centella asiatica) là loại rau – thảo mộc dân dã, nổi tiếng với công dụng thanh nhiệt, giải độc, làm mát cơ thể. Rau má tươi được chọn lọc kỹ, lá non, xanh mướt và sạch.</p>

        <h6>Giá trị dinh dưỡng</h6>
        <p>Giàu vitamin A, B, C, K, chất xơ và khoáng chất như canxi, sắt, magiê. Giúp làm đẹp da, hỗ trợ tuần hoàn máu và tăng sức đề kháng.</p>

        <h6>Ưu điểm dạng túi</h6>
        <ul>
          <li>Sạch – tiện – đóng gói sẵn, dễ dùng cho sinh tố hoặc nấu ăn.</li>
          <li>Bảo đảm vệ sinh an toàn thực phẩm, tiết kiệm thời gian sơ chế.</li>
        </ul>

        <h6>Món gợi ý</h6>
        <ul>
          <li>Nước ép rau má tươi.</li>
          <li>Salad rau má trộn thịt bò / tôm.</li>
          <li>Canh rau má thịt bằm.</li>
        </ul>

        <h6>Bảo quản</h6>
        <p>Bảo quản ở ngăn mát (0–4°C), tránh nơi ẩm ướt; nên sử dụng trong 2–3 ngày để giữ độ tươi và hương vị tự nhiên.</p>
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
  }

  const sortSelect = document.querySelector('.form-select');
  sortSelect.addEventListener('change', function() {
    const sortBy = this.value;
    console.log('Sort by:', sortBy);
  });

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
                <span class="current-price">${product.price}đ</span>
                ${product.originalPrice ? `<span class="original-price">${product.originalPrice}đ</span>` : ''}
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
              <span class="current-price">${product.price}đ</span>
              ${product.originalPrice ? `<span class="original-price">${product.originalPrice}đ</span>` : ''}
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
        setTimeout(() => {
          notification.remove();
        }, 3000);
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
        if (value > 1) {
          qtyInput.value = value - 1;
        }
      });
      increaseQty.addEventListener('click', function() {
        let value = parseInt(qtyInput.value);
        qtyInput.value = value + 1;
      });
    }
  }
  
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
  
  loadProducts();
});

document.addEventListener('DOMContentLoaded', function () {
  const navAuth = document.getElementById('nav-auth');
  const userData = localStorage.getItem('userInfo');

  if (userData) {
    const user = JSON.parse(userData);
    navAuth.innerHTML = `
      <div class="dropdown">
        <a class="nav-link dropdown-toggle text-success" href="#" id="userMenu" role="button" data-bs-toggle="dropdown">
          <i class="fa-solid fa-user-circle"></i> ${user.lastname}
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
      <a class="nav-link" href="dangnhap.html">Đăng nhập</a>
      <a class="nav-link" href="dangky.html">Đăng ký</a>
    `;
  }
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