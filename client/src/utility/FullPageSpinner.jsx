import { ClipLoader } from "react-spinners"

const FullPageSpinner = () => (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
    <ClipLoader color="#1F6F5F" size={50} />
  </div>
)

export default FullPageSpinner