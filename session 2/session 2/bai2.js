let soLuongSach = parseInt(prompt("Nhập số lượng sách trong thư viện:"), 10);
if (soLuongSach < 10) {
    console.log("Thư viện có ít sách");
} else if (soLuongSach >= 10 && soLuongSach <= 20) {
    console.log("Thư viện có số lượng sách vừa đủ");
} else if (soLuongSach > 20) {
    console.log("Thư viện có nhiều sách");
} else {
    console.log("Giá trị nhập không hợp lệ");
}
