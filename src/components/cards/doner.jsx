import image from "../../assets/doner.webp"

export const Doner = () => {    
  return (
    <div className="card">
        <h4>doner</h4>
        <img className="card-img" src={image} alt="image" />
        <p>好好享受你的饭吧。</p>
    </div>
  )
}
