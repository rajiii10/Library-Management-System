import { useEffect, useState } from "react";
import API from "../api/axiosconfig";

function Members() {
  const [members, setMembers] = useState([]);

  const [member, setMember] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
  });

  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMembers();
  }, []);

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
    setMember({
      ...member,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const saveMember = (e) => {
    e.preventDefault();

    if (!member.id) {
      setError("Please fill Member ID");
      return;
    }

    if (!member.name.trim()) {
      setError("Please fill Member Name");
      return;
    }

    if (!member.email.trim()) {
      setError("Please fill Email Address");
      return;
    }

    if (!member.phone.trim()) {
      setError("Please fill Phone Number");
      return;
    }

    if (!/^[0-9]{10}$/.test(member.phone)) {
      setError("Phone Number must contain exactly 10 digits");
      return;
    }

    setError("");

    if (editId !== null) {
      API.put("/members", member)
        .then(() => {
          alert("Member Updated Successfully");

          setMember({
            id: "",
            name: "",
            email: "",
            phone: "",
          });

          setEditId(null);
          getMembers();
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      API.post("/members", member)
        .then(() => {
          alert("Member Added Successfully");

          setMember({
            id: "",
            name: "",
            email: "",
            phone: "",
          });

          getMembers();
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const editMember = (member) => {
    setMember({
      id: member.id,
      name: member.name,
      email: member.email,
      phone: member.phone,
    });

    setEditId(member.id);
    setError("");
  };

  const deleteMember = (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      API.delete(`/members/${id}`)
        .then(() => {
          alert("Member Deleted Successfully");
          getMembers();
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  return (
    <div className="page-container">

      <h2>👥 Members Management</h2>

      <form onSubmit={saveMember}>

        <input
          type="number"
          name="id"
          placeholder="Member ID"
          value={member.id}
          onChange={handleChange}
        />

        <input
          type="text"
          name="name"
          placeholder="Member Name"
          value={member.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={member.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={member.phone}
          onChange={handleChange}
        />

        {error && (
          <p className="form-error">
            ⚠️ {error}
          </p>
        )}

        <button type="submit">
          {editId !== null
            ? "✏️ Update Member"
            : "➕ Add Member"}
        </button>

      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>👤 Name</th>
            <th>📧 Email</th>
            <th>📱 Phone</th>
            <th>⚙️ Action</th>
          </tr>
        </thead>

        <tbody>
          {members.map((member) => (
            <tr key={member.id}>

              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
              <td>{member.phone}</td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => editMember(member)}
                >
                  ✏️ Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteMember(member.id)}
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

export default Members;