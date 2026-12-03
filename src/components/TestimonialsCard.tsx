"use client";

import React from 'react'
import Title from "./Title"
import Divider from "./Divider"
import { testimonialItems } from '@/data/data'
import SocialIcons from "./SocialIcons"
//import swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules"
import "swiper/css";

//import motion
import { motion } from "motion/react"
import { staggerContainer, fadeInUp } from '@/motion/animations';

import { 
    RiArrowLeftSLine, 
    RiArrowRightSLine, 
    RiStarFill 
} from '@remixicon/react'

const TestimonialsCard = () => {
    return (
        <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }} 
            className="container"
        >
            {/* Title */}
            <div>
                <Title 
                    subtitle="Testimonials" 
                    title="What My Clients Say" 
                    link="View All Testimonials"
                />
                <div className="mt-5">
                    <motion.p variants={fadeInUp}>Total Reviews</motion.p>
                    <motion.h3 variants={fadeInUp} className="text-2xl font-semibold">
                        22
                    </motion.h3>
                </div>
            </div>
            {/* Divider */}
            <Divider />
            {/* Slider */}
            <motion.div variants={fadeInUp}>
                <Swiper 
                    modules={[Navigation, Autoplay]} 
                    spaceBetween={30}
                    navigation={{
                        prevEl: ".prev-btn",
                        nextEl: ".next-btn",
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 1.5,
                        },
                        1024: {
                            slidesPerView: 2.5,
                        },
                    }}
                    autoplay={{
                        delay: 3000,
                        pauseOnMouseEnter: true,
                        disableOnInteraction: false,
                    }}
                >
                    {testimonialItems.map((item) => (
                        <SwiperSlide key={item.id}>
                            {/* Card */}
                            <div 
                                className="border border-neutral-800 rounded-[10px] p-10 bg-neutral-900 flex flex-col gap-5 aspect-video" 
                                key={item.id}
                            >
                                {/* Card Title */}
                                <div className="">
                                    <div>
                                        <h5>{item.name}</h5>
                                        <p>{item.location}</p>
                                    </div>
                                    {/* Social Icons */}
                                    <SocialIcons />
                                </div>
                                {/* Stars */}
                                <div className="flex items-center text-yellow-500 gap-2">
                                    <RiStarFill size={22} />
                                    <RiStarFill size={22} />
                                    <RiStarFill size={22} />
                                    <RiStarFill size={22} />
                                    <RiStarFill size={22} />
                                </div>
                                {/* text */}
                                <p>{item.text}</p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </motion.div>
            {/* navigation buttons */}
            <motion.div 
                variants={fadeInUp} 
                className="flex items-center gap-2 flex-wrap border border-neutral-800 max-w-max p-3 rounded-full mt-10"
            >
                <button className="prev-btn w-11 h-11 bg-neutral-800 flex items-center justify-center rounded-full aspect-square hover:bg-neutral-700 transition-colors">
                    <RiArrowLeftSLine size={30}/>
                </button>
                <button className="next-btn w-11 h-11 bg-neutral-800 flex items-center justify-center rounded-full aspect-square hover:bg-neutral-700 transition-colors">
                    <RiArrowRightSLine size={30}/>
                </button>
            </motion.div>
        </motion.div>
    )
}

export default TestimonialsCard