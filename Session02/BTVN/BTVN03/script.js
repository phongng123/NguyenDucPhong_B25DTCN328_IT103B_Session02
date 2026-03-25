let bookName = prompt("Nhập tên sách");
let categoryBook = prompt("Nhập thể loại sách");
let bookStatus = prompt("Nhâp tình trạng sách");

if (categoryBook == "Khoa học" || categoryBook == "Lịch sử") {
    console.log("Sách này có sẵn trong thư viện");
} else if (categoryBook == "Văn học" || categoryBook == "Truyện") {
    console.log("Sách này có thể đọc giải thích");   
} else {
    console.log("Sách đã được mượn");
}