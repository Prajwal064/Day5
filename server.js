const app  = require("./src/app");
const mongoose = require ("mongoose")


function connectDb(){
    mongoose.connect("mongodb+srv://prajwal:1z7yxXcKMMmAzHZG@cluster0.johdfnm.mongodb.net/Day5")
        .then(()=>{
            console.log("connected to database")
        })
    
}
connectDb();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
}   )

