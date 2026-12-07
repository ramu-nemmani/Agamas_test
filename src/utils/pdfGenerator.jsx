import React from "react";
import { Document, Page, Text, View, StyleSheet, Font, pdf } from "@react-pdf/renderer";

Font.registerHyphenationCallback((word) => {
  const isCJK = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]/.test(word);
  return isCJK ? Array.from(word) : [word];
});

Font.register({
  family: "NotoSans",
  src: "/fonts/NotoSans-Regular.ttf",
});

Font.register({
  family: "NotoSansSC",
  fonts: [
    { src: "/fonts/NotoSansSC-Regular.ttf", fontWeight: 400 },
    {
      src: "https://cdn.jsdelivr.net/gh/googlefonts/noto-cjk@main/Sans/OTF/SimplifiedChinese/NotoSansCJKsc-Bold.otf",
      fontWeight: 700,
    },
  ],
});

Font.register({
  family: "NotoSansDevanagari",
  fonts: [
    { src: "/fonts/NotoSansDevanagari-Regular.ttf", fontWeight: 400 },
    {
      src: "https://cdn.jsdelivr.net/gh/googlefonts/noto-fonts@main/hinted/ttf/NotoSansDevanagari/NotoSansDevanagari-Bold.ttf",
      fontWeight: 700,
    },
  ],
});

export const generateChapterPdfBlob = async ({
  sutraName = "",
  chapterTitle = "",
  eyebrowLabel = "CHAPTER",
  verses = [],
  primaryLang = "engText",
  parallelLang = null,
  primaryTitleLang = "engTitle",
  parallelTitleLang = null,
  fontSize = 16,
}) => {
  const pdfBodySize = Math.max(8, Math.round(fontSize * 0.75 * 10) / 10);
  const pdfH1Size = pdfBodySize + 3;
  const pdfH2Size = pdfBodySize + 2;

  const hasCjk = /[\u4e00-\u9fff\u3400-\u4dbf]/.test(
    `${sutraName} ${chapterTitle} ${verses.map((v) => `${v[primaryLang] || ""} ${v[parallelLang] || ""}`).join(" ")}`
  );
  const hasDevanagari = /[\u0900-\u097F]/.test(
    `${sutraName} ${chapterTitle} ${verses.map((v) => `${v[primaryLang] || ""} ${v[parallelLang] || ""}`).join(" ")}`
  );
  const activeFont = hasCjk
    ? "NotoSansSC"
    : hasDevanagari
      ? "NotoSansDevanagari"
      : "Helvetica";

  const styles = StyleSheet.create({
    page: {
      paddingTop: 40,
      paddingBottom: 40,
      paddingHorizontal: 44,
      fontFamily: "NotoSans",
      fontSize: pdfBodySize,
      color: "#1f2937",
    },
    header: {
      marginBottom: 20,
      borderBottomWidth: 1,
      borderBottomColor: "#e5e7eb",
      paddingBottom: 12,
      textAlign: "center",
    },
    sutraName: {
      fontSize: pdfH2Size,
      fontWeight: 700,
      color: "#000000",
      marginBottom: 4,
    },
    eyebrowLabel: {
      fontSize: 9,
      letterSpacing: 2,
      color: "#6b7280",
      marginBottom: 4,
    },
    heading1: {
      fontFamily: "Helvetica-Bold",
      fontSize: pdfH1Size,
      fontWeight: "bold",
      color: "#001e2d",
    },
    heading2: {
      fontFamily: "Helvetica-Bold",
      fontSize: pdfH2Size,
      fontWeight: "bold",
      color: "#001e2d",
      marginBottom: 6,
      marginTop: 10,
    },
    verseBlock: {
      marginBottom: 12,
    },
    paragraph: {
      fontSize: pdfBodySize,
      lineHeight: 1.8,
      marginBottom: 9,
      textAlign: "left",
    },
    paragraphParallel: {
      fontSize: pdfBodySize,
      lineHeight: 1.8,
      marginBottom: 9,
      color: "#4b5563",
      textAlign: "left",
    },
  });

  const stripHtml = (html = "") =>
    String(html)
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

  const renderMixedText = (str = "") => {
    if (!str) return null;
    const parts = String(str).split(/([\u4e00-\u9fff\u3400-\u4dbf\u3000-\u303f\uff00-\uffef]+|[\u0900-\u097F]+)/g);
    return parts.map((part, i) => {
      if (!part) return null;
      if (/[\u4e00-\u9fff\u3400-\u4dbf\u3000-\u303f\uff00-\uffef]/.test(part)) {
        return (
          <Text key={i} style={{ fontFamily: "NotoSansSC" }}>
            {part}
          </Text>
        );
      }
      if (/[\u0900-\u097F]/.test(part)) {
        return (
          <Text key={i} style={{ fontFamily: "NotoSansDevanagari" }}>
            {part}
          </Text>
        );
      }
      return part;
    });
  };

  const docElement = (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          {sutraName ? <Text style={styles.sutraName}>{renderMixedText(sutraName)}</Text> : null}
          {eyebrowLabel ? <Text style={styles.eyebrowLabel}>{eyebrowLabel}</Text> : null}
          {chapterTitle ? <Text style={styles.heading1}>{renderMixedText(chapterTitle)}</Text> : null}
        </View>

        {verses.map((v, idx) => {
          const cleanTitle = (t) =>
            stripHtml(t || "").replace(/\s*[/|·•-]\s*(English|Chinese|Sanskrit|Tibetan|Hindi|Pali|Tamil|Telugu|Japanese|Korean|French|German|Spanish|EN|CN|SA|TI|HI|PA|TA|TE|JA|KO|FR|DE|ES)\s*$/i, "");
          const pTitle = primaryTitleLang ? cleanTitle(v[primaryTitleLang]) : "";
          const pText = stripHtml(v[primaryLang] || "");
          const sTitle = parallelTitleLang ? cleanTitle(v[parallelTitleLang]) : "";
          const sText = parallelLang ? stripHtml(v[parallelLang] || "") : "";

          return (
            <React.Fragment key={v.id || idx}>
              {pTitle ? <Text style={styles.heading2}>{renderMixedText(pTitle)}</Text> : null}
              {pText
                ? pText.split(/\n{2,}/).map((para, pIdx) => (
                    <Text key={`p-${pIdx}`} style={styles.paragraph}>
                      {renderMixedText(para.trim())}
                    </Text>
                  ))
                : null}
              {sTitle ? <Text style={styles.heading2}>{renderMixedText(sTitle)}</Text> : null}
              {sText
                ? sText.split(/\n{2,}/).map((para, sIdx) => (
                    <Text key={`s-${sIdx}`} style={styles.paragraphParallel}>
                      {renderMixedText(para.trim())}
                    </Text>
                  ))
                : null}
            </React.Fragment>
          );
        })}
      </Page>
    </Document>
  );

  return pdf(docElement).toBlob();
};
