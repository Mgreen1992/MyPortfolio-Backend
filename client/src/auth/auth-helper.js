import API_URL from "../config"; // Note: change to "./config" if auth-helper.js is directly inside src/ instead of a subfolder like src/auth/

const auth = {
  isAuthenticated() {
    if (typeof window === "undefined") return false;
    if (sessionStorage.getItem("jwt")) {
      return JSON.parse(sessionStorage.getItem("jwt"));
    }
    return false;
  },
  authenticate(jwt, cb) {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("jwt", JSON.stringify(jwt));
    }
    cb();
  },
  clearJWT(cb) {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("jwt");
    }
    cb();
    // Optional: call backend signout endpoint
    fetch(`${API_URL}/auth/signout`, { method: "GET" }).catch((err) =>
      console.log(err)
    );
  },
};

export default auth;
