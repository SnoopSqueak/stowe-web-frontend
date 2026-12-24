function About() {
  return (
    <div className="m-5 flex flex-col grow">
        <h1 className="text-center text-4xl font-bold grow">Mike Stowe</h1>
        <div className="text-center m-5 mb-15 text-xl grow">
            I am a web developer and software engineer.
        </div>
        <h1 className="text-center text-4xl font-bold grow">This project</h1>
        <div className="text-center m-5 mb-15 text-xl grow">
            The purpose of this project is to serve video files that are hosted on CloudFlare.
        </div>
        <h1 className="text-center text-4xl font-bold grow">How to deploy</h1>
        <div className="text-center m-5 mb-15 text-xl grow">
            Clone the backend and the frontend in separate directories, or on separate machines. Set environment variables. Run the servers.
        </div>
    </div>
  )
}

export default About
