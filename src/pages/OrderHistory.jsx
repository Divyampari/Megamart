import { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";

function OrderHistory() {
  const {
    orders,
    setOrders,
  } = useContext(StoreContext);

  const [trackingOrder, setTrackingOrder] =
    useState(null);

  // Move order to next tracking stage
  const updateOrderStatus = (orderId) => {

    const statusOrder = [
      "Ordered",
      "Packed",
      "Shipped",
      "Out for Delivery",
      "Delivered",
    ];

    setOrders(
      orders.map((order) => {

        if (order.id !== orderId) {
          return order;
        }

        const currentIndex =
          statusOrder.indexOf(order.status);

        const nextIndex =
          Math.min(
            currentIndex + 1,
            statusOrder.length - 1
          );

        const nextStatus =
          statusOrder[nextIndex];

        return {
          ...order,

          status: nextStatus,

          trackingSteps:
            statusOrder.map(
              (step, index) => ({
                name: step,
                completed:
                  index <= nextIndex,
              })
            ),
        };

      })
    );

    // Keep tracking screen updated
    const updatedOrder =
      orders.find(
        (order) => order.id === orderId
      );

    if (updatedOrder) {
      setTrackingOrder({
        ...updatedOrder,
        status:
          statusOrder[
            Math.min(
              statusOrder.indexOf(
                updatedOrder.status
              ) + 1,
              statusOrder.length - 1
            )
          ],
      });
    }
  };


  return (
    <div className="container">

      <h1>Order History</h1>

      {orders.length === 0 ? (

        <h3>
          No orders placed yet.
        </h3>

      ) : (

        orders.map((order) => (

          <div
            key={order.id}
            className="order"
          >

            <h3>
              Order #{order.id}
            </h3>

            <p>
              Name: {order.customerName}
            </p>

            <p>
              Phone: {order.phone}
            </p>

            <p>
              Address: {order.address}
            </p>

            <p>
              Date: {order.date}
            </p>

            <h4>
  Total: ₹{" "}
  {order.items
    .reduce(
      (sum, item) =>
        sum +
        Math.round(
          item.price *
          item.quantity *
          35
        ),
      0
    )
    .toLocaleString("en-IN")}
</h4>


            {/* Products */}

            <h4>
              Products
            </h4>

            {order.items.map(
              (item) => (

                <p
                  key={item.id}
                >
                  {item.title}
                  {" - "}
                  Qty: {item.quantity}
                </p>

              )
            )}


            {/* Current Status */}

            <p>
              <strong>
                Current Status:
              </strong>{" "}

              {order.status || "Ordered"}
            </p>


            {/* Track Button */}

            <button
              className="buttoncolor"
              onClick={() =>
                setTrackingOrder(order)
              }
            >
              📦 Track Order
            </button>


            {/* Tracking Timeline */}

            {trackingOrder &&
              trackingOrder.id ===
                order.id && (

                <div className="tracking">

                  <h2>
                    📦 Track Your Order
                  </h2>

                  <h3>
                    Order #{order.id}
                  </h3>


                  <div className="tracking-timeline">

                    {(
                      order.trackingSteps ||
                      [
                        {
                          name: "Ordered",
                          completed: true,
                        },
                        {
                          name: "Packed",
                          completed: false,
                        },
                        {
                          name: "Shipped",
                          completed: false,
                        },
                        {
                          name:
                            "Out for Delivery",
                          completed: false,
                        },
                        {
                          name: "Delivered",
                          completed: false,
                        },
                      ]
                    ).map(
                      (step, index) => (

                        <div
                          className="tracking-step"
                          key={step.name}
                        >

                          <div
                            className={
                              step.completed
                                ? "tracking-circle completed"
                                : "tracking-circle"
                            }
                          >
                            {step.completed
                              ? "✓"
                              : index + 1}
                          </div>

                          <div>
                            <h4>
                              {step.name}
                            </h4>

                            <p>
                              {step.completed
                                ? "Completed"
                                : "Pending"}
                            </p>
                          </div>

                        </div>

                      )
                    )}

                  </div>


                  {/* Demo Status Button */}

                  {order.status !==
                    "Delivered" && (

                    <button
                      className="buttoncolor"
                      onClick={() =>
                        updateOrderStatus(
                          order.id
                        )
                      }
                    >
                      🚚 Update Tracking Status
                    </button>

                  )}

                  {order.status ===
                    "Delivered" && (

                    <h3>
                      🎉 Order Delivered
                      Successfully!
                    </h3>

                  )}

                </div>

              )}

          </div>

        ))

      )}

    </div>
  );
}

export default OrderHistory;