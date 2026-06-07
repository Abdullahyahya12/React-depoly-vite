const team = [
  {
    id: 1,
    name: "Abdullah Yahya",
    role: "Lead Instructor",
    skills: "React JS",
    initials: "AY",
  },

  {
    id: 2,
    name: "Ali Ahmad",
    role: "UI Designer",
    skills: "Tailwind CSS",
    initials: "AA",
  },

  {
    id: 3,
    name: "Sara Malik",
    role: "Curriculum Lead",
    skills: "HTML JS",
    initials: "SM",
  },

  {
    id: 4,
    name: "Umar Hassan",
    role: "Mentor",
    skills: "Next Node",
    initials: "UH",
  },
];

const features = [
  {
    id: 1,
    title: "Project-Based",
    desc: "Every concept backed by a real task",
  },

  {
    id: 2,
    title: "Modern Stack",
    desc: "React, Vite, Tailwind, Vercel",
  },

  {
    id: 3,
    title: "Certified",
    desc: "Certificate on course completion",
  },

  {
    id: 4,
    title: "Mentorship",
    desc: "Ongoing support after class",
  },
];

function About() {
  return (
    <div className="bg-gray-100 min-h-screen">

      

      <section className="bg-black text-white text-center py-24 px-5 animate-fadeIn">
        <button className="bg-green-600 px-5 py-2 rounded-full text-sm mb-5 hover:scale-110 transition-all duration-300">
          OUR STORY
        </button>

        <h1 className="text-6xl font-bold mb-6 animate-pulse">
          We Teach Code the Right Way
        </h1>

        <p className="max-w-2xl mx-auto text-gray-300">
          At Corvit Systems, we believe every student deserves to learn web
          development with real projects, real tools, and real guidance from
          day one.
        </p>
      </section>
      
      <section className="py-20 px-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">Meet the Team</h1>
          <p className="text-gray-500 mt-2">
            The people who make IT great
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">

          {team.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-8 text-center shadow-sm border hover:shadow-xl hover:-translate-y-3 hover:scale-105 transition-all duration-300"
            >
              <div  className="w-16 h-16 rounded-full bg-green-100 mx-auto flex items-center justify-center text-xl font-bold text-green-700 animate-bounce">
                {item.initials}
              </div>

              <h2 className="mt-5 text-xl font-semibold">
                {item.name}
              </h2>

              <p className="text-gray-500 mt-2">
                {item.role}
              </p>

              <button className="bg-gray-100 px-4 py-1 rounded-full text-sm mt-4 hover:bg-green-600 hover:text-white transition-all duration-300">
                {item.skills}
              </button>
            </div>
          ))}
        </div>
      </section>

      

      <section className="bg-white mx-10 rounded-2xl p-10 grid md:grid-cols-2 gap-10">

        <div>
          <h1 className="text-4xl font-bold mb-5">
            Why Students Choose Us
          </h1>

          <p className="text-gray-500 mb-6">
            We focus on practical, project-based learning so every student
            graduates with real work to show.
          </p>

          <ul className="space-y-4">
            <li className="hover:translate-x-2 transition-all duration-300">✅ Real projects in every session</li>
            <li className="hover:translate-x-2 transition-all duration-300">✅ PDF notes and handouts provided</li>
            <li className="hover:translate-x-2 transition-all duration-300">✅ Small class sizes for personal attention</li>
            <li className="hover:translate-x-2 transition-all duration-300">✅ Industry tools: VS Code, Git, Vercel</li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-5">

          {features.map((item) => (
            <div
              key={item.id}
             className="border rounded-2xl p-6 bg-gray-50 hover:bg-green-50 hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
            >
              <h2 className="text-xl font-bold mb-3">
                {item.title}
              </h2>

              <p className="text-gray-500">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default About;
