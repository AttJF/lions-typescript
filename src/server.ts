
import express from "express";
const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());




  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
interface IUser{
    id:string;
    name:string;
    email:string;
    isActive:boolean
}

const array: Array<IUser> = [
    { id: "1", name: "Luca", email: "sssssssssssssss", isActive: true },
    { id: "2", name: "Vuca", email: "ddddddddd", isActive: false },
    { id: "3", name: "Juca", email: "aaaaaaaaaa", isActive: true },
    { id: "4", name: "Ruca", email: "xxxxxxxxxxxxxxm", isActive: false },
    { id: "5", name: "Cuca", email: "nnnnnnnnnnnn", isActive: true }
];

app.get("/users", (req, res) => {
    res.json(array);
});

app.get("/users/:id", (req, res) => {
  const user = array.find((user) => user.id === req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.json(user);
});

app.post("/user", (req, res)=> {
    const newUser: IUser = req.body;
    array.push(newUser);
    res.status(201).json(newUser);
})

app.delete("/user/:id", (req, res) => {
    
    if (!req.params.id) {
        res.status(400).json({ message: "ID is required" });
        return;
    }
    if (array.findIndex(u => u.id === req.params.id) === -1) {
        res.status(404).json({ message: "User not found" });
        return;
    }else{
    array.splice(array.findIndex(u => u.id === req.params.id), 1);
    res.status(204).send();
}})

app.put("/user/:id", (req, res) => {
  const user = array.find((user) => user.id === req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  if (req.body.id !== undefined) {
    user.id = req.body.id;
  }
  if (req.body.name !== undefined) {
    user.name = req.body.name;
  }
  if (req.body.email !== undefined) {
    user.email = req.body.email;
  }
  if (req.body.isActive !== undefined) {
    user.isActive = req.body.isActive;
  }
  return res.json(user);
});
