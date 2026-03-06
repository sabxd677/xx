export default function SAFlag({ className = "w-8 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 900 600"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="900" height="600" fill="#002395" />
      <rect y="400" width="900" height="200" fill="#DE3831" />
      <rect y="200" width="900" height="200" fill="#FFF" />
      <polygon points="0,0 0,600 450,300" fill="#007A4D" />
      <polygon
        points="0,0 0,600 450,300"
        fill="none"
        stroke="#FFB612"
        strokeWidth="60"
      />
      <polygon
        points="0,0 0,600 450,300"
        fill="none"
        stroke="#FFF"
        strokeWidth="30"
        strokeLinejoin="round"
      />
      <rect y="220" x="300" width="600" height="160" fill="#007A4D" />
      <rect y="240" x="300" width="600" height="120" fill="#007A4D" />
      <polygon points="150,200 300,200 300,400 150,400 0,300" fill="#007A4D" />
      <polygon
        points="150,200 300,200 300,400 150,400 0,300"
        fill="none"
        stroke="#FFB612"
        strokeWidth="30"
      />
      <polygon points="150,230 270,230 270,370 150,370 30,300" fill="#000" />
    </svg>
  );
}
