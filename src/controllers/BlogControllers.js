import Blog from "../models/BlogModels.js";


// get user data
const GetAllBlog = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json({ message: "User Data fatching succedful", blogs });
  } catch (error) {
    res.status(500).json("Failed to fatching data", error);
  }
}

// post users data
const PostBlog = async (req, res) => {
  try {
    const NewBlog = new Blog({
      ...req.body,
    });

    const blog = await NewBlog.save();
    res.status(200).json({ message: "User Add succedful", blog });
  } catch (error) {
    res.status(500).json("Failed to create data", error);
  }
}

//  get a single blog id
const GetSingleBlog = async (req, res) => {
  try {
    const BlogId = req.params.id;
    const blog = await Blog.findById(BlogId);
    if (!blog) {
      return res.status(404).json({ message: "User not found" });
    }
    res
      .status(200)
      .json({ message: "Findbyid fatching a blog by id succedful", blog });
  } catch (error) {
    res.status(500).json({ message: "Failed to fatching a blog by id", error });
  }
}

// delete blog 
const DeleteBlog = async (req, res) => {
  try {
    const BlogId = req.params.id;

    const Deleteblog = await Blog.findByIdAndDelete(BlogId);
    if (!Deleteblog) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: " blog delete  succedful", Deleteblog });
  } catch (error) {
    res.status(500).json({ message: "Error delete a blog by id", error });
  }
}

// Update a Blog 
const UpdateBlog = async (req, res) => {
  try {
    const BlogId = req.params.id;

    const updateBlog = await Blog.findByIdAndUpdate(BlogId, req.body, {
      new: true,
    });

    if (!updateBlog) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: " blog update  succedfull", updateBlog });
  } catch (error) {
    res.status(500).json({ message: "Error Update a blog", error });
  }
}


export {GetAllBlog,PostBlog,GetSingleBlog,DeleteBlog,UpdateBlog}