import { useEffect, useState } from "react";
import API from "../api/axiosconfig";

function Borrow() {
  const [borrows, setBorrows] = useState([]);
  const [members, setMembers] = useState([]);

  const [borrow, setBorrow] = useState({
    borrowerName: "",
    bookId: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    getBorrows();
    getMembers();
  }, []);

  const getBorrows = () => {
    API.get("/borrow")
      .then((response) => {
        setBorrows(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getMembers = () => {
    API.get("/members")
      .then((response) => {
        setMembers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleChange = (e) => {
    setBorrow({
      ...borrow,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const issueBook = (e) => {
    e.preventDefault();

    if (!borrow.borrowerName.trim()) {
      setError("Please fill Borrower Name");
      return;
    }

    const enteredName = borrow.borrowerName
      .trim()
      .toLowerCase();

    const registeredMember = members.find((member) => {
      const memberName = (
        member.name ||
        member.memberName ||
        ""
      )
        .trim()
        .toLowerCase();

      return memberName === enteredName;
    });

    if (!registeredMember) {
      setError(
        "Member not found. Please enter a registered member name."
      );
      return;
    }

    if (!borrow.bookId) {
      setError("Please fill Book ID");
      return;
    }

    if (Number(borrow.bookId) <= 0) {
      setError("Book ID must be greater than 0");
      return;
    }

    setError("");

    const actualMemberName =
      registeredMember.name ||
      registeredMember.memberName;

    API.post(`/borrow/issue/${borrow.bookId}`, {
      borrowerName: actualMemberName,
    })
      .then(() => {
        alert("Book Issued Successfully");

        setBorrow({
          borrowerName: "",
          bookId: "",
        });

        getBorrows();
      })
      .catch((error) => {
        console.log(error);

        if (error.response?.data) {
          setError(
            typeof error.response.data === "string"
              ? error.response.data
              : "Unable to issue book"
          );
        } else {
          setError("Unable to issue book");
        }
      });
  };

  const deleteBorrow = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this borrow record?"
      )
    ) {
      API.delete(`/borrow/${id}`)
        .then(() => {
          alert("Borrow Record Deleted Successfully");
          getBorrows();
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const returnBook = (id) => {
    API.put(`/borrow/return/${id}`)
      .then(() => {
        alert("Book Returned Successfully");
        getBorrows();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="page-container">

      <h2>🔄 Borrow Management</h2>

      <form
        onSubmit={issueBook}
        className="borrow-form"
      >

        <div className="borrow-input-group">

          <input
            type="text"
            name="borrowerName"
            placeholder="Borrower Name"
            value={borrow.borrowerName}
            onChange={handleChange}
          />

          <input
            type="number"
            name="bookId"
            placeholder="Book ID"
            value={borrow.bookId}
            onChange={handleChange}
          />

        </div>

        {error && (
          <p className="borrow-error">
            ⚠️ {error}
          </p>
        )}

        <button type="submit">
          📚 Issue Book
        </button>

      </form>

      <table className="borrow-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>👤 Borrower</th>
            <th>📖 Book</th>
            <th>📅 Issue Date</th>
            <th>📅 Return Date</th>
            <th>⚙️ Action</th>
          </tr>
        </thead>

        <tbody>

          {borrows.map((borrow) => (

            <tr key={borrow.id}>

              {/* Actual database ID */}
              <td>{borrow.id}</td>

              <td>{borrow.borrowerName}</td>

              <td>
                {borrow.book?.title || "Unknown Book"}
              </td>

              <td>{borrow.issueDate}</td>

              <td>
                {borrow.returnDate
                  ? borrow.returnDate
                  : "Not Returned"}
              </td>

              <td>

                <button
                  className="return-btn"
                  onClick={() =>
                    returnBook(borrow.id)
                  }
                  disabled={borrow.returnDate !== null}
                >
                  ↩️ Return
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteBorrow(borrow.id)
                  }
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

export default Borrow;