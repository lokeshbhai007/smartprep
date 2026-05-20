const { PDFParse } = require("pdf-parse");

/**
 * Parse PDF buffer and extract text
 */
const parseResumePDF = async (buffer) => {
  try {
    const parser = new PDFParse({ data: buffer });

    const result = await parser.getText();

    console.log(result.text);
    return result.text || "";
    
  } catch (err) {
    console.error("PDF parse error:", err.message);
    return "";
  }
};

module.exports = { parseResumePDF };

// 6a0e21213da4611b31226a1d