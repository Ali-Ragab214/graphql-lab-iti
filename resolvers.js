import { users, posts, comments } from "./data.js";

let userId = 3;
let postId = 4;
let commentId = 4;

const resolvers = {
  User: {
    posts: (parent) => posts.filter((p) => p.userId === parent.id),
  },
  Post: {
    user: (parent) => users.find((u) => u.id === parent.userId),
    comments: (parent) => comments.filter((c) => c.postId === parent.id),
  },
  Comment: {
    user: (parent) => users.find((u) => u.id === parent.userId),
    post: (parent) => posts.find((p) => p.id === parent.postId),
  },

  Query: {
    getAllUsers: () => users,
    getUserById: (_, { id }) => users.find((u) => u.id === id),

    getAllPosts: () => posts,
    getPostById: (_, { id }) => posts.find((p) => p.id === id),

    getAllComments: () => comments,
    getCommentById: (_, { id }) => comments.find((c) => c.id === id),

    postsByUser: (_, { userId }) => posts.filter((p) => p.userId === userId),
    postUser: (_, { postId }) => {
      const post = posts.find((p) => p.id === postId);
      return users.find((u) => u.id === post.userId);
    },
    commentsByPost: (_, { postId }) =>
      comments.filter((c) => c.postId === postId),
    commentPost: (_, { commentId }) => {
      const comment = comments.find((c) => c.id === commentId);
      return posts.find((p) => p.id === comment.postId);
    },
  },

  Mutation: {
    addUser: (_, { name, email }) => {
      const user = { id: String(userId++), name, email };
      users.push(user);
      return user;
    },
    updateUser: (_, { id, name, email }) => {
      const user = users.find((u) => u.id === id);
      if (!user) return null;
      if (name !== undefined) user.name = name;
      if (email !== undefined) user.email = email;
      return user;
    },
    deleteUser: (_, { id }) => {
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) return null;
      return users.splice(idx, 1)[0];
    },

    addPost: (_, { title, content, userId: uid }) => {
      const post = {
        id: String(postId++),
        title,
        content,
        userId: uid,
      };
      posts.push(post);
      return post;
    },
    updatePost: (_, { id, title, content }) => {
      const post = posts.find((p) => p.id === id);
      if (!post) return null;
      if (title !== undefined) post.title = title;
      if (content !== undefined) post.content = content;
      return post;
    },
    deletePost: (_, { id }) => {
      const idx = posts.findIndex((p) => p.id === id);
      if (idx === -1) return null;
      return posts.splice(idx, 1)[0];
    },

    addComment: (_, { text, userId: uid, postId: pid }) => {
      const comment = {
        id: String(commentId++),
        text,
        userId: uid,
        postId: pid,
      };
      comments.push(comment);
      return comment;
    },
    updateComment: (_, { id, text }) => {
      const comment = comments.find((c) => c.id === id);
      if (!comment) return null;
      if (text !== undefined) comment.text = text;
      return comment;
    },
    deleteComment: (_, { id }) => {
      const idx = comments.findIndex((c) => c.id === id);
      if (idx === -1) return null;
      return comments.splice(idx, 1)[0];
    },
  },
};

export default resolvers;
