import express, { Request, Response } from "express";
import mongoose from "mongoose";

import Blog from "../../models/Blogs/Blog";
import User from "../../models/User/User";

const router = express.Router();


router.get("/user", async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user?.id) {
      res.status(401).json({ msg: "Unauthorized" });
      return;
    }

    const userId = new mongoose.Types.ObjectId(req.user.id);

    const userWithBlogs = await User.aggregate([
      {
        $match: { _id: userId },
      },
      {
        $lookup: {
          from: "blogs", // MongoDB collection name
          localField: "_id",
          foreignField: "user_id",
          as: "blogs",
        },
      },
      {
        $project: {
          fullName: 1,
          email: 1,
          phone: 1,
          blogs: {
            blogTitle: 1,
            description: 1,
            content: 1,
            createdAt: 1,
          },
        },
      },
    ]);

    res.status(200).json(userWithBlogs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
});



router.post("/createBlog", async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user?.id) {
      res.status(401).json({ msg: "Unauthorized" });
      return;
    }

    const blog = await Blog.create({
      ...req.body,
      user_id: req.user.id,
    });

    res.status(201).json(blog);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
});


router.put(
  "/updateBlog/:_id",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { _id } = req.params;

      const updatedBlog = await Blog.findByIdAndUpdate(
        _id,
        { $set: req.body },
        { new: true }
      );

      if (!updatedBlog) {
        res.status(404).json({ msg: "Blog not found" });
        return;
      }

      res.status(200).json(updatedBlog);
    } catch (error) {
      console.error(error);
      res.status(500).json({ msg: "Server error" });
    }
  }
);



router.delete(
  "/deleteBlog/:_id",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { _id } = req.params;

      const deletedBlog = await Blog.findByIdAndDelete(_id);

      if (!deletedBlog) {
        res.status(404).json({ msg: "Blog not found" });
        return;
      }

      res.status(200).json({ msg: "Blog deleted successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ msg: "Server error" });
    }
  }
);


router.get(
  "/blogbyid/:blog_id",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { blog_id } = req.params;

      const blog = await Blog.findById(blog_id);

      if (!blog) {
        res.status(404).json({ msg: "Blog not found" });
        return;
      }

      res.status(200).json(blog);
    } catch (error) {
      console.error(error);
      res.status(500).json({ msg: "Server error" });
    }
  }
);



router.put(
  "/updateUser/:_id",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { _id } = req.params;

      const updatedUser = await User.findByIdAndUpdate(
        _id,
        { $set: req.body },
        { new: true }
      );

      if (!updatedUser) {
        res.status(404).json({ msg: "User not found" });
        return;
      }

      res.status(200).json(updatedUser);
    } catch (error) {
      console.error(error);
      res.status(500).json({ msg: "Server error" });
    }
  }
);



router.delete(
  "/deleteuser/:_id",
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { _id } = req.params;

      const deletedUser = await User.findByIdAndDelete(_id);

      if (!deletedUser) {
        res.status(404).json({ msg: "User not found" });
        return;
      }

      res.status(200).json({ msg: "User deleted successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ msg: "Server error" });
    }
  }
);

export default router;