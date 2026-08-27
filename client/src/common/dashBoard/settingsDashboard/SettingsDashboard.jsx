import './settingsDashboard.css'
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { role } from '../../../utility/selectedEnum';
import ErrorMessage from '../../../utility/ErrorMessage';
import api from '../../../api/axios';

const SettingsDashboard = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [messageContent, setMessageContent] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const handleRole = async (data) => {
    try {
      console.log(data);
      let res;

      res = await api.patch("/users/updateRole", {
        email: data.email,
        role: data.role,
      });

      if (res.data.status === "success") {
        setMessageContent("Updated successfully ✅");
        setShowMessage(true);
        reset();
      }

    } catch (error) {
      console.log("catch error", error.response?.data);
      setShowMessage(true);
      setMessageContent(`${error.response?.data?.message} ❌`);
    }
  }

  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => setShowMessage(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  return (
    <>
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

      <div className="settingsDashboard">
        <div className="header">
          <h2>Settings</h2>
          <p>manage user settings</p>
        </div>

        <div className="settings-card">
          <h4>Role Settings</h4>
          <form onSubmit={handleSubmit(handleRole)}>
            <div className="settings-inputs flexBetween">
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

              <div>
                <select {...register("role", { required: "role is required" })}>
                  <option value="">role</option>
                  {role.map((role, index) => (
                    <option key={index} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="settings-buttons flexBetween">
              <button className="btn" disabled={isSubmitting}>
                Update
              </button>
              <button type="button" className="btn" onClick={() => reset()}>
                Reset
              </button>
            </div>
          </form>
          <div className="error flexBetween">
            <ErrorMessage error={errors.email} />
            <ErrorMessage error={errors.role} />
          </div>
        </div>
      </div>
    </>
  );
}

export default SettingsDashboard