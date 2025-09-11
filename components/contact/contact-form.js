import React, { useState,useEffect } from "react";
import classes from "./contact-form.module.css";
import Notification from "../ui/notification.js";

function Contactform() {
  const [enterEmail, setEmail] = useState("");
  const [enterName, setName] = useState("");
  const [enterMessage, setMessage] = useState("");
  const [requestStatus, setRequestStatus] = useState(); //"Pending ,Success , error "

  useEffect(()=>{
    if(requestStatus==='pending' || requestStatus==='error'){
      setTimeout(()=>{
        setRequestStatus(null);
      },3000)
    }
  })

  async function sendContactData(contactDeails) {
    const response = await fetch("/api/contact", {
      method: "Post",
      body: JSON.stringify(contactDeails),
      headers: {
        "Content-Type": "application/json",
        "lang-fand": "rambo",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Something went wrong ");
    }
  }
  async function sendMessage(event) {
    event.preventDefault();
    setRequestStatus("pending");

    try {
      await sendContactData({
        email: enterEmail,
        name: enterName,
        message: enterMessage,
      });
      setRequestStatus("success");
    } catch (error) {
      setRequestStatus("error");
    }
  }

  let notificatin;

  if (requestStatus === "pending") {
    notificatin = {
      status: "pending",
      title: "Sending message...",
      message: "Your message is on its way ",
    };
  }
  if (requestStatus === "success") {
    notificatin = {
      status: "success",
      title: "Success",
      message: "Your message is sent  ",
    };
  }

  return (
    <div>
      <section className={classes.contact}>
        <h1>How Can I help you </h1>
        <form className={classes.form} onSubmit={sendMessage}>
          <div className={classes.controls}>
            <div className={classes.controls}>
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                required
                value={enterEmail}
                onChange={(event) => setEmail(event.target.value)}
              ></input>
            </div>
            <div className={classes.controls}>
              <label htmlFor="name">Your name</label>
              <input
                type="name"
                id="name"
                required
                value={enterName}
                onChange={(event) => setName(event.target.value)}
              ></input>
            </div>
          </div>
          <div className={classes.controls}>
            <label htmlFor="message">Your name</label>
            <textarea
              id="message"
              rows="5"
              value={enterMessage}
              onChange={(event) => setMessage(event.target.value)}
            ></textarea>
          </div>
          <div className={classes.actions}>
            <button>Send Message</button>
          </div>
        </form>
        {notificatin && (
          <Notification
            status={notificatin.status}
            title={notificatin.title}
            message={notificatin.message}
          />
        )}
      </section>
    </div>
  );
}

export default Contactform;
