import { useEffect, useState } from "react";
import API from "../api/axiosconfig";

function Books() {
  const [books, setBooks] = useState([]);

  const [book, setBook] = useState({
    title: "",
    author: "",
    price: "",
  });

  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = () => {
    API.get("/books")
      .then((response) => {
        setBooks(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const saveBook = (e) => {
    e.preventDefault();

    if (!book.title.trim()) {
      setError("Please fill Book Title");
      return;
    }

    if (!book.author.trim()) {
      setError("Please fill Author");
      return;
    }

    if (!book.price) {
      setError("Please fill Price");
      return;
    }

    if (Number(book.price) <= 0) {
      setError("Price must be greater than 0");
      return;
    }

    setError("");

    if (editId !== null) {
      API.put(`/books/${editId}`, book)
        .then(() => {
          alert("Book Updated Successfully");

          setBook({
            title: "",
            author: "",
            price: "",
          });

          setEditId(null);
          getBooks();
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      API.post("/books", book)
        .then(() => {
          alert("Book Added Successfully");

          setBook({
            title: "",
            author: "",
            price: "",
          });

          getBooks();
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const editBook = (book) => {
    setBook({
      title: book.title,
      author: book.author,
      price: book.price,
    });

    setEditId(book.id);
    setError("");
  };

  const deleteBook = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      API.delete(`/books/${id}`)
        .then(() => {
          alert("Book Deleted Successfully");
          getBooks();
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  return (
    <div className="page-container">

      <h2>📖 Books Management</h2>

      <form onSubmit={saveBook}>

        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={book.price}
          onChange={handleChange}
        />

        {error && (
          <p className="form-error">
            ⚠️ {error}
          </p>
        )}

        <button type="submit">
          {editId !== null
            ? "✏️ Update Book"
            : "➕ Add Book"}
        </button>

      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>📖 Title</th>
            <th>✍️ Author</th>
            <th>💰 Price</th>
            <th>⚙️ Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id}>

              <td>{book.id}</td>

              <td>{book.title}</td>

              <td>{book.author}</td>

              <td>₹{book.price}</td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => editBook(book)}
                >
                  ✏️ Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteBook(book.id)}
                >
                  🗑️ Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Books;