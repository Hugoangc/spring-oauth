function App() {
  return (
    <main className="container">
      <br />
      <div className="d-grid gap-2 col-4 mx-auto">
        <br />
        <form className="form-signin w-100 m-auto">
          <h1 className="h3 mb-3 fw-normal text-center">Please sign in</h1>

          {}
          <a
            className="w-100 btn btn-lg btn-primary"
            href="http://localhost:3000/oauth2/authorization/keycloak"
            role="button"
            style={{ marginTop: "10px" }}
          >
            Login com Keycloak
          </a>
        </form>
      </div>
    </main>
  );
}

export default App;
