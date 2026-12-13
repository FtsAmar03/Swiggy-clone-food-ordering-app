import {createSlice} from "@reduxjs/toolkit";
import restaurants from "../../api/restaurants";

const cart=createSlice({
    name:'cartsslice',
    initialState:{
        items:[],
        count:0,
        restaurants:[],
        menusById:{}
    },
    reducers:{
      addItems:(state,action)=>{
        state.items.push({...action.payload, quantity:1});
        state.count++;

      },
      IncrementItems:(state,action)=>{
            const element= state.items.find(item=>item.id===action.payload.id);
            element.quantity+=1;
            state.count++;
      },
      DecrementItems:(state,action)=>{
        const element= state.items.find(item=>item.id===action.payload.id);
        if(element.quantity>1){
            element.quantity-=1;
        }
        else{
            state.items=state.items.filter(item=>item.id!=action.payload.id);
        }
        state.count--;
      },
      //Restaurants Global state
      setRestaurants:(state, action)=>{
        state.restaurants=action.payload;
      },
      setMenu:(state, action)=>{
        const {id, menu}=action.payload;
        state.menusById[id]=menu;
      },
    },

});

export const {addItems,IncrementItems,DecrementItems,setRestaurants,setMenu}=cart.actions;
export default cart.reducer;