import React from 'react'
import Container from '../container/Container'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
   
    <div className='h-10 shadow border-b items-center '>
        <Container>
            <div className=' flex  justify-between flex-row-reverse'>
                <ul className='flex flex-row-reverse'>
                    <li className='mx-4'><Link to="/">خانه</Link></li>
                    <li className='ml-4'><Link to='/tag'>برچسب</Link></li>
                </ul>
         
            </div>
        </Container>
      
    </div>
    
  )
}

export default Navbar
