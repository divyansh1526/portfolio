import Pdetails from "./Pdetails";
import { useState } from "react";

const Project = ({ title, description, subdesc, href, image, tags }) => {
  const [ishide, setishide] = useState(false);
  return (
    <>
      <div className="flex-wrap items-center justify-between space-y-14 sm:flex sm:space-y-0 sm:space-x-6 mt-12">
        <div className="mb-4">
          <p className="text-2xl">{title}</p>
          <div className="flex gap-5 mt-2 text-sand">
            {tags.map((tag) => (
              <span key={tag.id}>{tag.name}</span>
            ))}
          </div>
        </div>
        <button
          onClick={() => setishide(true)}
          className="flex items-center gap-1 cursor-pointer hover-animation mt-4">
          Read More
          <img src="assets/arrow-right.svg" className="w-5" />
        </button>
      </div>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      {ishide && (
        <Pdetails
          title={title}
          description={description}
          subdesc={subdesc}
          href={href}
          image={image}
          tags={tags}
          close={() => setishide(false)}
        />
      )}
    </>
  );
};

export default Project;
