import VideoPlayer from './VideoPlayer.jsx'

function Home() {
  return (
    <div className="m-5 flex flex-col grow">
      <div className="block text-xl text-center mb-5">Home page.</div>
      <VideoPlayer videoId="0f7844426cb448fbb7e642a63cd1a085"/>
    </div>
  )
}

export default Home
