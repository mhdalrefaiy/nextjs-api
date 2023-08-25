import { useState } from "react";
import { buildFeedBackPath, extractFeedback } from "../api/feedback";

const FeedBack = (props) => {
  const [selectedFeedback, setSelectedFeedBack] = useState();

  const loadfeedbackhandler = (id) => {
    fetch(`api/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setSelectedFeedBack(data.feedback);
      });
  };

  return (
    <>
    {selectedFeedback && <p>{selectedFeedback.email}</p>}
      <ul>
        {props.feedbackItems.map((item) => (
          <li key={item.id}>
            {item.text}
            <button onClick={loadfeedbackhandler.bind(null, item.id)}>
              view details
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

export async function getStaticProps() {
  const data = extractFeedback(buildFeedBackPath());
  return {
    props: {
      feedbackItems: data,
    },
  };
}

export default FeedBack;
