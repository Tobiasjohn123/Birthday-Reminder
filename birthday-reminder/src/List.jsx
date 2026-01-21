import React from 'react';

const List = ({people}) => {
  return (
    <>
      
     {people.map((person)=>{
       const {id,name,age,image} = person;
       return(
        <article key={id} className='persons p-4 d-flex justify-content-center mb-3 align-item-center'>
            <img src={image} alt='image' className='img-fluid me-3 ' />
          <h2 className='mt-5'>{name}</h2>
          <p   ><br></br>{age}</p>
        </article>
       )
     })}
    </>
  );
};

export default List;
