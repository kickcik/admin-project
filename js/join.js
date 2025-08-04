const form = document.getElementById('form')

form.addEventListener('submit', function(e){
  e.preventDefault() // submit으로 인한 페이지 새로고침 차단

  const user = {
    id: e.target.id.value,
    name: e.target.name.value,
    phone: e.target.phone.value,
    position: e.target.position.value,
    gender: e.target.gender.value,
    email: e.target.email.value
  };

  let user_pw1 = e.target.pw1.value
  let user_pw2 = e.target.pw2.value
  
  const idRegex = /^[a-zA-Z][a-zA-Z0-9_]{5,19}$/;
  const pwRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+=-]).{8,20}$/;
  const phRegex = /^(01[016789]\d{3,4}\d{4}|01[016789]-\d{3,4}-\d{4})$/;

  const idError = document.getElementById("id-error");
  if (!idRegex.test(user.id)) {
    idError.textContent = "6~20자의 영문자로 시작하고 숫자와 _만 사용 가능합니다.";
    return;
  } else {
    idError.textContent = "";
  }

  const pw1Error = document.getElementById("pw1-error");
  if (!pwRegex.test(user_pw1)) {
    pw1Error.textContent = "비밀번호는 8~20자이며, 영문자, 숫자, 특수문자를 포함해야 합니다.";
    return;
  } else {
    pw1Error.textContent = "";
  }

  const pw2Error = document.getElementById("pw2-error");
  if (user_pw1 !== user_pw2) {
    pw2Error.textContent = "비밀번호가 일치하지 않습니다.";
    return;
  } else {
    pw2Error.textContent = "";
  }

  if (user_pw1 === user.id) {
    idError.textContent = "비밀번호는 아이디와 같을 수 없습니다.";
    pw1Error.textContent = "비밀번호는 아이디와 같을 수 없습니다.";
    return;
  } else {
    idError.textContent = "";
    pw1Error.textContent = "";
  }
  
  
  const phError = document.getElementById("ph-error");
  if (!phRegex.test(user.phone)) {
    phError.textContent = "올바른 전화번호 예시: 01012345678 또는 010-1234-5678";
    return;
  } else {
    phError.textContent = "";
  }


  alert(
    `${user.name}님, 환영합니다! 🎉\n` +
    `회원가입 시 입력하신 정보입니다.\n\n` +
    `아이디: ${user.id}\n` +
    `이름: ${user.name}\n` +
    `전화번호: ${user.phone}\n` +
    `원하는 직무: ${user.position}\n` +
    `성별: ${user.gender}\n` +
    `이메일: ${user.email}`
  );

  // localStorage에 딕셔너리 형태로 저장 (JSON 문자열로 변환해서 저장됨)
  localStorage.setItem("userInfo", JSON.stringify(user));

  // 다른 페이지로 이동
  location.href = "http://127.0.0.1:5500/inner_html/result.html";
})

// 다크모드
const toggle = document.getElementById('darkModeToggle');

window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    toggle.checked = true;
  }
});

toggle.addEventListener('change', () => {
  if (toggle.checked) {
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  } else {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
    }
  }
)
