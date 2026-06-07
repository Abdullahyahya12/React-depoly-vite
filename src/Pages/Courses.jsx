import { useState } from "react";

function Courses() {
  const allCourses = [
    {
      id: 1,
      category: "HTML & CSS",
      title: "Web Foundations",
      lessons: 8,
      level: "Beginner",
      price: "Rs. 2,500",
      rating: "★★★★★",
      icon: "🌐",
      tag: "HTML & CSS",
      bg: "bg-blue-50",
    },

    {
      id: 2,
      category: "CSS",
      title: "Tailwind CSS Mastery",
      lessons: 10,
      level: "Beginner",
      price: "Rs. 3,000",
      rating: "★★★★★",
      icon: "🎨",
      tag: "CSS",
      bg: "bg-pink-50",
    },

    {
      id: 3,
      category: "JavaScript",
      title: "JS DOM & Arrays",
      lessons: 12,
      level: "Intermediate",
      price: "Rs. 3,500",
      rating: "★★★★★",
      icon: "⚡",
      tag: "JAVASCRIPT",
      bg: "bg-yellow-50",
    },

    {
      id: 4,
      category: "ReactJS",
      title: "React + Vite + Tailwind",
      lessons: 15,
      level: "Intermediate",
      price: "Rs. 5,000",
      rating: "★★★★★",
      icon: "⚛️",
      tag: "REACTJS",
      bg: "bg-green-50",
    },
  ];

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] =
    useState("All Courses");

  const [activeLevel, setActiveLevel] =
    useState("All Levels");

  // FILTER LOGIC
  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All Courses"
        ? true
        : course.category === activeCategory;

    const matchesLevel =
      activeLevel === "All Levels"
        ? true
        : course.level === activeLevel;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLevel
    );
  });

  return (
    <div className="bg-[#f5f4f1] min-h-screen px-6 py-10">
      
      <div className="bg-white rounded-3xl border overflow-hidden">
        
        <div className="p-6 border-b">
          <div className="flex flex-col md:flex-row gap-5 justify-between items-center">
            <h1 className="text-4xl font-extrabold">
              Edu
              <span className="text-blue-600">React</span>
            </h1>

            <input
              type="text"
              placeholder="Search courses..."
              className="border px-5 py-3 rounded-xl w-full outline-none focus:scale-102 transition-all duration-300"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            
            <div className="flex gap-3">
              <button
                onClick={() =>
                  setActiveCategory("All Courses")
                }
                className={`px-5 py-2 rounded-xl border ${
                  activeCategory === "All Courses"
                    ? "bg-black text-white"
                    : "bg-white"
                }`}
              >
                All
              </button>

              <button
                onClick={() =>
                  setActiveCategory("JavaScript")
                }
                className={`px-5 py-2 rounded-xl border ${
                  activeCategory === "JavaScript"
                    ? "bg-black text-white"
                    : "bg-white"
                }`}
              >
                JS
              </button>

              <button
                onClick={() =>
                  setActiveCategory("ReactJS")
                }
                className={`px-5 py-2 rounded-xl border ${
                  activeCategory === "ReactJS"
                    ? "bg-black text-white"
                    : "bg-white"
                }`}
              >
                React
              </button>
            </div>
          </div>
        </div>

    
        <div className="bg-[#08021e] text-white p-10 ">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h1 className="text-6xl font-extrabold animate-bounce">
                All Courses
              </h1>

              <p className="text-gray-300 mt-5 text-lg max-w-xl">
                From HTML basics to full React apps —
                everything you need to become a frontend
                developer.
              </p>
            </div>

            {/* STATS */}
            <div className="flex gap-10 mt-10 md:mt-0">
              <div>
                <h2 className="text-5xl font-bold">6</h2>
                <p className="text-gray-300">Courses</p>
              </div>

              <div>
                <h2 className="text-5xl font-bold">120+</h2>
                <p className="text-gray-300">Students</p>
              </div>

              <div>
                <h2 className="text-5xl font-bold">4.9</h2>
                <p className="text-gray-300">Rating</p>
              </div>
            </div>
          </div>
        </div>

        
        <div className="grid md:grid-cols-4 gap-8 p-8">
          
          <div className="block w-full text-left px-4 py-3 rounded-xl hover:translate-x-2 transition-all duration-300">
            
            <div>
              <h2 className="font-bold text-gray-500 mb-5">
                CATEGORY
              </h2>

              <div className="space-y-4">
                {[
                  "All Courses",
                  "HTML & CSS",
                  "JavaScript",
                  "ReactJS",
                ].map((cat, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setActiveCategory(cat)
                    }
                    className={`block w-full text-left px-4 py-3 rounded-xl ${
                      activeCategory === cat
                        ? "bg-white shadow font-semibold"
                        : ""
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            
            <div className="mt-10">
              <h2 className="font-bold text-gray-500 mb-5">
                LEVEL
              </h2>

              <div className="space-y-4">
                {[
                  "All Levels",
                  "Beginner",
                  "Intermediate",
                ].map((level, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setActiveLevel(level)
                    }
                    className={`block w-full text-left px-4 py-3 rounded-xl ${
                      activeLevel === level
                        ? "bg-white shadow font-semibold"
                        : ""
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          
          <div className="md:col-span-3 grid md:grid-cols-2 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-3xl p-6 border hover:shadow-xl hover:-translate-y-2 hover:scale-105 transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <div
                    className={`${course.bg} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl animate-bounce`}
                  >
                    {course.icon}
                  </div>

                  <span className="text-blue-600 font-bold text-sm">
                    {course.tag}
                  </span>
                </div>

                <h2 className="text-3xl font-bold mt-5">
                  {course.title}
                </h2>

                <p className="text-gray-500 mt-3">
                  {course.lessons} lessons •{" "}
                  {course.level}
                </p>

                <div className="flex justify-between items-center mt-8">
                  <h3 className="text-3xl font-bold">
                    {course.price}
                  </h3>

                  <span className="text-orange-500">
                    {course.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        
        <div className="bg-white border-t p-8 flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-4xl font-bold">
              Can't find what you're looking for?
            </h2>

            <p className="text-gray-500 mt-4">
              Request a custom course or get in touch with
              our team.
            </p>
          </div>

          <button className="px-5 py-2 rounded-xl border hover:scale-105 transition-all duration-300">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default Courses;