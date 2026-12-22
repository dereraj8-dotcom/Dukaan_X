
const crypto=require("crypto");
const cors = require("cors");
const exp=require("express");
const file=require("fs");


const app =exp();
app.use(cors());
app.use(exp.urlencoded({extended:true}));
app.use(exp.json());


app.get("/", (req, res) => {
    res.send("DukaanX Backend Running!");
});

app.post("/Register",(req,res)=>{
    try{
        const otp = crypto.randomInt(100000, 1000000).toString();

        const user={
            fullName:req.body.fullName,
            email:req.body.email,
            phoneNumber:req.body.phoneNumber,
            password:req.body.password,
            emailverified:"N",
            createdDateTime:new Date().toLocaleString(),
            otpv: otp
        };

        const users=file.readFileSync(__dirname+"/UserData.json","utf8")
            ? JSON.parse(file.readFileSync(__dirname+"/UserData.json","utf8"))
            : [];

        users.push(user);

        file.writeFileSync(
            __dirname+"/UserData.json",
            JSON.stringify(users,null,2)
        );

        res.status(200).send({msg:"Success"});

    }catch(error){
        res.status(201).send({msg:"Failure"});
        console.log(error.toString());
    }
});

app.post("/Login",(req,res)=>{
    try{
        const users=file.readFileSync(__dirname+"/UserData.json","utf8")
            ? JSON.parse(file.readFileSync(__dirname+"/UserData.json","utf8"))
            : [];

        const user=users.find((u)=>{
            return u.email === req.body.email;
        });

        if(user){
            if(user.password === req.body.password)
            {
                res.status(200).send({
                    msg:"Login Successful !!!",
                    username:user.fullName,
                    email:user.email,
                    contact:user.phoneNumber
                });
            }else{
                res.status(401).send({
                    msg:"Invalid Password !"
                });
            }
        }else{
            res.status(404).send({
                msg:"User Not Found !"
            });
        }
    }catch(error){
        res.status(201).send({msg:"Failure"});
        console.log(error.toString());
    }
});

app.post("/VerifyOTP", (req, res) => {
    const users = file.readFileSync(__dirname + "/UserData.json", "utf8")
        ? JSON.parse(file.readFileSync(__dirname + "/UserData.json", "utf8"))
        : [];

    const user = users.find((u) => {
        return u.email === req.body.email;
    });

    if (user) {
        if (user.emailverified === "N") {
            if (user.otpv === req.body.otp) {
                user.emailverified = "Y";

                file.writeFileSync(
                    __dirname + "/UserData.json",
                    JSON.stringify(users, null, 2)
                );

                res.status(200).send({ msg: "OTP Verified" });
            } else {
                res.status(201).send({ msg: "OTP is Not Match" });
            }
        } else {
            res.status(200).send({ msg: "Email Already Verified" });
        }
    } else {
        res.status(201).send({ msg: "User Not Found" });
    }
});

app.post('/regenerateOTP',(req,res)=>{
    const users = file.readFileSync(__dirname + "/UserData.json", "utf8")
        ? JSON.parse(file.readFileSync(__dirname + "/UserData.json", "utf8"))
        : [];

    const user = users.find((u) => {
        return u.email === req.body.email;
    });

    if(user){
        const otp = crypto.randomInt(100000, 1000000).toString();
        user.otpv=otp;

        file.writeFileSync(
            __dirname + "/UserData.json",
            JSON.stringify(users, null, 2)
        );

        res.status(200).send({ msg: "New OTP Generated" });
    }else{
        res.status(404).send({"msg":"Record Not Found"});
    }
});

app.listen(5000,"0.0.0.0",()=> {
    console.log("✅  server started on the port 5000");
});
