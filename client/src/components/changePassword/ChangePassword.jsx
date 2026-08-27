import '../login/login.css'
import { useState, useEffect, useContext } from 'react'
import { useForm } from "react-hook-form";
import { AuthContext } from "../../auth/context/AuthContext";
import ErrorMessage from '../../utility/ErrorMessage';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';

const ChangePassword = () => {
  const { user } = useContext(AuthContext)
  const [showMessage, setShowMessage] = useState(false);
  const [messageContent, setMessageContent] = useState("");
  const [ isUpdate, setIsUpdate] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    getValues,
    reset,
  } = useForm();
  const navegate = useNavigate()

  const onSubmit = async (data) => {
    try {
      let res;

      res = await api.post("/users/changePassword", {
        currentPass: data.currentPass,
        id: user.id,
        newPass: data.newPass,
        confirmNewPass: data.confirmNewPass
      });
      console.log("respons", res);
      if (res.data.status === "success") {
        setShowMessage(true);
        setMessageContent("Update password successfully ✅");
        reset()
        setIsUpdate(true)
      }
    } catch (error) {
      console.log("catch error", error.response?.data);
      setShowMessage(true);
      setMessageContent(`${error.response?.data?.message} ❌`);
    }
  };

    useEffect(() => {
      if (showMessage) {
        const timer = setTimeout(() => {
          setShowMessage(false)
          if (isUpdate) {
            navegate("/login")
          }
        }, 1500);
        return () => clearTimeout(timer);
      }
    }, [isUpdate, navegate, showMessage]);

  
  return (
    <section className="changePass container marBottom">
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
        <h3 className="changePassTitle">Change Password</h3>
        <div className="changePassFields">
          <div>
            <input
              type="password"
              id="currentPass"
              placeholder=" "
              {...register("currentPass", {
                required: "New password is required",
                minLength: {
                  value: 4,
                  message: "Password at least 4 caracters",
                },
              })}
            />
            <label htmlFor="currentPass">Current Password</label>
          </div>
          <ErrorMessage error={errors.currentPass} />

          <div>
            <input
              type="password"
              id="newPass"
              placeholder=" "
              {...register("newPass", {
                required: "New password is required",
                minLength: {
                  value: 4,
                  message: "Password at least 4 caracters",
                },
              })}
            />
            <label htmlFor="newPass">New password</label>
          </div>
          <ErrorMessage error={errors.newPass} />

          <div>
            <input
              type="password"
              id="confirmNewPass"
              placeholder=" "
              {...register("confirmNewPass", {
                required: "Confirm new password is required",
                validate: {
                  ensurePassword: (password) =>
                    getValues("newPass") === password ||
                    "password is not identical",
                },
              })}
            />
            <label htmlFor="confirmNewPass">Confirm New password</label>
          </div>
          <ErrorMessage error={errors.confirmNewPass} />
        </div>

        <button className="btn" disabled={isSubmitting}>
          Update
        </button>
      </form>
    </section>
  )
}

export default ChangePassword