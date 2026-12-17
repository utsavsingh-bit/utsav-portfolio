
function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-t border-neutral-800"
    >
      <p className="text-neutral-500 text-sm tracking-widest mb-6">
        01 / ABOUT ME
      </p>

      <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
        Curiosity drives me.
        <br />
        Technology inspires me.
      </h2>

      <p className="text-neutral-400 leading-relaxed max-w-3xl mt-6">
        I'm an engineering student with an interest in
        software development, data science and artificial
        intelligence. I enjoy understanding how technology
        works and applying my knowledge to practical
        problems. I'm currently developing my technical
        skills through continuous learning and hands-on
        projects.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mt-12">

        <div className="border border-neutral-800 rounded-2xl p-8 hover:border-neutral-500 transition">
          <h3 className="text-xl font-semibold mb-4">
            Education
          </h3>
          <p>NIIT University</p>
          <p className="text-neutral-400 mt-2">
            B.Tech - Data Science Specialization
          </p>
          <p className="text-neutral-500 mt-2">
            2024 - 2028
          </p>
        </div>

        <div className="border border-neutral-800 rounded-2xl p-8 hover:border-neutral-500 transition">
          <h3 className="text-xl font-semibold mb-4">
            Current Focus
          </h3>
          <p className="text-neutral-400 leading-loose">
            Software Development
            <br />
            Backend Development
            <br />
            Artificial Intelligence
          </p>
        </div>

        <div className="border border-neutral-800 rounded-2xl p-8 hover:border-neutral-500 transition">
          <h3 className="text-xl font-semibold mb-4">
            Interests
          </h3>
          <p className="text-neutral-400 leading-loose">
            Problem Solving
            <br />
            Machine Learning
            <br />
            Emerging Technologies
          </p>
        </div>

        <div className="border border-neutral-800 rounded-2xl p-8 hover:border-neutral-500 transition">
          <h3 className="text-xl font-semibold mb-4">
            My Goal
          </h3>
          <p className="text-neutral-400 leading-relaxed">
            Become a skilled software developer capable
            of building meaningful solutions to real-world
            problems.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;
