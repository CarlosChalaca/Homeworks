import React, { useState } from "react";
import styles from "./styles/TreeMenu.module.scss";

const TreeMenu = ({ node }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  const handleClick = () => {
    if (hasChildren) setIsOpen(!isOpen);
  };

  return (
    <div className={styles.node}>
      <div onClick={handleClick} className={styles.item}>
        {hasChildren ? (isOpen ? "▾ " : "▸ ") : "- "}
        <a href={node.link}>{node.title}</a>
      </div>

      {isOpen && hasChildren && (
        <div className={styles.children}>
          {node.children.map((child, i) => (
            <TreeMenu key={i} node={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeMenu;
