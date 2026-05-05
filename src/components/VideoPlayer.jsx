import { useRef, useState } from "react";
import ReactPlayer from "react-player";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";

export default function VideoPlayer({ trailerKey, onClose }) {
  const playerRef = useRef();
  const containerRef = useRef(null);

  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleProgress = (state) => {
    setProgress(state.played);
  };

  const handleFullscreen = () => {
    if (!containerRef.current) return;

    if (containerRef.current.requestFullscreen) {
      containerRef.current.requestFullscreen();
    } else if (containerRef.current.webkitRequestFullscreen) {
      containerRef.current.webkitRequestFullscreen(); // Safari
    } else if (containerRef.current.msRequestFullscreen) {
      containerRef.current.msRequestFullscreen(); // IE/Edge legacy
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">

      {/* CLOSE BUTTON */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-white text-2xl z-50"
      >
        ✕
      </button>

      {/* PLAYER */}
      <div className="flex-1 relative">

        <ReactPlayer
          ref={playerRef}
          url={`https://www.youtube.com/watch?v=${trailerKey}`}
          playing={playing}
          volume={volume}
          muted={muted}
          onProgress={handleProgress}
          width="100%"
          height="100%"
        />

        {/* CONTROLS */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black p-4">

          {/* PROGRESS BAR */}
          <input
            type="range"
            min={0}
            max={1}
            step="0.01"
            value={progress}
            onChange={(e) => {
              playerRef.current.seekTo(parseFloat(e.target.value));
            }}
            className="w-full mb-3"
          />

          <div className="flex items-center justify-between text-white">

            {/* LEFT CONTROLS */}
            <div className="flex items-center gap-4">

              {/* PLAY / PAUSE */}
              <button onClick={() => setPlaying(!playing)}>
                {playing ? <Pause /> : <Play />}
              </button>

              {/* VOLUME */}
              <button onClick={() => setMuted(!muted)}>
                {muted ? <VolumeX /> : <Volume2 />}
              </button>

              <input
                type="range"
                min={0}
                max={1}
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
              />
            </div>

            {/* RIGHT CONTROLS */}
            <button
              onClick={handleFullscreen}
            >
              <Maximize />
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}