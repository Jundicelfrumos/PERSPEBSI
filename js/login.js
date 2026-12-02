(function () {
  "use strict";

  var form = document.getElementById("loginForm");
  if (!form) return;

  var email = document.getElementById("email");
  var password = document.getElementById("password");
  var toggle = document.getElementById("togglePassword");
  var error = document.getElementById("loginError");

  /* Tampilkan / sembunyikan kata sandi */
  if (toggle && password) {
    toggle.addEventListener("click", function () {
      var show = password.type === "password";
      password.type = show ? "text" : "password";
      toggle.setAttribute("aria-pressed", String(show));
      toggle.setAttribute(
        "aria-label",
        show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
      );
    });
  }

  function showError(msg) {
    if (!error) return;
    error.textContent = msg;
    error.hidden = false;
  }
  function clearError() {
    if (!error) return;
    error.textContent = "";
    error.hidden = true;
  }

  /* Tombol Login Diagnosis (jalur masuk alternatif) */
  var diagBtn = document.getElementById("loginDiagnosis");
  if (diagBtn) {
    diagBtn.addEventListener("click", function () {
      clearError();
      window.location.href = "index.html";
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearError();

    if (!email.value.trim()) {
      showError("Email wajib diisi.");
      email.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError("Format email tidak valid.");
      email.focus();
      return;
    }
    if (!password.value) {
      showError("Kata sandi wajib diisi.");
      password.focus();
      return;
    }
    if (password.value.length < 6) {
      showError("Kata sandi minimal 6 karakter.");
      password.focus();
      return;
    }

    /* Placeholder: belum terhubung ke backend.
       Ganti dengan fetch() ke endpoint login saat API siap. */
    var btn = form.querySelector(".auth__submit");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Memproses...";
    }
    showError("Login demo: autentikasi belum terhubung ke server.");
    setTimeout(function () {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "Masuk";
      }
    }, 1200);
  });
})();
