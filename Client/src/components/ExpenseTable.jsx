import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useSelector } from "react-redux";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { Edit2, Trash } from "lucide-react";
import UpdateExpense from "./UpdateExpense";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";

function ExpenseTable() {
  const { expenses } = useSelector((store) => store.expense);
  const [localExpense, setLocalExpense] = useState([]);
  const [checkedItem, setCheckedItem] = useState({});

  

  const handleCheckboxChange = async (expenseId, currectStatus) => {
     const newStatus = !currectStatus;
     
     try {
      const res = await axios.put(`http://localhost:4004/api/v1/${expenseId}/done`, { done : newStatus }, {
        headers: {
          'Content-Type' : 'application/json'
        },
        withCredentials : true
      });
      if(res.data.success){
        toast.success(res.data.message);
        setCheckedItem((prev)=>({
          ...prev,
          [expenseId] : newStatus
        }));
        //update the local state for expense if the entire object new subject
        setLocalExpense(localExpense.map(exp => exp._id == expenseId ? {...exp, done: newStatus} : exp));
      };
     } catch (error) {
      console.log(error);
      
     }
  };

  useEffect(()=>{
    setLocalExpense(expenses)
  },[expenses]);

  const totalAmount = localExpense?.reduce((acc,expense)=>{
    
    // if(!expense || !expense._id) return acc;

    if(!expense.done){
        return acc + (Number(expense.amount) || 0);
    }
    return acc;
  }, 0) || 0;

  const removeExpenseHandler = async (expenseId) =>{
    try {
      const res = await axios.delete(`http://localhost:4004/api/v1/remove/${expenseId}`);
      if(res.data.success){
        toast.success(res.data.message);
        //update the localexpenses
        const fliterExpenses = localExpense.filter(expense => expense._id !== expenseId);
        setLocalExpense(fliterExpenses);
      }
    } catch (error) {
      console.log(error);
      
    }
  }

  return (
    <Table>
      <TableCaption>A list of your recent Expense.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[150px]">Mark As Done</TableHead>
          <TableHead >Description</TableHead>
          <TableHead >Amonut</TableHead>
          <TableHead >Category</TableHead>
          <TableHead >Date</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {localExpense.length == 0 ? <>Add Your first Expense</> : localExpense.map((expense) => (
          <TableRow key={expense._id}>
            <TableCell className="font-medium">
              {
                <Checkbox
                   checked={!!expense.done}
                   onCheckedChange={() => handleCheckboxChange(expense._id, !!expense.done)}
                />
              }              
            </TableCell>
            <TableCell className={`${expense.done ? 'line-through' : ''}`} >{expense.description}</TableCell>
            <TableCell className={`${expense.done ? 'line-through' : ''}`}>{expense.amount}</TableCell>
            <TableCell className={`${expense.done ? 'line-through' : ''}`}>{expense.category}</TableCell>
            <TableCell className={`${expense.done ? 'line-through' : ''}`}>{expense.createdAt?.split("T")[0]}</TableCell>
            <TableCell className="text-right">
               <div className="flex items-center justify-end gap-2">
                 <Button onClick={()=> removeExpenseHandler(expense._id)} size="icon" className="rounded-full border text-red-600 border-red-600 hover:border-transparent" variant="outline" ><Trash className="h-4 w-4" /></Button>
                 {/* <Button size="icon" className="rounded-full border text-red-600 border-red-600 hover:border-transparent" variant="outline" ><Edit2 className="h-4 w-4" /></Button> */}
                 <UpdateExpense expense={expense} />
               </div>
               
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={5} className="font-bold text-xl">
            Total
          </TableCell>
          <TableCell className="text-right font-bold text-xl ">
            {totalAmount} ₹
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

export default ExpenseTable;
