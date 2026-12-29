import type { AuthError } from "@supabase/supabase-js";


export function getAuthErrorMessage(error: AuthError): string {
  switch (error.code) {
    case "invalid_credentials":
      return "Email or password is incorrect.";
    case "email_not_confirmed":
      return "Please confirm your email first. Check your inbox for the confirmation link.";
    case "user_already_exists":
    case "email_exists":
      return "An account with this email already exists. Try logging in instead.";
    case "weak_password":
      return "This password is too weak. Please choose a stronger one.";
    case "email_address_invalid":
      return "This email address can't be used. Please try another one.";

    case "over_email_send_rate_limit":
      return "We've sent too many emails recently. Please try again later.";
    case "over_request_rate_limit":
      return "Too many attempts. Please wait a few minutes and try again.";
    case "signup_disabled":
      return "Sign up is currently disabled.";
  }


  if (error.name === "AuthRetryableFetchError" || error.status === 0) {
    return "Can't connect to the server. Check your internet connection and try again.";
  }

  return "Something went wrong. Please try again.";
}
