import { useState } from "react";

const playlists = [
  {
    title: "Classic Cartoons | WB Kids",
    embed: "https://www.youtube.com/embed/videoseries?list=PLJYf0JdTApCofHRdo-RXjd2uHUl1551oI",
  },
  {
    title: "Cartoon Classics Compilation",
    embed: "https://www.youtube.com/embed/videoseries?list=PLhGipfv0juZXQwciXts3t3RWZyIzDBgOt",
  },
  {
    title: "Bugs Bunny & Looney Tunes",
    embed: "https://www.youtube.com/embed/videoseries?list=PLckQZM6PG6qk7G_hmEazcdK-PlUFziuK0",
  },
];

const YouTubeCartoonTV = () => {
  const [channel, setChannel] = useState(0);

  const nextChannel = () => {
    setChannel((prev) => (prev + 1) % playlists.length);
  };

  return (
    <section className="py-32 flex justify-center">
      <div className="tv-body-large">

        {/* TV Screen */}
        <div className="tv-screen-large">
          <iframe
            src={playlists[channel].embed}
            title={playlists[channel].title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="tv-iframe"
          />
          <div className="scanlines" />
        </div>

        {/* Controls */}
        <div className="tv-controls">
          <button className="tv-button" onClick={nextChannel}>
            Change Channel
          </button>
        </div>

      </div>
    </section>
  );
};

export default YouTubeCartoonTV;
