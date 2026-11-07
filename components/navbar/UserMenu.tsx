import Link from "next/link";

export default function UserMenu() {
  return (
    <Link
      href="/login"
      aria-label="Login or Sign Up"
      className="
        flex
        h-7
        w-10
        items-center
        justify-center
        rounded-full
        border
        border-[#171512]
        text-[#171512]
        transition
        hover:bg-[#e8dfd1]
        hover:border-[#b58a3c]
        hover:text-[#171512]
      "
    >
      {/* User icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-[18px] w-[18px]"
      >
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.8-3.2 3.2-5 7-5s6.2 1.8 7 5" />
      </svg>
    </Link>
  );
}