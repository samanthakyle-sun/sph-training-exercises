/* Exercise 03 – MySQL: Library Management System */

-- 1. Database Setup
CREATE DATABASE IF NOT EXISTS library_db; 

USE library_db;

-- 2. Tables 
CREATE TABLE authors (
  author_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(80) NOT NULL,
  last_name  VARCHAR(80) NOT NULL,
  birth_year SMALLINT NULL
) ENGINE=InnoDB;

CREATE TABLE books (
  book_id INT AUTO_INCREMENT PRIMARY KEY,
  author_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  isbn VARCHAR(20) UNIQUE NULL,
  published_year SMALLINT NULL,
  copies_total INT NOT NULL DEFAULT 1,
  copies_available INT NOT NULL DEFAULT 1,
  CONSTRAINT fk_books_author
    FOREIGN KEY (author_id)
    REFERENCES authors(author_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE members (
  member_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(80) NOT NULL,
  last_name  VARCHAR(80) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  joined_at DATE NOT NULL
) ENGINE=InnoDB;

CREATE TABLE borrow_records (
  record_id INT AUTO_INCREMENT PRIMARY KEY,
  book_id INT NOT NULL,
  member_id INT NOT NULL,
  borrowed_at DATE NOT NULL,
  due_at DATE NOT NULL,
  returned_at DATE NULL,
  CONSTRAINT fk_borrow_book
    FOREIGN KEY (book_id)
    REFERENCES books(book_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT fk_borrow_member
    FOREIGN KEY (member_id)
    REFERENCES members(member_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE INDEX idx_books_author_id ON books(author_id);
CREATE INDEX idx_borrow_book_id ON borrow_records(book_id);
CREATE INDEX idx_borrow_member_id ON borrow_records(member_id);
CREATE INDEX idx_borrow_returned_at ON borrow_records(returned_at);

-- 3. Insert:
# Authors (3)
INSERT INTO authors (first_name, last_name, birth_year) VALUES
('George', 'Orwell', 1903),
('Jane', 'Austen', 1775),
('Haruki', 'Murakami', 1949);

# Books (5)
INSERT INTO books (author_id, title, isbn, published_year, copies_total, copies_available) VALUES
(1, '1984', '9780451524935', 1949, 3, 2),
(1, 'Animal Farm', '9780451526342', 1945, 2, 2),
(2, 'Pride and Prejudice', '9780141439518', 1813, 2, 1),
(2, 'Emma', '9780141439587', 1815, 1, 1),
(3, 'Norwegian Wood', '9780375704024', 1987, 2, 0);

# Members (4)
INSERT INTO members (first_name, last_name, email, joined_at) VALUES
('Alex', 'Cruz', 'alex.cruz@example.com', '2025-12-01'),
('Jamie', 'Reyes', 'jamie.reyes@example.com', '2025-12-03'),
('Taylor', 'Santos', 'taylor.santos@example.com', '2025-12-05'),
('Morgan', 'Dela Cruz', 'morgan.dc@example.com', '2025-12-06');

# Borrow records (4)
INSERT INTO borrow_records (book_id, member_id, borrowed_at, due_at, returned_at) VALUES
(1, 1, '2025-12-10', '2025-12-20', '2025-12-18'),
(3, 2, '2025-12-15', '2025-12-25', NULL),
(5, 3, '2025-12-12', '2025-12-22', NULL),
(2, 4, '2025-12-05', '2025-12-15', '2025-12-14');

-- 4. Queries
# Show all books with authors
SELECT
  b.book_id,
  b.title,
  CONCAT(a.first_name, ' ', a.last_name) AS author_name,
  b.published_year
FROM books b
JOIN authors a ON a.author_id = b.author_id
ORDER BY b.book_id;

# Show borrowed books (not returned)
SELECT
  br.record_id,
  b.title,
  CONCAT(a.first_name, ' ', a.last_name) AS author_name,
  CONCAT(m.first_name, ' ', m.last_name) AS member_name,
  br.borrowed_at,
  br.due_at
FROM borrow_records br
JOIN books b   ON b.book_id = br.book_id
JOIN authors a ON a.author_id = b.author_id
JOIN members m ON m.member_id = br.member_id
WHERE br.returned_at IS NULL
ORDER BY br.due_at;

# List members who borrowed from a specific author
SELECT DISTINCT
  m.member_id,
  CONCAT(m.first_name, ' ', m.last_name) AS member_name,
  m.email
FROM borrow_records br
JOIN books b   ON b.book_id = br.book_id
JOIN authors a ON a.author_id = b.author_id
JOIN members m ON m.member_id = br.member_id
WHERE a.last_name = 'Austen'
ORDER BY member_name;

# Count books per author
SELECT
  a.author_id,
  CONCAT(a.first_name, ' ', a.last_name) AS author_name,
  COUNT(b.book_id) AS book_count
FROM authors a
LEFT JOIN books b ON b.author_id = a.author_id
GROUP BY a.author_id, author_name
ORDER BY book_count DESC, author_name;

# Borrowing history for a specific member
SELECT
  br.record_id,
  b.title,
  CONCAT(a.first_name, ' ', a.last_name) AS author_name,
  br.borrowed_at,
  br.due_at,
  br.returned_at,
  CASE
    WHEN br.returned_at IS NULL THEN 'Not Returned'
    WHEN br.returned_at > br.due_at THEN 'Returned Late'
    ELSE 'Returned On Time'
  END AS status
FROM borrow_records br
JOIN books b   ON b.book_id = br.book_id
JOIN authors a ON a.author_id = b.author_id
WHERE br.member_id = 2
ORDER BY br.borrowed_at DESC;
