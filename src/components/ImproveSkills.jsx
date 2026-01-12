import { useState, useRef, useEffect } from "react";

export default function ImproveSkills() { 
    const mainList = [
        "Learn new recepies",
        "Experiment with food",
        "Write your own recepies",
        "Know nutrition facts",
        "Get cooking tips",
        "Fun with different flavour",
    ];

    const extraList = [
        "Pair food with beverages",
        "Understand portion sizes",
        "Master cooking techniques",
        "Decorate dishes professionally",
        "Cook for special occasions",
    ];

    const [showMore, setShowMore] = useState(false);
    const extraRef = useRef(null);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        if (extraRef.current) {
            setHeight(showMore ? extraRef.current.scrollHeight : 0);
        }
    }, [showMore]);

    return (
        <>
            <h1 className="head">What Are We About</h1>
            <div className="section improve-skills">
                <div className="col img">
                    <img src="/img/gallery/img10.jpg" alt=""/>
                </div>

                <div className="col typo">
                    <h1 className="title">Improve Your Culinary Skills</h1>
                    
                    {/* Always visible skills */}
                    {mainList.map((item, index) => (
                        <p className="skill-item" key={index}>{item}</p>
                    ))}

                    {/* Extra skills with smooth slide */}
                    <div 
                        ref={extraRef} 
                        className="extra-skills" 
                        style={{ maxHeight: `${height}px` }}
                    >
                        {extraList.map((item, index) => (
                            <p className="skill-item" key={`extra-${index}`}>{item}</p>
                        ))}
                    </div>

                    <button 
                        className="btn" 
                        onClick={() => setShowMore(!showMore)}
                    >
                        {showMore ? "Show Less Skills" : "More Skills"}
                    </button>
                </div>
            </div>
        </>
    )
}
