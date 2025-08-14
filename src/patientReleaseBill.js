import React, { useState } from "react";
import PatientBillPreview from "./PatientBillPreview";
import ReactDOMServer from "react-dom/server";

export default function PatientReleaseBill() {
  const [patientsDB] = useState({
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
        bedNo: "CABIN -704 (AC-DELUXE)s",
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
  });

  const [patientId, setPatientId] = useState("");
  const [patientInfo, setPatientInfo] = useState({});
  const [tableData, setTableData] = useState([]);
  const [totals, setTotals] = useState({});

  function handlePatientIdChange(e) {
    const id = e.target.value.toUpperCase();
    setPatientId(id);
    if (patientsDB[id]) {
      setPatientInfo(patientsDB[id].info);
      setTableData(patientsDB[id].tableData);
      setTotals(patientsDB[id].totals);
    } else {
      setPatientInfo({});
      setTableData([]);
      setTotals({});
    }
  }

  function handlePreviewClick() {
    if (!patientInfo.id) return;

    const hospitalInfo = {
      name: "Demo Hospital",
      address: "123 Demo Street, Dhaka",
      unit: "Main Unit",
    };

    const previewPatientInfo = {
      regNo: patientInfo.id,
      patientId: patientInfo.id,
      name: patientInfo.name,
      gender: patientInfo.gender || "",
      address: patientInfo.address,
      admDate: patientInfo.admissionDate + " " + patientInfo.admissionTime,
      dischargeOn: patientInfo.dischargeOn || "",
      bedNo: patientInfo.bedNo,
      cellNo: patientInfo.mobile,
      age: patientInfo.age || "",
      profDr: patientInfo.underDr || "",
      refBy: patientInfo.refBy || "",
      remarks: patientInfo.remarks || "",
    };

    const billItems = tableData.map((row) => ({
      particular: row.description,
      charge: row.rate,
      unit: row.qty,
      subtotal: row.rate * row.qty,
      sc: 0,
      total: row.total,
      less: 0,
      netTotal: row.total,
    }));

    const amountInWords = `Amount in words: ${totals.payable || 0} Taka Only`;

    const paymentInfo = {
      advanceCollection: totals.advance || 0,
      due: totals.payable || 0,
      postedBy: "",
      servedBy: "",
      printedDateTime: new Date().toLocaleString(),
      poweredBy: "Demo System",
    };

    const previewHtml = ReactDOMServer.renderToString(
      <PatientBillPreview
        hospitalInfo={hospitalInfo}
        patientInfo={previewPatientInfo}
        billItems={billItems}
        totals={totals}
        paymentInfo={paymentInfo}
        amountInWords={amountInWords}
      />
    );

    const newTab = window.open("", "_blank");
    newTab.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Bill Preview</title>
          <meta charset="UTF-8" />
          <style>body { font-family: Arial, sans-serif; padding: 10px; }</style>
        </head>
        <body>${previewHtml}</body>
      </html>
    `);
    newTab.document.close();
  }

  const boxStyle = {
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    backgroundColor: "#fff",
  };

  const labelStyle = { display: "block", fontWeight: "bold", marginBottom: "2px" };
  const inputStyle = { width: "100%", padding: "3px", marginBottom: "5px", boxSizing: "border-box" };
  const headerStyle = { fontSize: "14px", fontWeight: "bold", marginBottom: "8px", borderBottom: "2px solid #ddd", paddingBottom: "3px" };

  return (
    <div style={{ fontSize: "12px", padding: "10px", maxWidth: "100vw" }}>
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
        Patient Release <span style={{ color: "red" }}>(Not Done From Pharmacy)</span>
      </h2>

      {/* Box 1 - Patient Info */}
      <div style={boxStyle}>
        <div style={headerStyle}>Patient Information</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
          <div>
            <label style={labelStyle}>Patient ID</label>
            <input value={patientId} onChange={handlePatientIdChange} style={{ ...inputStyle, backgroundColor: "#fff9c4" }} />
            <label style={labelStyle}>Patient Name</label>
            <input value={patientInfo.name || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Address</label>
            <input value={patientInfo.address || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Ref By</label>
            <input value={patientInfo.refBy || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Remarks</label>
            <input value={patientInfo.remarks || ""} style={inputStyle} readOnly />
          </div>
          <div>
            <label style={labelStyle}>Admission Date</label>
            <input value={patientInfo.admissionDate || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Time</label>
            <input value={patientInfo.admissionTime || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Mobile No</label>
            <input value={patientInfo.mobile || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Bed No</label>
            <input value={patientInfo.bedNo || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Under Dr.</label>
            <input value={patientInfo.underDr || ""} style={inputStyle} readOnly />
          </div>
          <div>
            <label style={labelStyle}>Department</label>
            <input value={patientInfo.department || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Total Days</label>
            <input value={patientInfo.totalDays || ""} style={inputStyle} readOnly />
          </div>
        </div>
      </div>

      {/* Box 2 - Services Table */}
      <div style={boxStyle}>
        <div style={headerStyle}>Services</div>
        <table border="1" cellPadding="3" cellSpacing="0" style={{ width: "100%", fontSize: "12px", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "black", color: "white" }}>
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
            {tableData.length > 0 ? (
              tableData.map((row, idx) => (
                <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#ffffff" : "#f2f2f2" }}>
                  <td>{row.room}</td>
                  <td>{row.code}</td>
                  <td>{row.description}</td>
                  <td>{row.rate}</td>
                  <td>{row.qty}</td>
                  <td>{row.total}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="6" style={{ textAlign: "center" }}>No data available</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Box 3 - Billing & Payment */}
      <div style={boxStyle}>
        <div style={headerStyle}>Billing & Payment</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
          <div>
            <label style={labelStyle}>Total Charge</label>
            <input value={totals.totalCharge || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Service Charge</label>
            <input value={totals.serviceCharge || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Grand Total</label>
            <input value={totals.grandTotal || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Payable</label>
            <input value={totals.payable || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Advance</label>
            <input value={totals.advance || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Previous Less</label>
            <input value={totals.previousLess || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Return Amount</label>
            <input value={totals.returnAmount || ""} style={inputStyle} readOnly />
          </div>
          <div>
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "8px" }}>
              <tbody>
                <tr>
                  <td style={{ width: "25%" }}>CashAmt</td>
                  <td><input value={totals.cashAmt || ""} style={inputStyle} readOnly /></td>
                  <td style={{ width: "25%" }}>CardAmt</td>
                  <td><input value={totals.cardAmt || ""} style={inputStyle} readOnly /></td>
                </tr>
                <tr>
                  <td>ChequeAmt</td>
                  <td><input value={totals.chequeAmt || ""} style={inputStyle} readOnly /></td>
                  <td>Cheque Date</td>
                  <td><input value={totals.chequeDate || ""} style={inputStyle} readOnly /></td>
                </tr>
              </tbody>
            </table>
            <label style={labelStyle}>Net Payment</label>
            <input value={totals.netPayment || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Card No</label>
            <input value={totals.cardNo || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Cheque No</label>
            <input value={totals.chequeNo || ""} style={inputStyle} readOnly />
            <label style={labelStyle}>Remarks</label>
            <input value={totals.remarks || ""} style={inputStyle} readOnly />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <button style={{ padding: "5px 10px", backgroundColor: "#007bff", color: "white", marginRight: "5px", border: "none", borderRadius: "3px" }} onClick={handlePreviewClick} disabled={!patientInfo.id}>
          Preview Bill
        </button>
        <button style={{ padding: "5px 10px", backgroundColor: "green", color: "white", marginRight: "5px", border: "none", borderRadius: "3px" }}>
          Save
        </button>
        <button style={{ padding: "5px 10px", backgroundColor: "gray", color: "white", border: "none", borderRadius: "3px" }}>
          List
        </button>
      </div>
    </div>
  );
}
