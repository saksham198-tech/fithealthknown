import { Github, Linkedin, Mail, MailIcon, Map, Phone } from 'lucide-react'
import React, { useState } from 'react'
import emailjs from "emailjs-com";

const Contact = () => {

  const [name, SetName] = useState("");
  const [email, SetEmail] = useState("");
  const [contact, SetContact] = useState("");
  const [message, SetMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      "service_edx47zo",
      "template_5rn9nzd",
      {
        name,
        email,
        Contact: contact,
        message
      },
      "eHhQDl9sPct-wk3I6"
    );
  };

  return (
    <div className="bg-yellow-50 py-10 px-4">
      
      {/* Header */}
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg p-6 text-center">
        <h1 className="text-3xl md:text-5xl font-bold">Get In Touch</h1>
        <p className="text-base md:text-lg mt-4">
          If you have any questions, feel free to get in touch with us via phone,
          text, email, the form below, or even on social media!
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto mt-10 flex flex-col lg:flex-row gap-8">

        {/* Left Section */}
        <div className="flex-1 bg-gray-200 rounded-xl shadow-lg p-4">

          {/* Map */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d56986.96407100279!2d80.92629290000004!3d26.786301099999992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1762865330239!5m2!1sen!2sin"
            className="w-full h-64 rounded-lg"
            loading="lazy"
          />

          {/* Contact Info */}
          <div className="mt-4 space-y-3">
            <div className="flex gap-3 bg-white p-3 rounded-lg">
              <Phone /> <span><b>Phone:</b> +91 9682256943</span>
            </div>
            <div className="flex gap-3 bg-white p-3 rounded-lg">
              <MailIcon /> <span><b>Email:</b> srivastavasaksham198@gmail.com</span>
            </div>
            <div className="flex gap-3 bg-white p-3 rounded-lg">
              <Map /> <span><b>Address:</b> MM D1 750, LDA Colony, Lucknow</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-between mt-5 flex-wrap gap-3">
            <a className="flex items-center gap-2 text-blue-900 font-bold" href="https://www.linkedin.com/">
              <Linkedin /> LinkedIn
            </a>
            <a className="flex items-center gap-2 text-blue-900 font-bold" href="#">
              <Github /> GitHub
            </a>
            <a className="flex items-center gap-2 text-blue-900 font-bold" href="#">
              <Mail /> Email
            </a>
          </div>
        </div>

        {/* Right Section (Form) */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 bg-gray-200 rounded-xl shadow-lg p-4 space-y-4"
        >
          <div className="bg-white p-3 rounded-lg">
            <label className="font-bold">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => SetName(e.target.value)}
              className="w-full mt-1 border rounded p-2"
              placeholder="Enter your name"
            />
          </div>

          <div className="bg-white p-3 rounded-lg">
            <label className="font-bold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => SetEmail(e.target.value)}
              className="w-full mt-1 border rounded p-2"
              placeholder="Enter your email"
            />
          </div>

          <div className="bg-white p-3 rounded-lg">
            <label className="font-bold">Contact Number</label>
            <input
              type="number"
              value={contact}
              onChange={(e) => SetContact(e.target.value)}
              className="w-full mt-1 border rounded p-2"
              placeholder="Enter contact number"
            />
          </div>

          <div className="bg-white p-3 rounded-lg">
            <label className="font-bold">Message</label>
            <textarea
              value={message}
              onChange={(e) => SetMessage(e.target.value)}
              className="w-full h-32 mt-1 border rounded p-2"
              placeholder="Leave your message"
            />
          </div>

          <button className="w-full bg-red-800 text-white py-3 rounded-xl text-xl font-bold hover:bg-red-900 transition">
            Submit
          </button>
        </form>

      </div>
    </div>
  );
};

export default Contact;
