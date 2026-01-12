import React from 'react'

//named components using export keyword
 export const Nav = (props) => {
  return (
    <div className='h-10 bg-red-500 w-full caret-amber-400'>
      {props.user}
    </div>
  )
}

// default component
// export default Nav;
