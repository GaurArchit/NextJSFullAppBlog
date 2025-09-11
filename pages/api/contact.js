import { MongoClient } from "mongodb";
export default  async function handler(req, res) {
  if (req.method == "POST") {
    const { email, name, message } = req.body;
    if (!email || !email.includes("@") || !name || !message) {
      res.status(422).json({ message: "Invalid Input" });
      return;
    }

    const newMessage = {
      email,
      name,
      message,
    };
 
    const client = await MongoClient.connect(process.env.MONGODB_URI);

      // Select (or create) the database
      const db = client.db("myMessagesDB"); // 👈 you can name this anything

      // Select (or create) the collection
      const messagesCollection = db.collection("messages");

      // Insert the document
      const result = await messagesCollection.insertOne(newMessage);

      console.log("Inserted document:", result);

    console.log(newMessage);
    res
      .status(201)
      .setHeader("X-Custom-Header", "I am best")
      .json({ message: "Success", message: newMessage });
  }
  //Store it in the databse

}
