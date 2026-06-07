function Home(){

    const courses = [
   {
    category: "FRONTEND",
    title: "HTML & CSS Basics",
    lessons: "8 lessons",
    duration: "4 weeks",
    price: "Rs. 2,500",
    icon: "🌐",
    bg: "bg-red-50",
 },
 {
    category: "JAVASCRIPT",
    title: "JS DOM & Arrays",
    lessons: "12 lessons",
    duration: "5 weeks",
    price: "Rs. 3,500",
    icon: "⚡",
    bg: "bg-indigo-50",
},
{
    category: "REACTJS",
    title: "React + Tailwind",
    lessons: "15 lessons",
    duration: "6 weeks",
    price: "Rs. 5,000",
    icon: "⚛️",
    bg: "bg-green-50",
},
];

const features = [
    {
      icon: "🎯",
      title: "Task-Based Learning",
      desc: "Learn by building real projects from day one",
      bg: "bg-red-100",
    },

    {
      icon: "🧠",
      title: "Live Sessions",
      desc: "Interactive classes with your instructor",
      bg: "bg-blue-100",
    },

    {
      icon: "📄",
      title: "Handouts",
      desc: "PDF notes after every session",
      bg: "bg-green-100",
    },

    {
      icon: "🏆",
      title: "Certificate",
      desc: "Earn a certificate on completion",
      bg: "bg-purple-100",
    },
  ];

    return(
    <div>
        <section className="px-10 py-16 bg-[#030312] text-white">
            <div className="grid md:grid-cols-2 gap-10 items-center">
                {/* left */}
                <div>
                    <button className="bg-orange-300 border rounded-full px-5 py-2 mb-8 animate-bounce">
                          🚀 Now with React + Tailwind
                    </button>
                    <h1 className="text-6xl md:text-7xl font-extrabold leading-tight transition-all duration-500 hover:scale-105">Learn To Build <br />
                    Real <span className="text-orange-500">Web</span> <br />
                    Apps
                  </h1>
                   <p className="text-gray-400 mt-8 text-xl leading-9">
                     Master HTML, CSS, Tailwind, JavaScript and ReactJS
                     with hands-on projects and real code you actually
                     understand.
                    </p>
                    <div className="flex gap-5 mt-10">
             <button className="bg-orange-500 hover:bg-orange-600 hover:scale-110 transition-all duration-300 px-8 py-4 rounded-2xl font-bold text-lg">
                Explore Courses
              </button>

              <button className="border border-gray-700 px-8 py-4 rounded-2xl text-lg hover:border-orange-500 hover:scale-110 transition-all duration-300">
                Watch Demo
              </button>
            </div>
                </div>
                {/* Right Card */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#1a0d0d] border border-orange-900 rounded-3xl p-8 hover:-translate-y-4 hover:shadow-orange-500/20 hover:shadow-2xl transition-all duration-500">
                <h2 className="text-5xl font-bold text-orange-500">120+</h2>
                <p className="text-gray-400 mt-5">Student Enrolled</p>
              </div>
              <div className="bg-[#11111f] border border-gray-800 rounded-3xl p-8 hover:-translate-y-4 hover:shadow-2xl transition-all duration-500">
                <h2 className="text-5xl font-bold">6</h2>
                <p>Courses Available</p>
              </div>
              <div className="bg-[#11111f] border border-gray-800 rounded-3xl p-8 hover:-translate-y-4 hover:shadow-2xl transition-all duration-500">
                <h2 className="text-5xl font-bold">98%</h2>
                <p>Completion Rate</p>
              </div>
              <div className="bg-[#1a0d0d] border border-orange-900 rounded-3xl p-8 hover:-translate-y-4 hover:shadow-orange-500/20 hover:shadow-2xl transition-all duration-500">
                <h2 className="text-5xl font-bold text-orange-500">4.9★</h2>
                <p className="text-gray-400 mt-5">Average Rating</p>
              </div>
            </div>
           </div>
        </section>
      
      {/* Fetured Courses */}
      <section className="bg-white px-10 py-16">
        <div className="flex justify-between mb-10">
          <h1 className="text-5xl font-bold">Featured Courses</h1>
           <button className="text-orange-500 font-semibold ">
            See all →
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((courses, index) => (
            <div 
            key={index}
              className="border rounded-3xl overflow-hidden hover:-translate-y-4 hover:shadow-2xl transition-all duration-500">
                <div
                className={`${courses.bg} h-32 flex items-center justify-center text-5xl transition-all duration-500 hover:scale-125`}>
                 {courses.icon}
                </div>
                <div 
                className="p-6"
                >
                  <p className="text-gray-500 font-bold text-sm">
                  {courses.category}
                </p>
                <h2 className="text-3xl font-bold mt-4 text-black">
                  {courses.title}
                </h2>
                <p className="text-gray-500 mt-4">
                  {courses.lessons} • {courses.duration}
                </p>
                <div className="flex justify-between items-center mt-8 border-t pt-5">
                  <h3 className="text-4xl font-bold text-black">
                    {courses.price}
                  </h3>

                  <button className="bg-[#050514] text-white px-5 py-2 rounded-xl hover:bg-orange-500 hover:scale-110 transition-all duration-300">
                    Enroll
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Feature Section */}
      <section  className="bg-[#f5f4f1] px-10 py-16">
        <div  className="grid md:grid-cols-4 gap-8">
          {features.map((features, index) => (
            <div
            key={index}
            className="bg-white rounded-3xl p-8 text-center border hover:-translate-y-4 hover:shadow-2xl transition-all duration-500"
            >
               <div
                className={`${features.bg} w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mx-auto`}>
                {features.icon}
              </div>
               <h2 className="text-3xl font-bold mt-8 text-black">
                {features.title}
              </h2>
              <p className="text-gray-500 mt-5 text-lg leading-8">
                {features.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
    )
}
export default Home;
