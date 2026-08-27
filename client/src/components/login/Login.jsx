import "./login.css";
import { useState, useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import api from "../../api/axios";
import { AuthContext } from "../../auth/context/AuthContext";

const Login = () => {
  const {register, handleSubmit, formState: { errors, isSubmitting }, getValues, reset} = useForm();
  const [loginState, setLoginState] = useState("log in");
  const [showMessage, setShowMessage] = useState(false);
  const [messageContent, setMessageContent] = useState("");
  const { checkAuth } = useContext(AuthContext)

  const onSubmit = async (data) => {
  try {
    let res;

    if (loginState === "log in") {
      res = await api.post("/users/login", {
        email: data.email,
        password: data.password,
      });
      if (res.data.status === "success") {
        setMessageContent("Log in successfully ✅");
      }

      await checkAuth()
      reset()
    } else {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value instanceof FileList) {
          if (value.length > 0) {
            formData.append(key, value[0]);
          }
        } else {
          formData.append(key, value);
        }
      });

      res = await api.post("/users/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.status === "success") {
        setMessageContent("register successfully ✅");
        await checkAuth()
        reset()
      }
    }

    setShowMessage(true);
  } catch (error) {
    console.log("catch error", error.response?.data);
    setShowMessage(true);
    setMessageContent(`${error.response?.data?.message} ❌`);
  }
};

  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => setShowMessage(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  return (
    <section className="login container marBottom">
      {showMessage && (
        <div className="modal-overlay">
          <div className="modal-box">
            <p>{messageContent}</p>
            <button className="btn" onClick={() => setShowMessage(false)}>
              Close
            </button>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <h3 className="loginTitle">{loginState}</h3>

        <div className="loginFields">
          {loginState === "log in" ? (
            <></>
          ) : (
            <>
              <div>
                <input
                  type="text"
                  id="firstName"
                  placeholder=" "
                  {...register("firstName", {
                    pattern: {
                      value: /^[A-Za-z]+$/,
                      message: "Invaild name",
                    },
                    required: "First name is required",
                  })}
                />
                <label htmlFor="firstName">First name</label>
              </div>
              {errors.firstName && (
                <p className="message-error">{errors.firstName.message}</p>
              )}
              <div>
                <input
                  type="text"
                  id="lastName"
                  placeholder=" "
                  {...register("lastName", {
                    pattern: {
                      value: /^[A-Za-z]+$/,
                      message: "Invaild name",
                    },
                    required: "Last name is required",
                  })}
                />
                <label htmlFor="lastName">Last name</label>
              </div>
              {errors.lastName && (
                <p className="message-error">{errors.lastName.message}</p>
              )}
              <div>
                <input
                  type="file"
                  id="avatar"
                  placeholder=" "
                  accept="image/*"
                  {...register("avatar", {
                    validate: {
                      singleFile: (files) =>
                        files.length <= 1 || "You can upload only one image",
                      fileType: (files) =>
                        files.length !== 0
                          ? files[0]?.type.startsWith("image/") ||
                            "Only image are allowed"
                          : true,
                    },
                  })}
                />
                <label htmlFor="avatar">Select avatar</label>
              </div>
              {errors.avatar && (
                <p className="message-error">{errors.avatar.message}</p>
              )}
            </>
          )}

          <div>
            <input
              type="text"
              id="yourEmail"
              placeholder=" "
              {...register("email", {
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invaild email address",
                },
                required: "Your email is required",
              })}
            ></input>
            <label htmlFor="yourEmail">Your email</label>
          </div>
          {errors.email && (
            <p className="message-error">{errors.email.message}</p>
          )}
          <div>
            <input
              type="password"
              id="yourPassword"
              placeholder=" "
              {...register("password", {
                required: "Your password is required",
                minLength: {
                  value: 4,
                  message: "Password at least 4 caracters",
                },
              })}
            />
            <label htmlFor="yourPassword">Your password</label>
          </div>
          {errors.password && (
            <p className="message-error">{errors.password.message}</p>
          )}
          {loginState === "log in" ? (
            <></>
          ) : (
            <>
              <div>
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder=" "
                  {...register("confirmPassword", {
                    required: "Confirm password is required",
                    validate: {
                      ensurePassword: (password) =>
                        getValues("password") === password ||
                        "password is not identical",
                    },
                  })}
                />
                <label htmlFor="confirmPassword">Confirm password</label>
              </div>
              {errors.confirmPassword && (
                <p className="message-error">{errors.confirmPassword.message}</p>
              )}
            </>
          )}
        </div>

        <button className="btn" disabled={isSubmitting}>
          {loginState === "sing up" ? "Create account" : "Log In"}
        </button>

        {loginState === "log in" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setLoginState("sing up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setLoginState("log in")}>Log in here</span>
          </p>
        )}
      </form>
    </section>
  );
};

export default Login;
