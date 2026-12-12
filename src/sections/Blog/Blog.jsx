import {
  ArrowUpRight,
  Atom,
  Braces,
  Cloud,
  Layers,
  Clock3,
  CalendarDays,
} from "lucide-react";
import "./Blog.scss";

const posts = [
  {
    icon: Atom,
    category: "React.js",
    title: "React Performance Optimization Tips",
    text: "Practical tips to make your React applications faster and more efficient.",
    date: "Nov 28, 2026",
    read: "5 min read",
  },
  {
    icon: Braces,
    category: "Node.js",
    title: "Getting Started with Node.js & Express",
    text: "A beginner-friendly guide to building REST APIs with Node.js and Express.",
    date: "Nov 20, 2026",
    read: "7 min read",
  },{
    icon: Cloud,
    category: "Cloud",
    title: "Deploy a React App on AWS",
    text: "A step-by-step guide to hosting a React application with a modern cloud workflow.",
    date: "Nov 10, 2026",
    read: "6 min read",
  },
   {
    icon: Layers,
    category: "Full Stack Development",
    title: "The Complete Full-Stack Web Development Bootcamp",
    text: "End-to-end notes on building modern web apps from React frontends to Node.js APIs and databases.",
    date: "Nov 10, 2026",
    read: "6 min read",
  }


];

// export default function Blog() {
//   return (
//     <section className="section blog-section" id="blog">
//       <div className="container">
//         <div className="section-heading">
//           <span className="eyebrow">NOTES & LEARNINGS</span>
//           <h2>
//             Latest <span className="accent-text">Articles</span>
//           </h2>
//           <p>
//             Ideas, tutorials and practical notes from my development journey.
//           </p>
//         </div>
//         <div className="blog-grid">
//           {posts.map(({ icon: Icon, category, title, text, date, read }) => (
//             <article className="blog-card card" key={title}>
//               <div className="blog-icon">
//                 <Icon size={30} />
//               </div>
//               <div className="blog-content">
//                 <span className="blog-category">{category}</span>
//                 <h3>{title}</h3>
//                 <p>{text}</p>
//                 <div className="blog-meta">
//                   <span>
//                     <CalendarDays size={13} />
//                     {date}
//                   </span>
//                   <span>
//                     <Clock3 size={13} />
//                     {read}
//                   </span>
//                 </div>
//               </div>
//               <a
//                 href="#contact"
//                 className="blog-arrow"
//                 aria-label={`Read ${title}`}
//               >
//                 <ArrowUpRight />
//               </a>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// for rotating blong card 
export default function Blog() {
  const marqueePosts = [...posts, ...posts];

  return (
    <section className="section blog-section" id="blog">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">NOTES & LEARNINGS</span>
          <h2>
            Latest <span className="accent-text">Articles</span>
          </h2>
          <p>
            Ideas, tutorials and practical notes from my development journey.
          </p>
        </div>

        <div className="blog-marquee">
          <div className="blog-track">
            {marqueePosts.map(
              ({ icon: Icon, category, title, text, date, read }, index) => (
                <article
                  className="blog-card card"
                  key={`${title}-${index}`}
                  aria-hidden={index >= posts.length}
                >
                  <div className="blog-icon">
                    <Icon size={30} />
                  </div>
                  <div className="blog-content">
                    <span className="blog-category">{category}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {/* <div className="blog-meta">
                      <span>
                        <CalendarDays size={13} />
                        {date}
                      </span>
                      <span>
                        <Clock3 size={13} />
                        {read}
                      </span>
                    </div> */}
                  </div>
                  <a
                    href="#contact"
                    className="blog-arrow"
                    aria-label={`Read ${title}`}
                    tabIndex={index >= posts.length ? -1 : 0}
                  >
                    <ArrowUpRight />
                  </a>
                </article>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}