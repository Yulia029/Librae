const params = new URLSearchParams(window.location.search);
const authorId = parseInt(params.get("id"));
const author = authors.find(a => a.id === authorId);

document.addEventListener("DOMContentLoaded", function () {

    updateCartBadge();

    if (!author) {
        document.body.innerHTML = "<h2 style='text-align:center;padding:60px;color:#721C24'>Author tidak ditemukan</h2>";
        return;
    }

    document.getElementById("authorImg").src = author.imgFull;
    document.getElementById("authorFullName").innerText = author.fullName;
    document.getElementById("authorDesc").innerText = author.desc;
    document.getElementById("authorBio").innerText = author.bio;
    document.getElementById("authorBorn").innerText = author.born;
    document.getElementById("authorBornPlace").innerText = author.bornPlace;

    if (author.died) {
        document.getElementById("authorDied").innerText = author.died;
        document.getElementById("authorDiedPlace").innerText = author.diedPlace;
    } else {
        document.getElementById("diedSection").style.display = "none";
    }

    let authorBooks = [];

    if (author.bookId !== null) {
        const found = books.find(b => b.id === author.bookId);
        if (found) authorBooks.push(found);
    }

    books.forEach(b => {
        const alreadyAdded = authorBooks.find(x => x.id === b.id);
        if (!alreadyAdded) {
            const firstName = author.name.split(" ")[0].toLowerCase();
            if (b.author.toLowerCase().includes(firstName)) {
                authorBooks.push(b);
            }
        }
    });

    const section = document.getElementById("authorBooksSection");
    const slider = document.getElementById("authorBooksSlider");

    if (authorBooks.length > 0) {
        section.style.display = "block";
        slider.innerHTML = "";

        authorBooks.forEach(book => {
            slider.innerHTML += `
                <a href="detail.html?id=${book.id}" class="author-book-card">
                    <div class="author-book-img-wrap">
                        <img src="${book.img}" class="author-book-img">
                    </div>
                    <div class="author-book-info">
                        <small>${author.fullName}</small>
                        <h6>${book.title}</h6>
                    </div>
                </a>
            `;
        });
    } else {
        section.style.display = "none";
    }

});

authorBooks.forEach(book => {
    slider.innerHTML += `
        <a href="detail.html?id=${book.id}&from=author&authorId=${authorId}" class="author-book-card">
            <div class="author-book-img-wrap">
                <img src="${book.img}" class="author-book-img">
            </div>
            <div class="author-book-info">
                <small>${author.fullName}</small>
                <h6>${book.title}</h6>
            </div>
        </a>
    `;
});