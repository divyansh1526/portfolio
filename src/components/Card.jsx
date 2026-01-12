import { motion } from "motion/react";


const Card = ({ style, image, containerRef }) => {
  return (
    <motion.img 
      src={image} 
      alt={"card image"} 
      className="absolute w-15 cursor-grab" 
      style={style}
      drag
      dragConstraints={containerRef}
      dragElastic={1}
    />
  )
};

export default Card;
