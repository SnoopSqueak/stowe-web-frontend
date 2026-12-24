import { useRef, useEffect } from 'react';

function VideoPlayer({videoId, thumbnailId}) {
  let videoSrc = `https://customer-96lzwi7g7h1k86i4.cloudflarestream.com/${videoId}/iframe`
  if (thumbnailId) videoSrc += "?poster=" + thumbnailId

  return (
    <div id="stowe-video-container" className="flex flex-col grow">
      <iframe
        src={videoSrc}
        loading="lazy"
        allowFullScreen
        className="flex grow shrink"
      ></iframe>
    </div>
  )
}

export default VideoPlayer