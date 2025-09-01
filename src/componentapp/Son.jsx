import React from "react";

const Son = React.memo(({ numero, increment }) => {
  console.log("Renderizando hijo:", numero);

  return (
    <button
      className="m-2 px-4 py-2 bg-blue-500 text-white rounded"
      onClick={() => increment(numero)}
    >
      {numero}
    </button>
  );
});

export default Son;