import { FaEnvelope, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const socialLinks = [
  { href: "https://www.github.com/dev0jha", icon: <FaGithub /> },
  { href: "https://www.linkedin.com/in/devhariojha", icon: <FaLinkedin /> },
  { href: "mailto:ojha6773@gmail.com", icon: <FaEnvelope /> },
  { href: "https://www.twitter.com/dev0jha", icon: <FaTwitter /> },
];

const Footer = () => {
  return (
    <footer className="w-screen bg-[#FF4654] py-4 text-black">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <a
          href="https://www.github.com/dev0jha"
          className="text-center text-sm font-light md:text-left"
        >
          ©dev0jha 2025. All rights reserved
        </a>

        <div className="flex justify-center gap-4  md:justify-start">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black transition-colors duration-500 ease-in-out hover:text-white"
            >
              {link.icon}
            </a>
          ))}
        </div>

        <a
          href="https://playvalorant.com/en-us/"
          target="_blank"
          className="text-center text-sm font-light hover:underline md:text-right"
        >
          © 2025 Riot Games, Inc. All Rights Reserved.
        </a>
      </div>
    </footer>
  );
};

export default Footer;
