

import { VENDOR_BASE_URl } from "../baseUrls";


export const AUTH_ENDPOINTS = {
  CreateAccount: `${VENDOR_BASE_URl}/register `,
  SignUp: `${VENDOR_BASE_URl}/send-register-otp`,
  LogOut: `${VENDOR_BASE_URl}/logout`,
  Verification: `${VENDOR_BASE_URl}/verification`,
  login: `${VENDOR_BASE_URl}/login`,
  SendOtp: `${VENDOR_BASE_URl}/send-otp`,
  dashboard: `${VENDOR_BASE_URl}/dashboard`,
  changePassword : `${VENDOR_BASE_URl}/change-password`,
  forgotPassword : `${VENDOR_BASE_URl}/forgot-password`,
  verifyForgotPasswordOtp : `${VENDOR_BASE_URl}/verify-authenticate`,
  resetPassword : `${VENDOR_BASE_URl}/reset-password`,
  resendOtp : `${VENDOR_BASE_URl}/resend-otp`,
}


export const VENDOR_ENDPOINTS = {
  updateProfile: `${VENDOR_BASE_URl}/update-profile`,
  getProfile: `${VENDOR_BASE_URl}/get-profile`,
}