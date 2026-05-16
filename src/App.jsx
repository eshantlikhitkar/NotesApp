import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [Task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...Task];
    copyTask.push({ title, details })
    setTask(copyTask)
    setTitle('')
    setDetails('')
  }

  const deleteHandler = (idx) => {
    const copyTask = [...Task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form
        onSubmit={(e) => {
          submitHandler(e)
        }}
        className='flex items-start lg:w-1/2 gap-4 flex-col p-10'
      >
        <h1 className='text-3xl font-bold mb-5'>Add Notes</h1>
        <input
          type='text'
          placeholder='Enter Notes Heading'
          className='px-5 font-medium outline-none w-full py-2 border-2 bg-transparent rounded'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea
          className='px-5 w-full font-medium h-32 py-2 outline-none border-2 bg-transparent rounded'
          placeholder='Write Details'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        <button className='bg-white active:scale-95 text-black font-medium w-full px-5 py-2 rounded'>
          Add Notes
        </button>
      </form>

      <div className='flex flex-col lg:w-1/2 border-l p-10'>
        <h1 className='text-4xl font-bold mb-5'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 w-full overflow-auto'>
          {Task.map(function(elem, idx){
            return (
              <div 
                key={idx} 
                className="relative h-52 w-40 bg-cover bg-center rounded-xl text-black pt-12 pb-4 px-4"
                style={{ backgroundImage: "url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')" }}
              >
                <button 
                  onClick={() => deleteHandler(idx)} 
                  className='absolute top-5 right-3 text-red-600 hover:text-red-800 active:scale-90 transition-all duration-150 cursor-pointer'
                >
                  <X size={20} />
                </button>
                <h3 className='leading-tight text-xl font-bold break-words'>{elem.title}</h3>
                <p className='mt-2 leading-tight font-medium text-gray-700 break-words'>{elem.details}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App