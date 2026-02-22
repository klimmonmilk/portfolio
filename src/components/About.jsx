export function About () {
  return (
    <>
      <div className="text-white font-jersey text-2xl md:text-4xl text-right pr-20 pl-15 md:pr-50 md:pl-30 pt-20">
        <p className="pb-10 underline-offset-8 underline">About Me</p>
        <p className="text-xl md:text-3xl text-justify indent-20">
          Hi, I’m a software developer who enjoys building things that work smoothly behind the scenes. I’m especially into <span className="text-[#F0A4A4]">back-end development</span> — designing APIs, working with databases, and making sure everything connects the way it should. I’ve built projects using the <span className="text-[#F0A4A4]">MERN stack (MongoDB, Express, React, Node.js)</span>, creating full-stack applications from start to finish and learning how to keep code clean and scalable along the way. I’m also a Generation Bootcamp (Cohort 11) graduate, where I grew both technically and through team projects. Still learning, still curious, and always excited to build better things.
        </p>
      </div>
      <div>
        {/* <hr className="text-white mx-30 mt-20 h-1 border-2 opacity-30"></hr> */}
      </div>
    </>
  )
}