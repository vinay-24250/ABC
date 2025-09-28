

const Home = () => {
  return (
    <div className="bg-gradient-to-br from-pink-50 via-white to-purple-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-12 text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide drop-shadow-lg">
          Aditi Mishra
        </h1>
        <p className="text-lg md:text-xl mt-2 opacity-90">
          Engineering Student | Java Enthusiast
        </p>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-16">
        {/* About Section */}
        <section className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 md:p-8 border border-purple-100">
          <h2 className="text-2xl font-semibold text-purple-600 mb-4">
            About Me
          </h2>
          <p className="leading-relaxed text-gray-700">
            My name is Aditi Mishra, 20, from Indore. I’m pursuing B.Tech in
            Computer Science and Engineering at Medi-Caps University and
            completed my schooling at St. John Higher Secondary School. I’m
            passionate about nature photography and cooking. As an active member
            of NSS, I’ve participated in community service initiatives that
            strengthened my teamwork, leadership, and strategic thinking skills.
            I’m eager to apply my knowledge through internships and placements
            that provide practical exposure and professional growth.
          </p>
        </section>

        {/* Skills */}
        <section className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 md:p-8 border border-pink-100">
          <h2 className="text-2xl font-semibold text-pink-500 mb-4">Skills</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-gray-700">
            {["Java", "HTML", "CSS", "SQL", "React"].map((skill, i) => (
              <li
                key={i}
                className="bg-pink-50 hover:bg-pink-100 text-pink-600 px-4 py-2 rounded-lg text-center shadow-sm transition font-medium"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Projects */}
        <section className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 md:p-8 border border-purple-100">
          <h2 className="text-2xl font-semibold text-purple-600 mb-4">
            Projects
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li className="hover:text-purple-500 transition">
              📌 Billventory
            </li>
            <li className="hover:text-purple-500 transition">
              📌 Online Portfolio Website
            </li>
          </ul>
        </section>

        {/* Education */}
        <section className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 md:p-8 border border-pink-100">
          <h2 className="text-2xl font-semibold text-pink-500 mb-4">
            Education
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800">
                Medicaps University
              </h3>
              <p className="text-gray-600">
                B.Tech Computer Science and Engineering
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">
                St. John Higher Secondary School
              </h3>
              <p className="text-gray-600">Higher Secondary Education</p>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 md:p-8 border border-purple-100">
          <h2 className="text-2xl font-semibold text-purple-600 mb-4">
            Certificates
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-1">
            <li>Cisco - Cybersecurity</li>
            <li>Cisco - Python Essentials 1</li>
            <li>AWS Cloud Foundations</li>
            <li>AWS Cloud Architecture</li>
          </ol>
        </section>

        {/* Contact */}
        <section className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 md:p-8 border border-pink-100">
          <h2 className="text-2xl font-semibold text-pink-500 mb-4">Contact</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <input
              type="email"
              placeholder="Your email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <textarea
              placeholder="Your message"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32 focus:ring-2 focus:ring-pink-400 outline-none"
            ></textarea>
            <button
              type="submit"
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-6 py-2 rounded-lg shadow transition"
            >
              Send
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default Home;
