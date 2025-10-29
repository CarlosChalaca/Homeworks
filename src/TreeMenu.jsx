import React, { useState } from "react";

const TreeMenu = ({ node }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  const handleClick = () => {
    if (hasChildren) setIsOpen(!isOpen);
  };

  return (
    <div style={{ marginLeft: "10px" }}>
      <div onClick={handleClick}>
        {hasChildren ? (isOpen ? "▾ " : "▸ ") : "- "}
        <a href={node.link}>{node.title}</a>
      </div>

      {isOpen && hasChildren && (
        <div style={{ marginLeft: "15px" }}>
          {node.children.map((child, i) => (
            <TreeMenu key={i} node={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeMenu;

