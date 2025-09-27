let myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID()
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;

}


function addBookToLibrary(title, author, pages, read) {
  // 1. Book constructor'ını kullanarak yeni bir kitap nesnesi oluştur.
  const newBook = new Book(title, author, pages, read);

  // 2. Oluşturduğun bu yeni kitabı myLibrary dizisine ekle.
  myLibrary.push(newBook);
}

addBookToLibrary('Yüzüklerin Efendisi', 'J.R.R. Tolkien', 1000, true);
addBookToLibrary('Dune', 'Frank Herbert', 800, false);

// Bakalım myLibrary dizisinin içinde ne var?

function displayBooks() {
  // 1. ADIM: ÖNCE EKRANI TEMİZLE
  // HTML'de oluşturduğun konteyneri seç
  const libraryContainer = document.getElementById('library-container');
  // Konteynerin içini tamamen boşalt. Bu, kitapları tekrar tekrar eklemeyi önler.
  libraryContainer.innerHTML = '';

  // 2. ADIM: myLibrary DİZİSİNİ DÖNGÜYE AL
  myLibrary.forEach(book => {
    // 'book' değişkeni, dizideki her bir kitap nesnesini sırayla temsil eder.
    // Şimdi her bir 'book' için bir kart oluşturalım.

    // 3. ADIM: KART OLUŞTUR VE EKLE
    // Yeni bir <div> elemanı oluştur (bu bizim kartımız olacak)
    const bookCard = document.createElement('div');
    bookCard.classList.add('book-card'); // CSS ile stil vermek için bir class ekleyelim.

    // ÖNEMLİ: Kartı, kitaba özgü ID ile işaretle.
    // Bu, gelecekte 'Sil' butonu eklediğinde hayatını kurtaracak.
    bookCard.dataset.bookId = book.id; 

    // Kartın içeriğini kitabın bilgileriyle doldur.
    // Template literals (`) kullanmak burada çok işe yarar.
// displayBooks fonksiyonu içindeki satırı şu şekilde değiştir:
    bookCard.innerHTML = `
    <h3>${book.title}</h3>
    <p>by ${book.author}</p>
    <p>${book.pages} pages</p>
    <p>Status: ${book.read ? 'Read' : 'Not Read Yet'}</p>
    <button class="remove-btn">Sil</button> 
    `;

    // Oluşturduğun kartı HTML'deki konteynerin içine ekle.
    libraryContainer.appendChild(bookCard);
  });
}
displayBooks();

const addNewBookBtn = document.getElementById('add-new-book-btn');
const newBookDialog = document.getElementById('new-book-dialog');
const newBookForm = document.getElementById('new-book-form');

addNewBookBtn.addEventListener('click', () => {
  newBookDialog.showModal(); // Dialog'u açar
});

newBookForm.addEventListener('submit', (event) => {
  // 1. Sayfanın yeniden yüklenmesini engelle!
  event.preventDefault(); 

  // 2. Formdaki verileri al
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  const read = document.getElementById('read').checked; // checkbox için .checked kullanılır

  // 3. Bu verilerle kütüphaneye yeni kitabı ekle
  addBookToLibrary(title, author, pages, read);

  // 4. Ekranda yeni kitabı göstermek için listeyi güncelle
  displayBooks();

  // 5. Formu kapat ve temizle
  newBookDialog.close();
  newBookForm.reset();
});



const libraryContainer = document.getElementById('library-container');

libraryContainer.addEventListener('click', (event) => {
  // Tıklanan elemanın "remove-btn" class'ına sahip olup olmadığını kontrol et
  if (event.target.classList.contains('remove-btn')) {
    // Tıklanan butonun ait olduğu kartın ID'sini al
    const bookIdToRemove = event.target.closest('.book-card').dataset.bookId;
    
    // myLibrary dizisinden o ID'ye sahip kitabı çıkar (filter en temiz yoldur)
    myLibrary = myLibrary.filter(book => book.id !== bookIdToRemove);
    
    // Ekranı güncelleyerek kitabın kaybolmasını sağla
    displayBooks();
  }
});