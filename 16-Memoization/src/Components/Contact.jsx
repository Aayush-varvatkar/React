import React from 'react'

const Contact = (user) => {

    console.log("contact is rendering.. ", user);
    
  return (
    <div>
        <h1>
            Thid is Contact
        </h1>
    </div>
  )
}

export default React.memo(Contact, (prevProps, nextProps)=>{        // prevents rerender by applying conditions.. 
    return prevProps.user.id === nextProps.user.id                  // only redenders if particular element is updated.. others are ignored
})