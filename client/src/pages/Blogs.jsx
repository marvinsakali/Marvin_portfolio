import React from 'react'
import ArticlesCard from '../components/ArticlesCard'
import { SearchIcon } from 'lucide-react'

const Blogs = () => {
  return (
    <div className='py-8 sm:py-12 max-w-[1400px] mx-auto sm:px-6'>
        <div className='flex justify-between items-center'>
            <h1 className='text-2xl'>Atlas Blogs</h1>
            <div className='flex gap-2 items-center border-border border-b lg:w-80'>
                <input type="text" id='searchBlog' placeholder='Search Atlas Blog' className='outline-none w-full' />
                <SearchIcon className='h-4 w-4'/>
            </div>

        </div>
        <ArticlesCard/>
    </div>
  )
}

export default Blogs