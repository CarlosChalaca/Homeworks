import React, { useState, useEffect } from "react";
import { DoublyLinkedList } from "../DoublyLinkedList";

const BrowserPage = () => {
  const [browserList, setBrowserList] = useState(new DoublyLinkedList());
  const [currentPage, setCurrentPage] = useState(null);

  useEffect(() => {
    const list = new DoublyLinkedList();
    list.append("Google.com");
    list.append("YouTube.com");
    list.append("Facebook.com");
    list.append("Uao.edu.co");
    list.append("Reddit.com");
    setBrowserList(list);
    setCurrentPage(list.getCurrent());
  }, []);

  const goNext = () => {
    setCurrentPage(browserList.goNext());
  };

  const goPrev = () => {
    setCurrentPage(browserList.goPrev());
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>🌐 Browser History </h2>
      <p>Current Page: {currentPage}</p>
      <button onClick={goPrev}>⬅️ Back</button>
      <button onClick={goNext}>Forward ➡️</button>
    </div>
  );
};

export default BrowserPage;
