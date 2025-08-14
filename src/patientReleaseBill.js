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
      name: "Millennium Hospital",
      address: "Sutrapur, Dhaka",
      unit: "Main Unit- 1 ",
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
  const inputStyle = { width: "100%", padding: "3px", marginBottom: "2px", boxSizing: "border-box" };
  const headerStyle = { fontSize: "14px", fontWeight: "bold", marginBottom: "8px", borderBottom: "2px solid #ddd", paddingBottom: "3px" };

  return (
    <div style={{ fontSize: "12px", padding: "10px", maxWidth: "100vw" }}>
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
        Patient Release <span style={{ color: "red" }}>(Not Done From Pharmacy)</span>
      </h2>

      {/* Box 1 - Patient Info */}
{/* Box 1 - Patient Info */}
{/* Box 1 - Patient Info */}
<div style={boxStyle}>
  <div style={headerStyle}>Patient Information</div>
  
  {/* Row 1 - Patient ID & Admission Date/Time */}
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", alignItems: "center" }}>
    <div style={{ display: "flex", alignItems: "center" }}>
      <label style={{ width: "120px", fontWeight: "bold" }}>Patient ID</label>
      <input
        value={patientId}
        onChange={handlePatientIdChange}
        style={{ ...inputStyle, backgroundColor: "#fff9c4", flex: 1 }}
      />
    </div>
    <div style={{ display: "flex", alignItems: "center" }}>
      <label style={{ width: "140px", fontWeight: "bold" }}>Admission Date & Time</label>
      <input value={patientInfo.admissionDate || ""} style={{ ...inputStyle, flex: 1 }} readOnly />
      <input value={patientInfo.admissionTime || ""} style={{ ...inputStyle, flex: 0.6, marginLeft: "2px" }} readOnly />
    </div>
  </div>

  {/* Row 2 - Patient Name & Mobile No + Department */}
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5px", marginTop: "2px" }}>
    <div style={{ display: "flex", alignItems: "center" }}>
      <label style={{ width: "120px", fontWeight: "bold" }}>Patient Name</label>
      <input value={patientInfo.name || ""} style={{ ...inputStyle, flex: 1 }} readOnly />
    </div>
    <div style={{ display: "flex", alignItems: "center" }}>
      <label style={{ width: "140px", fontWeight: "bold" }}>Mobile No</label>
      <input value={patientInfo.mobile || ""} style={{ ...inputStyle, width: "120px", marginRight: "2px" }} readOnly />
      <label style={{ width: "90px", fontWeight: "bold" }}>Department</label>
      <input value={patientInfo.department || ""} style={{ ...inputStyle, width: "120px" }} readOnly />
    </div>
  </div>

  {/* Row 3 - Address & Bed No + Total Days */}
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "2px" }}>
    <div style={{ display: "flex", alignItems: "center" }}>
      <label style={{ width: "120px", fontWeight: "bold" }}>Address</label>
      <input value={patientInfo.address || ""} style={{ ...inputStyle, flex: 1 }} readOnly />
    </div>
    <div style={{ display: "flex", alignItems: "center" }}>
      <label style={{ width: "140px", fontWeight: "bold" }}>Bed No</label>
      <input value={patientInfo.bedNo || ""} style={{ ...inputStyle, width: "120px", marginRight: "2px" }} readOnly />
      <label style={{ width: "90px", fontWeight: "bold" }}>Total Days</label>
      <input value={patientInfo.totalDays || ""} style={{ ...inputStyle, width: "80px" }} readOnly />
    </div>
  </div>

  {/* Row 4 - Ref By (two inputs) & Under Dr. */}
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "2px" }}>
    <div style={{ display: "flex", alignItems: "center" }}>
      <label style={{ width: "120px", fontWeight: "bold" }}>Ref By</label>
      <input value={patientInfo.refBy || ""} style={{ ...inputStyle, width: "80px", marginRight: "2px" }} readOnly />
      <input value={patientInfo.refByName || ""} style={{ ...inputStyle, flex: 1 }} readOnly />
    </div>
    <div style={{ display: "flex", alignItems: "center" }}>
      <label style={{ width: "140px", fontWeight: "bold" }}>Under Dr.</label>
      <input value={patientInfo.underDr || ""} style={{ ...inputStyle, width: "80px", marginRight: "2px" }} readOnly />
      <input value={patientInfo.underDrName || ""} style={{ ...inputStyle, flex: 1 }} readOnly />
    </div>
  </div>

  {/* Row 5 - Remarks (longer field) */}
  <div style={{ display: "flex", alignItems: "center", marginTop: "2px" }}>
    <label style={{ width: "120px", fontWeight: "bold" }}>Admission Remarks</label>
    <input value={patientInfo.remarks || ""} style={{ ...inputStyle, flex: 1, marginRight: "10px" }} readOnly />
     <label style={{ width: "60px", fontWeight: "bold" }}>Search</label>
    <input value={"Search By Descriptions"} style={{ ...inputStyle, width: "120px" }} readOnly />
  </div>
