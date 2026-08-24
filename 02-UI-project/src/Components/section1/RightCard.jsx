import RightCardContent from './RightCardContent'
import './RightCard.css'

const RightCard = (props) => {
  return (
    <div className='right-card'>
      <img
        className='right-card-img'
        src={props.img}
        alt={props.tag}
      />

      <div className='card-overlay'></div>

      <RightCardContent
        color={props.color}
        id={props.id}
        tag={props.tag}
      />
    </div>
  )
}

export default RightCard