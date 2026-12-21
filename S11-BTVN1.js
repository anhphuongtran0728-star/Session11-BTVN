let year = Number(prompt("Nhập số năm cần xác định"));

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  alert("Năm nhuận");
} else {
  alert("Không phải năm nhuận");
}