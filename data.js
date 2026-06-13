export const users = [
  { id: "1", name: "Ali", email: "robaa@example.com" },
  { id: "2", name: "Cris", email: "cris@example.com" },
];

export const posts = [
  { id: "1", title: "First Post", content: "Hello world!", userId: "1" },
  { id: "2", title: "Second Post", content: "GraphQL is cool", userId: "1" },
  { id: "3", title: "Cris's Post", content: "Learning GraphQL", userId: "2" },
];

export const comments = [
  { id: "1", text: "Great post Ali!", userId: "2", postId: "1" },
  { id: "2", text: "Thanks!", userId: "1", postId: "1" },
  { id: "3", text: "I agree", userId: "1", postId: "2" },
];  
