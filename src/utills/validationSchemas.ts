import { max } from 'moment';
import * as Yup from 'yup';

export const signUpValidationSchema = Yup.object().shape({
  name: Yup.string().required('UserName is required'),
  password: Yup.string()
  .required('Password is required')
  .min(8, 'Password must be at least 8 characters long')
  .matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
  ),
  
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});

export const loginValidationSchema = Yup.object().shape({
  // phoneNumber: Yup.string().required('Phone Number is required'),
  password: Yup.string().required('Password is required'),
});

export const forgotValidationSchema = Yup.object().shape({});

export const createpasswordValidationSchema = Yup.object().shape({
  password: Yup.string()
  .required('Password is required')
  .min(8, 'Password must be at least 8 characters long')
  .matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
  ),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});

export const EditvalidationSchema = Yup.object().shape({
  name: Yup.string(),
});

export const passwordValidationSchema = Yup.object().shape({
  oldpassword: Yup.string()
  .required('Password is required')
  .min(8, 'Password must be at least 8 characters long')
  .matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character'
  ),
    password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters long')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    ),
  
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});


export const DetailsValidate = Yup.object().shape({
  Details: Yup.string().defined('Please enter valid details'),
});

export const AstrologyValidationSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  contactNumber: Yup.string()
    .matches(/^[0-9]+$/, 'Must be only digits')
    .min(10, 'Must be exactly 10 digits')
    .required('Contact number is required'),
  details: Yup.string().required('Details are required'),
});

export const relationshipcounselorSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  contactNumber: Yup.string()
    .matches(/^[0-9]+$/, 'Must be only digits')
    .min(10, 'Must be exactly 10 digits')
    .required('Contact number is required'),
});

export const weddingPlannerSchema = Yup.object().shape({
  fullName: Yup.string()
    .required('Full Name is required'),
  phoneNumber: Yup.string()
    .matches(/^[0-9]+$/, 'Must be only digits')
    .min(10, 'Must be exactly 10 digits')
    .max(10, 'Must be exactly 10 digits')
    .required('Contact number is required'),
  Location: Yup.string()
    .required('Location is required'),
  numberOfGuests: Yup.number()
    .typeError('Must be a number')
    .positive('Must be a positive number')
    .integer('Must be an integer')
    .min(1, 'Must be at least 1 guest')
    .max(500, 'Must be less than or equal to 500 guests')
    .required('Number of guests is required'),
});



export const profileIdValidationSchema = Yup.object().shape({
  profileId: Yup.string()
    .matches(/^(vv|VV|Vv|vV)\d+$/, `Profile Id is invalid`)
    .min(4, 'Profile Id must be at least 4 characters long'),
});
