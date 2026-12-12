import React from "react"

const About = (user) => {


     console.log("About is rendering", user) // user prop is killing the memo effect.. as React memo only works on static component..
                        // if the components changes of updates.. memo dosen't work
  return (
    <div>
        <h1>
            This is About
        </h1>
    </div>
  )
}

export default React.memo(About)