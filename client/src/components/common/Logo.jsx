import { Link } from "react-router-dom";

export default function Logo({ size = "md" }) {
  const cls = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-xl";
  return (
    <Link to="/" className={`${cls} font-bold tracking-tight`}>
      Smart<span className="text-violet-400">Prep</span>
    </Link>
  );
}