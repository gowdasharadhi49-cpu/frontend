import React, { use, useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { Category } from '@mui/icons-material'
import axios from 'axios'
import { host } from '../components/api'
import { toast } from 'react-toastify'

export default function Edit() {
    const navigate=useNavigate()
    const {id}=useParams()
    const [formData,setFormData]=useState({
      Title:"",
      Amount:"",
      Category:""
    })
    useEffect(()=>{
    const singleData=async()=>{
        try {
            const res=await axios.get(`${host}/singleView/${id}`)
            if(res.data.success)
            {
                setFormData(res.data.data)
            }
        } catch (error) {
            console.log(error)
        }
    }
    singleData()
    },[id]);

    const handleSubmit=async()=>{
      try {
        const res= await axios.put(`${host}/updateData/${id}`,formData);
        console.log("updated data",res)
      if(res.data.success)
      {
        toast.success(res.data.message)
      }
        navigate("/")
     } catch (error) {
        console.log(error)
      }
    };
  return (
    <div>
        <Box>
            <Typography sx={{textAlign:"center"}}>Edit my Expense</Typography>
        </Box>
        <Box>
            <Paper>
                <TextField id="outlined-basic" label="Expense Title" variant="outlined" fullWidth sx={{mb:2}}
                 onChange={(e)=>setFormData({...formData,Title:e.target.value})}
                 value={formData.Title}/>
                <TextField type="number" label="Expense Amount" variant="outlined" fullWidth sx={{mb:2}}
                 onChange={(e)=>setFormData({...formData,Amount:e.target.value})}
                 value={formData.Amount}/>
                <FormControl fullWidth>
  <InputLabel id="demo-simple-select-label">Category</InputLabel>
  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    label="Category"
     onChange={(e)=>setFormData({...formData,Category:e.target.value})}
    value={formData.Category}>
  
    <MenuItem value='Food'>Food</MenuItem>
    <MenuItem value='Travel'>Travel</MenuItem>
    <MenuItem value='Other'>Other</MenuItem>
  </Select>
</FormControl>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={handleSubmit}>Submit</Button>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={()=>navigate('/')}>Return to Expenses</Button>
            </Paper>
        </Box>
    </div>
  )
}
