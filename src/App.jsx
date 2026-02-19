import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";


function App() {
  const courseData = [
    {
      title: "Data Structures and Algorithms",
      duration: 40,
      fee: "$2000",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
    },
    {
      title: "ReactJS",
      duration: 30,
      fee: "$2000",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
    },
    {
      title: "NodeJS",
      duration: 25,
      fee: "$1500",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqZV92z4GODYIonx9a1WXhgdgifHdJUYTtzQ&s"
    },
    {
      title: "JavaScript",
      duration: 35,
      fee: "$1990",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c"
    }
  ];

  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const filteredCourses = courseData.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "app dark" : "app"}>
      
      {/* HEADER */}
      <header className="header">
        <h1>Course Catalog - 2500031407</h1>

        <div className="header-controls">
          <input
            type="text"
            placeholder="Search course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main">
        <div className="card-grid">
          {filteredCourses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        © 1910 Course Catalog. All rights reserved - B.V DHANEEP
      </footer>
    </div>
  );
}

export default App;
