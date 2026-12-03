"use client"
import React from 'react'
import Image from "next/image"

//import motion
import { motion } from "motion/react"
import { fadeInUp } from '@/motion/animations'

interface cardProps {
    label: string;
}

const ServicesCard = ({label}) => {
    return (
        <motion.div variants={fadeInUp}>
            <div className="flex items-center gap-2 mb-3 border border-neutral-800 py-6 px-5">
                <Image src="/images/star-shape.svg" alt="icon" width={30} height={20} />
                <span>{label}</span>
            </div>
        </motion.div>
    )
}

export default ServicesCard