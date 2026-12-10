import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);
import express from 'express'
import 'dotenv/config'
import ConnectDb from "./Config/Db.js";
import BlogRouter from "./src/routes/BlogRoutes.js";
import cors from 'cors'

const app = express();
const port = process.env.PORT || 3000;

// middleware 
app.use(express.json())
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://meta-blog-final-dusky.vercel.app"
  ],
  credentials: true
}))




ConnectDb().then(()=>{
  app.listen(port, () => {
  console.log(`server listening on port ${port}`);
});
}).catch(()=>{
  console.error("server failed to start due to server error ")
})

// blog routes 
app.use("/blogs",BlogRouter)




app.get('/', (req, res) => {
  res.send('Hello World!');
});

