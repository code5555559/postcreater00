import Post from "../models/post.js";

export const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'username email');
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: "Error fetching posts", error });
    }
};

// create a new post

export const createPost = async (req, res) => {

    try {
        const { title, content } = req.body;

        const newPost = new Post({
            title,
            content,
            author: req.user._id,
        });

        await newPost.save();
        res.status(201).json(newPost);
    } catch (error) {
        res.status(500).json({ message: "Error creating post", error });
    }
};

// update post by id

export const updatePost = async (req, res) => {
    try{

        const post = await Post.findById(req.params.id);

        //checking does post exist
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        // checking ownership
        if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: "Unauthorized" });
        }

        const updatedpost = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedpost);


    }catch (error) {
        res.status(500).json({ message: "Error updating post", error });
    }

};

// delete post by id

export const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        //checking does post exist
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        // checking ownership
        if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: "Unauthorized" });
        }

        await post.deleteOne();
        
        res.status(200).json({ message: "Post deleted successfully" });


    } catch (error) {
        res.status(500).json({ message: "Error deleting post", error });
    }
};

