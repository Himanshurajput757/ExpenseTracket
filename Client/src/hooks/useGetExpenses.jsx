import { setExpenses } from '@/redux/expenseSlice';
import axios from 'axios';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner';

function useGetExpenses() {
    const dispatch = useDispatch();
    const { category, markAsDone } = useSelector(store => store.expense);

    useEffect(()=>{
      const fetchExpenses = async () => {
        try {
            const token =  localStorage.getItem('token');
            
            if(!token || token == "null" || token == "undefined"){
                console.log("Waiting for user to log in.. skiping expense fetch.");
                return;
                
            }
          const res = await axios.get(`http://localhost:4004/api/v1/get`,{
            withCredentials: true,
            headers: {
                'x-access-token' : token
            },
            params: {
                category: category,
                done: markAsDone
            }
          });


          if(res.data.success){
            
            dispatch(setExpenses(res.data.data));
          }
        } catch (error) {
          toast.error(error?.response?.data?.message);
            console.log(error.res);
            
        }
      }
      fetchExpenses();
    },[dispatch,category,markAsDone])

}

export default useGetExpenses;
