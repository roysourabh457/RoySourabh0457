import { message, Modal, Table } from "antd";
import React, { useEffect, useRef, useState } from "react";
import PageTitle from "../components/PageTitle";
import BusForm from "../components/BusForm";
import { useDispatch } from "react-redux";
import { axiosInstance } from "../helpers/axiosInstance";
import { HideLoading, ShowLoading } from "../redux/alertsSlice";
import moment from "moment";
import { useReactToPrint } from "react-to-print";
// import { useRef } from "react";

function Bookings() {
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookings, setBookings] = useState([]);
  const dispatch = useDispatch();
  const getBookings = async () => {
    try {
      dispatch(ShowLoading());
      const response = await axiosInstance.post(
        "/api/bookings/get-bookings-by-user-id",
        {},
      );
      dispatch(HideLoading());
      if (response.data.success) {
        const mappedData = response.data.data.map((booking) => {
          return {
            ...booking,
            ...booking.bus,
            key: booking._id,
          };
        });
        setBookings(mappedData);
      } else {
        message.error(response.data.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      message.error(error.message);
    }
  };

  const columns = [
    {
      title: "Bus Name",
      dataIndex: "name",
      key: "bus",
    },
    {
      title: "Bus Number",
      dataIndex: "number",
      key: "bus",
    },
    {
      title: "Journey Date",
      dataIndex: "journeyDate",
    },
    {
      title: "Journey Time",
      dataIndex: "departure",
    },
    {
      title: "Seats",
      dataIndex: "seats",
         render: (seats) => {
        return seats.join(", ");
      },
    },
    {
      title: "Action",
      dataIndex: "action",
      render: (text, record) => (
        <div>
          <p
            className="text-md underline"
            onClick={() => {
              setSelectedBooking(record);
              setShowPrintModal(true);
            }}
          >
            Print Ticket
          </p>
        </div>
      ),
    },
  ];
  useEffect(() => {
    getBookings();
  }, []);
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  /*const contentRef = useRef<HTMLDivElement>(null);
const reactToPrintFn = useReactToPrint({ contentRef });

return (
  <div>
    <button onClick={reactToPrintFn}>Print</button>
    <div ref={contentRef}>Content to print</div>
  </div>
);*/
  return (
    <div>
      <PageTitle title="Bookings" />
      <div className="mt-2">
        <Table dataSource={bookings} columns={columns} />
      </div>

      {showPrintModal && (
        <Modal
          title="Print Ticket"
          onCancel={() => {
            setShowPrintModal(false);
            setSelectedBooking(null);
          }}
          visible={showPrintModal}
          okText="Print"
          onOk={handlePrint}
        >
          <div className="d-flex flex-column p-5" ref={componentRef}>
            <p>Bus : {selectedBooking.name}</p>
            <p>
              {selectedBooking.from} - {selectedBooking.to}
            </p>
            <hr />
            <p>
              <span>Journey Date:</span>{" "}
              {moment(selectedBooking.journeyDate).format("DD-MM-YYYY")}
            </p>
            <p>
              <span>Journey Time:</span> {selectedBooking.departure}
            </p>
            <hr />
            <p>
              <span>Seats Number:</span> <br />
              {selectedBooking.seats}
            </p>
            <hr />
            <p>
              <span>Total Amount:</span>{" "}
              {selectedBooking.fare * selectedBooking.seats.length} /-
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Bookings;

// chatgpt

// import { message, Modal, Table } from "antd";
// import React, { useEffect, useRef, useState } from "react";
// import PageTitle from "../components/PageTitle";
// import { useDispatch } from "react-redux";
// import { axiosInstance } from "../helpers/axiosInstance";
// import { HideLoading, ShowLoading } from "../redux/alertsSlice";
// import moment from "moment";
// import { useReactToPrint } from "react-to-print";

// function Bookings() {
//   const [showPrintModal, setShowPrintModal] = useState(false);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [bookings, setBookings] = useState([]);
//   const dispatch = useDispatch();

//   const componentRef = useRef(null);

//   // ✅ Print handler
//   const handlePrint = useReactToPrint({
//     content: () => componentRef.current,
//     documentTitle: "Bus Ticket",
//   });

//   // ✅ Fetch bookings
//   const getBookings = async () => {
//     try {
//       dispatch(ShowLoading());
//       const response = await axiosInstance.post(
//         "/api/bookings/get-bookings-by-user-id",
//         {}
//       );
//       dispatch(HideLoading());

//       if (response.data.success) {
//         const mappedData = response.data.data.map((booking) => ({
//           ...booking,
//           ...booking.bus,
//           key: booking._id,
//         }));
//         setBookings(mappedData);
//       } else {
//         message.error(response.data.message);
//       }
//     } catch (error) {
//       dispatch(HideLoading());
//       message.error(error.message);
//     }
//   };

//   useEffect(() => {
//     getBookings();
//   }, []);

//   // ✅ Table columns
//   const columns = [
//     {
//       title: "Bus Name",
//       dataIndex: "name",
//     },
//     {
//       title: "Bus Number",
//       dataIndex: "number",
//     },
//     {
//       title: "Journey Date",
//       dataIndex: "journeyDate",
//       render: (date) => moment(date).format("DD-MM-YYYY"),
//     },
//     {
//       title: "Journey Time",
//       dataIndex: "departure",
//     },
//     {
//       title: "Seats",
//       dataIndex: "seats",
//       render: (seats) => seats.join(", "),
//     },
//     {
//       title: "Action",
//       render: (_, record) => (
//         <p
//           className="text-md underline cursor-pointer"
//           onClick={() => {
//             setSelectedBooking(record);
//             setShowPrintModal(true);
//           }}
//         >
//           Print Ticket
//         </p>
//       ),
//     },
//   ];

//   return (
//     <div>
//       <PageTitle title="Bookings" />

//       <div className="mt-2">
//         <Table dataSource={bookings} columns={columns} />
//       </div>

//       {/* ✅ Print Modal */}
//       <Modal
//         title="Print Ticket"
//         open={showPrintModal} // ✅ FIXED (was visible)
//         onCancel={() => {
//           setShowPrintModal(false);
//           setSelectedBooking(null);
//         }}
//         okText="Print"
//         onOk={handlePrint}
//         destroyOnClose
//       >
//         {selectedBooking && (
//           <div className="p-5" ref={componentRef}>
//             <h3 className="text-center mb-3">Bus Ticket</h3>

//             <p><strong>Bus:</strong> {selectedBooking.name}</p>
//             <p>
//               <strong>Route:</strong> {selectedBooking.from} - {selectedBooking.to}
//             </p>

//             <hr />

//             <p>
//               <strong>Journey Date:</strong>{" "}
//               {moment(selectedBooking.journeyDate).format("DD-MM-YYYY")}
//             </p>

//             <p>
//               <strong>Journey Time:</strong> {selectedBooking.departure}
//             </p>

//             <hr />

//             <p>
//               <strong>Seats:</strong><br />
//               {selectedBooking.seats.join(", ")}
//             </p>

//             <hr />

//             <p>
//               <strong>Total Amount:</strong>{" "}
//               ₹{selectedBooking.fare * selectedBooking.seats.length}
//             </p>
//           </div>
//         )}
//       </Modal>
//     </div>
//   );
// }

// export default Bookings;
