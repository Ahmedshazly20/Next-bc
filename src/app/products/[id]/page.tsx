import React from 'react'

function page({params}: {params: {id: string}}) { 

 console.log('params', params);
 


  return (
    <div>page</div>
  )
}

export default page