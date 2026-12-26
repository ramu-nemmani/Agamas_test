import coverAgamas from "../assets/cover-agamas.webp";
import coverEkottara from "../assets/cover-ekottara.webp";
import coverSamyukta from "../assets/cover-samyukta.webp";
import backAgamas from "../assets/back-agamas.webp";
import backEkottara from "../assets/back-ekottara.webp";
import backSamyukta from "../assets/back-samyukta.webp";

export const BOOK_COVERS = {
  agamas: {
    front: coverAgamas,
    back: backAgamas,
    spineColor: "#3b0711",
    label: "THE AGAMAS",
  },
  ekotara: {
    front: coverEkottara,
    back: backEkottara,
    spineColor: "#072419",
    label: "THE EKOTARA AGAMA",
  },
  samyukta: {
    front: coverSamyukta,
    back: backSamyukta,
    spineColor: "#071529",
    label: "THE SAMYUKTA AGAMA",
  },
};

export function getBookCoverConfig(titleOrKey = "", fallbackImage = null) {
  const key = String(titleOrKey || "").toLowerCase();
  if (key.includes("ekotara") || key.includes("ekottara")) {
    return BOOK_COVERS.ekotara;
  }
  if (key.includes("samyukta")) {
    return BOOK_COVERS.samyukta;
  }
  if (key.includes("agama")) {
    return BOOK_COVERS.agamas;
  }
  return {
    front: fallbackImage,
    back: null,
    spineColor: "#3b0711",
    label: titleOrKey ? String(titleOrKey).toUpperCase() : "THE AGAMAS",
  };
}
