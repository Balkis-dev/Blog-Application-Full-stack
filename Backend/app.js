const express = require("express");
const connectToDb = require("./config/connectToDb") ;
const ratelimiting = require("express-rate-limit");
const helmet = require("helmet");
const hpp = require("hpp");
const { errorHandler, notFound } = require("./middlewares/error");
const cors = require("cors");
require("dotenv").config();

// Connection to DB
connectToDb();

// init app
const app = express();

// middlewares
app.use(express.json());

// security Headers (helmet)
app.use(helmet());

//Prevent Http Param Pollution
app.use(hpp());

//prevent  password

// Rate limiting
app.use(ratelimiting({
    windowMs: 10*60*1000 , //10 minutes
    max:400,
}));
// cors policy
app.use(cors({
    origin : "http://localhost:3000"
}));

//Routes
app.use("/api/auth",require("./routes/authRoute"))
app.use("/api/users" , require("./routes/usersRoute"));
app.use("/api/posts" , require("./routes/postsRoute"));
app.use("/api/comments", require("./routes/commentsRoute"));
app.use("/api/categories", require("./routes/categoriesRoute"));
app.use("/api/password" , require("./routes/passwordRoute"));


// Error handler middleware
app.use(notFound);
app.use(errorHandler);

// Running the server
const PORT = process.env.PORT || 5000;
app.listen( PORT, () => console.log(`server is running in ${process.env.NODE_ENV} mode on port ${PORT}`));










