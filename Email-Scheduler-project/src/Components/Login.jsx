import React, { useContext, useRef, useState } from "react";
import "./Login.css";
import google from "../assets/google.png";
import { motion } from "framer-motion";
import { signInWithPopup } from "firebase/auth";
import { googleAuthProvider } from "../Firebase/firebase.js";
import { auth } from "../Firebase/firebase.js";
import { AppContext } from "../Context/Context.jsx";
import { toast } from "react-toastify";
import hidden from "../assets/hidden.png";
import eye from "../assets/eye.png";
import Button from "./Utils/Button.jsx";

const Login = () => {
  const [sent, setSent] = useState(false);
  const inputsRef = useRef([]);
  const [authDetails, setAuthDetails] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [disable, setDisable] = useState(false);
  const [otp, setOtp] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [shwoForgotPass, setShowForgotPass] = useState(false);

  const [forgot, setForgot] = useState(false);

  const [newPass, setNewPass] = useState({
    password: "",
    confirmPassword: "",
  });
  const [verify, setVerify] = useState(false);

  const [signUp, setSignUp] = useState(false);

  const { api, setIsLogin, setUser } = useContext(AppContext);

  const handleChange = (e, index) => {
    const value = e.target.value;
    setOtp((prev) => prev + value);

    if (value.length > 1) return;

    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputsRef.current[index - 1].focus();
      inputsRef.current.pop();
      let changeOtp = otp.slice(0, -1);
      setOtp(changeOtp);
    }
  };

  const handleAuthChange = (e) => {
    setAuthDetails({ ...authDetails, [e.target.name]: e.target.value });
    // console.log({ ...authDetails, [e.target.name]: e.target.value });
  };
  const handlePassChange = (e) => {
    setNewPass({ ...newPass, [e.target.name]: e.target.value });
    // console.log({ ...authDetails, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (authDetails.email.length < 5 || !authDetails.email.includes("@")) {
      {
        toast.error("Enter a valid email");
        return;
      }
    }

    if (authDetails.password.length < 4) {
      toast.error("Enter a valid password");
      return;
    }
    setDisable(true);
    try {
      const res = await fetch(`${api}/auth/loginWithEmail`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: authDetails.email,
          password: authDetails.password,
        }),
      });

      const data = await res.json();

      localStorage.setItem("token", JSON.stringify(data.token));
      localStorage.setItem("user", JSON.stringify(data.user));

      if (!res.ok) {
        toast.error(`${data.message}`);
      } else {
        toast.success("Otp sent to your mail");
        setSent(true);
      }
      setUser(data.user);

      setDisable(false);
    } catch (err) {
      toast.error(err);
    }
  };

  const handleSignUp = async () => {
    console.log("Ehloewio");
    if (authDetails.email.length < 5 || !authDetails.email.includes("@")) {
      {
        toast.error("Enter a valid email");
        return;
      }
    }

    if (authDetails.password.length < 4) {
      toast.error("Password should minimum 4 letters");
      return;
    }

    if (authDetails.confirmPassword !== authDetails.password) {
      toast.error("Password doesn't match");
      return;
    }

    try {
      const res = await fetch(`${api}/auth/signUpWithEmail`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: authDetails.email,
          password: authDetails.password,
        }),
      });

      if (!res.ok) {
        toast.error("Something went wrong");
        return;
      }

      const data = await res.json();
      console.log(data);

      setSignUp(false);
    } catch (error) {
      console.log(error);
    }
  };

  // sending otp to the user

  const sendOtp = async () => {
    setDisable(true);
    if (authDetails.email.length < 5 || !authDetails.email.includes("@")) {
      {
        toast.error("Enter a valid email");
        return;
      }
    }

    try {
      const res = await fetch(`${api}/auth/sendOtp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: authDetails.email,
        }),
      });

      const data = await res.json();

      console.log(data);

      if (!res.ok) {
        toast.error(`${data.message}`);
        return;
      } else {
        toast.success("OTP sent to your email");
        setSent(true);
      }
    } catch (error) {
      console.log(error);
    }

    setSent(true);

    setDisable(false);
  };

  // verifying the otp

  const handleVerify = async () => {
    console.log("jkdsfhlkjdsahklfjadsh dsfhl ");
    console.log(otp);

    try {
      const res = await fetch(`${api}/auth/verifyOtp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: authDetails.email,
          otp,
        }),
      });

      const data = await res.json();

      console.log(data);

      if (!res.ok) {
        toast.error(`${data.message}`);
        return;
      } else {
        toast.success("login succesfull");
        // setIsLogin(true);
      }

      // setUser(data);

      setVerify(true);

      localStorage.setItem("token", data.token);
    } catch (err) {
      console.error(err);
      console.log(err);
    }
  };

  // Update password

  const handleUpdatePassword = async () => {
    if (newPass.password.length < 4) {
      toast.error("Password should minimum 4 letters");
      return;
    }

    if (newPass.confirmPassword !== newPass.password) {
      toast.error("Password doesn't match");
      return;
    }

    try {
      const res = await fetch(`${api}/auth/updatePassword`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: authDetails.email,
          password: newPass.password,
          confirmPassword: newPass.confirmPassword,
        }),
      });

      const data = await res.json ();

      if (!res.ok) {
        toast.error ("Something went wrong");
        return
      }

      toast.success ("Password Updated Successfully")

      setIsLogin (true)
    } catch (error) {
      console.log(error);
    }
  };

  const googleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleAuthProvider);
      const user = result.user;
      try {
        const res = await fetch(`${api}/auth/signInWithGoogle`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: user.email,
            userName: user.displayName,
            userProfile: user.photoURL,
          }),
        });

        if (!res.ok) {
          toast.error("Something went wrong,try again");
          return;
        }

        const data = await res.json();

        console.log(data);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
        localStorage.setItem("token", data.token);

        setIsLogin(true);
      } catch (err) {
        console.error(err);
        toast.error("failed to login");
      }
      console.log(user);
      return user;
    } catch (error) {
      toast.error("Error Please try again");
      console.error(error.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login">
        <h3>{signUp ? "Sign In" : "Login"}</h3>
        <div className="google-auth">
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="google"
            onClick={googleSignIn}
          >
            <span>
              <img src={google} alt="" />
            </span>
            Continue with gooogle
          </motion.button>
          <div className="auth-text">
            <span className="line"></span>or sign up through email<span></span>{" "}
            <span className="line"></span>
          </div>
        </div>

        {!sent ? (
          <>
            <motion.div transition={{ opacity: 0, x: 20 }} className="email">
              <motion.input
                transition={{ opacity: 0, x: 20 }}
                type="email"
                name="email"
                placeholder="Email Id"
                onChange={(e) => {
                  handleAuthChange(e);
                }}
                required
                id=""
              />
            </motion.div>
            {!forgot && (
              <motion.div transition={{ opacity: 0, x: 20 }} className="email">
                <motion.input
                  transition={{ opacity: 0, x: 20 }}
                  type={!showPass ? "password" : "text"}
                  name="password"
                  placeholder="Password"
                  onChange={(e) => {
                    handleAuthChange(e);
                  }}
                  required
                  id=""
                />
                <div
                  className="show-password"
                  onClick={() => setShowPass((prev) => !prev)}
                >
                  <img src={!showPass ? eye : hidden} alt="" />
                </div>
              </motion.div>
            )}
            {signUp && (
              <motion.div transition={{ opacity: 0, x: 20 }} className="email">
                <motion.input
                  transition={{ opacity: 0, x: 20 }}
                  type={!shwoForgotPass ? "password" : "text"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  onChange={(e) => {
                    handleAuthChange(e);
                  }}
                  required
                  id=""
                />
                <div
                  className="show-password"
                  onClick={() => setShowForgotPass((prev) => !prev)}
                >
                  <img src={!shwoForgotPass ? eye : hidden} alt="" />
                </div>
              </motion.div>
            )}
          </>
        ) : !verify ? (
          <motion.div transition={{ opacity: 1, x: -10 }} className="content">
            <input
              maxLength="1"
              ref={(el) => (inputsRef.current[0] = el)}
              onChange={(e) => handleChange(e, 0)}
              onKeyDown={(e) => handleKeyDown(e, 0)}
              className="input"
              type="text"
              placeholder=""
            />
            <input
              maxLength="1"
              ref={(el) => (inputsRef.current[1] = el)}
              onChange={(e) => handleChange(e, 1)}
              onKeyDown={(e) => handleKeyDown(e, 1)}
              className="input"
              type="text"
              placeholder=""
            />
            <input
              maxLength="1"
              ref={(el) => (inputsRef.current[2] = el)}
              onChange={(e) => handleChange(e, 2)}
              onKeyDown={(e) => handleKeyDown(e, 2)}
              className="input"
              type="text"
              placeholder=""
            />
            <input
              maxLength="1"
              ref={(el) => (inputsRef.current[3] = el)}
              onChange={(e) => handleChange(e, 3)}
              onKeyDown={(e) => handleKeyDown(e, 3)}
              className="input"
              type="text"
              placeholder=""
            />
          </motion.div>
        ) : (
          <>
            <motion.div transition={{ opacity: 0, x: 20 }} className="email">
              <motion.input
                transition={{ opacity: 0, x: 20 }}
                type={!shwoForgotPass ? "password" : "text"}
                name="password"
                placeholder="Password"
                onChange={(e) => {
                  handlePassChange(e);
                }}
                required
                id=""
              />
              <div
                className="show-password"
                onClick={() => setShowForgotPass((prev) => !prev)}
              >
                <img src={!shwoForgotPass ? eye : hidden} alt="" />
              </div>
            </motion.div>
            <motion.div transition={{ opacity: 0, x: 20 }} className="email">
              <motion.input
                transition={{ opacity: 0, x: 20 }}
                type={!shwoForgotPass ? "password" : "text"}
                name="confirmPassword"
                placeholder="Confirm Password"
                onChange={(e) => {
                  handlePassChange(e);
                }}
                required
                id=""
              />
              <div
                className="show-password"
                onClick={() => setShowForgotPass((prev) => !prev)}
              >
                <img src={!shwoForgotPass ? eye : hidden} alt="" />
              </div>
            </motion.div>
          </>
        )}
        <div className="forgot-new">
          <span>
            {signUp ? "Already have an account ?" : "Don't have an accout ?"}
            <span
              className="link"
              onClick={() => {
                setSignUp((prev) => !prev);
                setForgot(false);
              }}
            >
              {" "}
              {signUp ? "Login here!!" : "create here!"}
            </span>{" "}
          </span>
          <span>
            <span>
              forgot password?{" "}
              <span
                className="link"
                onClick={() => {
                  setForgot((prev) => !prev);
                }}
              >
                {!forgot ? "reset here!" : "go back"}
              </span>
            </span>
          </span>
        </div>

        {!forgot ? (
          <Button
            handleFunction={
              signUp ? handleSignUp : !sent ? handleLogin : handleVerify
            }
            text={signUp ? "Sign up" : !sent ? "Login" : "verify otp"}
          />
        ) : (
          <Button
            text={
              !forgot ? (!sent ? "send otp" : "verify") : "Update password "
            }
            disable={disable}
            handleFunction={
              !forgot ? (!sent ? sendOtp : handleVerify) : handleUpdatePassword
            }
          />
        )}
      </div>
    </div>
  );
};

export default Login;
