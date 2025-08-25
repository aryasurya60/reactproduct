import React, { useEffect, useState } from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import axios from 'axios';


const Home=()=>{
    const [users,setUsers]=useState([]);

    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products")
        .then((response)=>{
            setUsers(response.data);
        })
        .catch((error)=>{
            console.log("error fetching data",error)
        });
    },[]);






  return (
    <div style={{margin:"40px"}}>
       <TableContainer component={Paper}>
      <Table sx={{ minWidth: 5, }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>TITLE</TableCell>
            
            <TableCell align="right">PRICE</TableCell>
            <TableCell align="right">IMAGE</TableCell>
            <TableCell align="right">RATING</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((users) => (
            <TableRow
              key={users.title}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {users.title}
              </TableCell>
              <TableCell align="right">{users.price}</TableCell>
              <TableCell align="right">
                <img src={users.image} alet={users.title} style={{width:"50px"}}/>
              </TableCell>
               <TableCell align="right">
                {users.rating.rate}
                ({users.rating.count})
               </TableCell>
             
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </div>
  )
}

export default Home

