import { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";

function OrderHistory() {
  const {
    orders,
    setOrders,
  } = useContext(StoreContext);

  const [trackingOrder, setTrackingOrder] =
    useState(null);

  const statusOrder = [
    "Ordered",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  // Update order tracking status
  const updateOrderStatus = (orderId) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) => {

        if (order.id !== orderId) {
          return order;
        }

        const currentIndex =
          statusOrder.indexOf(
            order.status || "Ordered"
          );

        const nextIndex = Math.min(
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

    // Update currently opened tracking order
    setTrackingOrder((current) => {
      if (!current || current.id !== orderId) {
        return current;
      }

      const currentIndex =
        statusOrder.indexOf(
          current.status || "Ordered"
        );

      const nextIndex = Math.min(
        currentIndex + 1,
        statusOrder.length - 1
      );

      return {
        ...current,
        status:
          statusOrder[nextIndex],
        trackingSteps:
          statusOrder.map(
            (step, index) => ({
              name: step,
              completed:
                index <= nextIndex,
            })
          ),
      };
    });
  };

  // Calculate order total
  const getOrderTotal = (order) => {
    // New orders already contain total
    if (
      typeof order.total === "number"
    ) {
      return Math.round(
        order.total * 45
      ).toLocaleString("en-IN");
    }

    // Fallback for older orders
    if (order.items) {
      const total = order.items.reduce(
        (sum, item) =>
          sum +
          item.price *
            item.quantity *
            45,
        0
      );

      return Math.round(
        total
      ).toLocaleString("en-IN");
    }

    return "0";
  };

  return (
    <div className="orders-page">

      <div className="orders-container">

        <div className="orders-heading">

          <h1>
            📦 My Orders
          </h1>

          <p>
            View your orders and track your
            deliveries
          </p>

        </div>

        {orders.length === 0 ? (

          <div className="no-orders">

            <div className="empty-icon">
              🛒
            </div>

            <h2>
              No Orders Yet
            </h2>

            <p>
              Your placed orders will appear
              here.
            </p>

          </div>

        ) : (

          <div className="orders-list">

            {orders.map((order) => (

              <div
                key={order.id}
                className="order-card"
              >

                {/* ================= HEADER ================= */}

                <div className="order-header">

                  <div>

                    <h3>
                      Order #{order.id}
                    </h3>

                    <p className="order-date">
                      Placed on {order.date}
                    </p>

                  </div>

                  <span className="status-badge">
                    {order.status ||
                      "Ordered"}
                  </span>

                </div>

                {/* ================= CUSTOMER ================= */}

                <div className="order-customer">

                  <div>
                    <strong>
                      👤 Customer
                    </strong>

                    <p>
                      {order.customerName}
                    </p>
                  </div>

                  <div>
                    <strong>
                      📞 Phone
                    </strong>

                    <p>
                      {order.phone}
                    </p>
                  </div>

                  <div>
                    <strong>
                      📍 Delivery Address
                    </strong>

                    <p>
                      {order.address}
                    </p>
                  </div>

                </div>

                {/* ================= PRODUCTS ================= */}

                <div className="ordered-products">

                  <h4>
                    🛍️ Ordered Products
                  </h4>

                  {order.items &&
                    order.items.map(
                      (item) => (

                        <div
                          key={item.id}
                          className="ordered-product"
                        >

                          <img
                            src={
                              item.thumbnail
                            }
                            alt={item.title}
                          />

                          <div className="ordered-product-info">

                            <h3>
                              {item.title}
                            </h3>

                            <p>
                              Quantity:
                              {" "}
                              {item.quantity}
                            </p>

                            <p>
                              Price: ₹
                              {Math.round(
                                item.price *
                                  35
                              ).toLocaleString(
                                "en-IN"
                              )}
                            </p>

                          </div>

                          <div className="product-subtotal">

                            <strong>
                              ₹
                              {Math.round(
                                item.price *
                                  item.quantity *
                                  45
                              ).toLocaleString(
                                "en-IN"
                              )}
                            </strong>

                          </div>

                        </div>

                      )
                    )}

                </div>

                {/* ================= PAYMENT ================= */}

                <div className="order-payment">

                  <div>

                    <span>
                      💳 Payment Method
                    </span>

                    <strong>
                      {order.paymentMethod ||
                        "Not Available"}
                    </strong>

                  </div>

                  <div>

                    <span>
                      Payment Status
                    </span>

                    <strong
                      className={
                        order.paymentStatus ===
                        "Paid"
                          ? "paid-status"
                          : "pending-status"
                      }
                    >
                      {order.paymentStatus ||
                        "Pending"}
                    </strong>

                  </div>

                </div>

                {/* ================= TOTAL ================= */}

                <div className="order-total">

                  <span>
                    Total Amount
                  </span>

                  <strong>
                    ₹{getOrderTotal(order)}
                  </strong>

                </div>

                {/* ================= TRACK BUTTON ================= */}

                <button
                  className="buttoncolor track-button"
                  onClick={() =>
                    setTrackingOrder(order)
                  }
                >
                  📦 Track Order
                </button>

                {/* ================= TRACKING ================= */}

                {trackingOrder &&
                  trackingOrder.id ===
                    order.id && (

                    <div className="tracking">

                      <div className="tracking-header">

                        <h2>
                          🚚 Track Your Order
                        </h2>

                        <button
                          className="close-tracking"
                          onClick={() =>
                            setTrackingOrder(
                              null
                            )
                          }
                        >
                          ✕
                        </button>

                      </div>

                      <h3>
                        Order #{order.id}
                      </h3>

                      <div className="tracking-timeline">

                        {(
                          order.trackingSteps ||
                          statusOrder.map(
                            (
                              step,
                              index
                            ) => ({
                              name: step,
                              completed:
                                index === 0,
                            })
                          )
                        ).map(
                          (
                            step,
                            index
                          ) => (

                            <div
                              className="tracking-step"
                              key={
                                step.name
                              }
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
                                  : index +
                                    1}
                              </div>

                              <div className="tracking-info">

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

                      {/* DEMO TRACKING */}

                      {(
                        order.status ||
                        "Ordered"
                      ) !== "Delivered" ? (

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

                      ) : (

                        <div className="delivered-message">
                          🎉 Order Delivered
                          Successfully!
                        </div>

                      )}

                    </div>

                  )}

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default OrderHistory;