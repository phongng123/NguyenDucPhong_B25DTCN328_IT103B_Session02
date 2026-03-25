let bookName = prompt("Nhập tên sách");
let bookStatus = prompt("Nhập trạng thái sách (có sẵn hoặc đã mượn)");
let yearPublish = Number(prompt("Nhập năm xuất bản"));

let bookYear = 2026 - yearPublish;
if (bookStatus == "có sẵn" && bookYear <= 5 ) {
    console.log("Sách này mới và có sẵn để mượn");
} else if (bookStatus == "đã mượn" && bookYear <= 10) {
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
} else if (bookStatus == "đã mượn" && bookYear > 10) {
    console.log("Sách này đã mượn và khá cũ");
} else if (bookStatus == "có sẵn" && bookYear > 5) {
    console.log("Sách này có sẵn nhưng đã lâu năm");
}
