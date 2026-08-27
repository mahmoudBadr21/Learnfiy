import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import ErrorMessage from "../../../../utility/ErrorMessage";
import { categoryNames, categoryIcons, levels } from "../../../../utility/selectedEnum";
import api from "../../../../api/axios";

const AddCourse = () => {
    const [showMessage, setShowMessage] = useState(false);
    const [messageContent, setMessageContent] = useState("");
    const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
      reset,
    } = useForm();

  useEffect(() => {
      if (showMessage) {
        const timer = setTimeout(() => setShowMessage(false), 3000);
        return () => clearTimeout(timer);
      }
    }, [showMessage]);

  const handleAdd = async (data) => {
    try {
      console.log(data);
      let res;
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (value instanceof FileList) {
          if (value.length > 0) {
            formData.append(key, value[0]);
          }
        } else if (typeof value === "object" && value !== null) {
          // Handle nested objects like instructor & category
          Object.entries(value).forEach(([nestedKey, nestedValue]) => {
            formData.append(`${key}[${nestedKey}]`, nestedValue);
          });
        } else {
          formData.append(key, value);
        }
      });

      res = await api.post("/courses", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.status === "success") {
        setMessageContent("Added successfully ✅");
        setShowMessage(true);
        reset();
      }

    } catch (error) {
      console.log("catch error", error.response?.data);
      setShowMessage(true);
      setMessageContent(`${error.response?.data?.message} ❌`);
    }
  };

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

      <div className="AddCourse">
        <form className="AddCourse-container" onSubmit={handleSubmit(handleAdd)}>
          <div className="AddCourse-inputs girdRepeat">
            <div>
              <input
                type="text"
                id="title"
                placeholder=" "
                {...register("title", {
                  pattern: {
                    value: /^[A-Za-z\s]+$/,
                    message: "Invaild Title",
                  },
                  required: "Title is required",
                })}
              />
              <label htmlFor="title">title</label>
            </div>

            <div>
              <input
                type="text"
                id="price"
                placeholder=" "
                {...register("price", {
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "Invaild Price",
                  },
                  required: "Price is required",
                })}
              />
              <label htmlFor="price">price</label>
            </div>

            <div>
              <textarea
                id="description"
                placeholder=" "
                {...register("description", {
                  pattern: {
                    value: /^[A-Za-z0-9._%+\-\s]+$/,
                    message: "Invaild description",
                  },
                  required: "description is required",
                })}
              />
              <label htmlFor="description">description</label>
            </div>

            <div>
              <input
                type="text"
                id="instructor[name]"
                placeholder=" "
                {...register("instructor.name", {
                  pattern: {
                    value: /^[A-Za-z\s]+$/,
                    message: "Invaild instructor name",
                  },
                  required: "instructor name is required",
                })}
              />
              <label htmlFor="instructor[name]">instructor name</label>
            </div>

            <div>
              <textarea
                id="instructor[description]"
                placeholder=" "
                {...register("instructor.description", {
                  pattern: {
                    value: /^[A-Za-z0-9._%+\-\s]+$/,
                    message: "Invaild description",
                  },
                  required: "instructor description is required",
                })}
              />
              <label htmlFor="instructor[description]">
                instructor description
              </label>
            </div>

            <div>
              <input
                type="text"
                id="rating"
                placeholder=" "
                {...register("rating", {
                  pattern: {
                    value: /^[0-9.]+$/,
                    message: "Invaild rating",
                  },
                  required: "rating is required",
                })}
              />
              <label htmlFor="rating">rating</label>
            </div>

            <div>
              <select
                {...register("category.name", {
                  required: "category name is required",
                })}
                className="categoryName"
              >
                <option value="">Category Name</option>
                {categoryNames.map((name, index) => (
                  <option key={index} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                {...register("category.icon", {
                  required: "category icon is required",
                })}
              >
                <option value="">Category Icon</option>
                {categoryIcons.map((icon, index) => (
                  <option key={index} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select {...register("level", { required: "level is required" })}>
                <option value="">Level</option>
                {levels.map((level, index) => (
                  <option key={index} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <input
                type="file"
                id="image"
                placeholder=" "
                accept="image/*"
                {...register("image", {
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
              <label htmlFor="image">Select image</label>
            </div>
          </div>
          <div className="AddCourse-buttons flexBetween">
            <button className="btn" disabled={isSubmitting}>
              Add
            </button>
            <button type="button" className="btn" onClick={() => reset()}>Reset</button>
          </div>
        </form>
        <div className="error flexBetween">
          <ErrorMessage error={errors.title} />
          <ErrorMessage error={errors.price} />
          <ErrorMessage error={errors.instructor?.name} />
          <ErrorMessage error={errors.rating} />
          <ErrorMessage error={errors.image} />
        </div>
      </div>
    </>
  );
};

export default AddCourse;
