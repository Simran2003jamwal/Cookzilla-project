import ChefCard from "./ChefCard"
import'./ChefSection.css'
export default function ChefSection(){
   const chef= [
  {
    name: "Ranveer Brar",
    img: "/img/chef/img1.jpg",
    recipeCount: 120,
    cuisine: "Indian"
  },
  {
    name: "Sanjeev Kapoor",
    img: "/img/chef/img2.jpg",
    recipeCount: 250,
    cuisine: "Indian"
  },
  {
    name: "Gordon Ramsay",
    img: "/img/chef/img3.jpg",
    recipeCount: 180,
    cuisine: "British"
  },
  {
    name: "Vikas Khanna",
    img: "/img/chef/img4.jpg",
    recipeCount: 95,
    cuisine: "Indian Fusion"
  },
  {
    name: "Jamie Oliver",
    img:"/img/chef/img5.jpg",
    recipeCount: 160,
    cuisine: "Italian"
  },
  {
    name: "Tarla Dalal",
    img: "/img/chef/img6.jpg",
    recipeCount: 200,
    cuisine: "Vegetarian Indian"
  }
];
    
    return(
        <div className="secttion chefs">
            <h1 className="title">Out Top Chefs</h1>
            <div className="top-chefs-container">
          
            {
          chef.map((chef) => (<ChefCard key={chef.name} chef={chef}/>) ) }
            </div>
        </div>
    )
}