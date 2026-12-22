export function DeskCat() {
  return (
    <svg className="desk-cat" viewBox="0 0 36 32" shapeRendering="crispEdges">
      <path fill="#16162b" stroke="#f6ad56" d="M3 3h2v2h2v2h8V5h2V3h2v13h-2v2h3v2h2v4h2v6H4v-3h2V17H4v-2H2V7h1z"/>
      <g className="cat-tail">
        <path fill="#19182c" stroke="#f7ab5b" d="M21 27h7v-2h2v-8h4v10h-2v2h-2v2H20"/>
        <path fill="#c67b4d" d="M30 17h4v4h-4z"/>
      </g>
      <path fill="#734550" d="M4 6h1v2h2v1H4zm13 0h1v3h-3V8h2zM8 16h6v2H8zm8 4h3v2h2v3h-2v-2h-3z"/>
      <path fill="#fa933d" d="M6 17h11v2H6zM9 13h2v1H9z"/>
      <path fill="#ffe696" d="M9 19h2v2H9zM5 28h4v2H5zm7 0h4v2h-4z"/>
      <path className="cat-eyes" fill="#ffdd73" d="M5 10h3v2H5zm8 0h3v2h-3z"/>
    </svg>
  );
}

export function Bicycle() {
  return (
    <svg className="quay-bike" viewBox="0 0 58 38" fill="none" stroke="#101c2c" strokeWidth="2" shapeRendering="crispEdges">
      {[13,45].map(x => <g key={x} transform={"translate("+x+" 25)"}>
        <path stroke="#b09b83" strokeWidth="1" d="M-10 0h20M0-10v20M-7-7 7 7M-7 7 7-7"/>
        <circle r="11"/><circle r="2" fill="#ffbd61"/>
      </g>)}
      <path stroke="#202234" strokeWidth="3" d="M13 25 21 11h20L27 25H13M27 25 19 6M45 25 38 3h-5"/>
      <path stroke="#e88440" d="M14 24 21 12h17L27 24zM21 12l6 12"/>
      <path d="M14 6h11M32 3h6M2 12h14M28 25l2 5h4"/>
      <path fill="#7e472e" d="M42 8h13l-2 7h-9z"/>
      <path stroke="#f7c05d" d="M44 10h9m-8 3h7"/>
      <path className="bike-light" stroke="#ffe8a3" strokeWidth="3" d="M42 6h3"/>
    </svg>
  );
}

export function River() {
  return (
    <>
      <svg className="barge" viewBox="0 0 84 22" shapeRendering="crispEdges">
        <path fill="#0b2132" d="M1 12h8V6h44v5h8V3h14v9h8v3h-3v2h-4v2H9v-2H5v-2H1z"/>
        <path fill="#ae593a" d="M4 14h76v2H4zM8 5h47v2H8zm51-3h18v2H59z"/>
        <path fill="#ffd588" d="M12 8h6v3h-6zm9 0h6v3h-6zm9 0h6v3h-6zm9 0h6v3h-6zm9 0h3v3h-3zm16-3h3v5h-3zm5 0h4v5h-4z"/>
        <path fill="#ffe596" opacity=".65" d="M0 19h20v1H0zm24 1h16v1H24zm27-1h18v1H51z"/>
      </svg>
      <svg className="swifts" viewBox="0 0 56 24" fill="none" stroke="currentColor" strokeWidth="2" shapeRendering="crispEdges">
        <path d="M1 9h4v2h3v2h2v-2h3V9h5m5 7h3v2h2v2h2v-2h2v-2h3m0-14h6v2h3v2h2V4h3V2h5"/>
      </svg>
    </>
  );
}
