document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".auth-form");
  const msg = document.getElementById("form-message");

  // Hàm hiển thị lỗi
  function showError(id, message) {
    const err = document.getElementById(id);
    if (err) err.innerText = message;
  }

  // Hàm xóa lỗi
  function clearError(id) {
    const err = document.getElementById(id);
    if (err) err.innerText = "";
  }

  // Kiểm tra họ
function checkFirstname() {
    const val = document.getElementById("register-firstname").value.trim();
    const regex =/^[A-ZÀ-Ỹ][a-zà-ỹ]*(\s[A-ZÀ-Ỹ][a-zà-ỹ]*)*$/; 
    
    if (!val) {
        showError("error-firstname", "Vui lòng nhập họ.");
        return false;
    }

    if (!regex.test(val)) {
        showError("error-firstname", "Nhập họ sai. vui lòng nhập lại");
        return false;
    }

    clearError("error-firstname");
    return true;
}


  // Kiểm tra tên
  function checkLastname() {
      const val = document.getElementById("register-lastname").value.trim();
      const regex = /^[A-ZÀ-Ỹ][a-zà-ỹ]*(\s[A-ZÀ-Ỹ][a-zà-ỹ]*)*$/;

      if (!val) {
          showError("error-lastname", "Vui lòng nhập tên.");
          return false;
      }

      if (!regex.test(val)) {
          showError("error-lastname", "Nhập tên sai. vui lòng nhập lại");
          return false;
      }

      clearError("error-lastname");
      return true;
  }


  // Kiểm tra email
  function checkEmail() {
    const val = document.getElementById("register-email").value.trim();
    const regex = /^[^\s@]*\@[^\s@]*\.[^\s@]+$/;
    if (!val) {
      showError("error-email", "Vui lòng nhập email.");
      return false;
    }
    if (!regex.test(val)) {
      showError("error-email", "Email không hợp lệ.");
      return false;
    }
    clearError("error-email");
    return true;
  }

  // Kiểm tra số điện thoại
  function checkPhone() {
    const val = document.getElementById("register-phone").value.trim();
    const regex = /^0\d{9}$/;
    if (!val) {
      showError("error-phone", "Vui lòng nhập số điện thoại.");
      return false;
    }
    if (!regex.test(val)) {
      showError("error-phone", "Số điện thoại phải gồm 10 số và bắt đầu bằng 0.");
      return false;
    }
    clearError("error-phone");
    return true;
  }

  // Kiểm tra mật khẩu
  function checkPassword() {
    const val = document.getElementById("register-password").value.trim();
    if (val.length < 6) {
      showError("error-password", "Mật khẩu phải có ít nhất 6 ký tự.");
      return false;
    }
    clearError("error-password");
    return true;
  }

  // Kiểm tra xác nhận mật khẩu
  function checkConfirmPassword() {
    const pass = document.getElementById("register-password").value.trim();
    const confirm = document.getElementById("register-confirm-password").value.trim();
    if (confirm !== pass) {
      showError("error-confirm", "Mật khẩu xác nhận không khớp.");
      return false;
    }
    clearError("error-confirm");
    return true;
  }

  // Kiểm tra checkbox đồng ý điều khoản
  function checkAgree() {
    const checkbox = document.getElementById("agree-terms");
    if (!checkbox.checked) {
      msg.className = "text-danger fw-bold";
      msg.innerText = "Bạn phải đồng ý điều khoản trước khi đăng ký.";
      return false;
    }
    return true;
  }

  // Submit form
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    msg.innerText = "";

    const valid =
      checkFirstname() &
      checkLastname() &
      checkEmail() &
      checkPhone() &
      checkPassword() &
      checkConfirmPassword() &
      checkAgree();

    if (!valid) {
      msg.className = "text-danger fw-bold";
      msg.innerText = "Vui lòng kiểm tra lại thông tin.";
      return;
    }

    msg.className = "text-success fw-bold";
    msg.innerText = "Đăng ký thành công!";

    // Lưu user vào localStorage 
    const user = {
      firstname: document.getElementById("register-firstname").value.trim(),
      lastname: document.getElementById("register-lastname").value.trim(),
      email: document.getElementById("register-email").value.trim(),
      phone: document.getElementById("register-phone").value.trim(),
      password: document.getElementById("register-password").value.trim(),
    };

    localStorage.setItem("user", JSON.stringify(user));

    setTimeout(() => {
      window.location.href = "dangnhap.html";
    }, 1000);
  });

  // Cho phép gọi onkeyup từ HTML
  window.checkFirstname = checkFirstname;
  window.checkLastname = checkLastname;
  window.checkEmail = checkEmail;
  window.checkPhone = checkPhone;
  window.checkPassword = checkPassword;
  window.checkConfirmPassword = checkConfirmPassword;
  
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