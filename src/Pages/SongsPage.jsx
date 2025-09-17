import React, { useState, useEffect } from "react";
import { LinkedList } from "../LinkedList";

const SongsPage = () => {
  const [songsList, setSongsList] = useState(new LinkedList());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSong, setCurrentSong] = useState(null);

  useEffect(() => {
    const list = new LinkedList();
    list.append("Song 1: Viva la vida - Coldplay");
    list.append("Song 2: Believer - Imagine Dragons");
    list.append("Song 3: Levitating - Dua Lipa");
    list.append("Song 4: Tití me preguntó - Bad Bunny");
    setSongsList(list);
    setCurrentSong(list.peek(0));
  }, []);

  const nextSong = () => {
    if (currentIndex < songsList.size() - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setCurrentSong(songsList.peek(newIndex));
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>🎵 Songs Player </h2>
      <p>Now Playing {currentSong}</p>
      <button onClick={nextSong}>Next Song ▶️</button>
    </div>
  );
};

export default SongsPage;
