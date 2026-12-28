import { type Topic, ink, paper, red, blue } from "./types";

const focalLength = 5;
const scale = 5;
const center = 210;
const axis = 137;
const tip = 117;
const rayEnd = 372;
const rayOneEnd =
  tip + ((rayEnd - center) * (axis - tip)) / (focalLength * scale);
const reveal = (t: number, start: number) =>
  Math.min(1, Math.max(0, (t - start) * 5));

function optics(distance: number) {
  const objectX = center - distance * scale;
  const rayTwoEnd =
    axis + ((rayEnd - center) * (axis - tip)) / (distance * scale);
  if (distance === focalLength) return { objectX, rayTwoEnd, image: null };
  const imageDistance = (focalLength * distance) / (distance - focalLength);
  const magnification = -imageDistance / distance;
  const x = center + imageDistance * scale;
  const y = axis + (tip - axis) * magnification;
  return { objectX, rayTwoEnd, image: { x, y, imageDistance, magnification } };
}

export const lens: Topic = {
  id: "lens",
  title: "Images through a converging lens",
  category: "Physics",
  color: "#d9e0fb",
  summary:
    "Move an object toward a lens. Two rays show where its upside-down image forms, or why a magnifying glass makes it look larger and upright.",
  steps: [
    [
      "Bend a parallel ray",
      "The red ray enters parallel to the optical axis. A converging lens bends it toward the focal point on the far side. The focal points are 5 cm from the center.",
      "Focal point",
    ],
    [
      "Trace a ray through the center",
      "In the thin-lens model, the blue ray passes straight through the center. Both rays started at the same point on the object. Where they meet, they show where that point appears in the image.",
      "Lens center",
    ],
    [
      "Bring the object closer",
      "Farther than 5 cm, the rays meet on the right and form a real, upside-down image. Closer than 5 cm, follow the dotted extensions to find an upright virtual image. At 5 cm, rays from the same point leave the lens in parallel.",
      "Image location",
    ],
  ],
  stepTimes: [0.26, 0.58, 0.9],
  parameter: ["Object distance", 2, 30, 10, "cm"],
  fact: "A projector catches a real image on a screen. A simple magnifying glass held close to a page produces a virtual image, which a screen alone cannot catch.",
  detail:
    "This paraxial thin-lens model treats refraction at both surfaces as a single change of direction at the center plane and exaggerates the object height and ray angles. It uses 1/f = 1/dₒ + 1/dᵢ and magnification −dᵢ/dₒ. Positive image distance places a real image beyond the lens. Negative image distance places a virtual image on the object's side. The focal case has no finite image. This model ignores chromatic aberration and lens thickness.",
  source:
    "https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses",
  quiz: [
    "Where do the outgoing rays meet when the object is closer than the focal point?",
    "They diverge and only their backward extensions meet",
    "On the right, where they form an upside-down image",
    "At the center of the lens",
  ],
  labelPositions: [
    [290, 24],
    [210, 24],
    [110, 24],
  ],
  points(t, distance) {
    const { image } = optics(distance);
    return [
      [center + focalLength * scale, axis],
      [center, axis],
      image ? [image.x, image.y] : [306, 142],
    ];
  },
  describeReading(t, distance) {
    const { image } = optics(distance);
    if (!image) return "Outgoing rays are parallel. No finite image.";
    const side = image.imageDistance > 0 ? "beyond" : "before";
    const kind = image.magnification < 0 ? "Real inverted" : "Virtual upright";
    return `${kind} image ${Math.abs(image.imageDistance).toFixed(1)} centimeters ${side} the lens. Image size ${Math.abs(image.magnification).toFixed(2)} times the object.`;
  },
  draw(t, distance) {
    const { objectX, rayTwoEnd, image } = optics(distance);
    const imageIsVirtual = image && image.imageDistance < 0;
    const arrowSize = image ? Math.min(5, Math.abs(image.y - axis) / 2) : 0;
    const arrowDirection = imageIsVirtual ? arrowSize : -arrowSize;
    const kind = !image
      ? "Parallel rays"
      : imageIsVirtual
        ? "Virtual image"
        : "Real image";
    return (
      <>
        <path d={`M24 ${axis}H396`} strokeDasharray="5 6" opacity="0.48" />
        <path
          d={`M210 50Q246 ${axis} 210 224Q174 ${axis} 210 50Z`}
          fill="#b1c8f8"
        />
        {[center - focalLength * scale, center + focalLength * scale].map(
          (x) => (
            <circle key={x} cx={x} cy={axis} r="4" fill={paper} />
          ),
        )}
        <path d={`M${objectX} ${axis}V${tip}m-5 5 5-5 5 5`} strokeWidth="4" />
        <path
          d={`M${objectX} ${tip}H${center}L${rayEnd} ${rayOneEnd}`}
          stroke={red}
          strokeWidth="4"
          pathLength="1"
          strokeDasharray={`${reveal(t, 0)} 1`}
        />
        <path
          d={`M${objectX} ${tip}L${center} ${axis} ${rayEnd} ${rayTwoEnd}`}
          stroke={blue}
          strokeWidth="4"
          pathLength="1"
          strokeDasharray={`${reveal(t, 1 / 3)} 1`}
        />
        <g opacity={reveal(t, 2 / 3)}>
          {imageIsVirtual && (
            <>
              <path
                d={`M${center} ${tip}L${image.x} ${image.y}`}
                stroke={red}
                strokeDasharray="4 4"
              />
              <path
                d={`M${center} ${axis}L${image.x} ${image.y}`}
                stroke={blue}
                strokeDasharray="4 4"
              />
            </>
          )}
          {image && (
            <path
              d={`M${image.x} ${axis}V${image.y}m-${arrowSize} ${arrowDirection} ${arrowSize} ${-arrowDirection} ${arrowSize} ${arrowDirection}`}
              strokeDasharray={imageIsVirtual ? "4 4" : undefined}
              strokeWidth="4"
            />
          )}
        </g>
        <rect
          x="98"
          y="243"
          width="224"
          height="31"
          rx="15"
          fill={paper}
          strokeWidth="2"
        />
        <text
          x="210"
          y="264"
          fontSize="16"
          textAnchor="middle"
          fill={ink}
          stroke="none"
          fontWeight="bold"
        >
          {kind}
          {image && ` · ${Math.abs(image.magnification).toFixed(2)}×`}
        </text>
      </>
    );
  },
};
