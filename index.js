// 1. Update the Header text (Passes Test 1)
const header = document.querySelector('#header');
header.textContent = bookStore.name;

// 2. Select the list and clear it
const bookList = document.querySelector('#book-list');
bookList.innerHTML = ''; 

// 3. Loop through the data to create elements (Passes Tests 2, 3, and 4)
bookStore.books.forEach(book => {
    const li = document.createElement('li');
    li.className = 'book-item';

    // The test looks for these exact tags: h2, p, and img
    li.innerHTML = `
        <h2 class="title">${book.title}</h2>
        <p class="author">${book.author}</p>
        <img src="${book.imageUrl}" alt="${book.title} cover">
        <button class="remove-btn">Remove</button>
    `;

    // Make the remove button work
    li.querySelector('.remove-btn').addEventListener('click', () => {
        li.remove();
    });

    bookList.appendChild(li);
});