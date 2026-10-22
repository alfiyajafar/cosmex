import Link from "next/link";

const links = [
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Products",
    href: "/products",
  },
  {
    title: "Consultation",
    href: "/#consultation",
  },
  {
    title: "Contact",
    href: "/#contact",
  },
];

export default function NavLinks() {
  return (
    <>
      {links.map((link) => (
        <Link
          key={link.title}
          href={link.href}
          className="
            relative
            text-[15px]
            text-[#171512]
            transition
            after:absolute
            after:left-0
            after:-bottom-1
            after:h-[2px]
            after:w-0
            after:bg-[#b58a3c]
            after:transition-all
            hover:text-[#b58a3c]
            hover:after:w-full
          "
        >
          {link.title}
        </Link>
      ))}
    </>
  );
}