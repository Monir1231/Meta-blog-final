import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema({
  title: {
    type: String,
    
  },
  description: {
    type: String,

  },
  image: {
    type: String,

  },

  author: {
    name: {
      type: String,
      
    },
    image: {
      type: String,
      
    },
  },
  createdAt :{
    type:Date,
    default: Date.now
  }
});

const Blog = mongoose.model("Blog",BlogSchema)
export default Blog