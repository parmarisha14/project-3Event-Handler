import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import "./Feedback.css";

const Feedback = () => {
  const [user, setUser] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 0,
    message: "",
  });
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const saveData = JSON.parse(localStorage.getItem("feedbacks"));
    if (saveData) setUser(saveData);
    setMount(true);
  }, []);

  useEffect(() => {
    if (mount) {
      localStorage.setItem("feedbacks", JSON.stringify(user));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRating = (ratVal) => {
    setFormData({ ...formData, rating: ratVal });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.rating) {
      alert("Please fill all fields including rating.");
      return;
    }

    setUser([...user, { ...formData, id: Date.now() }]);

    setFormData({
      name: "",
      email: "",
      rating: 0,
      message: "",
    });
  };

  const handleDelete = (id) => {
    let data = user.filter((val) => val.id !== id);
    setUser(data);
  };

  return (
    <div className="container">
      <h1>Feedback Form</h1>

    
      <form className="feedback-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Rating</label>
        <div className="stars">
          {[1, 2, 3, 4, 5].map((i) => (
            <FaStar
              key={i}
              size={30}
              onClick={() => handleRating(i)}
              className={i <= formData.rating ? "active-star" : "inactive-star"}
            />
          ))}
        </div>

        <label>Message</label>
        <textarea
          name="message"
          placeholder="Write feedback..."
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Submit</button>
      </form>

     
      <div className="feedback-list">
        <h2>All Feedbacks</h2>

        {user.length === 0 && <p>No feedback available.</p>}

        {user.map((val) => (
          <div className="card" key={val.id}>
            <div className="card-header">
              <h3>{val.name}</h3>
              <button onClick={() => handleDelete(val.id)}>❌</button>
            </div>
            <p>Email: {val.email}</p>

            <div className="rating-display">
              {[1, 2, 3, 4, 5].map((i) => (
                <FaStar
                  key={i}
                  size={22}
                  className={i <= val.rating ? "active-star" : "inactive-star"}
                />
              ))}
            </div>

            <p className="msg">{val.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feedback;
