import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import StarField from "../Particles";

pdfjs.GlobalWorkerOptions.workerSrc =  "/pdf.worker.min.mjs";

const CYAN = "#008080";
const BG = "#080c10";

function Resume() {
  const [width, setWidth] = useState(window.innerWidth);
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fit the page to the screen, up to a comfortable reading width
  const pageWidth = Math.min(width - 48, 1000);

  return (
    <section
      style={{
        minHeight: "100vh",
        background: BG,
        position: "relative",
        padding: "100px 0 60px",
      }}
    >
      <StarField id="resume-stars" />

      <div
        style={{
          maxWidth: 1152,
          margin: "0 auto",
          padding: "0 1.5rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "2rem",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <motion.a
            href="/Makoena_CV.pdf"
            download
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 24px",
              borderRadius: 10,
              border: `1px solid ${CYAN}40`,
              background: `${CYAN}10`,
              color: CYAN,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.85rem",
              textDecoration: "none",
              letterSpacing: "0.05em",
              transition: "all 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${CYAN}20`;
              e.currentTarget.style.borderColor = `${CYAN}60`;
              e.currentTarget.style.color = "#f0ece3";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `${CYAN}10`;
              e.currentTarget.style.borderColor = `${CYAN}40`;
              e.currentTarget.style.color = CYAN;
            }}
          >
            <FaDownload size={14} />
            Download CV
          </motion.a>
        </div>
        
        <style>{`.resume-page { margin-bottom: 1.5rem; box-shadow: 0 20px 60px rgba(0,0,0,0.5); }`}</style>

        {/* PDF Document */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "2rem",
            textAlign: "center",
          }}
        >
          <Document
            file="/Makoena_CV.pdf"
            onLoadSuccess={({numPages}) => setNumPages(numPages)}
            loading={
              <p
                style={{
                  color: "#8892a0",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.9rem",
                }}
              >
                Loading resume...
              </p>
            }
            error={
              <p
                style={{
                  color: "#e74c3c",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.9rem",
                }}
              >
                Failed to load PDF. Please download instead.
              </p>
            }
          >
            {Array.from({length: numPages}, (_, i) => (
              <Page
                key={i}
                pageNumber={i + 1}
                width={pageWidth}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="resume-page"
              />
            ))}  
          </Document>
        </div>

        {/* Bottom download button */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <motion.a
            href="/Makoena_CV.pdf"
            download
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 24px",
              borderRadius: 10,
              border: `1px solid ${CYAN}40`,
              background: `${CYAN}10`,
              color: CYAN,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.85rem",
              textDecoration: "none",
              letterSpacing: "0.05em",
              transition: "all 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${CYAN}20`;
              e.currentTarget.style.borderColor = `${CYAN}60`;
              e.currentTarget.style.color = "#f0ece3";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `${CYAN}10`;
              e.currentTarget.style.borderColor = `${CYAN}40`;
              e.currentTarget.style.color = CYAN;
            }}
          >
            <FaDownload size={14} />
            Download CV
          </motion.a>
        </div>
      </div>
    </section>
  );
}

export default Resume;