"use client";

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    setSuccess("✅ Your message has been sent successfully!");

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
  <section id="contact" className="bg-[#101010] py-20 px-6">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-[#C9A063] mb-4">
          Contact Us
        </h2>

        <p className="text-center text-gray-400 mb-10">
          Have a project in mind? We'd love to hear from you.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-[#1A1A1A] p-8 rounded-xl border border-[#3A3127] space-y-6"
        >
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 rounded-lg bg-[#111111] border border-[#3A3127] text-white focus:border-[#C9A063] outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-lg bg-[#111111] border border-[#3A3127] text-white focus:border-[#C9A063] outline-none"
          />

          <textarea
            rows={5}
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-4 rounded-lg bg-[#111111] border border-[#3A3127] text-white focus:border-[#C9A063] outline-none"
          />

          <button
            type="submit"
            className="w-full bg-[#C9A063] text-black font-semibold py-4 rounded-lg hover:bg-[#D8B67A] transition"
          >
            Send Message
          </button>

          {success && (
            <p className="text-green-400 text-center font-medium">
              {success}
            </p>
          )}
        </form>

      </div>
    </section>
  );
}