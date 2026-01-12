import { useState } from "react";
import CustomImage from "./CustomImage";
import './Hero.css';

export default function Hero() {
    const [showMore, setShowMore] = useState(false);

    const images = [
        "/img/gallery/img1.jpg",
        "/img/gallery/img2.jpg",
        "/img/gallery/img3.jpg",
        "/img/gallery/img4.jpg",
        "/img/gallery/img5.jpg",
        "/img/gallery/img6.jpg",
        "/img/gallery/img7.jpg",
        "/img/gallery/img8.jpg",
        "/img/gallery/img9.jpg",
    ];

    return (
        <div className="section hero">
            <div className="col first">
                <h1 className="title">Fun Facts Of Food</h1>
                
                <p className={`info ${showMore ? "expanded" : "collapsed"}`}>
                    CookZilla is your all-in-one cooking companion that helps you discover delicious recipes with ease.
                    From quick snacks to full meals, CookZilla brings simple steps, fresh ideas, and a love for cooking right to your kitchen. 
                    Our goal is to help users cook with confidence, improve their skills, and enjoy homemade food without complexity.
                    CookZilla is not just a recipe app—it’s a guide to confident and enjoyable cooking. 
                    Whether you are cooking for yourself or for others, CookZilla supports you with ideas that turn everyday ingredients into satisfying meals.
                    <br /><br />
                    With CookZilla, you can explore a huge variety of cuisines, learn new techniques, and even plan meals ahead of time. 
                    Our app provides step-by-step instructions, nutritional information, and helpful tips so cooking is never intimidating. 
                    It’s perfect for beginners, hobbyists, and experienced chefs alike.
                    <br /><br />
                    CookZilla also encourages creativity—mix and match ingredients, discover trending recipes, and share your own culinary creations with others. 
                    Turn your kitchen into a playground of flavors and textures, and make every meal a memorable experience.
                </p>

                <button 
                    className="btn" 
                    onClick={() => setShowMore(!showMore)}
                >
                    {showMore ? "Show Less" : "Explore More"}
                </button>
            </div>

            <div className="col gallery">
                {images.map((src, index) => (
                    <CustomImage key={index} imgSrc={src} pt={"90%"} />
                ))}
            </div>
        </div>
    );
}
