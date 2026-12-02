import express from "express";
import helmet from "helmet";
import jwt from "jsonwebtoken"

import {watchlistRoutes} from "./routes/watchlist.js";
import { authorizeModification } from "./middleware/authorize.js";
import { authenticate } from "./middleware/authenticate.js";
import { getWatchlist,addMovie,updateMovie,deleteMovie, findByUsername, findById } from "./utils/db.js";

const PORT = process.env.PORT;
const app = express();
const tokenStorage = []

app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Family Movie Watchlist API");
});


function createNewToken(user)
{
  return jwt.sign(user,process.env.JWT_SECRET)
}

app.post("/api/auth/login", (req,res,next)=>{
  // console.log(req.body.username, req.body.password)
  if (!req.body.username|| !req.body.password)
  {
    console.log("none username or password given")
    res.status(400).json("please fill username and password field")
    return
  }
  if(!findByUsername(req.body.username))
  {
    console.log("not found the username")
    res.status(401).json("wrong username or password given")
    return
  }
  const user = findByUsername(req.body.username)
  // console.log(user._password)
  if (user._password !== req.body.password)
  {
    console.log("wrong passsword")
    res.status(401).json("wrong username or password given")
    return
  }
  const token = createNewToken(user)
  tokenStorage.push(token)
  res.status(200).json({"token":token})
})





app.use("/api/watchlist",authenticate)

app.get("/api/watchlist/:userId",(req,res,next)=>{
  const userId = Number(req.params.userId)
  // console.log(userId)
  // console.log(getWatchlist(userId))
  res.status(200).json(getWatchlist(userId))
})

app.post("/api/watchlist/:userId/movies",authorizeModification, (req,res)=>{
  // console.log(req.body)
  addMovie(Number(req.params.userId),req.body)
  res.status(201).json("Movie added to user")
})

app.put("/api/watchlist/:userId/movies/:movieId", authorizeModification, (req,res)=>{
  updateMovie(Number(req.params.userId), Number(req.params.movieId), req.body)
  res.status(200).json("Updated info of movie")
})

app.delete("/api/watchlist/:userId/movies/:movieId", authorizeModification, (req,res)=>{
  deleteMovie(Number(req.params.userId), Number(req.params.movieId))
  res.status(200).json("Movie deleted.")
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});
