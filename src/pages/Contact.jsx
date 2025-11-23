import React, { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all fields.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
        Contact Us
      </h1>

      {!submitted ? (
        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-white p-8 shadow-md rounded-xl"
        >
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full p-2 border rounded h-32"
              placeholder="Write your message..."
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      ) : (
        <div className="max-w-xl mx-auto bg-white p-8 shadow-md rounded-xl text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            ✅ Message Sent Successfully!
          </h2>
          <p className="text-gray-700">
            Thank you, {form.name}. We’ve received your message and will get back to
            you at <strong>{form.email}</strong> soon.
          </p>
        </div>
      )}
    </div>
  );
}

export default Contact