import "./style.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="dashboard">
    <aside class="sidebar">

      <h2>HMIS Training</h2>

      <nav>

        <a href="#">Dashboard</a>
        <a href="#">Getting Started</a>
        <a href="#">Client Search</a>
        <a href="#">Project Information</a>
        <a href="#">Data Quality</a>
        <a href="#">Resources</a>

      </nav>

    </aside>

    <main class="content">

      <h1>Welcome to HMIS Training</h1>

      <p>
        Learn how to use HMIS with step-by-step lessons,
        screenshots, quizzes, and real-world examples.
      </p>

    </main>

  </div>
`
