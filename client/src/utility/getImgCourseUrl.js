const BASE_URL = import.meta.env.VITE_API_URL

export function getImgCourseUrl(path) {
  if (!path) return ""
  return `${BASE_URL}/courses/${path}`
}