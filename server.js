import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line 


// app.use(express.json())

app.get("/api/:date", (req,res,next)=>{

  console.log(req.params.date)

  try
  {
    if (Number(req.params.date) ){
    console.log(Number(req.params.date))
    let isosTime = new Date(Number(req.params.date))
    // console.log("isos:",isosTime)
    let utcTime = isosTime.toUTCString()
    // console.log("utc:",utcTime)
    res.send({unix:Number(req.params.date),utc:utcTime})}
    else 
    {
    let str = req.params.date
    const date = new Date(str) 
    console.log(date)
    if (isNaN(date.getTime()))
    {
          res.send({error: "Invalid Date"})
          return
    }
    else{
    let unixTime = Date.parse(date)
    let utcTime = date.toUTCString()
    console.log(unixTime,utcTime)
    res.send({
      unix: unixTime,
      utc: utcTime
    })
    }

    }

  }
  catch(e)
  {
    res.send({error: "Invalid Date"})
  }

})
  
app.get("/api", (req,res,next)=>{
  const dateObj = new Date()
  let unixTime = dateObj.getTime()
  let utcTime = dateObj.toUTCString()
  res.send({
    unix: unixTime,
    utc: utcTime
  })
})














// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
