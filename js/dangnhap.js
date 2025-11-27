document.addEventListener('DOMContentLoaded', function() {

  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.closest('.input-group').querySelector('input');
      const icon = this.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
      }
    });
  });
  const loginForm = document.querySelector('.auth-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value.trim();

      const storedUser = JSON.parse(localStorage.getItem('user'));

      if (!storedUser || storedUser.email !== email || storedUser.password !== password) {
        alert('Email hoặc mật khẩu không đúng!');
        return;
      }

      localStorage.setItem('userInfo', JSON.stringify(storedUser));
      alert('Đăng nhập thành công!');

      window.location.href = 'trangchu.html';
    });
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
