import { useState } from "react";
import { motion } from "motion/react";

const Ebutton = () => {
  const [copied, setCopied] = useState(false);
  const email = "divyansh1526k@gmail.com";
  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 5000);
  };
  return (
    <button
      onClick={() => {
        handleCopy();
      }}
      className="relative px-1 py-4 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-hidden"
    >
      <motion.p className=" flex items-center justify-center gap-2">
        <img
          src={copied ? "assets/copy-done.svg" : "assets/copy.svg"}
          className="w-5"
          alt="copy icon"
        />
        {copied ? "Copied!" : "Copy Email Address"}
      </motion.p>
    </button>
  );
};

export default Ebutton;
