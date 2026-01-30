let tenSach = prompt("Nhập tên sách:");
let trangThai = prompt("Nhập trạng thái sách (có sẵn/đã mượn):");
let namXuatBan = parseInt(prompt("Nhập năm xuất bản:"), 10);
trangThai = trangThai.trim().toLowerCase();
let namHienTai = new Date().getFullYear();
if (trangThai === "có sẵn") {
    if (namXuatBan >= namHienTai - 5) {
        console.log("Sách này mới và có sẵn để mượn");
    } else {
        console.log("Sách này có sẵn nhưng đã lâu năm");
    }
} else if (trangThai === "đã mượn") {
    if (namXuatBan >= namHienTai - 10) {
        console.log("Sách này đã mượn nhưng mới, có thể mượn lại sau");
    } else {
        console.log("Sách này đã mượn và khá cũ");
    }
} else {
    console.log("Trạng thái sách không hợp lệ");
}
console.log("Thông tin cuốn sách:");
console.log("Tên sách: " + tenSach);
console.log("Trạng thái: " + trangThai);
console.log("Năm xuất bản: " + namXuatBan);
