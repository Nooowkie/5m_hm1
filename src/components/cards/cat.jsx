import image from "../../assets/kitten2.webp"

export const Cat = () => {    
  return (
    <div className="card">
        <h4>KITTEN</h4>
        <img className="card-img" src={image} alt="image" />
        <p>是只猫。 更确切地说，一只猫的孩子。 还小。 在草地周围。 他抽烟。 他相信上帝。</p>
    </div>
  )
}
