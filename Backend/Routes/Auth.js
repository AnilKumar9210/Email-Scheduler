import express from "express";
import User from "../Schema/User.js";
import { generateOTP, sendOTP } from "../Utils/sendMail.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";

const router = express.Router ()

/* SEND OTP */
router.post("/sendOtp", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    const otp = generateOTP();
    const expiry = new Date(Date.now() + 5 * 60 * 1000);

    let user = await User.findOne({ email });
    if (!user) {
      res.json({ message: "User does not exist" });
      return;
    };

    user.otp = otp;
    user.otpExpiry = expiry; 
    await user.save();

    await sendOTP(email, otp);

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send OTP",error:err });
  }
});

/* VERIFY OTP */
router.post("/verifyOtp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user || user.otp !== otp)
      return res.status(400).json({ message: "Invalid OTP" });

    if (user.otpExpiry < Date.now())
      return res.status(400).json({ message: "OTP expired" });


    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" });

    res.json({ message: "OTP verified",user:{
      id:user._id,
      email:user.email
    },token });
  } catch (err) {
    res.status(500).json({ message: "OTP verification failed" });
  }
});

router.post ("/signInWithGoogle",async (req,res)=> {
  const {email,userName,userProfile} = req.body;

  console.log(email,userName)

  try {
    let user = await User.findOne ({email});

    if (!user) {
      user = new User ({email,userName,userProfile});
      await user.save ();
    }


    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" });

    res.json ({message:"Login successfull",token,user:{
      id:user._id,
      email:user.email,
      userName:user.userName,
      userProfile:user.userProfile
    }})
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to login. try again"});
  }
})


router.post("/updatePassword", async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;

    //  Validation
    if (!email || !password || !confirmPassword) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (password.length < 4) {
      return res.status(400).json({
        message: "Password must be at least 4 characters"
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match"
      });
    }

    //  Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    //  Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    //  Update password
    user.password = hashedPassword;

    await user.save();

    return res.status(200).json({
      message: "Password updated successfully"
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error"
    });
  }
});



router.post ("/signUpWithEmail",async (req,res)=> {


  if (!req.body) {
    console.log(req.body)
  return res.status(400).json({ message: "Request body missing" });
}
  const {email,password} = req.body;

  if (!email || !password) return res.status(400).json ({message:"Email and password required"});

  const user = await User.findOne ({email});

  if (user) return res.status(400).json ({message:"User already exists"});

  try {

    const userName = email.split("@")[0];
    const newUser = new User ({email,password,userName});
    await newUser.save ();
    res.json ({message:"User created successfully"});
  } catch (err) {
    console.error(err);
    res.status(500).json ({message:"Failed to create user"});
  }
});


router.post ("/loginWithEmail",async (req,res)=> {
  const {email,password} = req.body;
  if (!email || !password) return res.status(400).json ({message:"Email and password required"});

  try {
    const user = await User.findOne ({email});

    if (!user || user.password !== password) return res.status(400).json ({message:"Invalid email or password"});

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "24h" });

    res.json ({message:"Login successful",token,user:{
      id:user._id,
      email:user.email,
      userName:user.userName
    }})
  } catch (err) {
    console.error(err);
    res.status(500).json ({message:"Failed to login"});
  }
});

export default router;