import { body } from 'express-validator'

const validationSchema = () => {
  return [
    body("title")
      .notEmpty()
      .withMessage("title is required")
      .isLength({min: 2})
      .withMessage("title at least is 2 digits"),
    body("description")
      .notEmpty()
      .withMessage("description is required"),
    body("category")
      .notEmpty()
      .withMessage("category is required"),
    body("instructor")
      .notEmpty()
      .withMessage("instructor is required"),
  ]
}

export {
  validationSchema
}