export function Experience () {
  return (
    <>
      <div>
        <div className="text-white font-jersey text-2xl md:text-4xl sm:pr-50 pl-15 md:pl-20 pt-25">
          <h2 className="underline-offset-8 underline">Experience</h2>
          <div className="md:text-3xl text-2xl pl-3 pr-10 md:pr-0 md:pl-10 pt-10">
            <div className="pr-5 md:pr-0">
              <p className="text-[#faa4a4]">Generation Thailand – Junior Software Developer Bootcamp (Cohort 11)</p>
              <p className="indent-10 pt-3">Oct 2025 - Jan 2026</p>
            </div>
            <ul className="pl-5 md:pl-20 list-disc pt-2 md:text-2xl text-xl md:pr-0 pr-10">
              <li>Completed a full-stack development bootcamp focused on the MERN stack.</li>
              <li>Built and deployed <a href="https://lovin-candy.vercel.app/" target="_blank" className="text-[#faa4a4] cursor-pointer underline">Lovin Candy</a>, a full-stack custom candy ordering web application.</li>
              <li>Implemented key features including user login, a shopping cart system, and an admin dashboard for managing products and orders.</li>
              <li>Created RESTful APIs using Node.js and Express, and structured MongoDB databases to support application features.</li>
              <li>Collaborated in a team setting on planning, development, and project presentation.</li>
            </ul>
          </div>
          <div>
            <h2 className="pt-10 underline-offset-8 underline">University</h2>
            <div className="md:text-3xl text-2xl pl-3 pr-10 md:pr-0 md:pl-10 pt-10">
              <div className="pr-5 md:pr-0">
              <p className="text-[#faa4a4]">Mahidol University - Music Technology</p>
              <p className="indent-10 pt-3">2019 - 2023</p>
              </div>
              <ul className="pl-5 md:pl-20 list-disc pt-2 md:text-2xl text-xl md:pr-0 pr-10">
                <li>Studied music production, sound design, and audio technology.</li>
                <li>Worked with digital tools and software systems for audio processing.</li>
                <li>Built a strong foundation in analytical thinking and structured problem-solving.</li>
              </ul>
            </div>
          </div>
        </div>
        <div>
          {/* <hr className="text-white mx-30 mt-20 h-1 border-2 opacity-70"></hr> */}
        </div>
      </div>
    </>
  )
}