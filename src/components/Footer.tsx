import React from "react"
import MarqueeSec from "./MarqueeSec"
import { footerList } from "@/data/data"
import Button from "./button"
import Link from "next/link"

const Footer = () => {
    return (
        <footer>
            <div>
                {/* Footer lg text */}
                <div className="container">
                    <div className="">
                        <h1> STay in Your Lane</h1>
                    </div>
                </div>
                {/* marquee */}
                <MarqueeSec />
                {/* Footer top */}
                <div className="container">
                    {/* wrapper */}
                    <div>
                        <p className="">A Passionate Vehicle for Automtive Photography</p>
                        {/* Button */}
                        <Button label="Let's"/>
                        <h2>Work Together</h2>
                    </div>
                    {/* Footer list */}
                    {footerList.map((item) => (
                        <div className="" key={item.id}>
                            <p className="">{item.title}</p>
                            {/* list */}
                            <ul className="">
                                {item.links.map((link, index) =>(
                                    <li key={index}>
                                        <Link href="#">{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                {/* Footer bottom */}
                <div className="">
                    <div className="container">
                        {/* Links */}
                        <div className=""></div>
                        {/* wrapper */}
                        <div className=""></div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer