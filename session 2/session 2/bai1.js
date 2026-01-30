let tenSach = prompt("Nhập tên sách:");
let tacGia = prompt("Nhập tên tác giả:");
let namXuatBan = parseInt(prompt("Nhập năm xuất bản:"), 10);

let namHienTai = new Date().getFullYear();
if (namXuatBan === namHienTai) {
    console.log("Đây là sách mới!");
} else if (namXuatBan >= namHienTai - 5) {
    console.log("Sách khá mới");
} else {
    console.log("Sách đã cũ");
}
console.log("Thông tin cuốn sách:");
console.log("Tên sách: " + tenSach);
console.log("Tác giả: " + tacGia);
console.log("Năm xuất bản: " + namXuatBan);
