import React from 'react'

const Table = () => {
  return (
     <section className='hidden md:p-12 lg:p-15 mx-7 lg:block md:block'>
        <div className="mx-9  ">
        <h2 className='text-[#164BAF] my-4'>Planetary Facts at a Glance</h2>
        <p className='text-[#0F2A44] mb-9'>Below is a comparative table of the planets   in our solar system. The data highlights key physical <br />prooperties used by astronomers and researchers worldwide</p>

        <b><p>Data about the planets of our solar system (Planetary facts taken from NASA)</p></b>

        <table className='mx-auto border-collapse border border-white w-full text-center my-7  '>
           <thead>
              <tr className='bg-[#164BAF]'>
                 <th colSpan={2} className='border border-white'></th>
                 <th  className='py-2 px-3'>Name</th>
                 <th className='border border-white'>Mass(10.24kg)</th>
                 <th className='border border-white'>Diameter (km)</th>
                 <th className='border border-white'>Density(kg/m³)</th>
                 <th className='border border-white'>Gravity(m/s2)</th>
              </tr>
           </thead>
           <tbody>
              <tr className='bg-[#F2F7FF]'>
                 <td rowSpan={4} colSpan={2}  className='py-2 px-3 border border-white bg-[#D1E3FF]'>Terrestrial planets</td>
                 <td className='border border-white py-2 px-4'>Mercury</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>4,879</td>
                 <td className='border border-white'>5,427</td>
                 <td className='border border-white'>3.7</td>
              </tr>
              <tr className='bg-[#F2F7FF]'>
                 <td className='border border-white py-2 px-4'>Venus</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>12,104</td>
                 <td className='border border-white'>5,243</td>
                 <td className='border border-white'>8.9</td>
              </tr>
              <tr className='bg-[#F2F7FF]'>
                 <td className='border border-white py-2 px-4'>Earth</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>12,756</td>
                 <td className='border border-white'>5.514</td>
                 <td className='border border-white'>9.8</td>
              </tr>
              <tr className='bg-[#F2F7FF]'>
                 <td className='border border-white py-2 px-4'>Mars</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>6,792</td>
                 <td className='border border-white'>3.933</td>
                 <td className='border border-white'>3.7</td>
              </tr>
              <tr className='bg-[#F2F7FF]'>
                 <td rowSpan={4} className='border border-white bg-[#D1E3FF]'>Jovian Planets</td>
                 <td rowSpan={2} className='border border-white bg-[#D1E3FF]'>Gas Giants</td>
                 <td className='border border-white py-2 px-4'>Jupiter</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>142,984</td>
                 <td className='border border-white'>1,326</td>
                 <td className='border border-white'>23.1</td>
              </tr>
              <tr className='bg-[#F2F7FF]'>
                 <td className='border border-white py-2 px-3'>Saturn</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>120,536</td>
                 <td className='border border-white'>687</td>
                 <td className='border border-white'>9.0</td>
              </tr>
              <tr className='bg-[#F2F7FF]'>
                 <td rowSpan={2} className='py-2 px-3 bg-[#D1E3FF] border border-white'>Ice Giants</td>
                 <td  className='border border-white py-2 px-4'>Uranus</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>51,118</td>
                 <td className='border border-white'>1.270</td>
                 <td className='border border-white'>8.7</td>
              </tr>
              

              <tr className='bg-[#F2F7FF]'>
                 <td  className='border border-white py-2 px-3'>Neptune</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>49,528</td>
                 <td className='border border-white'>1.638</td>
                 <td className='border border-white'>11.0</td>
              </tr>

              <tr className='bg-[#F2F7FF]'>
                 <td colSpan={2} className='py-2 px-4 bg-[#D1E3FF]'>Dwarf Planets</td>
                 <td className='border border-white'>Pluto</td>
                 <td className='border border-white'>0.330</td>
                 <td className='border border-white'>49,528</td>
                 <td className='border border-white'>1.638</td>
                 <td className='border border-white'>11.0</td>
              </tr>
           
           </tbody>
           </table>
           </div>
   </section>
  )
}

export default Table