// data
import { NOTE_LINKS } from "@/data/note";

// image import
import ProfileImg from "@/assets/images/profile.jpg";

// style
import * as motion from "motion/react-client";
import { customScrollbar } from "@/lib/scrollbar";

// ui
import ImageSkeleton from "../ui/ImageSkeleton";

const NoteApp = () => {
  return (
    <div
      className={`relative h-full p-6 bg-background/80
      window-backdrop overflow-y-scroll ${customScrollbar}`}
    >
      <span className="mb-4 block text-sm text-center text-muted-foreground">
        Wed, 2025 Dec 10, 1:43 PM
      </span>

      <h2 className="mb-0 font-bold text-2xl">Profile</h2>
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 rounded-full overflow-hidden">
          <ImageSkeleton
            src={ProfileImg}
            alt="profile picture"
            className="select-none opacity-95 w-full aspect-square"
          />
        </div>
        <span className="mt-2 font-semibold">Milad Gharibi</span>
        <span className="text-sm text-muted-foreground">
          Front-End Developer
        </span>
        <div className="mt-8 flex gap-14">
          {NOTE_LINKS.map(({ icon: Icon, url }) => (
            <motion.a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.5 }}
              whileTap={{ scale: 0.8 }}
            >
              {<Icon size={30} />}
            </motion.a>
          ))}
        </div>
      </div>

      {/* seperator */}
      <div className="my-6 border-b-2 border-dashed border-gray-500"></div>

      <section>
        <h3 className="text-lg font-bold">About me</h3>
        <p className="mt-2">
          I&apos;m a self-taught{" "}
          <b className="underline underline-offset-1 decoration-wavy decoration-2 decoration-yellow-600">
            web developer
          </b>{" "}
          passionate about building{" "}
          <mark>modern, responsive, and user-friendly web applications</mark>.
          <br />
          <br />I primarily work with <b>JavaScript, </b> <b>TypeScript, </b>
          <b>React</b>, and <b>Next.js</b>, while expanding my skills in{" "}
          <b className="underline underline-offset-1 decoration-2 decoration-wavy decoration-purple-500">
            full-stack
          </b>{" "}
          development and backend technologies.
          <br />
          <br />
          I enjoy turning ideas into clean, practical, and well-structured
          digital experiences. From crafting intuitive user interfaces and
          interactive dashboards to working with APIs and databases, I focus on
          writing maintainable code and building solutions that solve real-world
          problems.
          <br />
          <br />
          Beyond web development, I&apos;m particularly interested in{" "}
          <mark>integrating AI into business applications</mark>, building
          intelligent automation workflows, and developing{" "}
          <mark>
            AI agents that help businesses streamline operations, reduce
            repetitive tasks, and improve efficiency
          </mark>
          .<br />
          <br />
          I&apos;m continuously learning, exploring new technologies, and
          improving my skills to build meaningful products that combine{" "}
          <mark>
            modern web development, thoughtful design, and practical AI
            solutions
          </mark>
          .
        </p>
      </section>
    </div>
  );
};

export default NoteApp;
