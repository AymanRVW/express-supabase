const posts = [
  { id: 1, title: 'First post', content: 'Express backend is running' },
  { id: 2, title: 'Second post', content: 'Add your own logic here' },
];

function getPosts(_req, res) {
  res.status(200).json({ success: true, data: posts });
}

function getPostById(req, res, next) {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    const error = new Error(`Post with id ${postId} not found`);
    error.status = 404;
    return next(error);
  }

  return res.status(200).json({ success: true, data: post });
}

function createPost(req, res, next) {
  const { title, content } = req.body;

  if (!title || !content) {
    const error = new Error('Both title and content are required');
    error.status = 400;
    return next(error);
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content,
  };

  posts.push(newPost);
  return res.status(201).json({ success: true, data: newPost });
}

module.exports = {
  getPosts,
  getPostById,
  createPost,
};
