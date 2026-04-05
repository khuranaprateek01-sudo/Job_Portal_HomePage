import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [search, setSearch] = useState("");

  const addJob = () => {
    if (title.trim() === "" || company.trim() === "") {
      alert("Fill all fields");
      return;
    }

    const newJob = {
      id: Date.now(),
      title,
      company,
      applied: false,
    };

    setJobs([...jobs, newJob]);
    setTitle("");
    setCompany("");
  };

  const applyJob = (id) => {
    setJobs(
      jobs.map((job) =>
        job.id === id ? { ...job, applied: true } : job
      )
    );
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <header>
        <h1>JobFinder</h1>
        <p>Find your dream job now</p>
      </header>

      <nav>
        <a href="#">Home</a>
        <a href="#">Jobs</a>
        <a href="#">Companies</a>
        <a href="#">Login</a>
        <a href="#">Register</a>
      </nav>

      <section>
        <h2>Top Domains Hiring Now</h2>

        <article>
          <img
            src="https://i.pinimg.com/736x/7a/4b/9a/7a4b9aca507fa88f6e779c87cf3efcdb.jpg"
            className="company-img"
            alt="MNCs"
          />
          <h3>MNCs</h3>
          <p>2.1K+ Jobs</p>
        </article>

        <article>
          <img
            src="https://i.pinimg.com/736x/4b/7e/1f/4b7e1f5ef71701edfc4b72f4cde6578d.jpg"
            className="company-img"
            alt="Product"
          />
          <h3>Product</h3>
          <p>1.2K+ Jobs</p>
        </article>

        <article>
          <img
            src="https://i.pinimg.com/736x/1b/28/96/1b28963037eb21a8d93c0ef97ac9d0dc.jpg"
            className="company-img"
            alt="Hospitality"
          />
          <h3>Hospitality</h3>
          <p>434 Jobs</p>
        </article>

        <article>
          <img
            src="https://i.pinimg.com/736x/44/62/5c/44625cee64cbe8024c2d947fe0775921.jpg"
            className="company-img"
            alt="Fintech"
          />
          <h3>Fintech</h3>
          <p>140 Jobs</p>
        </article>

      </section>

      <section>
        <h2>Featured Companies Actively Hiring</h2>

        <article>
          <img
            src="https://i.pinimg.com/736x/80/ac/c0/80acc07ddcc208f4fe39d26a27129f59.jpg"
            className="company-img"
            alt="Reliance"
          />
          <h3>Reliance</h3>
          <p>Indian Multinational</p>
          <button>View Jobs</button>
        </article>

        <article>
          <img
            src="https://i.pinimg.com/736x/f5/8d/0d/f58d0d2adf53e039c59d5327d0431f71.jpg"
            className="company-img"
            alt="Coforge"
          />
          <h3>Coforge</h3>
          <p>Digital Services</p>
          <button>View Jobs</button>
        </article>

        <article>
          <img
            src="https://i.pinimg.com/1200x/b5/b9/df/b5b9df198e2676053e3c4da0d4c4d42e.jpg"
            className="company-img"
            alt="Deloitte"
          />
          <h3>Deloitte</h3>
          <p>Tech Consulting</p>
          <button>View Jobs</button>
        </article>

        <article>
          <img
            src="https://i.pinimg.com/736x/70/74/aa/7074aac17ffc573ab035b9305f1b1d92.jpg"
            className="company-img"
            alt="Empower"
          />
          <h3>Empower</h3>
          <p>Finance Company</p>
          <button>View Jobs</button>
        </article>

        
      </section>

      <section>
        <h2>Register Now</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Account created!");
          }}
        >
          <input type="text" placeholder="Full Name" required />
          <br />
          <br />
          <input type="email" placeholder="Email" required />
          <br />
          <br />
          <input type="password" placeholder="Password" required />
          <br />
          <br />
          <button type="submit">Create Account</button>
        </form>
      </section>

      <section>
        <h2>Available Jobs ({jobs.length})</h2>
        <input
          type="text"
          id="searchJob"
          placeholder="Search Added Jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div id="jobContainer">
          {filteredJobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p>Company: {job.company}</p>
              <button
                className="apply-btn"
                disabled={job.applied}
                style={{ backgroundColor: job.applied ? "gray" : "orange" }}
                onClick={() => applyJob(job.id)}
              >
                {job.applied ? "Applied" : "Apply Now"}
              </button>
              <button
                className="delete-btn"
                onClick={() => deleteJob(job.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <h3>Add New Job</h3>
        <input
          type="text"
          id="jobTitle"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          id="companyName"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <button id="addJobBtn" onClick={addJob}>
          Add Job
        </button>
      </section>

      <footer>
        <p>&copy; 2026 JobFinder | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;