
const Footer = () => {
  return (
    <footer className="mt-10 bg-gray-900 text-gray-300">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 text-center md:text-left">
        <div className="text-sm sm:text-base">
          Terms & Conditions | Privacy Policy
        </div>
        <div className="flex justify-center items-center gap-5">
          <a
            href="https://www.linkedin.com/in/divyansh-verma-36036a25a/"
            target="_blank"
            className="hover:scale-110 transition-transform duration-200"
          >
            <img
              className="w-6 h-6 sm:w-7 sm:h-7"
              src="assets/socials/linkedIn.svg"
              alt="LinkedIn"
            />
          </a>

          <a
            href="https://github.com/divyansh1526"
            target="_blank"
            className="hover:scale-110 transition-transform duration-200"
          >
            <img
              className="w-9 h-9 sm:w-10 sm:h-10"
              src="assets/logos/github.png"
              alt="GitHub"
            />
          </a>

          <a
            href="https://leetcode.com/u/Divyansh1526/"
            target="_blank"
            className="hover:scale-110 transition-transform duration-200"
          >
            <img
              className="w-5 h-6 sm:w-6 sm:h-7"
              src="assets/socials/leet.png"
              alt="LeetCode"
            />
          </a>
        </div>
        <div className="text-sm sm:text-base whitespace-nowrap">
          © 2025 Divyansh | All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
