const express=require('express');
const cors=require('cors');
const morgan=require('morgan');
const dotenv=require('dotenv').config();
const app=express();
// conect to database
const connectDB=require('./config/database');
connectDB();


//middleware
app.use(cors()); // to allow cross origin requests from frontend to backend
app.use(express.json()); // from frontend we will send data in json format so we need to parse it
app.use(morgan('dev')); // to log the requests in the console

//routes
app.use('/api/v1/test',require('./routes/test.routes'));
app.use('/api/v1/auth',require('./routes/auth.routes'));
app.use('/api/v1/user',require('./routes/user.routes'));
app.use('/api/v1/resturent',require('./routes/resturent.routes')) 
app.use('/api/v1/category',require('./routes/category.routes'))
app.use('/api/v1/Food',require('./routes/Food.routes'))
app.get('/api/test', (req, res) => {
    res.status(200).send({
        success: true,
        message: "API is working successfully"
    });
});


app.get('/',(req,res)=>{
    return res.status(200).send('<h1>Welcome to the Server App</h1>');
});
const PORT= process.env.PORT || 8080;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
