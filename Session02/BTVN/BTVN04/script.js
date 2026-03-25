let nameBook = prompt("Nhập tên sách");
let bookGA = prompt("Tên người mượn");
let bookLike = Number(prompt("Mức độ yêu thích (từ 1 đến 5)"));

switch (bookLike) {
    case 1:
        console.log("Sách này bạn có thể cân nhắc mượn lại sau");
        break;
    case 2:
        console.log("Sách này bạn có thể cân nhắc mượn lại sau");
        break;
    case 3:
        console.log("Sách này khá ổn, có thể mượn");
        break;
    case 4:
        console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
        break;
    case 5: 
        console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
        break;
    default:
        console.log("Bạn chỉ có thể chọn mức độ yêu thích từ 1 đến 5");
        break;
}