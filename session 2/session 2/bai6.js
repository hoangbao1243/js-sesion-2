let tenSach = prompt("Nhập tên sách:");
let tenNguoiMuon = prompt("Nhập tên người mượn:");
let trangThai = prompt("Nhập tình trạng sách (có sẵn/đã mượn/không có sẵn):");
let soNgayMuon = parseInt(prompt("Nhập số ngày mượn:"), 10);
let coTheThuVien = prompt("Bạn có thẻ thư viện không? (có/không):");
trangThai = trangThai.trim().toLowerCase();
coTheThuVien = coTheThuVien.trim().toLowerCase();
if (trangThai === "có sẵn") {
    if (coTheThuVien === "có") {
        console.log(" có thể mượn sách này");
    } else {
        console.log(" cần có thẻ thư viện để mượn sách");
    }
} else if (trangThai === "đã mượn") {
    if (soNgayMuon < 30) {
        if (coTheThuVien === "có") {
            console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
        } else {
            console.log(" không thể mượn sách nếu không có thẻ thư viện");
        }
    } else {
        console.log("Thông tin không hợp lệ, vui lòng thử lại");
    }
} else if (trangThai === "không có sẵn") {
    console.log("Sách này hiện tại không có sẵn trong thư viện,  có thể đăng ký mượn sau");
} else {
    console.log("Thông tin không hợp lệ,  nhập lại");
}
console.log("Thông tin sách:");
console.log("Tên sách: " + tenSach);
console.log("Người mượn: " + tenNguoiMuon);
console.log("Tình trạng: " + trangThai);
console.log("Số ngày mượn: " + soNgayMuon);
console.log("Có thẻ thư viện: " + coTheThuVien);
