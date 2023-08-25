import { useRef, useState } from "react";

export default function Home() {
  const [feedBackItems, setFeedBackItems] = useState([]);
  const emailInputRef = useRef();
  const feedbackInputRef = useRef();

  const submitHandler = (e) => {
    e.preventDefault();
    const enteredEmail = emailInputRef.current.value;
    const enteredFeedback = feedbackInputRef.current.value;

    const reqBody = { email: enteredEmail, text: enteredFeedback };

    fetch("api/feedback", {
      method: "POST",
      body: JSON.stringify(reqBody),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => console.log(data));
  };

  const loadFeedBack = () => {
    fetch("api/feedback")
      .then((response) => response.json())
      .then((data) => setFeedBackItems(data.feedback));
  };

  return (
    <div>
      <h1>The Home Page</h1>
      <form onSubmit={submitHandler}>
        <div>
          <label htmlFor="email">Your email</label>
          <input type="email" id="email" ref={emailInputRef} />
        </div>

        <div>
          <label htmlFor="feedback">Your feedback</label>
          <textarea type="text" id="feedback" ref={feedbackInputRef} />
        </div>

        <button>submit feedback</button>
      </form>

      <hr />
      <button onClick={loadFeedBack}>Load Feedback</button>
      <ul>
        {feedBackItems.map((item) => (
          <li key={item.id}>{item.text}</li>
        ))}
      </ul>
    </div>
  );
}
