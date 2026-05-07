const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));
const book = books.find(b => b.id === id);

document.addEventListener("DOMContentLoaded", function () {

    if (!book) {
        document.body.innerHTML = "<h2 style='text-align:center;padding:60px;color:#721C24'>Data buku tidak ditemukan</h2>";
        return;
    }

    document.getElementById("bookImg").src = book.img;
    document.getElementById("bookAuthor").innerText = book.author;
    document.getElementById("bookTitle").innerText = book.title;
    document.getElementById("bookPrice").innerText = book.price;
    document.getElementById("bookDesc").innerText = book.desc;

    document.getElementById("bookISBN").innerText = book.isbn;
    document.getElementById("bookLanguage").innerText = book.language;
    document.getElementById("bookPages").innerText = book.pages + " halaman";
    document.getElementById("bookWeight").innerText = book.weight || "0.30 kg";
    document.getElementById("bookWidth").innerText = book.width || "13.0 cm";
    document.getElementById("bookDate").innerText = book.date || book.year;

    updateCartBadge();

    const favoriteBtn = document.querySelector(".favorite");

if (isInWishlist(book.id)) {
    favoriteBtn.classList.add("active");
}

favoriteBtn.addEventListener("click", function () {
    const added = toggleWishlist(book);
    favoriteBtn.classList.toggle("active", added);
});

    const buyBtn = document.querySelector(".buy");
    const cartBtn = document.querySelector(".cart");

    buyBtn.addEventListener("mouseenter", function () {
        buyBtn.classList.add("active");
    });

    buyBtn.addEventListener("mouseleave", function () {
        buyBtn.classList.remove("active");
    });

    buyBtn.addEventListener("click", function () {
        window.location.href = `order.html?id=${book.id}`;
    });

    cartBtn.addEventListener("mouseenter", function () {
        cartBtn.classList.add("active");
    });

    cartBtn.addEventListener("mouseleave", function () {
        cartBtn.classList.remove("active");
    });

cartBtn.addEventListener("click", function () {
    addToCart(book);
    updateCartBadge();

    const originalText = cartBtn.innerText;
    cartBtn.innerText = "✓ ADDED";
    cartBtn.classList.add("added");

    setTimeout(() => {
        cartBtn.innerText = originalText;
        cartBtn.classList.remove("added");
    }, 1500);
});;

});

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById('modalReview');
    const openBtn = document.querySelector('.tulis-btn');
    const closeBtn = document.getElementById('modalClose');

    if (openBtn) {
        openBtn.addEventListener('click', function () {
            modal.style.display = 'flex';
            document.getElementById('modalBookImg').src = book.img;
            document.getElementById('modalBookTitle').innerText = book.title;
            document.getElementById('modalBookAuthor').innerText = book.author;
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            modal.style.display = 'none';
            resetModal();
        });
    }

    window.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            resetModal();
        }
    });

    let selectedRating = 0;
    const stars = document.querySelectorAll('.rating-input i');

    stars.forEach(star => {
        star.addEventListener('click', function () {
            selectedRating = this.dataset.rating;

            stars.forEach(s => {
                s.classList.remove('active');
                s.classList.add('bxs-star');
            });

            for (let i = 1; i <= selectedRating; i++) {
                document.querySelector(`[data-rating="${i}"]`).classList.add('active');
            }
        });
    });

    function resetModal() {
        selectedRating = 0;
        stars.forEach(s => {
            s.classList.remove('active');
            s.classList.add('bxs-star');
        });
        document.getElementById('reviewText').value = '';
    }

    const submitBtn = document.querySelector('.submit-review');
    if (submitBtn) {
        submitBtn.addEventListener('click', function () {
            const reviewText = document.getElementById('reviewText').value;

            if (selectedRating === 0) {
                alert('Pilih rating bintang terlebih dahulu!');
                return;
            }

            if (reviewText.trim() === '') {
                alert('Tulis review terlebih dahulu!');
                return;
            }

            const reviewList = document.getElementById("reviewList");
            const newReview = document.createElement("div");
            newReview.classList.add("review-item");

            newReview.innerHTML = `
                <div class="review-card">
                    <div class="review-header">
                        <strong>YuliaNarefa</strong>
                        <div class="stars">
                            ${"★".repeat(selectedRating)}
                        </div>
                    </div>
                    <p>${reviewText}</p>
                </div>
            `;

            reviewList.prepend(newReview);

            let totalRating = parseInt(selectedRating);
            let totalReview = 1;
            const average = (totalRating / totalReview).toFixed(1);

            document.querySelector(".score").innerText = average;
            document.querySelector(".review-count").innerText = totalReview + " Ulasan";

            modal.style.display = 'none';
            resetModal();
        });
    }

});