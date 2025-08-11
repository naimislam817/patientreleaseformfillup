import React, { useState } from "react";
import PatientBillPreview from "./PatientBillPreview";

export default function PatientReleaseBill() {
  // Store the full patientsDB inside state
  const [patientsDB, setPatientsDB] = useState({
    PA25070525: {
      info: {
        id: "PA25070525",
        name: "EMA AKTER",
        address: "H NO-C47, ARSINGATE, SHYAMPUR, DHAKA",
        refBy: "N0012",
        refByName: "MD NABULLAH SIR (CHAIRMAN)",
        admissionDate: "2025-07-26",
        admissionTime: "12:48:10",
        mobile: "01711289994",
        bedNo: "CABIN -704 (AC-DELUXE)",
        department: "AC Cabin",
        totalDays: 17,
        underDr: "N0020",
        remarks: "Remarks",
      },
      tableData: [
        { room: "ICU", code: "0258", description: "Consultant Fee - Asst. Prof. Dr. Mst. Nurjahan Begum", rate: 1500, qty: 6, total: 9000 },
        { room: "AC Cabin", code: "0015", description: "Service Charge", rate: 12650, qty: 1, total: 12650 },
        { room: "AC Cabin", code: "0011", description: "Special Test", rate: 800, qty: 1, total: 800 },
        { room: "AC Cabin", code: "0011", description: "LabTest", rate: 705, qty: 1, total: 705 },
        { room: "HDU", code: "0011", description: "Special Test", rate: 1600, qty: 1, total: 1600 },
        { room: "HDU", code: "0011", description: "Radiology", rate: 5400, qty: 1, total: 5400 },
        { room: "HDU", code: "0011", description: "Physiotherapy", rate: 2000, qty: 1, total: 2000 },
        { room: "HDU", code: "0011", description: "DIAGNOSTIC", rate: 600, qty: 1, total: 600 },
        { room: "HDU", code: "0011", description: "LabTest", rate: 8840, qty: 1, total: 8840 },
      ],
      totals: {
        totalCharge: 577668.68,
        serviceCharge: 0,
        grandTotal: 577668.68,
        payable: 347661.24,
        advance: 230000,
        previousLess: 7.44,
        returnAmount: 0,
        cashAmt: 0,
        cardAmt: 0,
        chequeAmt: 0,
        chequeDate: "2025-08-11",
        netPayment: "",
        cardNo: "",
        chequeNo: "",
        remarks: "",
      },
    },
    PA35080526: {
      info: {
        id: "PA35080526",
        name: "RAHIM UDDIN",
        address: "H NO-B12, MIRPUR, DHAKA",
        refBy: "N0023",
        refByName: "DR. ALI AHMED",
        admissionDate: "2025-08-01",
        admissionTime: "09:30:00",
        mobile: "01811223344",
        bedNo: "CABIN -602 (NON-AC)",
        department: "General Ward",
        totalDays: 5,
        underDr: "N0033",
        remarks: "Requires special care",
      },
      tableData: [
        { room: "General Ward", code: "0345", description: "Room Charge", rate: 2000, qty: 5, total: 10000 },
        { room: "General Ward", code: "0456", description: "Medication", rate: 500, qty: 10, total: 5000 },
        { room: "General Ward", code: "0789", description: "Lab Test", rate: 800, qty: 2, total: 1600 },
        { room: "General Ward", code: "0234", description: "X-Ray", rate: 1200, qty: 1, total: 1200 },
      ],
      totals: {
        totalCharge: 17800,
        serviceCharge: 150,
        grandTotal: 17950,
        payable: 12000,
        advance: 7000,
        previousLess: 0,
        returnAmount: 0,
        cashAmt: 0,
        cardAmt: 0,
        chequeAmt: 0,
        chequeDate: "2025-08-15",
        netPayment: "",
        cardNo: "",
        chequeNo: "",
        remarks: "Payment pending",
      },
    },
  });

  // Local state to track which patient is selected & display data
  const [patientId, setPatientId] = useState("");
  const [patientInfo, setPatientInfo] = useState({
    id: "",
    name: "",
    address: "",
    refBy: "",
    refByName: "",
    admissionDate: "",
    admissionTime: "",
    mobile: "",
    bedNo: "",
    department: "",
    totalDays: 0,
    underDr: "",
    remarks: "",
  });
  const [tableData, setTableData] = useState([]);
  const [totals, setTotals] = useState({});
  const [showPreview, setShowPreview] = useState(false);

  function handlePatientIdChange(e) {
    const id = e.target.value.toUpperCase();
    setPatientId(id);

    if (patientsDB[id]) {
      setPatientInfo(patientsDB[id].info);
      setTableData(patientsDB[id].tableData);
      setTotals(patientsDB[id].totals);
    } else {
      setPatientInfo({
        id: "",
        name: "",
        address: "",
        refBy: "",
        refByName: "",
        admissionDate: "",
        admissionTime: "",
        mobile: "",
        bedNo: "",
        department: "",
        totalDays: 0,
        underDr: "",
        remarks: "",
      });
      setTableData([]);
      setTotals({});
    }
    setShowPreview(false); // Hide preview when changing patient
  }

  function handlePreviewClick() {
    setShowPreview(true);
  }

  // Map data for PatientBillPreview
  const hospitalInfo = {
    name: "Demo Hospital",
    address: "123 Demo Street, Dhaka",
    unit: "Main Unit"
  };

  const previewPatientInfo = {
    name: patientInfo.name,
    patientId: patientInfo.id,
    regNo: patientInfo.id,
    ageSex: "N/A"
  };

  const billItems = tableData.map(row => ({
    service: row.description,
    subtotal: row.rate * row.qty,
    sc: 0,
    total: row.total,
    less: 0,
    netTotal: row.total
  }));

  const paymentInfo = {
    admissionFee: 0,
    advancePayment: totals.advance || 0,
    returnAmount: totals.returnAmount || 0,
    netPayable: totals.payable || 0
  };

  const amountInWords = `Amount in words: ${totals.payable ? totals.payable : 0} Taka Only`;

  return (
    <div style={{ fontSize: "12px", padding: "10px", maxWidth: "100vw" }}>
      <h2 style={{ textAlign: "center", marginBottom: "5px" }}>
        Patient Release <span style={{ color: "red" }}>(Not Done From Pharmacy)</span>
      </h2>

      {/* Patient Info */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: "5px",
          marginBottom: "5px",
        }}
      >
        <label>
          Patient Id{" "}
          <input
            value={patientId}
            onChange={handlePatientIdChange}
            style={{ width: "100%", backgroundColor: "#fff9c4" }}
            placeholder="Enter Patient ID"
          />
        </label>
        <label>
          Patient Name{" "}
          <input value={patientInfo.name} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Admission Date{" "}
          <input value={patientInfo.admissionDate} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Time{" "}
          <input value={patientInfo.admissionTime} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Mobile No{" "}
          <input value={patientInfo.mobile} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Bed No{" "}
          <input value={patientInfo.bedNo} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Address{" "}
          <input value={patientInfo.address} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Ref By{" "}
          <input value={patientInfo.refBy} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Ref By Name{" "}
          <input value={patientInfo.refByName} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Department{" "}
          <input value={patientInfo.department} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Total Days{" "}
          <input value={patientInfo.totalDays} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Under Dr.{" "}
          <input value={patientInfo.underDr} style={{ width: "100%" }} readOnly />
        </label>
        <label>
          Remarks{" "}
          <input value={patientInfo.remarks} style={{ width: "100%" }} readOnly />
        </label>
      </div>

      {/* Table */}
      <table
        border="1"
        cellPadding="2"
        cellSpacing="0"
        style={{ width: "100%", fontSize: "12px", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Room</th>
            <th>Code</th>
            <th>Description</th>
            <th>Rate</th>
            <th>Qty</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {tableData && tableData.length > 0 ? (
            tableData.map((row, idx) => (
              <tr key={idx}>
                <td>{row.room}</td>
                <td>{row.code}</td>
                <td>{row.description}</td>
                <td>{row.rate}</td>
                <td>{row.qty}</td>
                <td>{row.total}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Totals */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5px",
          marginTop: "5px",
        }}
      >
        <div>
          <div>Total Charge: {totals.totalCharge || 0}</div>
          <div>Service Charge: {totals.serviceCharge || 0}</div>
          <div>Grand Total: {totals.grandTotal || 0}</div>
          <div>Payable: {totals.payable || 0}</div>
        </div>
        <div>
          <div>
            Patient Status:{" "}
            <select>
              <option>Select</option>
            </select>
          </div>
          <div>Advance: {totals.advance || 0}</div>
          <div>Previous Less: {totals.previousLess || 0}</div>
          <div>Return Amount: {totals.returnAmount || 0}</div>
        </div>
      </div>

      {/* Payment */}
      <div style={{ marginTop: "5px", border: "1px solid #ccc", padding: "5px" }}>
        <div>CashAmt: {totals.cashAmt || 0}</div>
        <div>CardAmt: {totals.cardAmt || 0}</div>
        <div>ChequeAmt: {totals.chequeAmt || 0}</div>
        <div>Cheque Date: {totals.chequeDate || ""}</div>
        <div>Net Payment: {totals.netPayment || ""}</div>
        <div>CardNo: {totals.cardNo || ""}</div>
        <div>ChequeNo: {totals.chequeNo || ""}</div>
        <div>Remarks: {totals.remarks || ""}</div>
      </div>

      {/* Buttons */}
      <div style={{ textAlign: "center", marginTop: "5px" }}>
        <button
          style={{ padding: "4px 8px", backgroundColor: "#007bff", color: "white", marginRight: "5px" }}
          onClick={handlePreviewClick}
          disabled={!patientInfo.id}
        >
          Preview Bill
        </button>
        <button
          style={{ padding: "4px 8px", backgroundColor: "green", color: "white", marginRight: "5px" }}
        >
          Save
        </button>
        <button style={{ padding: "4px 8px", backgroundColor: "gray", color: "white" }}>List</button>
      </div>

      {/* Bill Preview */}
      {showPreview && (
        <div style={{ marginTop: "20px", border: "1px solid #007bff", padding: "10px", background: "#f9f9f9" }}>
          <PatientBillPreview
            hospitalInfo={hospitalInfo}
            patientInfo={previewPatientInfo}
            billItems={billItems}
            paymentInfo={paymentInfo}
            amountInWords={amountInWords}
          />
        </div>