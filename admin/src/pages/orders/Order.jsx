import React, { useEffect, useState } from 'react'
import './order.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'


const Order = ({url}) => {
  const [orders, setorder] = useState([])
  const fetchAllOrder = async() => {
  try {
    const response = await axios.get(url + "/api/order/list")
    if (response.data.success) {
      setorder(response.data.data)
    } else {
      toast.error("Error")
    }
  } catch (error) {
    console.log(error);
    toast.error("Server Error")
  }
}
  

  const statusHandler = async (e, orderId) => {
    const response = await axios.post(url + "/api/order/status", {orderId, status:e.target.value})
    if (response.data.success) {
      await fetchAllOrder()
    }
  }

  useEffect(() => {
    fetchAllOrder()
  },[])
  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order) => {
          return <div className="order-item">
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className='order-itemfood'>
                {order.items.map((item, index) => {
                  if (index === order.items.length -1) {
                    return item.name + "X " + item.quantity
                  }
                  else {
                    return item.name + "X " + item.quantity + ", "

                  }
                })}
              </p>
              <p className="order-item-name">{order.address.firstName + " " + order.address.lastName}</p>
              <div className="order-item-address">
                <p>{order.address.street+", "}</p>
                <p>{order.address.city+", " + order.address.state+", " + order.address.country+", "+ order.address.zipCode}</p>
              </div>
              <p className='order-item-phone'> {order.address.phone}</p>
            </div>
            <p>Items: {order.items.length}</p>
            <p>${order.amount}</p>
            <select onChange={(e)=> statusHandler(e, order._id)} value={order.status}>
              <option value="Food Processing">Food Processing</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        })}
      </div>
    </div>
  )
}

export default Order