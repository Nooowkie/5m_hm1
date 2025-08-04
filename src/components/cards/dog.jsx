import image from "../../assets/poppie.webp"

export const Dog = () => {    
  return (
    <div className="card">
        <h4>POPPIE</h4>
        <img className="card-img" src={image} alt="image" />
        <p>这只小狗站在木板上。 这就是他的全部。</p>
    </div>
  )
}
