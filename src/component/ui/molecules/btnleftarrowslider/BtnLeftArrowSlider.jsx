import Button from '../../atom/button/Button'
import Icon from '../../atom/icon/Icon'

function BtnLeftArrowSlider({ btn , type}) {
    if (type === "right1")return (
        <div className='flex items-center justify-center h-[91%]'>
            <Button onclick={() => btn.current?.slidePrev()}>
                <Icon name="rightarrow" />
            </Button>
        </div>
    )
    if (type === "left1")return (
        <div className='flex items-center justify-center h-[91%]'>
            <Button onclick={() => btn.current?.slideNext()}>
                <Icon name="leftarrow" />
            </Button>
        </div>
    )
}

export default BtnLeftArrowSlider
