export default function SpaceBackdrop() {
  return (
    <div className="space-backdrop" aria-hidden="true">
      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />
      <svg className="orbit-drawing orbit-drawing-top" viewBox="0 0 700 700">
        <path d="M77 395C95 192 279 51 470 83c180 30 258 201 183 349-73 144-274 230-444 152C64 517 15 340 83 206" />
        <path d="M128 441c79 119 249 155 377 74 132-84 169-262 81-389" />
        <circle cx="594" cy="190" r="5" />
        <path className="orbit-tick" d="m578 202 32-24m-18 6 7 10" />
      </svg>
      <svg className="orbit-drawing orbit-drawing-bottom" viewBox="0 0 600 600">
        <path d="M74 367C15 206 151 51 325 61c167 10 277 183 209 335-71 160-289 196-412 74" />
        <path d="M129 124c86-70 220-78 312-7" />
        <circle cx="122" cy="124" r="4" />
      </svg>
      <div className="space-grain" />
    </div>
  )
}
