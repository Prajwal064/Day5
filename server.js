const app  = require("./src/app");
const mongoose = require ("mongoose")


function connectDb(){
    mongoose.connect("mongodb+srv://prajwal:Pk9pAkgpfQlnU3Vs@cluster0.johdfnm.mongodb.net/Day5")
        .then(()=>{
            console.log("connected to database")
        })
    
}
connectDb();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
}   )

