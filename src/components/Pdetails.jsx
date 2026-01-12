import { motion } from "motion/react";


const Pdetails = ({
  title,
  description,
  subdesc = [],
  href,
  image,
  tags = [],
  close,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden backdrop-blur-sm">
      <motion.div className="relative max-w-2xl border shadow-sm rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10"
      initial={{opacity:0, scale:0.5}}
      animate={{opacity:1, scale:1}}
      transition={{duration:0.5}}
      >
        <button onClick={close} className="absolute p-2 rounded-sm top-7 right-2 bg-midnight hover:bg-gray-500 cursor-pointer">
          <img src="assets/close.svg" className="w-5 h-5" />
        </button>
        {image && (
          <img src={image} alt={title} className="w-full rounded-t-2xl" />
        )}
        <div className="p-5">
          <h5 className="mb-2 text-xl font-bold text-white">{title}</h5>
          <p className="mb-3 font-normal text-neutral-400">{description}</p>
          {subdesc.length > 0 && (
            <ul className="mt-3 list-disc list-inside">
              {subdesc.map((item, index) => (
                <li className="text-neutral-400" key={index}>
                  {item}
                </li>
              ))}
            </ul>
          )}
          <div className="flex items-center justify-between mt-4">
            <div className="flex gap-4">
              {tags.map((tag) => {
                return (
                  <img
                    key={tag.id}
                    src={tag.path}
                    alt={tag.name}
                    className="rounded-lg w-10 h-10 hover-animation"
                  />
                );
              })}
            </div>
            <a className="inline-flex items-center mt-4 gap-2 font-medium cursor-pointer hover-animation" href={href} target="_blank">
              View Project
              <img src="assets/arrow-up.svg" className="size-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Pdetails;
