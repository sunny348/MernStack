const express = require('express');
const cors = require('cors');

const notesRoutes = require('./routes/noteRoutes');
const connectDB = require('./config/db'); // ✅ CORRECT
const limiter = require('./config/upstash');




const app = express();

connectDB();

app.use
(cors({
    origin:"http://localhost:5173",
    
}));


app.use(express.json());

app.use(limiter);




app.use("/api/notes", notesRoutes);


app.listen(5001, () => {

    console.log("Server started on PORT:5001");

})

