import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import React, { useEffect, useState } from 'react'
import Table from '../components/Table'
import Float from '../components/Float'
import axios from 'axios'
import { toast } from 'react-toastify'
import { host } from '../components/api'

export default function View() {
  const [expense,setExpense]=useState([]);

  const fetchData=async()=>{
    try {
      const res= await axios.get(`${host}/view`)
      console.log(res)
      if(res.data.success)
      {
        setExpense(res.data.data)
      }
    } catch (error) {
      console.log(error)
      // toast.error(res.data.message)
    }
  }
  console.log("This is data",expense)
  useEffect(()=>{
    fetchData();
  },[])
  return (
    <div>
        <Typography sx={{textAlign:'center',fontWeight:"bold"}}>
            Expense Tracker
        </Typography>
        <Box>
          <Table fetchedData={expense}/>
          <Float/>
        </Box>
    </div>
  )
}
