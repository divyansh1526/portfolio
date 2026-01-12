import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/Globe";
import Logos from "../components/Logos";
import Ebutton from "../components/Ebutton";
import CurveLoop from "../components/CurveLoop";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiNodedotjs,
  SiPostman,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiExpress,
  SiPython,
  SiBootstrap,
} from "react-icons/si";

const techLogos = [
  { node: <SiHtml5 />, title: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { node: <SiCss3 />, title: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiBootstrap />, title: "Bootstrap", href: "https://getbootstrap.com" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiExpress />, title: "Express.js", href: "https://expressjs.com" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiPython />, title: "Python", href: "https://www.python.org" },
  { node: <SiCplusplus />, title: "C++", href: "https://isocpp.org" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  { node: <SiPostman />, title: "Postman", href: "https://www.postman.com" },
];


const About = () => {
  const grid2container = useRef();
  return (
    <section id="about" className="c-space section-spacing scroll-mt-10">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="assets/coding-pov.png"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <p className="headtext">Hi, I'm Divyansh Verma</p>
            <p className="subtext">
              I'm a passionate web developer with a knack for creating dynamic
              and responsive web applications. I enjoy bringing ideas to life
              through code.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo"></div>
        </div>
        <div className="grid-black-color grid-2">
          <div
            ref={grid2container}
            className="flex items-center justify-center w-full h-full"
          >
            <p
              className="flex items-end text-4xl sm:text-5xl
              md:text-4xl lg:text-5xl text-gray-500 font-bold"
            >
              Code with clarity
            </p>
            {/* Skill cards */}
            <Card
              style={{ transform: "rotate(30deg)", top: "20%", left: "2%" }}
              containerRef={grid2container}
              image="assets/logos/html5.svg"
            />
            <Card
              style={{ transform: "rotate(-15deg)", top: "10%", left: "35%" }}
              containerRef={grid2container}
              image="assets/logos/css3.svg"
            />
            <Card
              style={{ transform: "rotate(-10deg)", top: "5%", left: "66%" }}
              containerRef={grid2container}
              image="assets/logos/javascript.svg"
            />
            <Card
              style={{ transform: "rotate(0deg)", top: "20%", left: "80%" }}
              containerRef={grid2container}
              image="assets/logos/react.svg"
            />
            <Card
              style={{ transform: "rotate(-10deg)", top: "70%", left: "50%" }}
              containerRef={grid2container}
              image="assets/logos/azure.svg"
            />
            <Card
              style={{ transform: "rotate(30deg)", top: "60%", left: "5%" }}
              containerRef={grid2container}
              image="assets/logos/cplusplus.svg"
            />
            <Card
              style={{ transform: "rotate(70deg)", top: "60%", left: "65%" }}
              containerRef={grid2container}
              image="assets/logos/git.svg"
            />
            <Card
              style={{ transform: "rotate(50deg)", top: "60%", left: "85%"}}
              containerRef={grid2container}
              image="assets/Github.png"
            />
            <Card
              style={{ transform: "rotate(-10deg)", top: "20%", left: "17%" }}
              containerRef={grid2container}
              image="assets/logos/tailwindcss.svg"
            />
            <Card
              style={{ transform: "rotate(-40deg)", top: "70%", left: "35%" }}
              containerRef={grid2container}
              image="assets/logos/vs.svg"
            />
            <Card
              style={{ transform: "rotate(-40deg)", top: "70%", left: "19%" }}
              containerRef={grid2container}
              image="assets/logos/next.png"
            />
            <Card
              style={{ transform: "rotate(40deg)", top: "10%", left: "49%" }}
              containerRef={grid2container}
              image="assets/logos/mongo.png"
            />
          </div>
        </div>
        <div className="grid-default-color grid-3">
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p>I'm based in India, and open to remote work worldwide</p>
          </div>
          <figure className="absolute left-[22%] sm:left-[32%] md:left-[15%] lg:left-[25%] top-[10%]">
            <Globe />
          </figure>
        </div>
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center text-3xl sm:text-3xl md:text-2xl">
              Do you want to reach out to me?
            </p>
            <Ebutton />
          </div>
        </div>
        <div className="grid-default-color grid-5">
            <div className="absolute inset-x-0 w-full mt-4 md:mt-10"
              style={{
                height: "200px",
                overflow: "hidden",
              }}
            >
              <Logos
                logos={techLogos}
                speed={40}
                direction="right"
                logoHeight={48}
                gap={40}
                pauseOnHover
                scaleOnHover
                fadeOut
                fadeOutColor="none"
                ariaLabel="Technology partners"
              />
            </div>
          <div className="absolute inset-0">
            <CurveLoop
              marqueeText="Code  ✦  Design  ✦  Innovate  ✦  Create  ✦  Inspire  ✦  Build  ✦  Learn  ✦  Grow  ✦ "
              speed={1}
              curveAmount={275}
              direction="left"
              className="custom-text-style"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
