import { useRef, useState } from "react";
import BookCover from "./BookCover";

export default function Book3D({
  coverUrl,
  backUrl = null,
  title = "The Agamas",
  spineColor = "#3b0711",
  spineLabel,
  badge = null,
  variant = "card",
  onClick,
  className = "",
}) {
  const [imgError, setImgError] = useState(false);
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e) => {
    if (variant !== "showcase" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = -16 + (px - 0.5) * 10; // gentle ±5deg around -16deg
    const rx = 2.5 + (0.5 - py) * 5; // gentle ±2.5deg
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (variant !== "showcase") return;
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const bookStyle =
    variant === "showcase" && tilt.active
      ? {
          transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg) translateY(-2px)`,
          "--ag-sheen-x": `${tilt.gx}%`,
          "--ag-sheen-y": `${tilt.gy}%`,
        }
      : undefined;

  return (
    <div
      ref={stageRef}
      className={`ag-book3d-stage ag-book3d--${variant}${
        tilt.active ? " is-tilting" : ""
      } ${onClick ? "cursor-pointer" : ""} ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ "--ag-book-spine": spineColor }}
    >
      <div className="ag-book3d-shadow" aria-hidden="true" />
      <div className="ag-book3d" style={bookStyle}>
        <div className="ag-book3d-back" aria-hidden="true">
          {backUrl && (
            <img
              src={backUrl}
              alt=""
              className="ag-book3d-img"
              draggable={false}
            />
          )}
        </div>
        <div className="ag-book3d-pages" aria-hidden="true" />
        <div className="ag-book3d-pages-top" aria-hidden="true" />
        <div className="ag-book3d-pages-bottom" aria-hidden="true" />
        <div className="ag-book3d-spine" aria-hidden="true">
          <span>{(spineLabel || title || "THE AGAMAS").toUpperCase()}</span>
        </div>
        <div className="ag-book3d-front">
          {badge}
          {coverUrl && !imgError ? (
            <img
              src={coverUrl}
              alt={title}
              className="ag-book3d-img"
              loading="eager"
              decoding="async"
              draggable={false}
              onError={() => setImgError(true)}
            />
          ) : (
            <BookCover imageUrl={null} title={title} author="" />
          )}
          <div className="ag-book3d-hinge" aria-hidden="true" />
          <div className="ag-book3d-sheen" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
