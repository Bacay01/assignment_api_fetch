import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../components/Loader";

const Countries = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const url = "https://jsonplaceholder.typicode.com/users";
        const apiData = await axios.get(url);
        setData(apiData.data);
        setLoading(false);
      } catch (err) {
        console.log(err);
      }
    };
    getData();
  }, []);

  
  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
      
      setData(data.filter((item) => item.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  
  const handleEditClick = (item) => {
    setEditItem(item);
  };

  
  const handleEditSubmit = async () => {
    try {
      await axios.put(
        `https://jsonplaceholder.typicode.com/users/${editItem.id}`,
        editItem
      );
      
      setData(data.map((item) => (item.id === editItem.id ? editItem : item)));
      setEditItem(null);
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) return <Loader />;

  return (
    <>
 
      {editItem && (
        <div className="container my-4">
          <div className="card shadow border-0 p-4" style={{ maxWidth: "500px", margin: "0 auto" }}>
            <h5 className="mb-3">Edit User</h5>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                value={editItem.name}
                onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={editItem.email}
                onChange={(e) => setEditItem({ ...editItem, email: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input
                type="text"
                className="form-control"
                value={editItem.phone}
                onChange={(e) => setEditItem({ ...editItem, phone: e.target.value })}
              />
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-success" onClick={handleEditSubmit}>
                Save Changes
              </button>
              <button className="btn btn-secondary" onClick={() => setEditItem(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

   
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>City</th>
            <th>Company</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.phone}</td>
              <td>{item.address.city}</td>
              <td>{item.company.name}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEditClick(item)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Countries;