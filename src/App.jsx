import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div className="content">
      <h1>Welcome to Student Management System</h1>
      <p>Manage student information easily.</p>
      <h3>Welcome to the Home Page!</h3>
    </div>
  );
}

function Students() {
  return (
    <div className="content">
      <h1>Students</h1>

      <div className="card">
        <h2>Praveena</h2>
        <p>Age: 22</p>
        <p>Course: React JS</p>
      </div>

      <div className="card">
        <h2>Arun</h2>
        <p>Age: 23</p>
        <p>Course: JavaScript</p>
      </div>

      <div className="card">
        <h2>Priya</h2>
        <p>Age: 21</p>
        <p>Course: HTML & CSS</p>
      </div>
    </div>
  );
}

function AddStudent() {
  return (
    <div className="content">
      <h1>Add Student</h1>

      <form>
        <input type="text" placeholder="Enter Student Name" />
        <input type="number" placeholder="Enter Age" />
        <input type="text" placeholder="Enter Course" />

        <button>Add Student</button>
      </form>
    </div>
  );
}

function About() {
  return (
    <div className="content">
      <h1>About Us</h1>

      <p>
        This Student Management System is created using React JS.
      </p>

      <p>
        It contains Home, Students, Add Student and About pages.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      
      <nav>
        <h2>🎓 Student App</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/students">Students</Link>
          <Link to="/add-student">Add Student</Link>
          <Link to="/about">About</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/about" element={<About />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;