
import { useEffect } from "react";
import "../styles/scroll-to-reveal.css";

function ScrollReveal() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const observedElements = new Set();

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const element = entry.target;

                    if (entry.isIntersecting) {
                        element.classList.add("is-visible");

                        if (element.dataset.reveal !== "repeat") {
                            observer.unobserve(element);
                        }
                    } else if (element.dataset.reveal === "repeat") {
                        element.classList.remove("is-visible");
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        const observeElements = () => {
            document.querySelectorAll("[data-reveal]").forEach((element) => {
                if (observedElements.has(element)) return;

                observedElements.add(element);
                observer.observe(element);
            });
        };

        observeElements();

        const mutationObserver = new MutationObserver(observeElements);

        mutationObserver.observe(document.body, {
            childList: true,
            subtree: true
        });

        return () => {
            mutationObserver.disconnect();
            observer.disconnect();
            observedElements.clear();
        };
    }, []);

    return null;
}

export default ScrollReveal;
