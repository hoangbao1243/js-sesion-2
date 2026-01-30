let tenSach = prompt("Nhập tên sách:");
let theLoai = prompt("Nhập thể loại sách (Khoa học, Lịch sử, Văn học, Truyện):");
let tinhTrang = prompt("Nhập tình trạng sách (có sẵn/đã mượn):");
theLoai = theLoai.trim().toLowerCase();
tinhTrang = tinhTrang.trim().toLowerCase();
if (theLoai === "khoa học" || theLoai === "lịch sử") {
    if (tinhTrang === "có sẵn") {
        console.log("Sách này có sẵn trong thư viện");
    } else if (tinhTrang === "đã mượn") {
        console.log("Sách đã được mượn");
    } else {
        console.log("Tình trạng sách không hợp lệ");
    }
} else if (theLoai === "văn học" || theLoai === "truyện") {
    console.log("Sách này có thể đọc giải trí");
} else {
    console.log("Thể loại sách không xác định");
}
console.log("Thông tin cuốn sách:");
console.log("Tên sách: " + tenSach);
console.log("Thể loại: " + theLoai);
console.log("Tình trạng: " + tinhTrang);
