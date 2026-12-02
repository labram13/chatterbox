import {useOutletContext, Link, useNavigate} from 'react-router-dom'
import {useEffect, useState} from 'react'
import { Outlet } from 'react-router-dom'
import type {Dispatch} from 'react'
import NewDMWindow from './NewDMWindow'

import '../css/DMS.css'


type HeaderContext = {
    setHeader: React.Dispatch<React.SetStateAction<string>>
    setHeaderButton: React.Dispatch<React.SetStateAction<React.ReactNode>>;
}

interface DMInfo  {
    fk_room: string,
    username: string,
}


type DMSProps = {
    setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean | null>>
}

function DM(props: DMInfo) {
    const dm_id = props.fk_room.toString()
    const username = props.username

    return (
        <Link to={`/${dm_id}`} state={username}>
            <div id={props.fk_room} className='dm-container'>
                <div className='avatar'>
                    <p>
                        {props.username.charAt(0).toUpperCase()}
                    </p>
                </div>
                <div className='dm-main'>
                    <div className='receiver'>
                        <h3>
                            {props.username}
                        </h3>
                    </div>
                    <div className='last-message'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem ipsam voluptatibus totam et accusamus quibusdam facere eveniet voluptatum explicabo, harum, officia eius nesciunt voluptates unde, illum quasi ab. Error, corrupti?
                    </div>
                </div>
            </div>
        </Link>

    )
}

export default function DMS(props: DMSProps) {

    const {setHeader, setHeaderButton} = useOutletContext<HeaderContext>()
    const [dmList, setDmList] = useState<DMInfo[]>([]) 
    const [showWindow, setShowWindow] = useState<boolean>(false)
 
    useEffect(() => {

        (async () => {
            setHeader('Direct Messages')
            setHeaderButton(<button className="add-dm-button" onClick={handlePopup} aria-label="Add new direct message"><svg className='add-svg'fill="#ffffff" height="30px" width="30px" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" xmlnsXlink="http://www.w3.org/1999/xlink" enableBackground="new 0 0 512 512">

<g id="SVGRepo_bgCarrier" stroke-width="0"/>

<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>

<g id="SVGRepo_iconCarrier"> <g> <g> <path d="M256,11C120.9,11,11,120.9,11,256s109.9,245,245,245s245-109.9,245-245S391.1,11,256,11z M256,460.2 c-112.6,0-204.2-91.6-204.2-204.2S143.4,51.8,256,51.8S460.2,143.4,460.2,256S368.6,460.2,256,460.2z"/> <path d="m357.6,235.6h-81.2v-81.2c0-11.3-9.1-20.4-20.4-20.4-11.3,0-20.4,9.1-20.4,20.4v81.2h-81.2c-11.3,0-20.4,9.1-20.4,20.4s9.1,20.4 20.4,20.4h81.2v81.2c0,11.3 9.1,20.4 20.4,20.4 11.3,0 20.4-9.1 20.4-20.4v-81.2h81.2c11.3,0 20.4-9.1 20.4-20.4s-9.1-20.4-20.4-20.4z"/> </g> </g> </g>

</svg>
                </button>)

            const response = await fetch('/api/room', {
                method: 'GET',
                credentials: 'include'
            })

                if (!response.ok) {
                    props.setIsLoggedIn(false)
                    return
                }

                const responseJson = await response.json();
                const dmList: DMInfo[] = responseJson.dmList
                // console.log(responseJson.dmList)
                setDmList(dmList)
        })()

    }, [setHeader])
    
    // console.log(dmList)

    function handlePopup() {
        setShowWindow(!showWindow)
    }

    const dms = dmList.map((dm) => {
        return <DM key={dm.fk_room} {...dm} />
    })



    return (
        <div className='dms-container'>
            {/* <a href="#dash-container">
                <button className='add-dm' onClick={handlePopup}>+</button>

            </a> */}
            {dms}
            {showWindow && <NewDMWindow handlePopup={handlePopup}/>}
            {showWindow && <div className='background-overlay'></div>}

        </div>
    )
}