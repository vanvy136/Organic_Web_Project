document.addEventListener('DOMContentLoaded', function () {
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
    title: 'Khoai lang Nhật',
    image: '../images/cuqua/khoailangnhat.jpg',
    price: '15.000đ',
    rating: 4.5,
    reviews: 15,
    description: 'Ngon, bùi, dẻo, thích hợp luộc – nướng – hấp.',
    code: 'PC001',
    category: 'Củ quả',
    stock: 'Còn hàng',
    longHtml: `
      <h6>Giới thiệu</h6>
      <p>Khoai lang Nhật có ruột vàng cam, vị ngọt tự nhiên, dẻo mềm khi chín. Là món ăn dân dã, tốt cho sức khỏe.</p>
      <h6>Giá trị dinh dưỡng</h6>
      <ul>
        <li>Giàu vitamin A, C, B6, chất xơ và chất chống oxy hóa (beta-carotene).</li>
        <li>Thích hợp cho người ăn kiêng, tiểu đường nhờ chỉ số GI thấp.</li>
      </ul>
      <h6>Mẹo chọn</h6>
      <ul>
        <li>Chọn củ nhỏ vừa, cứng, không bị rỗ, vỏ mịn, không chảy nhựa trắng.</li>
      </ul>
      <h6>Bảo quản</h6>
      <ul>
        <li>Bảo quản nơi thoáng mát, tránh ẩm. Không nên cho tủ lạnh.</li>
      </ul>
      <h6>Gợi ý món ngon</h6>
      <ul>
        <li>Khoai lang nướng, luộc, chiên giòn, làm bánh hoặc chè.</li>
      </ul>
    `
  },
  2: {
    title: 'Cải thìa',
    image: '../images/rau/caithia.jpg',
    price: '10.000đ',
    rating: 4,
    reviews: 8,
    description: 'Tươi ngon mỗi ngày, thích hợp cho món xào và canh.',
    code: 'PC002',
    category: 'Rau',
    stock: 'Còn hàng',
    longHtml: `
      <h6>Giới thiệu</h6>
      <p>Cải thìa (bok choy) là loại rau xanh giòn ngọt, dùng nhiều trong món xào, luộc, hoặc nấu canh.</p>
      <h6>Giá trị dinh dưỡng</h6>
      <ul>
        <li>Giàu vitamin A, C, K, canxi và chất chống oxy hóa.</li>
        <li>Ít calo, phù hợp với chế độ ăn thanh đạm và giảm cân.</li>
      </ul>
      <h6>Mẹo chọn</h6>
      <ul>
        <li>Lá xanh tươi, thân trắng, không úa hoặc chảy nhớt.</li>
      </ul>
      <h6>Bảo quản</h6>
      <ul>
        <li>Bọc kín bằng màng bọc thực phẩm, để ngăn mát 2–3 ngày.</li>
      </ul>
      <h6>Gợi ý món ngon</h6>
      <ul>
        <li>Cải thìa xào tỏi, nấu canh thịt bằm hoặc hấp hải sản.</li>
      </ul>
    `
  },
  3: {
    title: 'Nấm đùi gà',
    image: '../images/nam/namduiga.jpg',
    price: '20.000đ',
    rating: 5,
    reviews: 23,
    description: 'Giòn ngon và dễ chế biến, hương vị thơm nhẹ.',
    code: 'PC003',
    category: 'Nấm',
    stock: 'Còn hàng',
    longHtml: `
      <h6>Giới thiệu</h6>
      <p>Nấm đùi gà có thân dày, giòn, thơm nhẹ, thích hợp cho các món xào, nướng hoặc súp.</p>
      <h6>Giá trị dinh dưỡng</h6>
      <ul>
        <li>Cung cấp protein thực vật, chất xơ, vitamin nhóm B, D.</li>
        <li>Ít calo, giúp giảm cholesterol và tốt cho tiêu hóa.</li>
      </ul>
      <h6>Mẹo chọn</h6>
      <ul>
        <li>Nấm tươi, thân trắng, mũ nấm khô ráo, không nhớt.</li>
      </ul>
      <h6>Bảo quản</h6>
      <ul>
        <li>Bảo quản trong túi giấy hoặc hộp kín, ngăn mát tủ lạnh 3–5 ngày.</li>
      </ul>
      <h6>Gợi ý món ngon</h6>
      <ul>
        <li>Nấm đùi gà xào bơ tỏi, nướng muối ớt, lẩu nấm chay.</li>
      </ul>
    `
  },
  4: {
    title: 'Bưởi 5 roi',
    image: '../images/traicay/traibuoi.jpg',
    price: '60.000đ',
    rating: 4.5,
    reviews: 15,
    description: 'Ngọt thanh, nhiều nước, không hạt.',
    code: 'PC004',
    category: 'Trái cây',
    stock: 'Còn hàng',
    longHtml: `
      <h6>Giới thiệu</h6>
      <p>Bưởi 5 Roi nổi tiếng với vị ngọt thanh, tép mọng nước và ít hạt, được trồng nhiều ở Vĩnh Long.</p>
      <h6>Giá trị dinh dưỡng</h6>
      <ul>
        <li>Vitamin C, kali, chất xơ giúp đẹp da, hỗ trợ tiêu hóa.</li>
        <li>Ít calo, phù hợp người giảm cân hoặc tiểu đường.</li>
      </ul>
      <h6>Mẹo chọn</h6>
      <ul>
        <li>Chọn quả nặng tay, vỏ vàng nhẵn, bóp nhẹ có tinh dầu.</li>
      </ul>
      <h6>Bảo quản</h6>
      <ul>
        <li>Để nơi thoáng mát 5–7 ngày, hoặc trong ngăn mát 10 ngày.</li>
      </ul>
      <h6>Gợi ý món ngon</h6>
      <ul>
        <li>Gỏi bưởi tôm thịt, nước ép bưởi, ăn tráng miệng sau bữa chính.</li>
      </ul>
    `
  },
  5: {
    title: 'Trái cam',
    image: '../images/traicay/traicam.jpg',
    price: '10.000đ',
    rating: 5,
    reviews: 8,
    description: 'Cam mọng nước, giàu vitamin C, tốt cho miễn dịch.',
    code: 'PC005',
    category: 'Trái cây',
    stock: 'Còn hàng',
    longHtml: `
      <h6>Giới thiệu</h6>
      <p>Cam tươi chín mọng, ngọt dịu, hương thơm đặc trưng, là nguồn vitamin C dồi dào.</p>
      <h6>Giá trị dinh dưỡng</h6>
      <ul>
        <li>Vitamin C, folate, chất chống oxy hóa, giúp tăng đề kháng.</li>
        <li>Tốt cho da và tim mạch.</li>
      </ul>
      <h6>Bảo quản</h6>
      <ul>
        <li>Để nơi thoáng mát hoặc ngăn mát tủ lạnh 5–7 ngày.</li>
      </ul>
      <h6>Gợi ý món ngon</h6>
      <ul>
        <li>Nước cam tươi, salad cam, bánh cam mật ong.</li>
      </ul>
    `
  },
  6: {
    title: 'Dâu tây đông lạnh',
    image: '../images/donglanh/dautaydl.jpg',
    price: '70.000đ',
    rating: 4.5,
    reviews: 15,
    description: 'Ngon hơn khi ăn với sữa chua hoặc mix sinh tố.',
    code: 'PC006',
    category: 'Trái cây đông lạnh',
    stock: 'Còn hàng',
    longHtml: `
      <h6>Giới thiệu</h6>
      <p>Dâu tây đông lạnh giữ nguyên hương vị và màu sắc tự nhiên, phù hợp làm sinh tố, kem, bánh.</p>
      <h6>Giá trị dinh dưỡng</h6>
      <ul>
        <li>Vitamin C, mangan, chất xơ và chất chống oxy hóa.</li>
      </ul>
      <h6>Cách dùng</h6>
      <ul>
        <li>Dùng trực tiếp hoặc xay làm smoothie, topping yogurt.</li>
      </ul>
      <h6>Bảo quản</h6>
      <ul>
        <li>Ngăn đá -18°C; không cấp đông lại sau khi rã hoàn toàn.</li>
      </ul>
      <h6>Gợi ý món</h6>
      <ul>
        <li>Sinh tố dâu, panna cotta, bánh mousse dâu.</li>
      </ul>
    `
  },
    7: {
      title: 'Bí đỏ',
      image: '../images/cuqua/bido.jpg',
      price: '25.000đ',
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
    8: {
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
    9: {
      title: 'Mâm xôi đông lạnh',
      image: '../images/donglanh/mamxoidl.png',
      price: '45.000đ',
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
    }
  };

  gridViewBtn.addEventListener('click', () => {
    gridViewBtn.classList.add('active');
    listViewBtn.classList.remove('active');
    gridView.classList.remove('d-none');
    listView.classList.add('d-none');
  });

  listViewBtn.addEventListener('click', () => {
    listViewBtn.classList.add('active');
    gridViewBtn.classList.remove('active');
    listView.classList.remove('d-none');
    gridView.classList.add('d-none');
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
            <div class="product-thumb position-relative">
              <img src="${product.image}" class="img-fluid" alt="${product.title}">
              <div class="product-overlay">
                <button class="btn btn-outline-light quick-view" data-id="${id}">
                  <i class="fas fa-eye me-2"></i> Xem nhanh
                </button>
                <button class="btn btn-success add-to-cart" data-id="${id}">
                  <i class="fas fa-shopping-cart me-2"></i> Thêm giỏ
                </button>
                <a href="giohang.html" class="btn btn-success text-white text-decoration-none">
                  <i class="fas fa-info-circle me-2"></i> Mua
                </a>
              </div>
            </div>
            <div class="product-details mt-3">
              <h4 class="product-title">${product.title}</h4>
              <div class="product-price text-success fw-bold">${product.price}</div>
              <div class="product-rating">
                ${getRatingStars(product.rating)} <span>(${product.reviews})</span>
              </div>
            </div>
          </div>
        </div>
      `;

      listHTML += `
        <div class="product-item d-flex align-items-center mb-4">
          <div class="product-thumb me-3" style="width: 180px;">
            <img src="${product.image}" class="img-fluid rounded-3" alt="${product.title}">
          </div>
          <div class="product-details flex-grow-1">
            <h5 class="fw-bold">${product.title}</h5>
            <div class="product-price mb-2 text-success fw-bold">${product.price}</div>
            <div class="product-rating mb-2">${getRatingStars(product.rating)} (${product.reviews} đánh giá)</div>
            <p class="text-muted small">${product.description}</p>
            <button class="btn btn-outline-success me-2 quick-view" data-id="${id}">
              <i class="fas fa-eye me-1"></i> Xem nhanh
            </button>
            <button class="btn btn-success me-2 add-to-cart" data-id="${id}">
              <i class="fas fa-shopping-cart me-1"></i> Thêm giỏ
            </button>
          </div>
        </div>
      `;
    });

    const centerModals = ['#infoModal', '#fruitModal'];

    centerModals.forEach(selector => {
      const modalEl = document.querySelector(selector);
      if (!modalEl) return;

      const modal = new bootstrap.Modal(modalEl);
      document.querySelectorAll(`[data-bs-target="${selector}"]`).forEach(btn => {
        btn.addEventListener('click', function () {
          modal.show();

          setTimeout(() => {
            const dialog = modalEl.querySelector('.modal-dialog');
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const viewportHeight = window.innerHeight;
            const modalHeight = dialog.offsetHeight;
            const topPosition = scrollTop + (viewportHeight / 2) - (modalHeight / 2);

            dialog.style.top = `${Math.max(topPosition, 40)}px`; 
          }, 200);
        });
      });
    });

    productsGrid.innerHTML = gridHTML;
    productsList.innerHTML = listHTML;
    attachEventListeners();
  }

  function attachEventListeners() {
    document.querySelectorAll('.quick-view').forEach(button => {
      button.addEventListener('click', function () {
        const productId = this.getAttribute('data-id');
        const product = products[productId];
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
    
    document.querySelectorAll('.quick-view').forEach(button => {
  button.addEventListener('click', function () {
    const productId = this.getAttribute('data-id');
    const product = products[productId];
    if (!product) return;
    
    quickViewImage.src = product.image;
    quickViewTitle.textContent = product.title;
    quickViewPrice.innerHTML = `<span class="current-price">${product.price}</span>`;
    quickViewRating.innerHTML = `${getRatingStars(product.rating)} <span>(${product.reviews} đánh giá)</span>`;
    quickViewDescription.textContent = product.description;
    productCode.textContent = product.code;
    productCategory.textContent = product.category;
    productStock.textContent = product.stock;

    quickViewModal.show();

    setTimeout(() => {
      const modalEl = document.getElementById('quickViewModal');
      const dialog = modalEl.querySelector('.modal-dialog');
      if (!dialog) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const viewportHeight = window.innerHeight;
      const modalHeight = dialog.offsetHeight;
      const topPosition = scrollTop + (viewportHeight / 2) - (modalHeight / 2);

      dialog.style.position = 'absolute';
      dialog.style.top = `${Math.max(topPosition, 40)}px`; 
      dialog.style.left = '50%';
      dialog.style.transform = 'translateX(-50%)';
      dialog.style.margin = '0';
    }, 200);
  });
});


    const quickViewModalEl = document.getElementById('quickViewModal');
    const quickViewModal = new bootstrap.Modal(quickViewModalEl);

    
    productsGrid.innerHTML = gridHTML;
    productsList.innerHTML = listHTML;

    document.querySelectorAll('.add-to-cart').forEach(button => {
      button.addEventListener('click', function () {
        cartItems++;
        cartCount.textContent = cartItems;
        const alert = document.createElement('div');
        alert.className = 'position-fixed top-0 end-0 p-3';
        alert.innerHTML = `
          <div class="alert alert-success alert-dismissible fade show shadow" role="alert">
            <strong>Thành công!</strong> Sản phẩm đã được thêm vào giỏ hàng.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Đóng"></button>
          </div>`;
        document.body.appendChild(alert);
        setTimeout(() => alert.remove(), 3000);
      });
    });
  }

  function getRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let html = '';
    for (let i = 0; i < fullStars; i++) html += '<i class="fas fa-star text-warning"></i>';
    if (halfStar) html += '<i class="fas fa-star-half-alt text-warning"></i>';
    for (let i = fullStars + halfStar; i < 5; i++) html += '<i class="far fa-star text-warning"></i>';
    return html;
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