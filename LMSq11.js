db.users.insertOne({ 
    _id: "u1",
    name: "Yash Pratap Singh",
    email:"yashpratapsingh28020@gmail.com",
    password:1234,
    role:"Student"
})

db.users.insertOne({
  _id: "u2",
  name: "Aryan",
  email: "aryan@gmail.com",
  password: "1234",
  role: "instructor", // student | instructor | admin
});

db.users.insertOne({
  _id: "u3",
  name: "admin",
  email: "admin@gmail.com",
  password: "1234",
  role: "admin", // student | instructor | admin
});