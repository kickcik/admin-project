// 제품 데이터
const product_data = [
  { category: "상의", brand: 'Supreme', product: '슈프림 박스로고 후드티', price: '390,000' },
  { category: "하의", brand: 'DIESEL', product: '디젤 트랙 팬츠', price: '188,000' },
  { category: "신발", brand: 'Nike', product: '에어포스 1', price: '137,000' },
  { category: "패션잡화", brand: 'Music&Goods', product: '빵빵이 키링', price: '29,000' },
  // ...
];

// 제품 테이블에 데이터 추가
const product_data_Table = document.getElementById('product_data_Table');

// 초기 데이터 로딩
product_data.forEach((item) => {
  const row = product_data_Table.insertRow();
  row.insertCell(0).innerHTML = item.category;
  row.insertCell(1).innerHTML = item.brand;
  row.insertCell(2).innerHTML = item.product;
  row.insertCell(3).innerHTML = item.price;
});

// 시계 생성
function updateClock(){
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const day = now.getDay()
  const hour = now.getHours()
  const minute = now.getMinutes()
  const second = now.getSeconds()

  const clockElement = document.getElementById('clock')
  clockElement.textContent = `${year}년${month}월${day}일 ${hour}시${minute}분${second}초`
}

setInterval(updateClock, 1000);
updateClock(); // 초기 한 번 실행


// 페이지네이션 생성
const currentPage = 1;
const totalPages = 3; // 총 페이지 수

function renderPagination(current) {
  const container = document.getElementById("pagination");
  container.innerHTML = "";

  // Previous 버튼
  const prev = document.createElement("button");
  prev.textContent = "Previous";
  prev.disabled = current === 1;
  prev.classList.add("btn", "btn-success", "rounded", "fw-bold");
  container.appendChild(prev);

  // 페이지 숫자 버튼
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === current) {
      btn.style.fontWeight = "bold";
    }
    btn.classList.add("btn", "btn-success", "rounded", "fw-bold");
    container.appendChild(btn);
  }

  // Next 버튼
  const next = document.createElement("button");
  next.textContent = "Next";
  next.disabled = current === totalPages;
  next.classList.add("btn", "btn-success", "rounded", "fw-bold");
  container.appendChild(next);
}

renderPagination(currentPage);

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
});