</div>



      {/* Box 2 - Services Table */}
    <div style={boxStyle}>
  <div style={headerStyle}>Services</div>
  <table
    border="1"
    cellPadding="3"
    cellSpacing="0"
    style={{ width: "100%", fontSize: "12px", borderCollapse: "collapse" }}
  >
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
          <tr
            key={idx}
            style={{
              backgroundColor: idx % 2 === 0 ? "#ffffff" : "#f2f2f2"
            }}
          >
            <td>{row.room}</td>
            <td>{row.code}</td>
            <td>
              <a
                href="#"
                style={{
                  color: "blue",
                  textDecoration: "underline",
                  cursor: "pointer"
                }}
              >
                {row.description}
              </a>
            </td>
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
</div>


      {/* Box 3 - Billing & Payment */}
{/* Box 3 - Billing & Payment */}
<div style={boxStyle}>
  <div style={headerStyle}>Billing & Payment</div>

  {/* First Box */}
  <div style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "10px",
    gap: "15px"
  }}>
    {/* Column 1 */}
    <div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Total Charge</label>
        <input value={totals.totalCharge || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Service Charge</label>
        <input value={totals.serviceCharge || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Grand Total</label>
        <input value={totals.grandTotal || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <label style={labelStyle}>Payable</label>
        <input value={totals.payable || ""} style={inputStyle} readOnly />
      </div>
    </div>

    {/* Column 2 */}
    <div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Patient Status</label>
        <select style={inputStyle} disabled>
          <option>Select</option>
        </select>
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Advance</label>
        <input value={totals.advance || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Previous Less</label>
        <input value={totals.previousLess || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <label style={labelStyle}>Return Amount</label>
        <input value={totals.returnAmount || ""} style={inputStyle} readOnly />
      </div>
    </div>

    {/* Column 3 */}
    <div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Print Type</label>
        <select style={inputStyle} disabled>
          <option>Select</option>
        </select>
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Less</label>
        <input value={totals.less || "0.00"} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Total Less</label>
        <input value={totals.totalLess || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <label style={labelStyle}>Rest Due</label>
        <input value={totals.restDue || ""} style={inputStyle} readOnly />
      </div>
    </div>
  </div>

  {/* Second Box */}
  <div style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    border: "1px solid #ccc",
    padding: "2px",
    gap: "4px"
  }}>
    {/* Column 1 */}
    <div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>CashAmt</label>
        <input value={totals.cashAmt || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>CardAmt</label>
        <input value={totals.cardAmt || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>ChequeAmt</label>
        <input value={totals.chequeAmt || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <label style={labelStyle}>Cheque Date</label>
        <input value={totals.chequeDate || ""} style={inputStyle} readOnly />
      </div>
    </div>

    {/* Column 2 */}
    <div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Net Payment</label>
        <input value={totals.netPayment || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Card No</label>
        <input value={totals.cardNo || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Cheque No</label>
        <input value={totals.chequeNo || ""} style={inputStyle} readOnly />
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <label style={labelStyle}>Remarks</label>
        <input value={totals.remarks || ""} style={inputStyle} readOnly />
      </div>
    </div>

    {/* Column 3 */}
    <div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2px" }}>
        <label style={labelStyle}>Card Bank</label>
        <select style={inputStyle} disabled>
          <option>Select</option>
        </select>
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <label style={labelStyle}>Cheque Bank</label>
        <select style={inputStyle} disabled>
          <option>Select</option>
        </select>
      </div>
    </div>
  </div>
</div>



      {/* Buttons */}
      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <button style={{ padding: "2px 4px", backgroundColor: "#007bff", color: "white", marginRight: "5px", border: "none", borderRadius: "3px" }} onClick={handlePreviewClick} disabled={!patientInfo.id}>
          Preview Bill
        </button>
        <button style={{ padding: "2px 4px", backgroundColor: "green", color: "white", marginRight: "5px", border: "none", borderRadius: "3px" }}>
          Save
        </button>
        <button style={{ padding: "2px 4px", backgroundColor: "gray", color: "white", border: "none", borderRadius: "3px" }}>
          List
        </button>
      </div>
    </div>
  );
}
