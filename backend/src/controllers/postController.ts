import { Request, Response } from 'express';
import Post from '../models/Post';

export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find().lean();
    res.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ message: 'Error fetching posts', error: String(error) });
  }
};

export const createPost = async (req: Request, res: Response) => {
  try {
    const postData = {
      ...req.body,
      id: req.body.id || 'p' + Math.random().toString(36).substr(2, 9),
      tags: req.body.tags || []
    };
    const post = new Post(postData);
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ message: 'Error creating post', error: String(error) });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    // Remove _id and __v from update data to avoid Mongoose immutable field errors
    const { _id, __v, ...updateData } = req.body;
    
    const post = await Post.findOneAndUpdate({ id }, updateData, { new: true });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ message: 'Error updating post', error: String(error) });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const post = await Post.findOneAndDelete({ id });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting post', error });
  }
};
