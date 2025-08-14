import React, { useEffect, useMemo, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import JsBarcode from "jsbarcode";

/**
 * PatientBillPreview (updated layout)
 * - Patient Information is now IMMEDIATELY BELOW the title, inside a rounded rectangular box
 * - "Preview Bill" is now just under the table, with barcodes on both sides
 * - Table columns expand to fill available width
 * - All props/logic preserved
 */

export default function PatientBillPreview({
  hospitalInfo = {},
  patientInfo = {},
  billItems = [],
  totals = {},
  paymentInfo = {},
  amountInWords = "",
}) {
  const regBarcodeRef = useRef(null);
  const idBarcodeRef = useRef(null);

  // Derive totals from billItems (non-breaking; uses provided data only)
  const derived = useMemo(() => {
    const acc = { subtotal: 0, sc: 0, total: 0, less: 0, net: 0 };
    for (const r of billItems) {
      acc.subtotal += Number(r.subtotal || 0);
      acc.sc       += Number(r.sc || 0);
      acc.total    += Number(r.total || 0);
      acc.less     += Number(r.less || 0);
      acc.net      += Number(r.netTotal || 0);
    }
    return acc;
  }, [billItems]);

  const fmt = (n) => (Number.isFinite(+n) ? Number(n) : 0).toLocaleString("en-US");

  useEffect(() => {
    if (regBarcodeRef.current && (patientInfo.regNo || patientInfo.regno)) {
      JsBarcode(regBarcodeRef.current, String(patientInfo.regNo || patientInfo.regno), {
        format: "CODE128",
        displayValue: true,
        fontSize: 8,
        textMargin: 2,
        width: 1.2,
        height: 38,
        margin: 0,
      });
    }
    if (idBarcodeRef.current && (patientInfo.patientId || patientInfo.patientID || patientInfo.id)) {
      JsBarcode(idBarcodeRef.current, String(patientInfo.patientId || patientInfo.patientID || patientInfo.id), {
        format: "CODE128",
        displayValue: true,
        fontSize: 8,
        textMargin: 2,
        width: 1.2,
        height: 38,
        margin: 0,
      });
    }
  }, [patientInfo.regNo, patientInfo.regno, patientInfo.patientId, patientInfo.patientID, patientInfo.id]);

  return (
    <>
      {/* Print styles */}
      <style>{`
        @media print {
          .d-print-none { display: none !important; }
          body { margin: 0 !important; padding: 0 !important; font-size: 9pt !important; line-height: 1.2 !important; }
          .preview-center-wrap { justify-content: center !important; align-items: flex-start !important; }
          .preview-page { box-shadow: none !important; padding: 3mm 0 !important; max-width: 210mm !important; margin: 0 auto !important; }
          table { page-break-inside: avoid !important; font-size: 7pt !important; }
          td, th { padding: 1px 2px !important; font-size: 7pt !important; }
          .mb-1, .mb-2, .mb-3 { margin-bottom: 2px !important; }
          .p-1, .p-2 { padding: 4px !important; }
          h4 { font-size: 12pt !important; margin-bottom: 2px !important; }
          h6 { font-size: 7pt !important; margin-bottom: 1px !important; }
          p  { font-size: 6pt !important; margin-bottom: 1px !important; }
          .border { border-width: 1px !important; }
          @page { size: A4; margin: 5mm; }
        }
      `}</style>

      {/* Centering wrapper */}
      <div
        className="preview-center-wrap d-flex justify-content-center align-items-start"
        style={{
          minHeight: "100vh",
          background: "#f5f5f5",
          padding: "24px 0",
        }}
      >
        <div
          className="preview-page container-fluid"
          style={{
            maxWidth: "210mm",
            width: "100%",
            margin: "0 auto",
            padding: "8mm 0",
            fontFamily: "Times New Roman, serif",
            fontSize: "9pt",
            backgroundColor: "#ffffff",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            display: "block",
          }}
        >
          {/* Header */}
          <div className="text-center mb-2" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
            <h4 className="fw-bold mb-0" style={{ fontSize: "12pt", letterSpacing: "0.3px" }}>
              {hospitalInfo.name || "Millennium Specialized Hospital Ltd."}
            </h4>
            <p className="mb-0" style={{ fontSize: "7pt", color: "#333", letterSpacing: "0.2px" }}>
              {hospitalInfo.address || "Ashraf Tower, 4/1 Walter Road, Sutrapur, Dhaka-1100"}
            </p>
            <h6 className="fw-bold mb-0" style={{ fontSize: "7pt", marginTop: "1px" }}>
              {hospitalInfo.unit || "Millennium Unit-01"}
            </h6>
          </div>

          {/* Patient Information — rectangular box IMMEDIATELY after title */}
          <div
            className="border mb-3"
            style={{
              borderRadius: "10px",
              padding: "12px 18px",
              background: "#f8f9fa",
              fontSize: "8pt",
              maxWidth: 700,
              margin: "0 auto",
              boxShadow: "0 1px 8px 0 #e0e0e0",
            }}
          >
            <div className="row mb-1">
              <div className="col-md-4 col-6 mb-1">
                <div><b>Reg No :</b> <span>{patientInfo.regNo || ""}</span></div>
                <div><b>Patient Id :</b> <span>{patientInfo.patientId || patientInfo.id || ""}</span></div>
                <div><b>Name :</b> <span>{patientInfo.name || ""}</span></div>
              </div>
              <div className="col-md-4 col-6 mb-1">
                <div><b>Adm. Date :</b> <span>{patientInfo.admDate || ""}</span></div>
                <div><b>Bed No :</b> <span>{patientInfo.bedNo || ""}</span></div>
                <div><b>Gender :</b> <span>{patientInfo.gender || ""}</span></div>
              </div>
              <div className="col-md-4 col-12 mb-1">
                <div><b>Discharge On :</b> <span>{patientInfo.dischargeOn || ""}</span></div>
                <div><b>Cell No :</b> <span>{patientInfo.cellNo || ""}</span></div>
                <div><b>Age :</b> <span>{patientInfo.age || ""}</span></div>
              </div>
            </div>
            <div className="row">
              <div className="col-12 mb-1">
                <div><b>Address :</b> <span>{patientInfo.address || ""}</span></div>
                <div><b>Prof / Dr :</b> <span>{patientInfo.profDr ? patientInfo.profDr : (patientInfo.underDr || "")}</span></div>
                <div><b>Ref by :</b> <span>{patientInfo.refBy || ""}</span></div>
              </div>
            </div>
          </div>

          {/* Bill table */}
          <div className="table-responsive mb-1">
            <table
              className="table table-sm mb-0"
              style={{
                fontSize: "7pt",
                borderCollapse: "collapse",
                width: "100%",
                tableLayout: "auto",
              }}
            >
              <thead>
                <tr>
                  <th
                    className="text-start fw-bold"
                    style={{
                      borderTop: "1px solid #333",
                      borderBottom: "1px solid #333",
                      borderLeft: "1px solid #333",
                      padding: "2px 3px",
                      background: "#f7f7f7",
                      width: "auto",
                    }}
                  >
                    Particulars
                  </th>
                  <th className="text-end fw-bold" style={{ borderTop: "1px solid #333", borderBottom: "1px solid #333", padding: "2px 3px", background: "#f7f7f7", width: "auto" }}>
                    Charge
                  </th>
                  <th className="text-end fw-bold" style={{ borderTop: "1px solid #333", borderBottom: "1px solid #333", padding: "2px 3px", background: "#f7f7f7", width: "auto" }}>
                    Unit
                  </th>
                  <th className="text-end fw-bold" style={{ borderTop: "1px solid #333", borderBottom: "1px solid #333", padding: "2px 3px", background: "#f7f7f7", width: "auto" }}>
                    SubTotal
                  </th>
                  <th className="text-end fw-bold" style={{ borderTop: "1px solid #333", borderBottom: "1px solid #333", padding: "2px 3px", background: "#f7f7f7", width: "auto" }}>
                    SC
                  </th>
                  <th className="text-end fw-bold" style={{ borderTop: "1px solid #333", borderBottom: "1px solid #333", padding: "2px 3px", background: "#f7f7f7", width: "auto" }}>
                    Total
                  </th>
                  <th className="text-end fw-bold" style={{ borderTop: "1px solid #333", borderBottom: "1px solid #333", padding: "2px 3px", background: "#f7f7f7", width: "auto" }}>
                    Less
                  </th>
                  <th
                    className="text-end fw-bold"
                    style={{
                      borderTop: "1px solid #333",
                      borderBottom: "1px solid #333",
                      borderRight: "1px solid #333",
                      padding: "2px 3px",
                      background: "#f7f7f7",
                      width: "auto",
                    }}
                  >
                    Net Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {billItems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center" style={{ borderLeft: "1px solid #333", borderRight: "1px solid #333", padding: "4px 3px" }}>
                      No services
                    </td>
                  </tr>
                ) : (
                  billItems.map((item, idx) => (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: "1px dotted #777",
                        background: idx % 2 === 0 ? "#ffffff" : "#f2f2f2",
                      }}
                    >
                      <td style={{ borderLeft: "1px solid #333", padding: "2px 3px" }} className="text-start fw-bold">
                        {item.particular}
                      </td>
                      <td style={{ padding: "2px 3px" }} className="text-end fw-bold">
                        {fmt(item.charge)}
                      </td>
                      <td style={{ padding: "2px 3px" }} className="text-end fw-bold">
                        {fmt(item.unit)}
                      </td>
                      <td style={{ padding: "2px 3px" }} className="text-end fw-bold">
                        {fmt(item.subtotal)}
                      </td>
                      <td style={{ padding: "2px 3px" }} className="text-end fw-bold">
                        {fmt(item.sc)}
                      </td>
                      <td style={{ padding: "2px 3px" }} className="text-end fw-bold">
                        {fmt(item.total)}
                      </td>
                      <td style={{ padding: "2px 3px" }} className="text-end fw-bold">
                        {fmt(item.less)}
                      </td>
                      <td style={{ borderRight: "1px solid #333", padding: "2px 3px" }} className="text-end fw-bold">
                        {fmt(item.netTotal)}
                      </td>
                    </tr>
                  ))
                )}
                {/* Section total row */}
                <tr
                  className="fw-bold"
                  style={{
                    background: "#f2f2f2",
                    borderTop: "1px dotted #999",
                  }}
                >
                  <td className="text-start" style={{ borderLeft: "1px solid #333", padding: "2px 3px" }}>
                    Total :
                  </td>
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                  <td className="text-end" style={{ borderRight: "1px solid #333", padding: "2px 3px" }}>
                    {fmt(derived.net)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Slim, single-line "Preview Bill" strip with rounded edges & barcodes on both sides */}
          <div
            className="mb-2"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {/* Left barcode */}
            <div className="text-center" style={{ width: 140 }}>
              <svg ref={regBarcodeRef} />
            </div>

            {/* Single-line box */}
            <div
              className="text-center flex-grow-1"
              style={{
                backgroundColor: "#d9d9d9",
                border: "1px solid #bcbcbc",
                borderRadius: "999px",
                padding: "2px 10px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                lineHeight: 1.1,
              }}
            >
              <span className="fw-bold" style={{ fontSize: "9pt" }}>Preview Bill</span>
            </div>

            {/* Right barcode */}
            <div className="text-center" style={{ width: 140 }}>
              <svg ref={idBarcodeRef} />
            </div>
          </div>

          {/* Grand totals */}
          <div className="table-responsive mb-1">
            <table className="table table-sm mb-0" style={{ fontSize: "7pt" }}>
              <tbody>
                <tr className="fw-bold">
                  <td className="text-start" style={{ width: "35%" }}></td>
                  <td className="text-end" style={{ width: "12%", padding: "2px 3px" }}>
                    Grand Total :
                  </td>
                  <td style={{ width: "5%" }}></td>
                  <td className="text-end" style={{ width: "9%", borderTop: "2px solid #000", borderBottom: "2px solid #000", padding: "2px 3px" }}>
                    {fmt(derived.subtotal)}
                  </td>
                  <td className="text-end" style={{ width: "5%", borderTop: "2px solid #000", borderBottom: "2px solid #000", padding: "2px 3px" }}>
                    {fmt(derived.sc)}
                  </td>
                  <td className="text-end" style={{ width: "9%", borderTop: "2px solid #000", borderBottom: "2px solid #000", padding: "2px 3px" }}>
                    {fmt(derived.total)}
                  </td>
                  <td className="text-end" style={{ width: "5%", borderTop: "2px solid #000", borderBottom: "2px solid #000", padding: "2px 3px" }}>
                    {fmt(derived.less)}
                  </td>
                  <td className="text-end" style={{ width: "9%", borderTop: "2px solid #000", borderBottom: "2px solid #000", padding: "2px 3px" }}>
                    {fmt(derived.net)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="row mb-1" style={{ fontSize: "7pt" }}>
            <div className="col-md-6">
              <div
                className="text-center mb-1"
                style={{
                  backgroundColor: "#d9d9d9",
                  padding: "6px 12px",
                  borderRadius: "6px",
                }}
              >
                <span className="fw-bold" style={{ fontSize: "10pt" }}>
                  Draft Bill {fmt(derived.net)}.00
                </span>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <div>Advance Collection :</div>
                <div
                  style={{ width: 140, borderTop: "2px solid #000", borderBottom: "2px solid #000" }}
                  className="text-end px-2 py-0 fw-bold"
                >
                  {fmt(paymentInfo.advanceCollection || totals.advance || 0)}
                </div>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-1">
                <div className="fw-bold">Due :</div>
                <div
                  style={{ width: 140, borderTop: "2px solid #000", borderBottom: "2px solid #000" }}
                  className="text-end px-2 py-0 fw-bold"
                >
                  {fmt(
                    paymentInfo.due != null
                      ? paymentInfo.due
                      : (totals.payable != null ? totals.payable : Math.max(derived.net - (paymentInfo.advanceCollection || totals.advance || 0), 0))
                  )}
                </div>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-0">
                <div className="fw-bold">Posted By :</div>
                <div>{paymentInfo.postedBy || ""}</div>
              </div>
            </div>
          </div>

          {/* In words */}
          <div className="mb-2" style={{ fontSize: "7pt" }}>
            <span>In words :</span>
            <span className="ms-2">{amountInWords || ""}</span>
          </div>

          {/* Footer */}
          <div className="row border-top pt-2" style={{ fontSize: "7pt", color: "#666" }}>
            <div className="col-3">
              <div className="mb-0">Served by : {paymentInfo.servedBy || ""}</div>
            </div>
            <div className="col-3">
              <div className="mb-0">Printed Date &amp; Time :</div>
            </div>
            <div className="col-3">
              <div className="mb-0">{paymentInfo.printedDateTime || ""}</div>
            </div>
            <div className="col-3 text-end">
              <div className="mb-0">{paymentInfo.poweredBy || ""}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}