import { useState } from "react";

function Item({ item }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <li className="item-card">
      <h3>
        #{item.id} — {item.title}
      </h3>
      {expanded && <p className="item-body">{item.body}</p>}
      <button onClick={() => setExpanded((prev) => !prev)}>
        {expanded ? "Show Less" : "Read More"}
      </button>
    </li>
  );
}

export default Item;