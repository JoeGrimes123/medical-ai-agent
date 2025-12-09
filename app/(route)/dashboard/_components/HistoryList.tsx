'use client'

import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React, { useState } from 'react'

function HistoryList() {
    const [historyList,setHistoryList] = useState([])
    return (
        <div className='mt-10'>
            {historyList.length == 0?
            <div className='flex items-center flex-col justify-center p-7 border border-dashed rounded-2xl'>
                <Image src={'/medical-assistant.jpg'} alt="empty" width={150} height={150} />
                <h2 className='font-bold text-xl mt-2'>No Recent Consultations</h2>
                <p>It looks like you haven't had any consultations recently.</p>
                <Button className='mt-3'>+ Start a Consultation</Button>
            </div>
            :<div>List</div>
        }
        </div>
    )
}

export default HistoryList