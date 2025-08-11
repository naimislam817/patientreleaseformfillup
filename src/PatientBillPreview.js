import React, { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";

export default function PatientBillPreview({
  hospitalInfo = {},
  patientInfo = {},
  billItems = [],
  paymentInfo = {},
  amountInWords = ""
}) {
  // Calculate totals from bill items
  const calculateTotals = (items) => {
    const totalOfNICU = (items || []).reduce((sum, item) => sum + (item.netTotal ?? 0), 0);
    const grandSubtotal = (items || []).reduce((sum, item) => sum + (item.subtotal ?? 0), 0);
    const grandSC = (items || []).reduce((sum, item) => sum + (item.sc ?? 0), 0);
    const grandTotal = (items || []).reduce((sum, item) => sum + (item.total ?? 0), 0);
    const grandLess = (items || []).reduce((sum, item) => sum + (item.less ?? 0), 0);
    const grandNetTotal = (items || []).reduce((sum, item) => sum + (item.netTotal ?? 0), 0);
    return { totalOfNICU, grandSubtotal, grandSC, grandTotal, grandLess, grandNetTotal };
  };

  const totals = calculateTotals(billItems);
  const regBarcodeRef = useRef(null);
  const idBarcodeRef = useRef(null);

  useEffect(() => {
    if (regBarcodeRef.current && patientInfo.regNo) {
      JsBarcode(regBarcodeRef.current, patientInfo.regNo, {
        format: "CODE128",
        displayValue: true,
        fontSize: 8,
        textMargin: 2,
        width: 1.2,
        height: 38,
      });
    }
    if (idBarcodeRef.current && patientInfo.patientId) {
      JsBarcode(idBarcodeRef.current, patientInfo.patientId, {
        format: "CODE128",
        displayValue: true,
        fontSize: 8,
        textMargin: 2,
        width: 1.2,
        height: 38,
      });
    }
  }, [patientInfo]);

  return (
    <div className="container mt-4" style={{ fontSize: "12px" }}>
      <div className="text-center mb-3">
        <h4>{hospitalInfo.name || ""}</h4>
        <p>{hospitalInfo.address || ""}</p>
        <h6>{hospitalInfo.unit || ""}</h6>
      </div>

      {/* Patient Info */}
      <div className="row mb-3">
        <div className="col">
          <p><strong>Patient Name:</strong> {patientInfo.name || ""}</p>
          <p><strong>Patient ID:</strong> {patientInfo.patientId || ""}</p>
          <p><strong>Registration No:</strong> {patientInfo.regNo || ""}</p>
          <p><strong>Age/Sex:</strong> {patientInfo.ageSex || "N/A"}</p>
        </div>
        <div className="col text-end">
          <svg ref={regBarcodeRef}></svg>
          <svg ref={idBarcodeRef}></svg>
        </div>
      </div>

      {/* Bill Items Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Service</th>
            <th>Subtotal</th>
            <th>SC</th>
            <th>Total</th>
            <th>Less</th>
            <th>Net Total</th>
          </tr>
        </thead>
        <tbody>
          {(billItems || []).map((item, index) => (
            <tr key={index}>
              <td>{item.service || ""}</td>
              <td>{(item.subtotal ?? 0).toFixed(2)}</td>
              <td>{(item.sc ?? 0).toFixed(2)}</td>
              <td>{(item.total ?? 0).toFixed(2)}</td>
              <td>{(item.less ?? 0).toFixed(2)}</td>
              <td>{(item.netTotal ?? 0).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td><strong>Total of NICU</strong></td>
            <td>{(totals.grandSubtotal ?? 0).toFixed(2)}</td>
            <td>{(totals.grandSC ?? 0).toFixed(2)}</td>
            <td>{(totals.grandTotal ?? 0).toFixed(2)}</td>
            <td>{(totals.grandLess ?? 0).toFixed(2)}</td>
            <td>{(totals.grandNetTotal ?? 0).toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>

      {/* Payment Info */}
      <div className="mt-3">
        <p><strong>Admission Fee:</strong> {(paymentInfo.admissionFee ?? 0).toFixed(2)}</p>
        <p><strong>Advance Payment:</strong> {(paymentInfo.advancePayment ?? 0).toFixed(2)}</p>
        <p><strong>Return Amount:</strong> {(paymentInfo.returnAmount ?? 0).toFixed(2)}</p>
        <p><strong>Net Payable:</strong> {(paymentInfo.netPayable ?? 0).toFixed(2)}</p>
        <p><strong>{amountInWords}</strong></p>
      </div>