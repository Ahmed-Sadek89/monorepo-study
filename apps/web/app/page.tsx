"use client"
import api from '@repo/axios-config';
import React, { useEffect } from 'react'

const Page =  () => {
  useEffect(() => {
    const fetchData = async () => {
      const info = await api.get('/blog');
      console.log(info);
    }
    fetchData();
  }, [])
  return <div className='bg-sadek text-white p-4'>
    <h1>this is web page</h1>
  </div>
}
export default Page