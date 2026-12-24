function About() {
  return (
    <>
        <h1 className="text-center text-4xl font-bold">Mike Stowe</h1>
        <div className="text-center m-5 mb-15 text-xl">
            I am a web developer and software engineer.
        </div>
        <h1 className="text-center text-4xl font-bold">This project</h1>
        <div className="text-center m-5 mb-15 text-xl">
            The purpose of this project is to serve video files that are hosted on CloudFlare.
        </div>
        <h1 className="text-center text-4xl font-bold">How to deploy</h1>
        <div className="text-center m-5 mb-15 text-xl">
            Clone the backend and the frontend in separate directories, or on separate machines. Set environment variables. Run the servers.
        </div>
    </>
  )
}

export default About
