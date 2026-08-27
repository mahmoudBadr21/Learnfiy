import "./coursesDashboard.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useFetch from "../../../hooks/useFetch";
import FullPageSpinner from "../../../utility/FullPageSpinner";
import api from "../../../api/axios";
import { useForm } from "react-hook-form";
import ErrorMessage from "../../../utility/ErrorMessage";
import { FaPenNib } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { categoryNames, categoryIcons, levels } from "../../../utility/selectedEnum";

const CoursesDashboard = () => {
  const [curPopup, setCurPopup] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [courseId, setCourseId] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [messageContent, setMessageContent] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const { data, loading, error, refetch } = useFetch("/dashboard/CoursesDashboard",);

  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => setShowMessage(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  if (loading) return <FullPageSpinner />;
  if (error) return <p className="load-error">Error in load</p>;

  const { courses } = data;
  const grouped = courses.reduce((acc, course) => {
    const cat = course.category.name;
    if (!acc[cat]) {
      acc[cat] = [];
    }
    acc[cat].push(course);
    return acc;
  }, {});

  const setStates = (curPop, id) => {
    setCurPopup(curPop);
    setShowPopup(true);
    setCourseId(id);
  };

  const handleDelete = async () => {
    let res = await api.delete(`courses/${courseId}`);
    if (res.data.status === "success") {
        setShowMessage(true);
        setMessageContent("Delete successfully ✅");
        setShowPopup(false);
        reset();
        refetch();
        setShowPopup(false);
      }
  };

  const handleEdit = async (data) => {
    try {
      let res;
      const filteredData = {};

      Object.keys(data).forEach((key) => {
        const value = data[key];
        if (value instanceof FileList && value.length === 0) return;
        if (value === "" || value === null) return;

        if (
          typeof value === "object" &&
          value !== null &&
          !(value instanceof FileList)
        ) {
          const nested = {};
          Object.keys(value).forEach((k) => {
            if (value[k] !== "") nested[k] = value[k];
          });
          if (Object.keys(nested).length > 0) {
            filteredData[key] = nested;
          }
          return;
        }

        filteredData[key] = value;
      });

      if(Object.keys(filteredData).length == 0) return

      res = await api.patch(`/courses/${courseId}`, filteredData);
      console.log(res);

      if (res.data.status === "success") {
        setShowMessage(true);
        setMessageContent("Update successfully ✅");
        setShowPopup(false);
        reset();
        refetch();
      }
    } catch (error) {
      console.log("catch error", error.response?.data?.message);
      setShowMessage(true);
      setMessageContent(`${error.response?.data?.message} ❌`);
    }
  };

  return (
    <section className="CoursesDashboard">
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

      {showPopup &&
        (curPopup === "edit" ? (
          <div className="popup edit">
            <form
              className="popup-container"
              onSubmit={handleSubmit(handleEdit)}
            >
              <h4 className="popup-title">{curPopup} Course</h4>

              <div className="popup-inputs girdRepeat">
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
                        value: /^[A-Za-z]+$/,
                        message: "Invaild instructor name",
                      },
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
                        value: /^[A-Z0-9._%+-]+$/,
                        message: "Invaild description",
                      },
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
                        value: /^[0-9]+$/,
                        message: "Invaild rating",
                      },
                    })}
                  />
                  <label htmlFor="rating">rating</label>
                </div>

                <div>
                  <select
                    {...register("category.name")}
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
                  <select {...register("category.icon")}>
                    <option value="">Category Icon</option>
                    {categoryIcons.map((icon, index) => (
                      <option key={index} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <select {...register("level")}>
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
                <ErrorMessage error={errors.title} />
                <ErrorMessage error={errors.price} />
                <ErrorMessage error={errors.instructor?.name} />
                <ErrorMessage error={errors.rating} />
                <ErrorMessage error={errors.image} />
              </div>
              <div className="popup-buttons flexBetween">
                <button className="btn" disabled={isSubmitting}>
                  Edit
                </button>
                <button className="btn" onClick={() => setShowPopup(false)}>
                  Cansel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="popup">
            <div className="popup-container">
              <h4 className="popup-title">{curPopup} Course</h4>
              <p className="qunSure message-error">
                Are You Sure? Delete This Course.
              </p>
              <div className="popup-buttons flexBetween">
                <button className="btn" onClick={() => handleDelete()}>
                  Delete
                </button>
                <button className="btn" onClick={() => setShowPopup(false)}>
                  Cansel
                </button>
              </div>
            </div>
          </div>
        ))}

      <div className="header">
        <h2>Courses</h2>
        <p>Manage your courses</p>
      </div>

      {Object.keys(grouped).map((cat) => (
        <div key={cat}>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Students</th>
                <th>price</th>
                <th>Rateing</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {grouped[cat].map((course, index) => (
                <tr key={index}>
                  <td>{course.title}</td>
                  <td>{course.category.name}</td>
                  <td>{course.students}</td>
                  <td>{course.price}</td>
                  <td>⭐ {Number(course.rating).toFixed(1)}</td>
                  <td>
                    <button
                      className="CoursesDachboard-btn"
                      onClick={() => setStates("edit", course._id)}
                    >
                      <FaPenNib size={19} />
                    </button>
                  </td>
                  <td>
                    <button
                      className="CoursesDachboard-btn"
                      onClick={() => setStates("delete", course._id)}
                    >
                      <RiDeleteBin6Fill size={19} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <Link to="addCourse" className="addCourse">
        <button className="btn">Add Course</button>
      </Link>
    </section>
  );
};

export default CoursesDashboard;
