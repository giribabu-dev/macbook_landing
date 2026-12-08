import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";

import { performanceImages, performanceImgPositions } from "../constants/index";

const Performance = () => {
    const sectionRef = useRef(null);
    const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

    useGSAP(() => {
        // Text: fade in and move up as it scrolls into view (all screen sizes).
        // Tailwind v4's translate-y-10 uses the CSS `translate` property, which GSAP's `y`
        // doesn't touch, so clear it and let GSAP own the offset.
        gsap.set(".content p", { translate: "none" });
        gsap.fromTo(".content p",
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power1.out",
                scrollTrigger: {
                    trigger: ".content p",
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                    invalidateOnRefresh: true,
                },
            }
        );

        if (isMobile) return;

        // Desktop: one scrubbed timeline for the section, every image animating from time 0.
        const timeline = gsap.timeline({
            defaults: { duration: 2, ease: "power1.inOut" },
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "center center",
                scrub: 1,
                invalidateOnRefresh: true,
            },
        });

        performanceImgPositions.forEach(({ id, left, right, bottom, transform }) => {
            if (id === "p5") return;

            const vars = {};
            if (left !== undefined) vars.left = `${left}%`;
            if (right !== undefined) vars.right = `${right}%`;
            if (bottom !== undefined) vars.bottom = `${bottom}%`;
            if (transform !== undefined) vars.transform = transform;

            timeline.to(`.${id}`, vars, 0);
        });
    }, { scope: sectionRef, dependencies: [isMobile], revertOnUpdate: true });

    return (
        <section id="performance" ref={sectionRef}>
            <h2>Next-level graphics performance. Game on.</h2>

            <div className="wrapper">
                {performanceImages.map(({ id, src }) => (
                    <img key={id} className={id} src={src} alt={id} />
                ))}
            </div>

            <div className="content">
                <p>
                    Run graphics-intensive workflows with a responsiveness that keeps up with your imagination.
                    The M4 family of chips features a GPU with a second-generation hardware-accelerated ray tracing
                    engine that renders images faster, so
                    {' '} <span className="text-white">gaming feels more immersive and realistic than ever.
                    </span> {' '}
                    And Dynamic Caching optimizes fast on-chip memory to dramatically increase average GPU utilization -
                    driving a huge performance boost for the most demanding pro apps and games.
                </p>
            </div>
        </section>
    )
};

export default Performance;
