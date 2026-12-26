// Message sent by the backend, or a generic one if it couldn't be reached
const getErrorMessage = (error) =>
  error.response?.data?.message || "Something went wrong, please try again.";

export default getErrorMessage;
