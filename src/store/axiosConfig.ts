import axios from "axios";

export const authHeader = () => {
  const user = JSON.parse(localStorage.getItem('user')!);
  if (user && user.accessToken) {
    // for Node.js Express back-end
    return user.accessToken;
  } else {
    return {};
  }
}
export const instance = axios.create({
    baseURL: process.env.REACT_APP_API_ENDPOINT,
    timeout: 8000,
    headers: {'Content-Type': 'application/json', 'x-access-token' : authHeader()}
});
