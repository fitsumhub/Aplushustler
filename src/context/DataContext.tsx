import React, { createContext, useContext, useState, useEffect } from 'react';
import { BlogPost, EarningApp, Category } from '@/data/blogData';
import api from '@/utils/api';
import { toast } from 'sonner';

interface DataContextType {
  posts: BlogPost[];
  apps: EarningApp[];
  categories: Category[];
  loading: boolean;
  addPost: (post: BlogPost) => Promise<boolean>;
  updatePost: (post: BlogPost) => Promise<boolean>;
  deletePost: (id: string) => Promise<boolean>;
  addApp: (app: EarningApp) => Promise<boolean>;
  updateApp: (app: EarningApp) => Promise<boolean>;
  deleteApp: (id: string) => Promise<boolean>;
  addCategory: (category: Category) => Promise<boolean>;
  updateCategory: (category: Category) => Promise<boolean>;
  deleteCategory: (slug: string) => Promise<boolean>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [apps, setApps] = useState<EarningApp[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [postsRes, appsRes, categoriesRes] = await Promise.all([
        api.get('/posts'),
        api.get('/apps'),
        api.get('/categories')
      ]);
      setPosts(postsRes.data);
      setApps(appsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data from server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addPost = async (post: BlogPost) => {
    try {
      const res = await api.post('/posts', post);
      setPosts([res.data, ...posts]);
      toast.success('Post added successfully');
      return true;
    } catch (error) {
      toast.error('Failed to add post');
      return false;
    }
  };

  const updatePost = async (updatedPost: BlogPost) => {
    try {
      const res = await api.put(`/posts/${updatedPost.id}`, updatedPost);
      setPosts(posts.map(p => p.id === updatedPost.id ? res.data : p));
      toast.success('Post updated successfully');
      return true;
    } catch (error) {
      toast.error('Failed to update post');
      return false;
    }
  };

  const deletePost = async (id: string) => {
    try {
      await api.delete(`/posts/${id}`);
      setPosts(posts.filter(p => p.id !== id));
      toast.success('Post deleted successfully');
      return true;
    } catch (error) {
      toast.error('Failed to delete post');
      return false;
    }
  };

  const addApp = async (app: EarningApp) => {
    try {
      const res = await api.post('/apps', app);
      setApps([res.data, ...apps]);
      toast.success('App added successfully');
      return true;
    } catch (error) {
      toast.error('Failed to add app');
      return false;
    }
  };

  const updateApp = async (updatedApp: EarningApp) => {
    try {
      const res = await api.put(`/apps/${updatedApp.id}`, updatedApp);
      setApps(apps.map(a => a.id === updatedApp.id ? res.data : a));
      toast.success('App updated successfully');
      return true;
    } catch (error) {
      toast.error('Failed to update app');
      return false;
    }
  };

  const deleteApp = async (id: string) => {
    try {
      await api.delete(`/apps/${id}`);
      setApps(apps.filter(a => a.id !== id));
      toast.success('App deleted successfully');
      return true;
    } catch (error) {
      toast.error('Failed to delete app');
      return false;
    }
  };

  const addCategory = async (category: Category) => {
    try {
      const res = await api.post('/categories', category);
      setCategories([...categories, res.data]);
      toast.success('Category added successfully');
      return true;
    } catch (error) {
      toast.error('Failed to add category');
      return false;
    }
  };

  const updateCategory = async (updatedCategory: Category) => {
    try {
      const res = await api.put(`/categories/${updatedCategory.slug}`, updatedCategory);
      setCategories(categories.map(c => c.slug === updatedCategory.slug ? res.data : c));
      toast.success('Category updated successfully');
      return true;
    } catch (error) {
      toast.error('Failed to update category');
      return false;
    }
  };

  const deleteCategory = async (slug: string) => {
    try {
      await api.delete(`/categories/${slug}`);
      setCategories(categories.filter(c => c.slug !== slug));
      toast.success('Category deleted successfully');
      return true;
    } catch (error) {
      toast.error('Failed to delete category');
      return false;
    }
  };

  return (
    <DataContext.Provider value={{
      posts, apps, categories, loading,
      addPost, updatePost, deletePost,
      addApp, updateApp, deleteApp,
      addCategory, updateCategory, deleteCategory
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
