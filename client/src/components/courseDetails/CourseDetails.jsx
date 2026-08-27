import "./courseDetails.css";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import FullPageSpinner from "../../utility/FullPageSpinner";
import { getImgCourseUrl } from "../../utility/getImgCourseUrl";
import { TiStarFullOutline } from "react-icons/ti";
import { MdOutlineTitle, MdOutlineSubtitles } from "react-icons/md";
import { TbChalkboardTeacher } from "react-icons/tb";
import api from "../../api/axios";

const CourseDetails = () => {
  const [searchParams] = useSearchParams();

  const courseId = searchParams.get("id");

  const [localEnrollment, setLocalEnrollment] = useState(null);

  const [showMessage, setShowMessage] = useState(false);

  const [messageContent, setMessageContent] = useState("");

  const { data, loading, error } = useFetch(`/courses/${courseId}`);

  const { data: enrollStatus, loading: enrollLoading } = useFetch(
    `/courses/${courseId}/check-enrollment`,
  );

  // derived state
  const isEnrolled = localEnrollment ?? enrollStatus?.isEnrolled ?? false;

  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => {
        setShowMessage(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [showMessage]);

  if (loading || enrollLoading) {
    return <FullPageSpinner />;
  }

  if (error) {
    return <p className="container load-error">Error in load</p>;
  }

  const { course } = data;

  const handleEnroll = async (courseId) => {
    try {
      const res = await api.post(`/courses/${courseId}/enroll`);
      if (res.data.data.message === "enrolled successfully") {
        setLocalEnrollment(true);
        setShowMessage(true);
        setMessageContent("enrolled successfully ✅");
      }
    } catch (error) {
      console.log("catch error", error.response?.data);
      setShowMessage(true);
      setMessageContent(`${error.response?.data?.message} ❌`);
    }
  };

  const handleUnenroll = async (courseId) => {
    try {
      console.log("unenrolled");
      const res = await api.post(`/courses/${courseId}/unenroll`);

      if (res.data.data.message === "unenrolled successfully") {
        setLocalEnrollment(false);

        setShowMessage(true);

        setMessageContent("unenrolled successfully ✅");
      }
    } catch (error) {
      console.log("catch error", error.response?.data);

      setShowMessage(true);

      setMessageContent(`${error.response?.data?.message} ❌`);
    }
  };

  return (
    <section className="courDetails container marBottom">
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

      <h2 className="main-title">course details</h2>

      <div className="courDetails-content flexBetween">
        <div className="courDetails-img-cta">
          <div className="courDetails-image">
            <img
              src={getImgCourseUrl(course.image)}
              alt={`course-${course.title}`}
            />
          </div>

          <p className="courDetails-box">
            <span>
              {course?.price}
              <span className="spcial-color">$</span>
            </span>

            <span className="spcial-color"> - </span>

            <span>{course?.category?.name}</span>

            <span className="spcial-color"> - </span>

            <span>{course?.level}</span>

            <span className="spcial-color"> - </span>

            <span>
              <TiStarFullOutline
                size={24}
                color="#ffff00"
                style={{
                  marginBottom: -5,
                }}
              />{" "}
              {course?.rating}
            </span>
          </p>
        </div>

        <div className="courDetails-text flexBetween">
          <div className="courDetails-box">
            <h4>
              <MdOutlineTitle
                size={26}
                color="#1F6F5F"
                style={{
                  marginBottom: -5,
                }}
              />{" "}
              Course Title
            </h4>

            <p>{course?.title}</p>
          </div>

          <div className="courDetails-box">
            <h4>
              <MdOutlineSubtitles
                size={26}
                color="#1F6F5F"
                style={{
                  marginBottom: -5,
                }}
              />{" "}
              Course Description
            </h4>

            <p>{course?.description}</p>
          </div>

          <div className="courDetails-box">
            <h4>
              <TbChalkboardTeacher
                size={26}
                color="#1F6F5F"
                style={{
                  marginBottom: -5,
                }}
              />{" "}
              Course Instructor
            </h4>

            <p>
              <span className="spcial-color">ENG/</span>
              {course?.instructor.name}
            </p>

            <p>{course?.instructor.description}</p>
          </div>
        </div>
      </div>

      <div className="course-actions">
        <button
          className={`btn ${isEnrolled ? "btn-disabled" : ""}`}
          disabled={isEnrolled}
          onClick={() => handleEnroll(courseId)}
        >
          {isEnrolled ? "Enrolled" : "Enroll Now"}
        </button>

        {isEnrolled && (
          <button
            className="btn btn-danger"
            onClick={() => handleUnenroll(courseId)}
          >
            Unenroll
          </button>
        )}
      </div>
    </section>
  );
};

export default CourseDetails;
