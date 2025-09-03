"use client";
import { useState, useEffect } from "react";
import Container from "../../../components/common/Container";
import Image from "next/image";
import FullContainer from "../../common/FullContainer";
import Button from "../../common/Button";

const Hero = () => {
    const words = ["SEO Agencies", "Bloggers", "Marketers", "Publishers"];
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[currentWordIndex];

        const isWordComplete = !isDeleting && displayedText === currentWord;
        const isWordEmpty = isDeleting && displayedText === "";

        // choose delay dynamically (pause 1s when word completes)
        const delay = isWordComplete ? 1000 : isDeleting ? 50 : 100;

        const timeout = setTimeout(() => {
            if (isWordComplete) {
                setIsDeleting(true);
                return;
            }

            if (isWordEmpty) {
                setIsDeleting(false);
                setCurrentWordIndex((i) => (i + 1) % words.length);
                return;
            }

            const next = isDeleting
                ? currentWord.slice(0, displayedText.length - 1)
                : currentWord.slice(0, displayedText.length + 1);

            setDisplayedText(next);
        }, delay);

        return () => clearTimeout(timeout);
    }, [displayedText, isDeleting, currentWordIndex, words]);

    return (
        <FullContainer className="bg-gray-200 to-white relative pt-32 min-h-screen">
            <Container className="relative z-10">
                <div className="">
                    <div className="flex flex-col items-center justify-center gap-12 pt-20 pb-16">
                        {/* Text Section */}
                        <div className="text-center space-y-6">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight  text-center leading-tight">
                                All-In-One Link Building Software for <br />
                                <span className="text-secondary bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm inline-block mt-4">
                                    {displayedText}
                                    <span className="animate-pulse">|</span>
                                </span>
                            </h1>
                            <p className="text-xl max-w-2xl mx-auto leading-relaxed">
                                Streamline your outreach campaigns and build high-quality backlinks with our powerful automation platform
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
                                <Button
                                    variant="primary"
                                    size="lg"
                                    href="/signup"
                                >
                                    Start Free Trial
                                </Button>
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    href="/demo"
                                >
                                    Watch Demo
                                </Button>
                            </div>
                        </div>
                        {/* Image Section */}
                        <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                            <Image src="/st-images/homesecreeenshort.png" alt="link binding" width={2000} height={2000} className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </Container >
        </FullContainer>
    );
};

export default Hero;
