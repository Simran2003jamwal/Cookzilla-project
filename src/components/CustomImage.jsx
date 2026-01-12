export default function CustomImage({imgSrc,pt})
{
    return(
        <div className="custom-Image"style={{paddingTop: pt}}>
            <img src={imgSrc} alt=""/>
        </div>
    )
}