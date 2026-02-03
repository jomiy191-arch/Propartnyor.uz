import React from 'react';
import './Video.css';

const Video = () => {
  return (
    <div className="video-container">
      <iframe
        src="https://www.youtube.com/embed/1La4QzGeaaQ" // sayohat/travel video
        title="Travel Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default Video;
