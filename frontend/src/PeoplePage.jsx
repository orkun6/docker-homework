import { useEffect, useState } from "react";
import axios from "axios";

export default function PeoplePage() {
  const [people, setPeople] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const fetchPeople = async () => {
    const res = await axios.get("http://localhost:5001/api/people");
    setPeople(res.data);
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const handleDelete = async (id) => {
    const ok = window.confirm("Silmek istediğine emin misin?");
    if (!ok) return;

    await axios.delete(`http://localhost:5001/api/people/${id}`);
    fetchPeople();
  };

  const startEdit = (person) => {
    setEditingId(person.id);
    setEditName(person.full_name);
    setEditEmail(person.email);
  };

  const saveEdit = async (id) => {
    await axios.put(`http://localhost:5001/api/people/${id}`, {
      full_name: editName,
      email: editEmail,
    });
    setEditingId(null);
    fetchPeople();
  };

  return (
    <div>
      <h1>People List</h1>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => (
            <tr key={person.id}>
              <td>{person.id}</td>
              <td>
                {editingId === person.id ? (
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  person.full_name
                )}
              </td>
              <td>
                {editingId === person.id ? (
                  <input
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                  />
                ) : (
                  person.email
                )}
              </td>
              <td>
                {editingId === person.id ? (
                  <>
                    <button onClick={() => saveEdit(person.id)}>Save</button>
                    <button onClick={() => setEditingId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(person)}>Edit</button>
                    <button onClick={() => handleDelete(person.id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}