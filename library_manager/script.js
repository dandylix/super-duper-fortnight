function addBook() {

const bookName = document.getElementById("bookName").value;

const returmDate = document.getElementById("returnDate").value;

const booklist = document.getElementById("booklist");

booklist.innerHTML +=`
<P>
📖 ${bookName}
返却日:${returmDate}
</p>
`}