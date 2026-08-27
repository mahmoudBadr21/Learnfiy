import './chooseUs.css'
import { chooseUsData } from '../../../data/chooseUsData';
import { MdOutlineHighQuality, MdOutlineSupportAgent } from "react-icons/md";
import { RxUpdate } from "react-icons/rx";

const ChooseUs = () => {
  const iconsMap = {
    quality: MdOutlineHighQuality,
    update: RxUpdate,
    support: MdOutlineSupportAgent,
  }
  return (
    <section className='chooseUs container marBottom'>
      <h2 className="main-title">why choose us</h2>
      <div className="choodeUsCards girdRepeat">
        {
          chooseUsData.map((choose, index) => {
            const Icon = iconsMap[choose.icon]
            return(
              <div className="chooseUsCard" key={index}>
                <div className="iconBox">
                  <Icon className="chooseIcon" />
                </div>
                <h3>{choose.title}</h3>
                <p>{choose.description}</p>
              </div>
            )
          })
        }
      </div>
    </section>
  )
}

export default ChooseUs