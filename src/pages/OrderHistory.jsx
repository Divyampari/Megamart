import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function OrderHistory() {
  const { orders } =
    useContext(StoreContext);

  return (
    <div className="container">
      <h1>Order History</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          className="order"
        >
          <h3>
            Order #
            {order.id}
          </h3>

          <p>
            Name:
            {order.customerName}
          </p>

          <p>
            Phone:
            {order.phone}
          </p>

          <p>
            Address:
            {order.address}
          </p>

          <p>
            Date:
            {order.date}
          </p>

          <h4>
            Total:
            ₹
            {(
              order.total *
              85
            ).toFixed(0)}
          </h4>

          {order.items.map(
            (item) => (
              <p
                key={item.id}
              >
                {item.title}
                {" - "}
                Qty:
                {
                  item.quantity
                }
              </p>
            )
          )}
        </div>
      ))}
    </div>
  );
}

export default OrderHistory;