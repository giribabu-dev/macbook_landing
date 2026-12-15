import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Showcase = () => {

    const sectionRef = useRef(null);
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)' });

    useGSAP(() => {
        if (!isTablet) {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                    pin: true
                }
            });
            timeline
                .to(".mask img", {
                    transform: 'scale(1.1)'
                })
                .to('.content', {
                    opacity: 1, y: 0, ease: 'power1.in'
                })
        }
    }, { scope: sectionRef, dependencies: [isTablet], revertOnUpdate: true });

    return (
        <section id="showcase" ref={sectionRef}>
            <div className="media">
                <video
                    src="/videos/game.mp4"
                    loop muted autoPlay playsInline
                    onLoadedMetadata={() => ScrollTrigger.refresh()}
                />
                <div className="mask">
                    <img src="/mask-logo.svg" alt="" aria-hidden="true" />
                </div>
            </div>

            <div className="content">
                <div className="wrapper">
                    <div className="lg:max-w-md">
                        <h2>Rocket Chip</h2>
                        <div className="space-y-5 mt-7 pe-10">
                            <p>
                                Introducing {" "}
                                <span className="text-white">
                                    M4, the next generation of Apple silicon
                                </span>
                                .
                            </p>
                            <p>
                                It drives Apple Intelligence on MacBook Pro, so you can write, create and accomplish more with ease. All in a design that's unbelievably thin, light and powerful.
                            </p>
                            <p>
                                A brand-new display engine delivers breathtaking precision, color accuracy and brightness. And a next-gen GPU with hardware-accelerated ray tracing brings console-level graphics to your fingertips.
                            </p>
                            <p className="text-primary">
                                Learn more about Apple intelligence
                            </p>
                        </div>
                    </div>

                    <div className="max-w-3xs space-y-14">
                        <div className="space-y-2">
                            <p>Up to</p>
                            <h3>4x faster</h3>
                            <p>pro rendering performance than M2</p>
                        </div>
                        <div>
                            <p>Up to</p>
                            <h3>1.5x faster</h3>
                            <p>CPU performance than M2</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
};

export default Showcase;