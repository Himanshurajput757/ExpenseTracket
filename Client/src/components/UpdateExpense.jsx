import { Dialog } from "./ui/dialog";
import React, { useEffect, useState } from "react";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Field, FieldGroup } from "./ui/field";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Edit2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setExpenses, setSingleExpense } from "@/redux/expenseSlice";

function UpdateExpense({ expense }) {
  const { expenses, singleExpense } = useSelector((store) => store.expense);

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    category: "",
  });

  useEffect(() => {
    if(singleExpense){
    setFormData({
      description: singleExpense?.description,
      amount: singleExpense?.amount,
      category: singleExpense?.category,
    });
    }
    
  }, [singleExpense]);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: name == "amount" ? (parseFloat(value) || 0 ) : value,
    }));
  };

  const changeCategoryhandler = (value) => {
    setFormData((prevData) => ({
      ...prevData,
      category: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `http://localhost:4004/api/v1/update/${expense._id}`,
        formData,
        {
          headers: {
            "x-access-token": token,
          },
        },

      );
      if (res.data.success) {
        const updatedExpense = expenses.map(exp => exp._id == expense._id ? 
          {...exp,
            description: formData?.description,
            amount : Number(formData?.amount) || 0,
            category : formData?.category

          } 
          : exp);
        dispatch(setExpenses(updatedExpense));
        toast.success(res.data.message || "Updated SuccessFully");
        setFormData({ description: "", amount: "", category: "" });
        setIsOpen(false);
      }
    } catch (error) {
      console.log(error);
      const errMsg = error.response?.data?.message || "Something went wrong";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            onClick={() => {
              dispatch(setSingleExpense(expense));
              setIsOpen(false);
            }}
            size="icon"
            className="rounded-full border-green-600 text-green-600 hover:border-transparent"
            variant="outline"
          >
            <Edit2 />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Update</DialogTitle>
            <DialogDescription>
              Update expense to here. Click add when you're done.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitHandler}>
            <FieldGroup>
              <Field>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  name="description"
                  placeholder="description"
                  value={formData.description}
                  onChange={changeEventHandler}
                />
              </Field>
              <Field>
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  name="amount"
                  type="number"
                  placeholder="xxx in ₹"
                  value={formData.amount}
                  onChange={changeEventHandler}
                />
              </Field>
              <Select value={formData.category} onValueChange={changeCategoryhandler}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="rent">Rent</SelectItem>
                    <SelectItem value="food">Food</SelectItem>
                    <SelectItem value="salary">Salary</SelectItem>
                    <SelectItem value="shopping">Shopping</SelectItem>
                    <SelectItem value="others">Others</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </FieldGroup>
            <DialogFooter>
              {loading ? (
                <Button className="w-full my-4 ">
                  <Loader2 className="mr-2 h-4 animate-spin">
                    Please wait
                  </Loader2>
                </Button>
              ) : (
                <Button type="submit">Edit</Button>
              )}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default UpdateExpense;
