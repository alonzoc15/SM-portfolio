"use client";

import React from "react";
import Title from "@/components/Title";
import { portfolioSectionItems } from "@/data/data";
import PortfolioCard from "@/components/PortfolioCard";

//import motion
import { motion } from "motion/react";
import { staggerContainer, fadeInUp } from "@/motion/animations";

const PortfolioSec = () => {
    return (
        <section className="section">
            <motion.div 
                variants={staggerContainer} 
                initial="hidden" 
                whileInView="show" 
                viewport={{ once: true }} 
                className="container"
            >
                {/* Title */}
                <Title 
                    subtitle="Portfolio" 
                    title="Explore my photography work" 
                    link="View All Works" 
                />
                {/* Card wrapper */} 
                <motion.div 
                    variants={ staggerContainer } 
                    className="grid gap-12 mt-20 md:grid-cols-2 lg:grid-cols-3"
                >
                    {portfolioSectionItems.map(item => (
                        //card
                        <PortfolioCard 
                            key={item.id} 
                            img={item.imgUrl} 
                            title={item.title} 
                            date={item.date}
                        />
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}

export default PortfolioSec