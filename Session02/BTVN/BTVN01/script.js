let nameBook = prompt("Nhập tên sách");
let author = prompt("Nhập tên tác giả");
let yearPublish = Number(prompt("Nhập năm xuất bản"));

let yearBook = 2026 - yearPublish;
if (yearBook < 1) {
    console.log("Đây là sách mới");
} else if (yearBook < 5) {
    console.log("Sách khá mới");
} else {
    console.log("Sách đã cũ");
}
