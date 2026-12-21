import { Link } from "react-router-dom";

export default function DemoNotice() {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center px-3"
      style={{ minHeight: "70vh" }}
    >
      <h2 className="mb-3">Demo build</h2>
      <p style={{ maxWidth: "34rem" }}>
        This is a portfolio demo running on sample data. Accounts cannot be
        created, verified or reset here, and nothing you type is stored. Please
        do not enter a real email address or a password you use anywhere else.
      </p>
      <p style={{ maxWidth: "34rem" }}>
        To look around, sign in with the sample student account on the login
        page: <strong>student@elearning.dev</strong> (the form is already filled
        in).
      </p>
      <div className="d-flex gap-3 mt-2">
        <Link className="btn btn-primary px-4" to="/auth/login">
          Go to login
        </Link>
        <Link className="btn btn-outline-secondary px-4" to="/">
          Back to home
        </Link>
      </div>
    </div>
  );
}
