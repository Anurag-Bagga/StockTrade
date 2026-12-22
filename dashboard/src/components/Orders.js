import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {

  const [allOrders, setAllOrders] = useState([]);

    useEffect(()=>{
      axios.get("http://localhost:3002/allOrders").then((res)=>{
        setAllOrders(res.data);
      })
    })

  return (
    <>
    <h3 className="title">Orders {allOrders.length}</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Name</th>
            <th>Qty.</th>
            <th>Price</th>
            <th>mode</th>
          </tr>
        

      {allOrders.map((stock,index)=>{
        const name = stock.name;
        const qty = stock.qty;
        const price = stock.price;
        const mode = stock.mode;

        return (
          <tr key = {index}>
            <td>{name}</td>
            <td>{qty}.</td>
            <td>{price}</td>
            <td>{mode}</td>
          </tr>
        );

      })}

      </table>
      </div>
      </>
  );
};

export default Orders;
