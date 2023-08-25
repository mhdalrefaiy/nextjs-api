import fs from "fs";
import path from "path";

export const buildFeedBackPath = () => {
  return path.join(process.cwd(), "data", "feedback.json");
};

export const extractFeedback = (filePath) => {
  const fileData = fs.readFileSync(filePath);
  const data = JSON.parse(fileData);
  return data
};

export default function handler(req, res) {
  if (req.method === "POST") {
    const email = req.body.email;
    const feedbacktext = req.body.email;

    const newFeedback = {
      id: new Date().toISOString(),
      email: email,
      text: feedbacktext,
    };

    const filePath = buildFeedBackPath();
    const data = extractFeedback(filePath);
    data.push(newFeedback);
    fs.writeFileSync(filePath, JSON.stringify(data));
    res.status(201).json({ message: "Success", feedback: newFeedback });
  } else {
    const filePath = buildFeedBackPath();
    const data = extractFeedback(filePath);
    res.status(200).json({ feedback: data });
  }
}
