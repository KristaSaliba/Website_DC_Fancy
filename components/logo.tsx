export const Logo = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 350 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Isometric Cube - Top face */}
      <path
        d="M30 0 L60 15 L30 30 L0 15 Z"
        fill="#f4d03f"
        stroke="#ffffff"
        strokeWidth="2"
      />
      {/* Isometric Cube - Left face */}
      <path
        d="M0 15 L0 45 L30 60 L30 30 Z"
        fill="#c9a227"
        stroke="#ffffff"
        strokeWidth="2"
      />
      {/* Isometric Cube - Right face */}
      <path
        d="M30 30 L30 60 L60 45 L60 15 Z"
        fill="#e6b800"
        stroke="#ffffff"
        strokeWidth="2"
      />

      {/* Text: DARIUS */}
      <text
        x="80"
        y="38"
        fontFamily="Playfair Display, Georgia, serif"
        fontSize="30"
        fontWeight="600"
        fill="#f4d03f"
        letterSpacing="4"
      >
        DARIUS
      </text>
      {/* Text: CUBED */}
      <text
        x="80"
        y="72"
        fontFamily="Playfair Display, Georgia, serif"
        fontSize="30"
        fontWeight="600"
        fill="#f4d03f"
        letterSpacing="4"
      >
        CUBED
      </text>
    </svg>
  );
};
