import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../redux/store'

const Navbar=()=>{
     const count = useSelector((state: RootState) => state.counter.value)
    return(
        <div>
            I am a counter from navbar and counter is
        </div>
    )

}
export default Navbar